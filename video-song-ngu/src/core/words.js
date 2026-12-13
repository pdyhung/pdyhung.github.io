/* Split an English line into word / non-word tokens. (From SubSongNgu/DocSongNgu, ES module.) */

// Letters with inner apostrophes or hyphens: don't, rock-'n'-roll, well-known. "90s" is not a word.
const WORD = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g;

/** Returns [{ text, word: boolean }] covering the whole string in order. */
export function tokenize(line) {
  const text = String(line || "");
  const tokens = [];
  let last = 0;
  let m;
  WORD.lastIndex = 0;
  while ((m = WORD.exec(text))) {
    if (m.index > last) tokens.push({ text: text.slice(last, m.index), word: false });
    tokens.push({ text: m[0], word: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) tokens.push({ text: text.slice(last), word: false });
  return tokens;
}

/** Lookup form of a clicked word: curly apostrophe -> straight, lowercase unless it's "I" or an acronym. */
export function lookupForm(word) {
  const w = String(word || "").replace(/’/g, "'");
  if (w === "I" || (w.length > 1 && w === w.toUpperCase())) return w;
  return w.toLowerCase();
}
