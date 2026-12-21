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

/* Tesseract's own paragraphs are too coarse, so rebuild them from the lines:
   a new paragraph starts at a gap, a change of letter size, a list mark or a short last line. */
export function ocrToHtml(blocks) {
  let lines = [];
  (blocks || []).forEach((b, bi) => (b.paragraphs || []).forEach((p) => (p.lines || []).forEach((l) => {
    const words = (l.words || []).filter((w) => w.text && w.text.trim());
    const text = words.map((w) => w.text).join(" ").replace(/\s+/g, " ").trim();
    if (!text) return;
    const { x0, x1, y0, y1 } = l.bbox;
    lines.push({ text, words, conf: words.reduce((s, w) => s + w.confidence, 0) / words.length, n: words.length, block: bi, x0, x1, y0, y1, h: y1 - y0 });
  })));
  // noise: stray marks, low confidence, or a ghost line read twice over a better one
  lines = lines.filter((l) => {
    const letters = (l.text.match(/[\p{L}\p{N}]/gu) || []).length;
    if (letters < 2 || l.conf < 45 || (letters / l.text.length < 0.5 && l.conf < 80)) return false;
    return !lines.some((o) => o !== l && o.conf > l.conf + 10 && overlap(l, o) > 0.4);
  });
  if (!lines.length) return { html: "", conf: 0 };
  const long = lines.filter((l) => l.text.length > 30);
  const ref = long.length >= 2 ? long : lines;
  const body = median(ref.map((l) => l.h)) || 1;
  const left = pct(ref.map((l) => l.x0), 0.1), right = pct(ref.map((l) => l.x1), 0.9);

  // a line with wide gaps between its words is a table row
  for (const l of lines) {
    const cells = [];
    let last = null;
    for (const w of l.words) {
      const marker = cells.length === 1 && cells[0].length === 1 && /^(?:[•·▪●○◦■□«»►‣✓*+\-–—]|\d{1,2}[.)]|[a-z][.)])$/i.test(cells[0][0].text);
      if (!last || (w.bbox.x0 - last.bbox.x1 > 0.9 * body && !marker)) cells.push([]);
      cells[cells.length - 1].push(w);
      last = w;
    }
    l.cells = cells.length >= 2 ? cells : null;
  }

  const paras = [];
  let cur = null, prev = null;
  for (const l of lines) {
    const item = !l.cells && (BULLET.test(l.text) || NUMBERED.test(l.text));
    if (l.cells) { cur = { lines: [l], row: true }; paras.push(cur); prev = l; continue; }
    const brk = !cur || cur.row || item || l.block !== prev.block || l.y0 < prev.y0 - 2 ||
      l.y0 - prev.y1 > 0.75 * body ||
      Math.abs(l.h - prev.h) > 0.22 * Math.min(l.h, prev.h) ||
      (prev.x1 < right - 3 * body && /[.!?:]$/.test(prev.text));
    if (brk) { cur = { lines: [], item }; paras.push(cur); }
    cur.lines.push(l);
    prev = l;
  }

  let html = "", list = null, conf = 0, words = 0, headings = 0;
  const close = () => { if (list) { html += "</" + list + ">\n"; list = null; } };
  for (let i = 0; i < paras.length; i++) {
    const it = paras[i];
    if (it.row && paras[i + 1] && paras[i + 1].row) {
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
    let text = "";
    for (const l of it.lines) {
      conf += l.conf * l.n; words += l.n;
      if (!text) text = l.text;
      else if (/\p{L}-$/u.test(text) && /^\p{Ll}/u.test(l.text)) text = text.slice(0, -1) + l.text;
      else text += " " + l.text;
    }
    const h = median(it.lines.map((l) => l.h));
    const width = Math.max(...it.lines.map((l) => l.x1)) - Math.min(...it.lines.map((l) => l.x0));
    const isHeading = !it.item && it.lines.length <= 2 && text.length < 120 && !/[.,;:]$/.test(text) && /^[\p{Lu}\d]/u.test(text) && (
      h >= 1.25 * body ||
      (it.lines.length === 1 && h >= 1.08 * body && width < 0.6 * (right - left)) ||
      (text.length < 70 && text === text.toUpperCase() && /\p{Lu}{3}/u.test(text)));
    if (isHeading) {
      close();
      const lvl = h >= 1.4 * body ? (headings === 0 ? 1 : 2) : h >= 1.2 * body ? 2 : 3;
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
  let idx = 0;
  onLog = (m) => {
    const p = typeof m.progress === "number" ? m.progress : null;
    if (m.status === "recognizing text") report("Đang đọc chữ" + (files.length > 1 ? " ảnh " + (idx + 1) + "/" + files.length : "") + "…", (idx + (p || 0)) / files.length);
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
      const { data } = await worker.recognize(await blobOf(canvas, "image/png"), {}, { blocks: true, text: true });
      const r = ocrToHtml(data.blocks);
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
