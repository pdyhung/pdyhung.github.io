/* Word (.docx) → HTML with mammoth.js, plus: equations kept (OMML → MathML), custom heading styles found from styles.xml. */
import { listZip, readText, rewriteZip } from "./zip.js";
import { M_NS, ommlToMathml, ommlText } from "./omml.js";

const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
let mammothReady;

function loadMammoth() {
  if (window.mammoth) return Promise.resolve(window.mammoth);
  mammothReady ??= new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = new URL("../vendor/mammoth/mammoth.browser.min.js", import.meta.url).href;
    s.onload = () => ok(window.mammoth);
    s.onerror = () => { mammothReady = null; fail(new Error("Không tải được thư viện đọc Word")); };
    document.head.append(s);
  });
  return mammothReady;
}

const BASE_MAP = [
  "p[style-name='Title'] => h1.doc-title:fresh",
  "p[style-name='Subtitle'] => p.doc-subtitle:fresh",
  "p[style-name='Caption'] => p.caption:fresh",
  "p[style-name='Image Caption'] => p.caption:fresh",
  "p[style-name='Table Caption'] => p.caption:fresh",
  "p[style-name='Block Text'] => blockquote > p:fresh",
  "p[style-name='Quote'] => blockquote > p:fresh",
  "p[style-name='Intense Quote'] => blockquote > p:fresh",
  "p[style-name='TOC Heading'] => h2:fresh",
  "r[style-name='Strong'] => strong",
  "r[style-name='Emphasis'] => em",
];

export async function convertDocx(buf, report) {
  report("Đang đọc file Word…");
  const mammoth = await loadMammoth();
  const notes = [];
  const styleMap = [...BASE_MAP];
  const equations = [];
  let input = buf;

  try {
    const entries = listZip(buf);
    // Custom styles that Word treats as headings (they carry an outline level).
    const stylesXml = await readText(buf, entries, "word/styles.xml");
    if (stylesXml) {
      const sdoc = new DOMParser().parseFromString(stylesXml, "application/xml");
      for (const st of sdoc.getElementsByTagNameNS(W_NS, "style")) {
        if (st.getAttributeNS(W_NS, "type") !== "paragraph") continue;
        const nameEl = st.getElementsByTagNameNS(W_NS, "name")[0];
        const lvlEl = st.getElementsByTagNameNS(W_NS, "outlineLvl")[0];
        if (!nameEl || !lvlEl) continue;
        const name = nameEl.getAttributeNS(W_NS, "val");
        const lvl = Number(lvlEl.getAttributeNS(W_NS, "val"));
        if (!name || !(lvl >= 0 && lvl < 9) || /^heading \d$/i.test(name)) continue;
        styleMap.push("p[style-name='" + name.replace(/'/g, "\\'") + "'] => h" + Math.min(lvl + 1, 6) + ":fresh");
      }
    }
    // Equations: swap each for a marker word, convert it ourselves, put it back after mammoth.
    const docXml = await readText(buf, entries, "word/document.xml");
    if (docXml && docXml.includes("oMath")) {
      report("Đang chuyển công thức toán…");
      const doc = new DOMParser().parseFromString(docXml, "application/xml");
      const marker = (block, el) => {
        const i = equations.length;
        equations.push({ mathml: ommlToMathml(el, block), text: ommlText(el), block });
        const r = doc.createElementNS(W_NS, "w:r");
        const t = doc.createElementNS(W_NS, "w:t");
        t.textContent = (block ? "⟦EQB" : "⟦EQ") + i + "⟧";
        r.append(t);
        return r;
      };
      for (const para of [...doc.getElementsByTagNameNS(M_NS, "oMathPara")]) {
        const maths = [...para.getElementsByTagNameNS(M_NS, "oMath")];
        const frag = maths.map((m) => marker(true, m));
        para.replaceWith(...frag);
      }
      for (const m of [...doc.getElementsByTagNameNS(M_NS, "oMath")]) {
        if (!m.isConnected) continue;
        if (m.parentElement && m.parentElement.namespaceURI === M_NS) continue; // nested, handled by the outer one
        m.replaceWith(marker(false, m));
      }
      if (equations.length) {
        const xml = new XMLSerializer().serializeToString(doc);
        input = await rewriteZip(buf, entries, { "word/document.xml": xml });
      }
    }
  } catch (e) {
    notes.push("Không xử lý được công thức hoặc kiểu tiêu đề riêng (" + e.message + "); phần chữ vẫn được chuyển.");
    input = buf;
  }

  report("Đang chuyển nội dung…");
  const result = await mammoth.convertToHtml({ arrayBuffer: input }, { styleMap, includeDefaultStyleMap: true });
  let html = result.value;
  if (equations.length) {
    html = html.replace(/<p>⟦EQB(\d+)⟧<\/p>/g, (_, i) => '<div class="eq">' + equations[i].mathml + "</div>");
    html = html.replace(/⟦EQB?(\d+)⟧/g, (_, i) => {
      const q = equations[i];
      return q.block ? '<span class="eq">' + q.mathml + "</span>" : q.mathml;
    });
    notes.push("Đã giữ " + equations.length + " công thức toán (hiển thị bằng MathML).");
  }
  const unknown = new Set();
  for (const m of result.messages) {
    const s = /Unrecognised paragraph style: '([^']+)'/.exec(m.message);
    if (s && /heading|title|tiêu đề|tieu de|chương|chuong|mục|muc|đề mục|^h\d/i.test(s[1])) unknown.add(s[1]);
  }
  if (unknown.size) notes.push("Có kiểu tiêu đề tự đặt chưa nhận ra nên đang là đoạn thường: " + [...unknown].slice(0, 8).join(", ") + (unknown.size > 8 ? "…" : "") + ".");
  return { html, notes };
}
