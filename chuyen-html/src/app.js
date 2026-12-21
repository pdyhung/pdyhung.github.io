/* ChuyenHTML — Word / PDF / text → readable HTML, all in the browser. */
import { READ_CSS, tidy, tocHtml, standalonePage, fragment } from "./export.js";
import { IMAGE_EXT } from "./ocr.js";

const $ = (id) => document.getElementById(id);
document.getElementById("read-css").textContent = READ_CSS;

const state = { name: "", html: "", toc: [], words: 0, editing: false };
const inClaude = !!(window.claude && window.claude.use);
let downloads; // undefined: still asking, null: not available
if (inClaude) {
  $("btn-print").hidden = true;
  setSaveButtons(false);
  window.claude.use("downloads").then((d) => { downloads = d; setSaveButtons(!!d); }, () => { downloads = null; setSaveButtons(false); });
}
function setSaveButtons(ok) {
  for (const id of ["btn-save", "btn-save-frag"]) {
    $(id).disabled = !ok;
    $(id).title = ok ? "" : inClaude && downloads === null ? "Bản xem thử này không tải file được, hãy dùng Sao chép HTML" : "";
  }
}

let toastTimer;
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 3500);
}

function banner(text, frac, error) {
  $("banner").hidden = !text;
  $("banner").classList.toggle("error", !!error);
  $("banner-text").textContent = text || "";
  const p = $("banner-progress");
  p.hidden = !!error || frac === false;
  if (frac == null) p.removeAttribute("value"); else if (frac !== false) p.value = frac;
}

/* ---------- open a file ---------- */

const drop = $("drop"), input = $("file");
drop.addEventListener("click", () => input.click());
drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
input.addEventListener("change", () => { const fs = [...input.files]; input.value = ""; openFiles(fs); });
for (const ev of ["dragenter", "dragover"]) drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); });
drop.addEventListener("dragleave", () => drop.classList.remove("over"));
drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("over"); openFiles(e.dataTransfer ? [...e.dataTransfer.files] : []); });
// dropping anywhere on the page also works
document.addEventListener("dragover", (e) => e.preventDefault());
document.addEventListener("drop", (e) => { if (e.target.closest && e.target.closest("#drop")) return; e.preventDefault(); openFiles(e.dataTransfer ? [...e.dataTransfer.files] : []); });
// pasting a picture (Ctrl+V, e.g. a screenshot) reads it too
document.addEventListener("paste", (e) => {
  if (e.target.closest && e.target.closest("input, textarea, [contenteditable=true]")) return;
  const imgs = [...((e.clipboardData && e.clipboardData.files) || [])].filter((f) => /^image\//.test(f.type));
  if (!imgs.length) return;
  e.preventDefault();
  openImages(imgs.map((f) => new File([f], "anh-dan-" + String(++pasteNo).padStart(2, "0") + "." + (f.type.split("/")[1] || "png").replace("jpeg", "jpg"), { type: f.type })));
});

const extOf = (f) => (/\.([a-z0-9]+)$/i.exec(f.name) || [])[1]?.toLowerCase() || "";
const isImage = (f) => IMAGE_EXT.includes(extOf(f)) || /^image\/(png|jpeg|webp|gif|bmp)$/.test(f.type);
function openFiles(list) {
  if (!list.length) return;
  const imgs = list.filter(isImage);
  if (imgs.length) {
    if (imgs.length < list.length) toast("Chỉ thêm các file ảnh. Word, PDF hãy mở riêng từng file.");
    return openImages(imgs);
  }
  if (list.length > 1) toast("Chỉ mở file đầu tiên. Chọn nhiều file cùng lúc chỉ dùng được cho ảnh.");
  openFile(list[0]);
}

/* ---------- image tray: add pictures one by one, order them, then convert together ---------- */

const tray = [];          // { id, file, url }
const ocrCache = new Map(); // id + options → { html, notes }
let trayId = 0, pasteNo = 0;

function openImages(files, convertNow) {
  const added = [...files].sort((a, b) => a.name.localeCompare(b.name, "vi", { numeric: true }));
  for (const f of added) tray.push({ id: ++trayId, file: f, url: URL.createObjectURL(f) });
  renderTray();
  if (convertNow) return convertTray();
  toast(added.length > 1 ? "Đã thêm " + added.length + " ảnh vào khay" : "Đã thêm ảnh vào khay");
  $("tray").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
}

function renderTray() {
  $("tray").hidden = !tray.length;
  $("tray-count").textContent = tray.length;
  const btn = $("tray-go");
  btn.textContent = (state.fromTray ? "Cập nhật trang" : "Chuyển sang HTML") + " (" + tray.length + " ảnh)";
  btn.disabled = !tray.length;
  $("tray-list").replaceChildren(...tray.map((it, i) => {
    const li = document.createElement("li");
    li.innerHTML = '<span class="n"></span><img alt=""><span class="nm"></span><span class="act">' +
      '<button type="button" class="ic" data-act="up" aria-label="Đưa lên trước">←</button>' +
      '<button type="button" class="ic" data-act="down" aria-label="Đưa ra sau">→</button>' +
      '<button type="button" class="ic del" data-act="del" aria-label="Bỏ ảnh này">×</button></span>';
    li.dataset.id = it.id;
    li.querySelector(".n").textContent = i + 1;
    li.querySelector("img").src = it.url;
    li.querySelector(".nm").textContent = it.file.name;
    li.querySelector("[data-act=up]").disabled = i === 0;
    li.querySelector("[data-act=down]").disabled = i === tray.length - 1;
    return li;
  }));
}

$("tray-list").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-act]");
  if (!b || busy) return;
  const i = tray.findIndex((it) => it.id === +b.closest("li").dataset.id);
  if (i < 0) return;
  if (b.dataset.act === "del") { URL.revokeObjectURL(tray[i].url); tray.splice(i, 1); }
  else {
    const j = b.dataset.act === "up" ? i - 1 : i + 1;
    if (j < 0 || j >= tray.length) return;
    [tray[i], tray[j]] = [tray[j], tray[i]];
  }
  renderTray();
});
$("tray-add").addEventListener("click", () => $("file-img").click());
$("file-img").addEventListener("change", () => { const fs = [...$("file-img").files].filter(isImage); $("file-img").value = ""; if (fs.length) openImages(fs); });
$("tray-clear").addEventListener("click", () => {
  if (busy) return;
  for (const it of tray) URL.revokeObjectURL(it.url);
  tray.length = 0;
  renderTray();
});
$("tray-go").addEventListener("click", () => convertTray());

async function convertTray() {
  if (busy) return toast("Đang chuyển file trước, chờ chút nhé");
  if (!tray.length) return;
  busy = true;
  const opts = { mode: $("img-embed").checked ? "embed" : "ocr", keepImage: $("img-keep").checked };
  const key = (it) => it.id + "|" + opts.mode + "|" + opts.keepImage;
  try {
    const { imagesToHtml } = await import("./ocr.js");
    const todo = tray.filter((it) => !ocrCache.has(key(it)));
    for (let k = 0; k < todo.length; k++) {
      const it = todo[k];
      const pre = todo.length > 1 ? "Ảnh " + (k + 1) + "/" + todo.length + ": " : "";
      const r = await imagesToHtml([it.file], opts, (t, f) => banner(pre + t, f == null ? null : (k + f) / todo.length));
      ocrCache.set(key(it), r);
    }
    const parts = tray.map((it) => ocrCache.get(key(it)));
    const html = parts.map((r) => r.html).join("");
    if (!html.trim()) throw new Error("Không tìm thấy nội dung nào trong ảnh.");
    const notes = [...new Set(parts.flatMap((r) => r.notes))];
    const first = /<h[12]>([^<]{3,120})<\/h[12]>/.exec(html);
    const title = first ? first[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"') : tray[0].file.name.replace(/\.[^.]+$/, "");
    state.fromTray = true;
    show(html, title, notes, { name: tray.length > 1 ? tray.length + " ảnh" : tray[0].file.name });
    renderTray();
    banner("");
  } catch (e) {
    console.error(e);
    banner("Lỗi: " + (e && e.message ? e.message : e), false, true);
  } finally {
    busy = false;
  }
}

async function openSample(file, type) {
  try {
    banner("Đang mở file mẫu…", null);
    const res = await fetch(new URL("../sample/" + file, import.meta.url));
    let blob;
    if (res.ok) blob = await res.blob();
    else {
      // some hosts can't serve .docx; a base64 copy in a .txt file is the fallback
      const alt = await fetch(new URL("../sample/" + file + ".b64.txt", import.meta.url));
      if (!alt.ok) throw new Error("không tải được file mẫu");
      const bin = atob((await alt.text()).trim());
      blob = new Blob([Uint8Array.from(bin, (c) => c.charCodeAt(0))]);
    }
    const f = new File([blob], file, { type });
    if (isImage(f)) { banner(""); openImages([f], true); } else openFile(f);
  } catch (e) { banner("Lỗi: " + e.message, false, true); }
}
$("sample-docx").addEventListener("click", () => openSample("mau-bao-cao.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"));
$("sample-pdf").addEventListener("click", () => openSample("mau-bao-cao.pdf", "application/pdf"));
$("sample-img").addEventListener("click", () => openSample("mau-anh.png", "image/png"));

let busy = false;
async function openFile(file) {
  if (busy) return toast("Đang chuyển file trước, chờ chút nhé");
  const ext = (/\.([a-z0-9]+)$/i.exec(file.name) || [])[1]?.toLowerCase() || "";
  const base = file.name.replace(/\.[^.]+$/, "");
  if (isImage(file)) return openImages([file]);
  state.fromTray = false;
  renderTray();
  if (ext === "doc") return banner("File .doc (Word 97–2003) chưa đọc được. Mở bằng Word, chọn File → Save As → Word Document (.docx), rồi mở lại ở đây.", false, true);
  if (!["docx", "pdf", "txt"].includes(ext)) return banner("Chưa hỗ trợ file ." + (ext || "?") + ". Hãy chọn file .docx, .pdf, .txt hoặc ảnh (.png, .jpg, .webp).", false, true);
  busy = true;
  const report = (t, f) => banner(t, f ?? null);
  try {
    const buf = await file.arrayBuffer();
    let html = "", notes = [], title = base;
    if (ext === "docx") {
      const { convertDocx } = await import("./docx.js");
      ({ html, notes } = await convertDocx(buf, report));
    } else if (ext === "pdf") {
      report("Đang mở PDF…");
      const pdf = await import("./pdf.js");
      let opened;
      try { opened = await pdf.openPdf(buf); }
      catch (e) { throw new Error(/password/i.test(e.name + e.message) ? "PDF này có mật khẩu. Hãy mở bằng trình đọc PDF, lưu bản không mật khẩu rồi thử lại." : "Không mở được PDF (" + e.message + ")"); }
      if (opened.title && opened.title.length > 3 && !/^(untitled|microsoft word|document)/i.test(opened.title)) title = opened.title;
      const mode = $("mode-pages").checked ? "pages" : "text";
      if (mode === "text") {
        const r = await pdf.pdfTextToHtml(opened.doc, { images: $("pdf-images").checked }, report);
        if (r.scanned) {
          notes.push("PDF này là ảnh quét, không có lớp chữ, nên mỗi trang được giữ nguyên thành một ảnh.");
          html = await pdf.pdfPagesToHtml(opened.doc, report);
        } else {
          html = r.html;
          notes.push("PDF không lưu cấu trúc đoạn và tiêu đề, app đoán theo cỡ chữ và chữ đậm. Nên xem lại và dùng “Sửa trực tiếp” nếu có chỗ lệch.");
        }
      } else html = await pdf.pdfPagesToHtml(opened.doc, report);
      notes.push("PDF có " + opened.doc.numPages + " trang.");
      try { await (opened.doc.destroy ? opened.doc.destroy() : opened.doc.loadingTask?.destroy()); } catch {}
    } else {
      const text = new TextDecoder().decode(buf).replace(/\r\n?/g, "\n");
      const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      html = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>").join("\n");
    }
    if (!html.trim()) throw new Error("Không tìm thấy nội dung nào trong file.");
    show(html, title, notes, file);
    banner("");
  } catch (e) {
    console.error(e);
    banner("Lỗi: " + (e && e.message ? e.message : e), false, true);
  } finally {
    busy = false;
  }
}

/* ---------- show the result ---------- */

function show(raw, title, notes, file) {
  const t = tidy(raw);
  Object.assign(state, { html: t.html, toc: t.toc, words: t.words, name: file.name });
  $("doc").innerHTML = t.html;
  $("doc-title").value = title;
  renderToc();
  $("notes").replaceChildren(...notes.map((n) => { const li = document.createElement("li"); li.textContent = n; return li; }));
  renderMeta();
  setEditing(false);
  $("result").hidden = false;
  $("help").hidden = true;
  drop.classList.add("compact");
  drop.querySelector(".title").textContent = "Mở file khác: kéo thả vào đây hoặc bấm để chọn";
  $("result").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

function renderToc() {
  const nav = tocHtml(state.toc);
  $("toc").innerHTML = nav ? "<h2>Mục lục</h2>" + nav : "";
  $("view").classList.toggle("notoc", !nav);
}

function renderMeta() {
  const imgs = $("doc").querySelectorAll("img").length, tables = $("doc").querySelectorAll("table").length, eqs = $("doc").querySelectorAll("math").length;
  const parts = [state.name, state.words.toLocaleString("vi-VN") + " từ", "khoảng " + Math.max(1, Math.round(state.words / 220)) + " phút đọc"];
  if (state.toc.length) parts.push(state.toc.length + " mục");
  if (imgs) parts.push(imgs + " hình");
  if (tables) parts.push(tables + " bảng");
  if (eqs) parts.push(eqs + " công thức");
  $("meta").replaceChildren(...parts.map((p) => { const s = document.createElement("span"); s.textContent = p; return s; }));
}

$("toc").addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  e.preventDefault();
  const el = document.getElementById(a.getAttribute("href").slice(1));
  if (el) el.scrollIntoView({ block: "start" });
});

/* ---------- edit ---------- */

function setEditing(on) {
  state.editing = on;
  $("doc").contentEditable = on ? "true" : "false";
  $("edit-hint").hidden = !on;
  $("btn-edit").classList.toggle("on", on);
  $("btn-edit").setAttribute("aria-pressed", String(on));
  $("btn-edit").textContent = on ? "✓ Xong" : "✏️ Sửa trực tiếp";
  if (!on) syncFromDoc();
}
function syncFromDoc() {
  if (!$("doc").innerHTML) return;
  const t = tidy($("doc").innerHTML);
  Object.assign(state, { html: t.html, toc: t.toc, words: t.words });
  if ($("doc").innerHTML !== t.html) $("doc").innerHTML = t.html;
  renderToc();
  renderMeta();
}
$("btn-edit").addEventListener("click", () => { setEditing(!state.editing); if (state.editing) $("doc").focus(); });

/* ---------- export ---------- */

const title = () => $("doc-title").value.trim() || "Tài liệu";
const fileName = (suffix) => title().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase().slice(0, 80) + suffix + ".html";
const page = () => { if (state.editing) syncFromDoc(); return standalonePage({ title: title(), html: state.html, toc: state.toc }); };
const frag = () => { if (state.editing) syncFromDoc(); return fragment({ title: title(), html: state.html }); };

async function save(name, text) {
  if (inClaude) {
    if (!downloads) return toast("Bản xem thử này không tải file được. Hãy dùng Sao chép HTML.");
    try { await downloads.save({ filename: name, data: new Blob([text], { type: "text/html" }) }); toast("Đã lưu " + name); }
    catch (e) { if (e && e.code !== "declined") toast("Không lưu được: " + (e.message || e.code)); }
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/html;charset=utf-8" }));
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast("Đã tải " + name);
}
$("btn-save").addEventListener("click", () => save(fileName(""), page()));
$("btn-save-frag").addEventListener("click", () => save(fileName("-noi-dung"), frag()));

async function copy(text, okMsg) {
  try { await navigator.clipboard.writeText(text); toast(okMsg); return; } catch {}
  const ta = $("code");
  ta.value = text;
  if (!$("code-dialog").open) $("code-dialog").showModal();
  ta.select();
  try { document.execCommand("copy"); toast(okMsg); } catch { toast("Trình duyệt chặn sao chép, hãy bấm Ctrl+C"); }
}
$("btn-copy").addEventListener("click", () => copy(frag(), "Đã sao chép phần nội dung HTML"));
$("btn-code").addEventListener("click", () => { $("code").value = page(); $("code-dialog").showModal(); $("code").scrollTop = 0; });
$("code-copy").addEventListener("click", () => copy($("code").value, "Đã sao chép mã HTML"));
$("code-close").addEventListener("click", () => $("code-dialog").close());
$("btn-print").addEventListener("click", () => { if (state.editing) setEditing(false); window.print(); });
