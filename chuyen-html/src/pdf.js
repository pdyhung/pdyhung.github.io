/* PDF → HTML with pdf.js. Two modes:
 *  - "text": rebuild readable text (paragraphs, headings, bullet lists, simple tables) and cut out pictures;
 *  - "pages": each page as one picture (keeps the exact layout, good for scans and drawings). */

let pdfjs;
async function loadPdfjs() {
  if (!pdfjs) {
    pdfjs = await import(new URL("../vendor/pdfjs/pdf.min.js", import.meta.url).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("../vendor/pdfjs/pdf.worker.min.js", import.meta.url).href;
  }
  return pdfjs;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const median = (a) => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };
const BULLET = /^[•●○◦▪■□►▶➢➤✓✔·\uF0B7\uF0A7\uF0D8\uF076]\s*|^[-–—*]\s+/;
const CAPTION = /^(Hình|Hinh|Figure|Fig\.|Bảng|Bang|Table|Ảnh|Biểu đồ|Sơ đồ)\s*[0-9IVX]/i;
const SENT_END = /[.!?:;…"”)\]]$/;
const NUMBERED = /^(\d{1,2}|[a-zđ]|[ivx]{1,4})[.)]\s+\S/i;

export async function openPdf(buf) {
  const lib = await loadPdfjs();
  const doc = await lib.getDocument({
    data: new Uint8Array(buf),
    wasmUrl: new URL("../vendor/pdfjs/wasm/", import.meta.url).href,
    standardFontDataUrl: new URL("../vendor/pdfjs/standard_fonts/", import.meta.url).href,
    isEvalSupported: false,
  }).promise;
  let title = "";
  try { title = ((await doc.getMetadata()).info || {}).Title || ""; } catch {}
  return { doc, title: String(title).trim() };
}

async function renderPage(page, scale) {
  const vp = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(vp.width);
  canvas.height = Math.ceil(vp.height);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, canvas, viewport: vp }).promise;
  return canvas;
}

export async function pdfPagesToHtml(doc, report) {
  let html = "";
  for (let i = 1; i <= doc.numPages; i++) {
    report("Đang vẽ trang " + i + "/" + doc.numPages + "…", i / doc.numPages);
    const page = await doc.getPage(i);
    const canvas = await renderPage(page, 1.6);
    html += '<figure class="pdf-page" id="trang-' + i + '"><img src="' + canvas.toDataURL("image/jpeg", 0.85) + '" alt="Trang ' + i + '" width="' + canvas.width + '" height="' + canvas.height + '"><figcaption>Trang ' + i + "</figcaption></figure>\n";
    canvas.width = canvas.height = 0;
    page.cleanup();
  }
  return html;
}

/* ---------- text mode ---------- */

function imageBoxes(lib, ops, vp) {
  const O = lib.OPS;
  let ctm = [1, 0, 0, 1, 0, 0];
  const stack = [];
  const boxes = [];
  for (let k = 0; k < ops.fnArray.length; k++) {
    const fn = ops.fnArray[k], a = ops.argsArray[k];
    if (fn === O.save) stack.push(ctm);
    else if (fn === O.restore) ctm = stack.pop() || ctm;
    else if (fn === O.transform) ctm = mul(ctm, a);
    else if (fn === O.paintFormXObjectBegin) { stack.push(ctm); if (Array.isArray(a[0]) || (a[0] && a[0].length === 6)) ctm = mul(ctm, a[0]); }
    else if (fn === O.paintFormXObjectEnd) ctm = stack.pop() || ctm;
    else if (fn === O.paintImageXObject || fn === O.paintInlineImageXObject) {
      const m = mul(vp.transform, ctm);
      const pts = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      boxes.push({ x0: Math.max(0, Math.min(...xs)), y0: Math.max(0, Math.min(...ys)), x1: Math.min(vp.width, Math.max(...xs)), y1: Math.min(vp.height, Math.max(...ys)) });
    }
  }
  // drop specks, merge pieces that touch (tiled images)
  const area = vp.width * vp.height;
  let list = boxes.filter((b) => b.x1 - b.x0 >= 30 && b.y1 - b.y0 >= 24 && (b.x1 - b.x0) * (b.y1 - b.y0) >= area * 0.01);
  for (let changed = true; changed; ) {
    changed = false;
    outer: for (let i = 0; i < list.length; i++)
      for (let j = i + 1; j < list.length; j++) {
        const p = list[i], q = list[j];
        if (p.x0 <= q.x1 + 4 && q.x0 <= p.x1 + 4 && p.y0 <= q.y1 + 4 && q.y0 <= p.y1 + 4) {
          list[i] = { x0: Math.min(p.x0, q.x0), y0: Math.min(p.y0, q.y0), x1: Math.max(p.x1, q.x1), y1: Math.max(p.y1, q.y1) };
          list.splice(j, 1);
          changed = true;
          break outer;
        }
      }
  }
  return list;
}

function fontInfo(page, styles, name) {
  let real = "";
  try { if (page.commonObjs.has(name)) real = page.commonObjs.get(name).name || ""; } catch {}
  const fam = (styles[name] && styles[name].fontFamily) || "";
  const s = real + " " + fam;
  return { bold: /bold|black|heavy|semibold|demi|,b\b/i.test(s), italic: /italic|oblique|,i\b/i.test(s) };
}

/** One page → list of segments (pieces of a line separated by wide gaps). */
function pageLines(lib, page, tc, vp, figures) {
  // Work letter by letter: some PDFs draw accented letters as separate pieces on top of the word,
  // so the order in the file is not the reading order.
  const chars = [];
  const fonts = {};
  let seq = 0;
  for (const it of tc.items) {
    if (!it.str) continue;
    const str = it.str.replace(/[\u0000-\u001f\u007f]/g, "");
    if (!str.trim()) continue;
    const t = mul(vp.transform, it.transform);
    if (Math.abs(t[1]) > Math.abs(t[0]) * 0.15) continue; // rotated text (labels in drawings)
    const size = Math.hypot(t[2], t[3]) || it.height || 10;
    const x = t[4], y = t[5];
    const w = Math.max(it.width * vp.scale, size * 0.2);
    if (figures.some((f) => x + w / 2 >= f.x0 && x + w / 2 <= f.x1 && y - size / 2 >= f.y0 && y - size / 2 <= f.y1)) continue;
    fonts[it.fontName] ??= fontInfo(page, tc.styles, it.fontName);
    const { bold, italic } = fonts[it.fontName];
    chars.itemNo = (chars.itemNo || 0) + 1;
    const cps = [...str];
    const cw = w / cps.length;
    cps.forEach((c, i) => {
      if (/\s/.test(c)) return;
      const mark = /\p{M}/u.test(c);
      chars.push({ c, x: x + i * cw + (mark ? -0.001 : 0), w: mark ? 0 : cw, y, size, bold, italic, seq: seq++, mark, item: chars.itemNo });
    });
  }
  chars.sort((a, b) => a.y - b.y || a.seq - b.seq);
  const rows = [];
  for (const ch of chars) {
    const r = rows[rows.length - 1];
    if (r && Math.abs(ch.y - r.y) < 0.45 * Math.max(ch.size, r.size)) { r.chars.push(ch); r.size = Math.max(r.size, ch.size); }
    else rows.push({ y: ch.y, size: ch.size, chars: [ch] });
  }
  const out = [];
  for (const r of rows) {
    r.chars.sort((a, b) => a.x - b.x || a.seq - b.seq);
    // baseline and size of the row = those of most letters
    const cnt = {};
    for (const ch of r.chars) { const k = Math.round(ch.size * 2) / 2 + "|" + Math.round(ch.y); cnt[k] = (cnt[k] || 0) + 1; }
    const [mainSize, mainY] = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0].split("|").map(Number);
    for (const ch of r.chars) {
      if (ch.size < mainSize * 0.85 && ch.y < mainY - mainSize * 0.15) ch.pos = "sup";
      else if (ch.size < mainSize * 0.85 && ch.y > mainY + mainSize * 0.08) ch.pos = "sub";
    }
    const segs = [], fine = [];
    let seg = null, fseg = null, prev = null;
    for (const ch of r.chars) {
      if (prev && ch.c === prev.c && Math.abs(ch.x - prev.x) < Math.max(0.5, prev.w * 0.3)) continue; // letter drawn twice (fake bold)
      if (ch.mark && seg) { seg.parts.push({ str: ch.c, bold: prev ? prev.bold : ch.bold }); continue; }
      const gap = prev ? ch.x - (prev.x + prev.w) : 0;
      const sz = Math.max(ch.size, prev ? prev.size : 0);
      const newSeg = !seg || gap > 2.5 * sz, newFine = !fseg || gap > 1.0 * sz || (gap > 0.5 * sz && ch.item !== prev.item);
      for (const [list, isNew, key] of [[segs, newSeg, "seg"], [fine, newFine, "fseg"]]) {
        let g = key === "seg" ? seg : fseg;
        if (isNew) { g = { parts: [], x0: ch.x, x1: ch.x + ch.w, y: r.y, sizes: {} }; list.push(g); }
        else if (gap > 0.17 * sz) g.parts.push({ str: " ", bold: ch.bold && prev.bold, space: true });
        g.parts.push({ str: ch.c, bold: ch.bold, italic: ch.italic, pos: ch.pos });
        if (!ch.pos) { const k = Math.round(ch.size * 2) / 2; g.sizes[k] = (g.sizes[k] || 0) + 1; }
        g.x1 = Math.max(g.x1, ch.x + ch.w);
        if (key === "seg") seg = g; else fseg = g;
      }
      prev = ch;
    }
    for (const s of [...segs, ...fine]) {
      const letters = s.parts.filter((p) => !p.space);
      const bold = letters.filter((p) => p.bold).length, ital = letters.filter((p) => p.italic).length;
      s.size = Number((Object.entries(s.sizes).sort((a, b) => b[1] - a[1])[0] || [mainSize])[0]);
      s.text = s.parts.map((p) => p.str).join("").normalize("NFC").trim();
      s.bold = bold > letters.length * 0.7;
      s.italic = ital > letters.length * 0.7;
      let h = "", inB = false, inP = "";
      for (const p of s.parts) {
        const b = !s.bold && p.bold && !p.space;
        if ((p.pos || "") !== inP && inP) { h += "</" + inP + ">"; inP = ""; }
        if (b && !inB) { h += "<strong>"; inB = true; }
        else if (!b && inB && !p.space) { h += "</strong>"; inB = false; }
        if (p.pos && p.pos !== inP) { h += "<" + p.pos + ">"; inP = p.pos; }
        h += esc(p.str);
      }
      if (inP) h += "</" + inP + ">";
      if (inB) h += "</strong>";
      s.html = h.normalize("NFC").replace(/(\s+)<\/strong>/g, "</strong>$1").trim();
    }
    out.push({ y: r.y, segs: segs.filter((s) => s.text), fine: fine.filter((s) => s.text) });
  }
  return out.filter((r) => r.segs.length);
}

function layoutRows(rows, W) {
  // Rows with several far-apart pieces: a table, or two text columns.
  const seq = [];
  for (let i = 0; i < rows.length; ) {
    if (rows[i].segs.length < 2) { seq.push({ type: "line", ...rows[i].segs[0] }); i++; continue; }
    let j = i;
    while (j < rows.length && rows[j].segs.length >= 2) j++;
    const group = rows.slice(i, j);
    const segs = group.flatMap((r) => r.segs);
    const avgW = segs.reduce((s, x) => s + (x.x1 - x.x0), 0) / segs.length;
    const twoCols = group.length >= 4 && group.every((r) => r.segs.length === 2) && avgW > W * 0.3;
    if (twoCols) {
      for (const r of group) seq.push({ type: "line", ...r.segs[0] });
      for (const r of group) seq.push({ type: "line", ...r.segs[1] });
    } else if (group.length >= 2 || segs.length >= 3) {
      const pieces = group.flatMap((r) => r.fine).sort((a, b) => a.x0 - b.x0);
      const cols = [];
      for (const pc of pieces) {
        const c = cols[cols.length - 1];
        if (c && pc.x0 < c.x1 - 1) c.x1 = Math.max(c.x1, pc.x1); else cols.push({ x0: pc.x0, x1: pc.x1 });
      }
      const table = group.map((r) => {
        const cells = cols.map(() => []);
        for (const pc of r.fine) {
          let best = 0, bestOv = -Infinity;
          cols.forEach((c, k) => { const ov = Math.min(c.x1, pc.x1) - Math.max(c.x0, pc.x0); if (ov > bestOv) { bestOv = ov; best = k; } });
          cells[best].push(pc);
        }
        return cells.map((c) => ({ html: c.map((s) => s.html).join(" "), bold: c.length > 0 && c.every((s) => s.bold) }));
      });
      seq.push({ type: "table", y: group[0].y, rows: table });
    } else for (const s of rows[i].segs) seq.push({ type: "line", ...s });
    i = j;
  }
  return seq;
}

export async function pdfTextToHtml(doc, opts, report) {
  const lib = await loadPdfjs();
  const pages = [];
  let totalChars = 0;
  for (let i = 1; i <= doc.numPages; i++) {
    report("Đang đọc trang " + i + "/" + doc.numPages + "…", i / doc.numPages);
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    const ops = await page.getOperatorList();
    const tc = await page.getTextContent();
    const chars = tc.items.reduce((s, it) => s + (it.str ? it.str.trim().length : 0), 0);
    totalChars += chars;
    let figs = opts.images ? imageBoxes(lib, ops, vp) : [];
    // a picture filling the page under a text layer is a scanned page with OCR text: keep the text
    figs = figs.filter((f) => !((f.x1 - f.x0) * (f.y1 - f.y0) > vp.width * vp.height * 0.8 && chars > 150));
    if (figs.length) {
      const S = 2;
      const canvas = await renderPage(page, S);
      for (const f of figs) {
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round((f.x1 - f.x0) * S));
        c.height = Math.max(1, Math.round((f.y1 - f.y0) * S));
        c.getContext("2d").drawImage(canvas, f.x0 * S, f.y0 * S, c.width, c.height, 0, 0, c.width, c.height);
        f.src = c.toDataURL("image/jpeg", 0.88);
        f.w = c.width; f.h = c.height;
      }
      canvas.width = canvas.height = 0;
    }
    const rows = pageLines(lib, page, tc, vp, figs);
    const seq = layoutRows(rows, vp.width);
    for (const f of figs) seq.push({ type: "figure", y: f.y0, ...f });
    seq.sort((a, b) => a.y - b.y);
    pages.push({ n: i, W: vp.width, H: vp.height, seq });
    page.cleanup();
  }
  if (totalChars < 25 * doc.numPages) return { scanned: true };

  // header / footer lines repeated on many pages, and page numbers
  const n = pages.length;
  const key = (t) => t.toLowerCase().replace(/\d+/g, "#").replace(/\s+/g, " ").trim();
  const count = {};
  for (const p of pages) {
    const seen = new Set();
    for (const s of p.seq) if (s.type === "line" && (s.y < p.H * 0.09 || s.y > p.H * 0.91)) seen.add(key(s.text));
    for (const k of seen) count[k] = (count[k] || 0) + 1;
  }
  for (const p of pages)
    p.seq = p.seq.filter((s) => {
      if (s.type !== "line" || !(s.y < p.H * 0.09 || s.y > p.H * 0.91)) return true;
      if (/^(trang|page|tr\.)?\s*[-–]?\s*\d+\s*[-–]?(\s*(\/|of|trên|\|)\s*\d+)?$/i.test(s.text)) return false;
      return !(n >= 3 && count[key(s.text)] >= Math.max(2, Math.ceil(n * 0.4)));
    });

  // body text size and heading sizes
  const bySize = {};
  for (const p of pages) for (const s of p.seq) if (s.type === "line") bySize[s.size] = (bySize[s.size] || 0) + s.text.length;
  const body = Number(Object.entries(bySize).sort((a, b) => b[1] - a[1])[0]?.[0] || 10);
  const big = Object.keys(bySize).map(Number).filter((s) => s >= body * 1.15).sort((a, b) => b - a);
  const sizeLevel = (s) => { const i = big.findIndex((b) => Math.abs(b - s) < 0.3); return i < 0 ? 0 : Math.min(i + 1, 3); };
  const boldBase = Math.min(Math.max(2, Math.min(big.length, 3) + 1), 4);

  // typical distance between lines of one paragraph
  const gaps = [];
  for (const p of pages)
    for (let k = 1; k < p.seq.length; k++) {
      const a = p.seq[k - 1], b = p.seq[k];
      if (a.type === "line" && b.type === "line" && a.size === body && b.size === body && b.y > a.y) gaps.push(b.y - a.y);
    }
  const lineGap = median(gaps.filter((g) => g < body * 3)) || body * 1.3;
  const edges = pages.flatMap((p) => p.seq.filter((s) => s.type === "line" && s.size === body).map((s) => s.x1)).sort((a, b) => a - b);
  const edge = edges.length ? edges[Math.floor(edges.length * 0.95)] : 0;
  const right = {};
  for (const p of pages) right[p.n] = edge || Math.max(0, ...p.seq.filter((s) => s.type === "line").map((s) => s.x1));

  const blocks = [];
  let cur = null;
  const close = () => {
    if (!cur) return;
    if (cur.kind === "hb") {
      const t = cur.text;
      if (t.length > 160 || /[:,;]$/.test(t)) { cur.kind = "p"; cur.html = "<strong>" + cur.html + "</strong>"; }
      else {
        const num = /^((?:\d+\.)*\d+)\.?\s+\S/.exec(t);
        let lvl = boldBase;
        if (num) lvl = boldBase + num[1].split(".").length - 1;
        else if (/^(CHƯƠNG|CHUONG|PHẦN|PHAN|CHAPTER|PART)\b/i.test(t)) lvl = Math.max(1, boldBase - 1);
        cur.kind = "h"; cur.level = Math.min(Math.max(lvl, 1), 4);
      }
    }
    blocks.push(cur);
    cur = null;
  };
  for (const p of pages) {
    for (const s of p.seq) {
      if (s.type !== "line") { close(); blocks.push(s); continue; }
      const lvl = s.text.length <= 160 ? sizeLevel(s.size) : 0;
      let kind = lvl ? "h" : BULLET.test(s.text) ? "li" : s.bold && Math.abs(s.size - body) <= body * 0.15 ? "hb" : "p";
      const last = cur && cur.last;
      const samePage = last && last.page === p.n;
      const gap = samePage ? s.y - last.y : Infinity;
      const near = samePage ? gap > 0 && gap < Math.max(lineGap * 1.35, last.size * 1.1) : false;
      let cont = false;
      if (cur) {
        if (kind === "h" && cur.kind === "h" && cur.level === lvl) cont = near;
        else if (kind === "hb" && cur.kind === "hb") cont = near;
        else if (kind === "p" && (cur.kind === "p" || cur.kind === "li" || cur.kind === "hb")) {
          const shortEnd = last.x1 < right[last.page] - 2.5 * body && SENT_END.test(last.text);
          const indent = (s.x0 > last.x0 + 1.2 * s.size || NUMBERED.test(s.text)) && cur.kind !== "li";
          if (cur.kind === "li") cont = near && s.x0 > cur.x0 + 0.3 * s.size;
          else if (cur.kind === "hb") cont = near && last.x1 > right[last.page] - 2.5 * body; // bold start of a paragraph
          else if (samePage) cont = near && !shortEnd && !indent && Math.abs(s.size - last.size) < 1;
          else cont = !SENT_END.test(last.text) && /^[a-zà-ỹ(]/.test(s.text) && Math.abs(s.size - last.size) < 1; // runs on to the next page
          if (cont && cur.kind === "hb") { cur.kind = "p"; cur.html = "<strong>" + cur.html + "</strong>"; }
        }
      }
      if (cont) {
        const joinHy = /[a-zà-ỹ]-$/i.test(cur.text) && /^[a-zà-ỹ]/.test(s.text);
        cur.text = joinHy ? cur.text.slice(0, -1) + s.text : cur.text + " " + s.text;
        cur.html = joinHy ? cur.html.replace(/-(<\/strong>)?$/, "$1") + s.html : cur.html + " " + s.html;
        cur.last = { ...s, page: p.n };
        continue;
      }
      close();
      let html = s.html, text = s.text;
      if (kind === "li") { html = html.replace(/^(<strong>)?\s*[^\s<]\s*/, "$1"); text = text.replace(BULLET, ""); }
      cur = { kind, level: lvl, text, html, x0: s.x0, last: { ...s, page: p.n } };
    }
    close();
  }

  // to HTML
  let html = "";
  let inList = false;
  for (const b of blocks) {
    if (b.kind === "li") { if (!inList) { html += "<ul>\n"; inList = true; } html += "<li>" + b.html + "</li>\n"; continue; }
    if (inList) { html += "</ul>\n"; inList = false; }
    if (b.type === "figure") html += '<figure><img src="' + b.src + '" alt="Hình trong tài liệu" width="' + b.w + '" height="' + b.h + '"></figure>\n';
    else if (b.type === "table") {
      const width = Math.max(...b.rows.map((r) => r.length));
      html += "<table>\n" + b.rows.map((r, k) => {
        const head = k === 0 && r.every((c) => c.bold || !c.html);
        const tag = head ? "th" : "td";
        let cells = r.map((c) => "<" + tag + ">" + c.html + "</" + tag + ">").join("");
        for (let x = r.length; x < width; x++) cells += "<" + tag + "></" + tag + ">";
        return "<tr>" + cells + "</tr>";
      }).join("\n") + "\n</table>\n";
    } else if (b.kind === "h") html += "<h" + b.level + ">" + b.html.replace(/<\/?strong>/g, "") + "</h" + b.level + ">\n";
    else html += (CAPTION.test(b.text) && b.text.length < 200 ? '<p class="caption">' : "<p>") + b.html + "</p>\n";
  }
  if (inList) html += "</ul>\n";
  return { html: finishPdfHtml(html) };
}

/* Footnote lines ("¹ text" at a page foot) go to the end; runs of "1. … 2. …" become a list. */
function finishPdfHtml(html) {
  const notes = [];
  html = html.replace(/<p>(<sup>\d{1,3}<\/sup>[\s\S]*?)<\/p>\n/g, (m, body) => { notes.push(body); return ""; });
  html = html.replace(/(?:<p>\d{1,2}[.)]\s[\s\S]*?<\/p>\n){2,}/g, (run) => {
    const items = [...run.matchAll(/<p>(\d{1,2})[.)]\s([\s\S]*?)<\/p>\n/g)];
    if (items.some((it, k) => +it[1] !== +items[0][1] + k)) return run;
    const start = +items[0][1];
    return "<ol" + (start !== 1 ? ' start="' + start + '"' : "") + ">\n" + items.map((it) => "<li>" + it[2] + "</li>").join("\n") + "\n</ol>\n";
  });
  if (notes.length) html += '<hr>\n<ol class="footnotes">\n' + notes.map((n) => "<li><p>" + n + "</p></li>").join("\n") + "\n</ol>\n";
  return html;
}
