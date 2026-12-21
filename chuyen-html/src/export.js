/* Clean up the converted HTML, build the table of contents, and write the standalone reading page. */

export const READ_CSS = `
.doc{font-size:var(--fs,17px);line-height:1.7;max-width:46em;margin:0 auto;overflow-wrap:break-word}
.doc h1,.doc h2,.doc h3,.doc h4,.doc h5,.doc h6{line-height:1.25;margin:1.6em 0 .5em;color:var(--head,inherit)}
.doc h1{font-size:1.9em;margin-top:.4em}.doc h2{font-size:1.45em;padding-bottom:.25em;border-bottom:1px solid var(--line,#dde5ea)}
.doc h3{font-size:1.2em}.doc h4{font-size:1.05em}.doc h5,.doc h6{font-size:1em}
.doc p{margin:0 0 .9em}.doc ul,.doc ol{padding-left:1.6em;margin:0 0 .9em}.doc li{margin:.2em 0}
.doc img{max-width:100%;height:auto;display:block;margin:0 auto}
.doc figure{margin:1.2em 0;text-align:center}.doc figcaption,.doc .caption{font-size:.9em;color:var(--muted,#5f6f7a);text-align:center;font-style:italic}
.doc .pdf-page{margin:0 0 1.5em}.doc .pdf-page img{border:1px solid var(--line,#dde5ea);box-shadow:0 2px 10px rgba(0,0,0,.08)}
.doc table{border-collapse:collapse;margin:1em 0;font-size:.92em;display:block;overflow-x:auto;max-width:100%}
.doc th,.doc td{border:1px solid var(--line,#cfd9df);padding:.35em .6em;vertical-align:top;text-align:left}
.doc th{background:var(--soft,#eef5f4)}.doc td p,.doc th p{margin:0}
.doc blockquote{margin:1em 0;padding:.2em 1em;border-left:4px solid var(--brand,#0f8f86);color:var(--muted,#5f6f7a)}
.doc .doc-subtitle{font-size:1.15em;color:var(--muted,#5f6f7a);margin-top:-.4em}
.doc a{color:var(--link,#0b6f68)}.doc math{font-size:1.08em}.doc .eq{display:block;margin:.8em 0;overflow-x:auto}
.doc mark.hl{color:inherit;border-radius:2px;padding:0 .05em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.doc .hl-yellow{background:rgba(255,213,0,.45)}.doc .hl-green{background:rgba(0,200,83,.32)}.doc .hl-blue{background:rgba(41,170,246,.32)}
.doc .hl-pink{background:rgba(240,80,140,.3)}.doc .hl-orange{background:rgba(255,140,0,.38)}
@media print{.doc mark.hl{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.doc sup,.doc sub{line-height:0}.doc .footnotes{font-size:.9em;color:var(--muted,#5f6f7a)}.doc .footnotes p{margin:0}.doc hr{border:0;border-top:1px solid var(--line,#dde5ea);margin:2em 0}
`;

const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "muc";

/** Make the converted HTML safe and tidy; returns {html, toc, words}. */
export function tidy(rawHtml) {
  const doc = new DOMParser().parseFromString("<!doctype html><body><article>" + rawHtml + "</article>", "text/html");
  const root = doc.body.firstElementChild;
  root.querySelectorAll("script,style,iframe,object,embed,link,meta,form,input,button").forEach((e) => e.remove());
  root.querySelectorAll("*").forEach((el) => {
    for (const a of [...el.attributes]) if (/^on/i.test(a.name) || a.name === "style") el.removeAttribute(a.name);
  });
  root.querySelectorAll("a[href]").forEach((a) => {
    const h = a.getAttribute("href");
    if (!/^(https?:|mailto:|#)/i.test(h)) a.removeAttribute("href");
    else if (/^https?:/i.test(h)) { a.target = "_blank"; a.rel = "noopener"; }
  });
  root.querySelectorAll("img").forEach((img) => {
    if (!/^data:image\//.test(img.getAttribute("src") || "")) img.remove();
    else { img.loading = "lazy"; if (!img.hasAttribute("alt")) img.alt = ""; }
  });
  // empty paragraphs, headings Word left empty
  root.querySelectorAll("p,h1,h2,h3,h4,h5,h6").forEach((el) => { if (!el.textContent.trim() && !el.querySelector("img,math")) el.remove(); });
  // a heading made of a picture only is a picture
  const used = new Set();
  const toc = [];
  root.querySelectorAll("h1,h2,h3,h4").forEach((h) => {
    let id = h.id || slug(h.textContent);
    if (/^_/.test(id)) id = slug(h.textContent);
    let k = id, n = 2;
    while (used.has(k)) k = id + "-" + n++;
    used.add(k);
    h.id = k;
    toc.push({ id: k, level: Number(h.tagName[1]), text: h.textContent.replace(/\s+/g, " ").trim() });
  });
  // footnotes and endnotes from Word go to the end, under a line
  root.querySelectorAll("ol").forEach((ol) => {
    if (ol.querySelector(':scope > li[id^="footnote-"], :scope > li[id^="endnote-"]')) {
      ol.classList.add("footnotes");
      if (!ol.previousElementSibling || ol.previousElementSibling.tagName !== "HR") ol.before(doc.createElement("hr"));
    }
  });
  // Word bookmarks that only hold an id
  root.querySelectorAll("a[id]:not([href])").forEach((a) => { if (!a.textContent) a.remove(); });
  const words = (root.textContent.match(/\S+/g) || []).length;
  return { html: root.innerHTML, toc, words };
}

export function tocHtml(toc) {
  if (toc.length < 2) return "";
  const min = Math.min(...toc.map((t) => t.level));
  return toc.map((t) => '<a class="l' + (t.level - min + 1) + '" href="#' + t.id + '">' + esc(t.text) + "</a>").join("");
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A whole web page that opens in any browser, with no other files. */
export function standalonePage({ title, html, toc }) {
  const nav = tocHtml(toc);
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="generator" content="Chuyển Word, PDF sang HTML · pdyhung.github.io">
<script>try{var t=localStorage.getItem("doc-theme");if(t)document.documentElement.dataset.theme=t;var f=localStorage.getItem("doc-fs");if(f)document.documentElement.style.setProperty("--fs",f+"px")}catch(e){}</script>
<style>
:root{color-scheme:light;--bg:#fbfcfc;--ink:#1d2a33;--muted:#5f6f7a;--line:#dde5ea;--soft:#eef5f4;--brand:#0f8f86;--link:#0b6f68;--panel:#fff}
:root[data-theme=dark]{color-scheme:dark;--bg:#12191e;--ink:#e3eaee;--muted:#9fb0ba;--line:#2c3a43;--soft:#1c2830;--brand:#3cc2b6;--link:#6fd8cd;--panel:#172128}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#12191e;--ink:#e3eaee;--muted:#9fb0ba;--line:#2c3a43;--soft:#1c2830;--brand:#3cc2b6;--link:#6fd8cd;--panel:#172128}}
*{box-sizing:border-box}html{scroll-padding-top:70px}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Segoe UI",system-ui,Roboto,"Helvetica Neue",Arial,sans-serif}
.top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;padding:8px 16px;background:var(--panel);border-bottom:1px solid var(--line)}
.top b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.top button{font:inherit;min-width:40px;min-height:36px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--ink);cursor:pointer}
.wrap{display:grid;grid-template-columns:${nav ? "minmax(0,260px) minmax(0,1fr)" : "minmax(0,1fr)"};gap:32px;max-width:1240px;margin:0 auto;padding:24px 20px 80px}
nav{position:sticky;top:70px;align-self:start;max-height:calc(100vh - 90px);overflow:auto;font-size:.92rem;border-right:1px solid var(--line);padding-right:12px}
nav a{display:block;padding:4px 8px;border-radius:6px;color:var(--ink);text-decoration:none}nav a:hover{background:var(--soft)}
nav .l2{padding-left:20px;color:var(--muted)}nav .l3,nav .l4{padding-left:34px;color:var(--muted);font-size:.9em}
@media(max-width:860px){.wrap{grid-template-columns:minmax(0,1fr)}nav{position:static;max-height:none;border:0;border-bottom:1px solid var(--line);padding:0 0 12px}nav:not(.open){display:none}}
@media(min-width:861px){#tocbtn{display:none}}
@media print{.top,nav{display:none}.wrap{display:block;padding:0}body{background:#fff;color:#000}}
${READ_CSS}
</style>
</head>
<body>
<header class="top">${nav ? '<button id="tocbtn" title="Mục lục" aria-label="Mục lục">☰</button>' : ""}<b>${esc(title)}</b>
<button id="smaller" title="Chữ nhỏ hơn" aria-label="Chữ nhỏ hơn">A−</button><button id="bigger" title="Chữ to hơn" aria-label="Chữ to hơn">A+</button><button id="theme" title="Sáng / tối" aria-label="Sáng hoặc tối">◐</button></header>
<div class="wrap">${nav ? '<nav id="toc">' + nav + "</nav>" : ""}
<main><article class="doc">
${html}
</article></main></div>
<script>
(function(){var r=document.documentElement;function fs(d){var v=parseFloat(getComputedStyle(r).getPropertyValue("--fs"))||17;v=Math.min(26,Math.max(13,v+d));r.style.setProperty("--fs",v+"px");try{localStorage.setItem("doc-fs",v)}catch(e){}}
document.getElementById("smaller").onclick=function(){fs(-1)};document.getElementById("bigger").onclick=function(){fs(1)};
document.getElementById("theme").onclick=function(){var d=r.dataset.theme==="dark"||(!r.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);r.dataset.theme=d?"light":"dark";try{localStorage.setItem("doc-theme",r.dataset.theme)}catch(e){}};
var b=document.getElementById("tocbtn"),n=document.getElementById("toc");if(b&&n){b.onclick=function(){n.classList.toggle("open")};n.onclick=function(e){if(e.target.tagName==="A")n.classList.remove("open")}}})();
</script>
</body>
</html>
`;
}

/** Only the content, to paste into another page (for example a chapter of a book on the site). */
export function fragment({ title, html }) {
  return "<article class=\"doc\">\n<!-- " + esc(title).replace(/--/g, "—") + " -->\n" + html + "\n</article>\n";
}
