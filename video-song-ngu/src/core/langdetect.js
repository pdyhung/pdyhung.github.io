/* Tell English from Vietnamese text (only the two supported languages). From DocSongNgu. */

// Letters that only Vietnamese (among en/vi) uses: đ, ă, â, ê, ô, ơ, ư and tone marks.
const VI_CHARS = /[đăâêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i;
const VI_WORDS = new Set(["và", "của", "là", "có", "không", "được", "những", "các", "một", "trong", "cho", "với", "này", "người", "đã", "khi"]);
const EN_WORDS = new Set(["the", "and", "of", "to", "is", "in", "that", "it", "for", "was", "on", "are", "with", "as", "this", "be", "have", "by", "at", "from"]);

/** "en", "vi" or "" (unknown / too little text). */
function detectLang(text) {
  const words = String(text || "")
    .toLowerCase()
    .match(/[\p{L}]+/gu);
  if (!words || words.length < 3) return "";
  const sample = words.slice(0, 600);
  let vi = 0;
  let en = 0;
  let latin = 0;
  for (const w of sample) {
    if (VI_CHARS.test(w) || VI_WORDS.has(w)) vi++;
    if (EN_WORDS.has(w)) en++;
    if (/^[a-z]+$/.test(w)) latin++;
  }
  const n = sample.length;
  if (vi / n >= 0.2) return "vi";
  if (latin / n >= 0.7 && (en / n >= 0.05 || n < 12)) return "en";
  return "";
}

/** Translation direction for a page language: the other one of en/vi. */
function otherLang(lang) {
  return lang === "vi" ? "en" : "vi";
}


export { detectLang, otherLang };
