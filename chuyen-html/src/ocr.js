/* Images → HTML: read the text with Tesseract.js (Vietnamese + English), or just embed the images. */
const VENDOR = new URL("../vendor/tesseract/", import.meta.url).href;
export const IMAGE_EXT = ["png", "jpg", "jpeg", "webp", "gif", "bmp"];

let workerPromise = null;
let onLog = null;

function loadScript(src) {
  return new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = () => fail(new Error("không tải được bộ đọc chữ"));
    document.head.append(s);
  });
}

function getWorker() {
  if (!workerPromise) {
    workerPromise = (async () => {
      if (!window.Tesseract) await loadScript(VENDOR + "tesseract.min.js");
      return window.Tesseract.createWorker(["vie", "eng"], 1, {
        workerPath: new URL("ocr-worker.js", import.meta.url).href,
        workerBlobURL: false,
        corePath: VENDOR + "core/",
        langPath: VENDOR + "lang",
        logger: (m) => onLog && onLog(m),
      });
    })();
    workerPromise.catch(() => { workerPromise = null; });
  }
  return workerPromise;
}

async function toCanvas(file, maxSide, minSide) {
  const bmp = await createImageBitmap(file);
  const long = Math.max(bmp.width, bmp.height);
  let k = 1;
  if (maxSide && long > maxSide) k = maxSide / long;
  else if (minSide && long < minSide) k = Math.min(2, minSide / long);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close && bmp.close();
  return c;
}

const blobOf = (canvas, type, q) => new Promise((ok) => canvas.toBlob(ok, type, q));
const dataUrlOf = (blob) => new Promise((ok, fail) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = fail; r.readAsDataURL(blob); });

async function figureHtml(file, alt) {
  let blob = file, w, h;
  const c = await toCanvas(file, 1800);
  w = c.width; h = c.height;
  if (file.size > 1.5e6 || !/^image\/(png|jpeg|webp|gif)$/.test(file.type)) blob = await blobOf(c, "image/jpeg", 0.85);
  return '<figure><img src="' + (await dataUrlOf(blob)) + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '"></figure>\n';
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const BULLET = /^(?:[•·▪●○◦■□«»►‣✓*]\s*|[-–—+]\s+)(?=\S)/;
const NUMBERED = /^(\d{1,2}|[a-zđ]|[ivx]{1,4})[.)]\s+\S/i;
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
const pct = (a, q) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : 0; };
const overlap = (a, b) => {
  const v = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0), h = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
  return v > 0 && h > 0 ? v / Math.min(a.h, b.h) : 0;
};

/* Group words into text regions: split at wide empty columns (only where both sides hold
   real text lines, so a table is not torn apart) and at tall empty bands, like an XY-cut. */
function rowsOf(ws, wh) {
  const rows = [];
  for (const w of [...ws].sort((a, b) => (a.y0 + a.y1) - (b.y0 + b.y1))) {
    const yc = (w.y0 + w.y1) / 2;
    const r = rows.find((r) => Math.abs(r.yc - yc) < 0.5 * Math.max(wh, Math.min(r.h, w.y1 - w.y0)));
    if (r) { r.ws.push(w); r.h = Math.max(r.h, w.y1 - w.y0); } else rows.push({ yc, h: w.y1 - w.y0, ws: [w] });
  }
  return rows;
}
function gaps(ws, a0, a1, min) {
  const iv = ws.map((w) => [w[a0], w[a1]]).sort((p, q) => p[0] - q[0]);
  const out = [];
  let end = iv[0][1];
  for (const [s, e] of iv.slice(1)) { if (s - end >= min) out.push([end, s]); end = Math.max(end, e); }
  return out;
}
function regions(ws, wh, out) {
  if (!ws.length) return;
  const textRows = (part) => rowsOf(part, wh).filter((r) => r.ws.length >= 4).length;
  const cols = gaps(ws, "x0", "x1", 1.5 * wh).sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]));
  for (const [g0] of cols) {
    const L = ws.filter((w) => w.x1 <= g0), R = ws.filter((w) => w.x1 > g0);
    if (textRows(L) >= 2 && textRows(R) >= 2) { regions(L, wh, out); regions(R, wh, out); return; }
  }
  const bands = gaps(ws, "y0", "y1", 2 * wh);
  if (bands.length) {
    let rest = ws;
    for (const [, g1] of bands) { regions(rest.filter((w) => w.y1 < g1), wh, out); rest = rest.filter((w) => w.y1 >= g1); }
    regions(rest, wh, out);
    return;
  }
  out.push(ws);
}

/* Text regions of a first read, as rectangles, when the page has columns side by side;
   reading each column on its own then gives clean lines. Returns null for a single column. */
export function columnRects(blocks, imgW, imgH) {
  const all = [];
  for (const b of blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) for (const w of l.words || []) {
    const text = (w.text || "").trim();
    if (text && w.confidence >= 40) all.push({ text, x0: w.bbox.x0, x1: w.bbox.x1, y0: w.bbox.y0, y1: w.bbox.y1 });
  }
  if (all.length < 20) return null;
  const wh = median(all.filter((w) => w.text.length >= 3).map((w) => w.y1 - w.y0)) || 10;
  const regs = [];
  regions(all, wh, regs);
  const rects = regs.map((ws) => {
    const x0 = Math.min(...ws.map((w) => w.x0)), x1 = Math.max(...ws.map((w) => w.x1));
    const y0 = Math.min(...ws.map((w) => w.y0)), y1 = Math.max(...ws.map((w) => w.y1));
    const pad = Math.round(0.6 * wh);
    const left = Math.max(0, x0 - pad), top = Math.max(0, y0 - pad);
    return { left, top, width: Math.min(imgW, x1 + pad) - left, height: Math.min(imgH, y1 + pad) - top, words: ws.length };
  }).filter((r) => r.words >= 2);
  const sideBySide = rects.some((a) => rects.some((b) => a !== b && a.top < b.top + b.height && b.top < a.top + a.height));
  return sideBySide ? rects : null;
}

/* Rebuild lines and paragraphs from the words themselves: Tesseract can run a line across two
   columns. A paragraph starts at a gap, a change of letter size, a list mark or a short last line. */
export function ocrToHtml(blocks) {
  const all = [];
  for (const b of blocks || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) for (const w of l.words || []) {
    const text = (w.text || "").trim();
    const lineH = l.bbox.y1 - l.bbox.y0;
    const letters = (text.match(/[\p{L}\p{N}]/gu) || []).length;
    // a doubtful word inside a well-read line is kept (often a bullet glued to the first word)
    if (!text || (w.confidence < 45 && letters < 2) || (w.confidence < 25 && l.confidence < 75)) continue;
    all.push({ text, lineH, confidence: w.confidence, bbox: w.bbox, x0: w.bbox.x0, x1: w.bbox.x1, y0: w.bbox.y0, y1: w.bbox.y1 });
  }
  if (!all.length) return { html: "", conf: 0 };
  const wh = median(all.filter((w) => w.text.length >= 3).map((w) => w.y1 - w.y0)) || median(all.map((w) => w.y1 - w.y0)) || 10;
  const regs = [];
  regions(all, wh, regs);

  let lines = [];
  regs.forEach((ws, ri) => {
    for (const r of rowsOf(ws, wh).sort((a, b) => a.yc - b.yc)) {
      const words = r.ws.sort((a, b) => a.x0 - b.x0);
      const text = words.map((w) => w.text).join(" ");
      const x0 = Math.min(...words.map((w) => w.x0)), x1 = Math.max(...words.map((w) => w.x1));
      const y0 = Math.min(...words.map((w) => w.y0)), y1 = Math.max(...words.map((w) => w.y1));
      // letter size: the height of the line Tesseract read each word in (its own line boxes are
      // reliable for size even where they run across columns)
      lines.push({ text, words, conf: words.reduce((s, w) => s + w.confidence, 0) / words.length, n: words.length, block: ri, x0, x1, y0, y1, h: median(words.map((w) => w.lineH)) });
    }
  });
  // noise: stray marks, low confidence, or a ghost line read twice over a better one.
  // A lone letter at the start of a line (paragraph labels A, B, C…) is kept.
  lines = lines.filter((l) => {
    const letters = (l.text.match(/[\p{L}\p{N}]/gu) || []).length;
    if (l.n === 1 && /^[A-Za-z]$/.test(l.text) && l.conf >= 75) { l.label = true; l.text = l.text.toUpperCase(); return true; }
    if (letters < 2 || l.conf < 45 || (letters / l.text.length < 0.5 && l.conf < 80) || (l.n === 1 && l.conf < 70)) return false;
    return !lines.some((o) => o !== l && o.conf > l.conf + 10 && overlap(l, o) > 0.4);
  });
  if (!lines.length) return { html: "", conf: 0 };
  const long = lines.filter((l) => l.text.length > 30);
  const ref = long.length >= 2 ? long : lines;
  const body = median(ref.map((l) => l.h)) || 1;
  // left and right text edges per region
  const edges = regs.map((_, ri) => {
    const ls = lines.filter((l) => l.block === ri && l.text.length > 30);
    return ls.length >= 3 ? { left: pct(ls.map((l) => l.x0), 0.1), right: pct(ls.map((l) => l.x1), 0.9), body: median(ls.map((l) => l.h)) } : null;
  });
  const glob = { left: pct(ref.map((l) => l.x0), 0.1), right: pct(ref.map((l) => l.x1), 0.9), body };
  const edgeOf = (l) => edges[l.block] || glob;
  const left = glob.left, right = glob.right;

  // a line with wide gaps between its words is a table row
  for (const l of lines) {
    const cells = [];
    let last = null;
    for (const w of l.words) {
      const marker = cells.length === 1 && cells[0].length === 1 && /^(?:[•·▪●○◦■□«»►‣✓*+\-–—]|\d{1,2}[.)]|[a-z][.)])$/i.test(cells[0][0].text);
      if (!last || (w.x0 - last.x1 > 0.9 * Math.max(body, l.h) && !marker)) cells.push([]);
      cells[cells.length - 1].push(w);
      last = w;
    }
    l.cells = cells.length >= 3 ? cells : null;
  }
  // keep it a table row only next to another row (a single wide gap is just spacing)
  const rowOk = lines.map((l, i) => !!l.cells && [lines[i - 1], lines[i + 1]].some((o) => o && o.cells && o.block === l.block));
  lines.forEach((l, i) => { if (!rowOk[i]) l.cells = null; });

  // a change of letter size starts a paragraph only where a short line (a heading) is involved,
  // because italics and tall letters make the size of full lines wobble
  const isShort = (l) => l.x1 - l.x0 < 0.75 * (edgeOf(l).right - edgeOf(l).left);
  const sizeChange = (a, b) => {
    const d = Math.abs(a.h - b.h) / Math.min(a.h, b.h);
    return d > 0.5 || (d > 0.2 && (isShort(a) || isShort(b)));
  };
  const paras = [];
  let cur = null, prev = null;
  for (const l of lines) {
    const item = !l.cells && !l.label && (BULLET.test(l.text) || NUMBERED.test(l.text));
    if (l.cells || l.label) { cur = { lines: [l], row: !!l.cells, label: !!l.label }; paras.push(cur); prev = l; continue; }
    const brk = !cur || cur.row || cur.label || item || l.block !== prev.block || l.y0 < prev.y0 - 2 ||
      l.y0 - prev.y1 > 0.75 * body ||
      sizeChange(l, prev) ||
      (prev.x1 < edgeOf(prev).right - 3 * body && /[.!?:]$/.test(prev.text));
    if (brk) { cur = { lines: [], item }; paras.push(cur); }
    cur.lines.push(l);
    prev = l;
  }

  let html = "", list = null, conf = 0, words = 0, headings = 0;
  const close = () => { if (list) { html += "</" + list + ">\n"; list = null; } };
  for (let i = 0; i < paras.length; i++) {
    const it = paras[i];
    // a table needs at least two rows of three cells or more, one after the other
    if (it.row && paras[i + 1] && paras[i + 1].row && it.lines[0].cells.length >= 3 && paras[i + 1].lines[0].cells.length >= 3) {
      close();
      const rows = [];
      while (paras[i] && paras[i].row) { rows.push(paras[i].lines[0]); i++; }
      i--;
      // columns start where the row with the most cells starts its cells
      const widest = rows.reduce((a, r) => (r.cells.length > a.cells.length ? r : a));
      const starts = widest.cells.map((c) => c[0].bbox.x0);
      html += "<table>\n" + rows.map((r) => {
        conf += r.conf * r.n; words += r.n;
        const cols = starts.map(() => []);
        for (const c of r.cells) {
          let k = 0;
          while (k + 1 < starts.length && c[0].bbox.x0 >= starts[k + 1] - 0.6 * body) k++;
          for (const w of c) {
            while (k + 1 < starts.length && w.bbox.x0 >= starts[k + 1] - 0.3 * body) k++;
            cols[k].push(w.text);
          }
        }
        return "<tr>" + cols.map((c) => "<td>" + esc(c.join(" ")) + "</td>").join("") + "</tr>";
      }).join("\n") + "\n</table>\n";
      continue;
    }
    if (it.row) it.lines[0].text = it.lines[0].cells.map((c) => c.map((w) => w.text).join(" ")).join(" ");
    if (it.label) { close(); html += "<p><strong>" + esc(it.lines[0].text) + "</strong></p>\n"; continue; }
    let text = "";
    for (const l of it.lines) {
      conf += l.conf * l.n; words += l.n;
      if (!text) text = l.text;
      else if (/\p{L}-$/u.test(text) && /^\p{Ll}/u.test(l.text)) text = text.slice(0, -1) + l.text;
      else text += " " + l.text;
    }
    const h = median(it.lines.map((l) => l.h));
    const pb = edgeOf(it.lines[0]).body;
    const width = Math.max(...it.lines.map((l) => l.x1)) - Math.min(...it.lines.map((l) => l.x0));
    const isHeading = !it.item && it.lines.length <= 2 && text.length < 120 && !/[.,;:]$/.test(text) && /^[\p{Lu}\d]/u.test(text) && (
      h >= 1.25 * pb ||
      (it.lines.length === 1 && h >= 1.08 * pb && width < 0.6 * (edgeOf(it.lines[0]).right - edgeOf(it.lines[0]).left)) ||
      (text.length < 70 && text === text.toUpperCase() && /\p{Lu}{3}/u.test(text)));
    if (isHeading) {
      close();
      const lvl = h >= 1.4 * pb ? (headings === 0 ? 1 : 2) : h >= 1.2 * pb ? 2 : 3;
      headings++;
      html += "<h" + lvl + ">" + esc(text) + "</h" + lvl + ">\n";
    } else if (it.item) {
      const num = !BULLET.test(text);
      const tag = num ? "ol" : "ul";
      if (list !== tag) { close(); list = tag; html += "<" + tag + ">\n"; }
      html += "<li>" + esc(text.replace(num ? /^\S+\s+/ : BULLET, "")) + "</li>\n";
    } else {
      close();
      html += "<p>" + esc(text) + "</p>\n";
    }
  }
  close();
  return { html, conf: words ? conf / words : 0 };
}

/**
 * files: image Files. opts: { mode: "ocr" | "embed", keepImage: bool }.
 * report(text, fraction) shows progress. Returns { html, notes }.
 */
export async function imagesToHtml(files, opts, report) {
  const notes = [];
  let html = "";
  if (opts.mode === "embed") {
    for (let i = 0; i < files.length; i++) {
      report("Đang chèn ảnh " + (i + 1) + "/" + files.length + "…", i / files.length);
      html += await figureHtml(files[i], files[i].name.replace(/\.[^.]+$/, ""));
    }
    notes.push(files.length > 1 ? "Đã chèn " + files.length + " ảnh, không đọc chữ." : "Đã chèn ảnh, không đọc chữ.");
    return { html, notes };
  }
  let idx = 0, second = false;
  onLog = (m) => {
    const p = typeof m.progress === "number" ? m.progress : null;
    if (m.status === "recognizing text") report((second ? "Ảnh có nhiều cột, đang đọc lại từng cột" : "Đang đọc chữ") + (files.length > 1 ? " ảnh " + (idx + 1) + "/" + files.length : "") + "…", (idx + (second ? 0.5 + 0.5 * (p || 0) : 0.5 * (p || 0))) / files.length);
    else if (/core/.test(m.status)) report("Đang tải bộ đọc chữ (lần đầu khoảng 8 MB)…", null);
    else if (/traineddata/.test(m.status)) report("Đang tải dữ liệu tiếng Việt và tiếng Anh…", p);
    else if (/initializ/.test(m.status)) report("Đang khởi động bộ đọc chữ…", null);
  };
  report("Đang tải bộ đọc chữ…", null);
  const worker = await getWorker();
  let confSum = 0, low = 0;
  try {
    for (idx = 0; idx < files.length; idx++) {
      const f = files[idx];
      report("Đang đọc chữ" + (files.length > 1 ? " ảnh " + (idx + 1) + "/" + files.length : "") + "…", idx / files.length);
      const canvas = await toCanvas(f, 4000, 1400);
      const png = await blobOf(canvas, "image/png");
      const { data } = await worker.recognize(png, {}, { blocks: true });
      let blocks = data.blocks;
      const rects = columnRects(blocks, canvas.width, canvas.height);
      if (rects) {
        // columns side by side: read each one on its own so lines don't run across
        second = true;
        blocks = [];
        for (const rect of rects) {
          const { left, top, width, height } = rect;
          const part = await worker.recognize(png, { rectangle: { left, top, width, height } }, { blocks: true });
          blocks.push(...(part.data.blocks || []));
        }
      }
      second = false;
      const r = ocrToHtml(blocks);
      if (opts.keepImage) html += await figureHtml(f, "Ảnh gốc: " + f.name);
      html += r.html;
      confSum += r.conf;
      if (r.html && r.conf < 65) low++;
      if (!r.html) notes.push("Không tìm thấy chữ trong ảnh " + f.name + (opts.keepImage ? "." : ", nên đã chèn ảnh này."));
      if (!r.html && !opts.keepImage) html += await figureHtml(f, f.name);
    }
  } finally { onLog = null; }
  notes.push("Chữ được đọc từ ảnh nên có thể sai dấu hoặc sai chữ ở chỗ mờ. Nên đọc lại và dùng “Sửa trực tiếp” để sửa.");
  if (low) notes.push((files.length > 1 ? low + " ảnh" : "Ảnh") + " khá mờ hoặc nghiêng, chữ đọc được có thể sai nhiều. Ảnh chụp thẳng, rõ nét sẽ cho kết quả tốt hơn.");
  return { html, notes, conf: confSum / files.length };
}
