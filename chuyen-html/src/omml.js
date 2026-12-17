/* Word equations (OMML) → MathML, which browsers draw natively. Covers the common structures:
 * fractions, sub/superscripts, roots, brackets, sums/integrals, functions, accents, bars, matrices, equation arrays. */

export const M_NS = "http://schemas.openxmlformats.org/officeDocument/2006/math";
const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const kids = (el) => [...el.children];
const child = (el, name) => kids(el).find((c) => c.localName === name);
const prop = (el, prName, name) => {
  const pr = child(el, prName);
  const p = pr && child(pr, name);
  if (!p) return undefined;
  return p.getAttributeNS(M_NS, "val") ?? p.getAttribute("m:val") ?? "";
};
const isOff = (v) => v === "1" || v === "on" || v === "true";

function tokens(text, plain) {
  let out = "";
  const re = /(\d+(?:[.,]\d+)*)|(\p{L}+)|(\s+)|([\s\S])/gu;
  let m;
  while ((m = re.exec(text))) {
    if (m[1]) out += "<mn>" + esc(m[1]) + "</mn>";
    else if (m[2]) {
      if (plain || m[2].length > 1 && /^(sin|cos|tan|cot|log|ln|lim|max|min|exp|det|sinh|cosh|tanh|arcsin|arccos|arctan|mod)$/.test(m[2]))
        out += '<mi mathvariant="normal">' + esc(m[2]) + "</mi>";
      else for (const ch of m[2]) out += "<mi>" + esc(ch) + "</mi>";
    } else if (m[3]) out += '<mspace width="0.25em"/>';
    else out += "<mo>" + esc(m[4]) + "</mo>";
  }
  return out;
}

const row = (el) => (el ? "<mrow>" + kids(el).map(conv).join("") + "</mrow>" : "<mrow/>");
const mo = (ch, extra = "") => (ch ? "<mo" + extra + ">" + esc(ch) + "</mo>" : "");

function conv(el) {
  if (el.namespaceURI === W_NS) {
    if (el.localName === "r") {
      const t = [...el.getElementsByTagNameNS(W_NS, "t")].map((x) => x.textContent).join("");
      return t ? "<mtext>" + esc(t) + "</mtext>" : "";
    }
    return "";
  }
  switch (el.localName) {
    case "r": {
      const t = [...el.getElementsByTagNameNS(M_NS, "t")].map((x) => x.textContent).join("");
      const sty = prop(el, "rPr", "sty");
      const nor = prop(el, "rPr", "nor");
      return tokens(t, sty === "p" || nor !== undefined && nor !== "0");
    }
    case "f": {
      const type = prop(el, "fPr", "type");
      const num = row(child(el, "num")), den = row(child(el, "den"));
      if (type === "lin") return "<mrow>" + num + "<mo>/</mo>" + den + "</mrow>";
      if (type === "noBar") return '<mfrac linethickness="0">' + num + den + "</mfrac>";
      return "<mfrac>" + num + den + "</mfrac>";
    }
    case "sSup": return "<msup>" + row(child(el, "e")) + row(child(el, "sup")) + "</msup>";
    case "sSub": return "<msub>" + row(child(el, "e")) + row(child(el, "sub")) + "</msub>";
    case "sSubSup": return "<msubsup>" + row(child(el, "e")) + row(child(el, "sub")) + row(child(el, "sup")) + "</msubsup>";
    case "sPre": return "<mmultiscripts>" + row(child(el, "e")) + "<mprescripts/>" + row(child(el, "sub")) + row(child(el, "sup")) + "</mmultiscripts>";
    case "rad": {
      const deg = child(el, "deg");
      const hide = isOff(prop(el, "radPr", "degHide") ?? "0");
      if (hide || !deg || !deg.textContent.trim()) return "<msqrt>" + row(child(el, "e")) + "</msqrt>";
      return "<mroot>" + row(child(el, "e")) + row(deg) + "</mroot>";
    }
    case "d": {
      const beg = prop(el, "dPr", "begChr"), end = prop(el, "dPr", "endChr"), sep = prop(el, "dPr", "sepChr");
      const es = kids(el).filter((c) => c.localName === "e").map(row);
      return "<mrow>" + mo(beg ?? "(", ' fence="true"') + es.join(mo(sep ?? "|", ' separator="true"')) + mo(end ?? ")", ' fence="true"') + "</mrow>";
    }
    case "nary": {
      const chr = prop(el, "naryPr", "chr") ?? "∫";
      const loc = prop(el, "naryPr", "limLoc");
      const subHide = isOff(prop(el, "naryPr", "subHide") ?? "0"), supHide = isOff(prop(el, "naryPr", "supHide") ?? "0");
      const op = '<mo largeop="true">' + esc(chr) + "</mo>";
      const sub = subHide ? "" : row(child(el, "sub")), sup = supHide ? "" : row(child(el, "sup"));
      const under = loc === "undOvr" || (loc === undefined && chr !== "∫" && !/[∬∭∮∯∰]/.test(chr));
      let head;
      if (sub && sup) head = (under ? "<munderover>" : "<msubsup>") + op + sub + sup + (under ? "</munderover>" : "</msubsup>");
      else if (sub) head = (under ? "<munder>" : "<msub>") + op + sub + (under ? "</munder>" : "</msub>");
      else if (sup) head = (under ? "<mover>" : "<msup>") + op + sup + (under ? "</mover>" : "</msup>");
      else head = op;
      return "<mrow>" + head + row(child(el, "e")) + "</mrow>";
    }
    case "func": return "<mrow>" + row(child(el, "fName")) + "<mo>&#x2061;</mo>" + row(child(el, "e")) + "</mrow>";
    case "limLow": return "<munder>" + row(child(el, "e")) + row(child(el, "lim")) + "</munder>";
    case "limUpp": return "<mover>" + row(child(el, "e")) + row(child(el, "lim")) + "</mover>";
    case "acc": return '<mover accent="true">' + row(child(el, "e")) + mo(prop(el, "accPr", "chr") ?? "\u0302") + "</mover>";
    case "bar": return prop(el, "barPr", "pos") === "top"
        ? '<mover accent="true">' + row(child(el, "e")) + "<mo>&#xAF;</mo></mover>"
        : "<munder>" + row(child(el, "e")) + "<mo>&#x332;</mo></munder>";
    case "groupChr": {
      const chr = prop(el, "groupChrPr", "chr") ?? "⏟";
      return prop(el, "groupChrPr", "pos") === "top"
        ? "<mover>" + row(child(el, "e")) + mo(chr) + "</mover>"
        : "<munder>" + row(child(el, "e")) + mo(chr) + "</munder>";
    }
    case "m":
      return "<mtable>" + kids(el).filter((c) => c.localName === "mr")
        .map((r) => "<mtr>" + kids(r).filter((c) => c.localName === "e").map((e) => "<mtd>" + row(e) + "</mtd>").join("") + "</mtr>").join("") + "</mtable>";
    case "eqArr":
      return '<mtable columnalign="left">' + kids(el).filter((c) => c.localName === "e").map((e) => "<mtr><mtd>" + row(e) + "</mtd></mtr>").join("") + "</mtable>";
    case "box": case "borderBox": case "phant": case "e": case "num": case "den": case "sub": case "sup":
    case "deg": case "lim": case "fName": case "oMath":
      return row(el);
    default:
      if (/Pr$/.test(el.localName)) return "";
      return kids(el).map(conv).join("");
  }
}

/** One <m:oMath> element → MathML string. */
export function ommlToMathml(oMath, block) {
  return '<math xmlns="http://www.w3.org/1998/Math/MathML"' + (block ? ' display="block"' : "") + ">" + row(oMath) + "</math>";
}

/** Plain text of an equation, for alt text / search. */
export function ommlText(oMath) {
  return [...oMath.getElementsByTagNameNS(M_NS, "t")].map((t) => t.textContent).join("");
}
