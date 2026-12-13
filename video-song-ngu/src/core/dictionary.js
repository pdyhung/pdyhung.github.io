/* Offline English->Vietnamese dictionary lookup (Wiktionary data). From DocSongNgu, ES module. */


/** Shard file name for a word: first two lowercase letters ("_" for non-letters). */
export function shardKey(word) {
  const w = String(word).toLowerCase();
  const a = /[a-z]/.test(w[0] || "") ? w[0] : "_";
  const b = /[a-z]/.test(w[1] || "") ? w[1] : "_";
  return a === "_" ? "_" : a + b;
}

const VOWEL = /[aeiou]/;

/**
 * Possible dictionary headwords for a word as it appears in a sentence, most likely first:
 * exact, lowercase, then simple English inflection rules (plural, past, -ing, comparative).
 * The dictionary also maps many inflected forms to their base word itself.
 */
export function candidates(word) {
  const raw = String(word || "").trim().replace(/’/g, "'");
  if (!raw) return [];
  const out = [];
  const add = (w) => {
    if (w && w.length > 1 && !out.includes(w)) out.push(w);
    else if (w && w.length === 1 && !out.includes(w)) out.push(w);
  };
  add(raw);
  const lower = raw.toLowerCase();
  add(lower);
  if (/\s/.test(lower)) return out; // phrases: exact forms only

  let w = lower.replace(/'s$/, "");
  add(w);
  const stem = [];
  if (/ies$/.test(w)) stem.push(w.slice(0, -3) + "y");
  if (/ves$/.test(w)) stem.push(w.slice(0, -3) + "f", w.slice(0, -3) + "fe");
  if (/(ch|sh|ss|x|z|o)es$/.test(w)) stem.push(w.slice(0, -2));
  if (/s$/.test(w) && !/ss$/.test(w)) stem.push(w.slice(0, -1));
  if (/ied$/.test(w)) stem.push(w.slice(0, -3) + "y");
  if (/ed$/.test(w)) {
    const base = w.slice(0, -2);
    stem.push(base, w.slice(0, -1));
    if (/([b-df-hj-np-tv-z])\1$/.test(base)) stem.push(base.slice(0, -1));
  }
  if (/ing$/.test(w) && w.length > 4) {
    const base = w.slice(0, -3);
    stem.push(base, base + "e");
    if (/([b-df-hj-np-tv-z])\1$/.test(base)) stem.push(base.slice(0, -1));
    if (/y$/.test(base)) stem.push(base.slice(0, -1) + "ie");
  }
  if (/(er|est)$/.test(w) && w.length > 4) {
    const base = w.replace(/(er|est)$/, "");
    stem.push(base, base + "e");
    if (/i$/.test(base)) stem.push(base.slice(0, -1) + "y");
    if (/([b-df-hj-np-tv-z])\1$/.test(base)) stem.push(base.slice(0, -1));
  }
  if (/ly$/.test(w) && w.length > 4) {
    const base = w.slice(0, -2);
    stem.push(base, /i$/.test(base) ? base.slice(0, -1) + "y" : base + "le");
  }
  stem.filter((s) => s.length > 1 && VOWEL.test(s)).forEach(add);
  return out;
}

function cleanDefinition(text) {
  return String(text)
    .replace(/^\([^)]*\)\s*/, "") // leading usage label, e.g. "(Từ hiếm, nghĩa hiếm)"
    .replace(/[.;]\s*$/, "")
    .trim();
}

/** Dictionary value [ipa, [[pos, [defs]]]] -> lookup result shape used by the card. */
function toResult(text, headword, value) {
  const ipa = String(value[0] || "").replace(/^\/|\/$/g, "");
  const senses = value[1] || [];
  const firstDef = senses.length && senses[0][1].length ? senses[0][1][0] : "";
  return {
    text: text,
    headword: headword,
    translation: cleanDefinition(firstDef),
    phonetic: ipa,
    entries: senses.map(([pos, defs]) => ({ pos: pos, posVi: pos, terms: defs })),
    source: "wiktionary"
  };
}

// Definitions that only say "plural of X", "past tense of X"...: the useful meaning is X's.
const FORM_OF = /^(?:\([^)]*\)\s*)?(?:(?:động|tính|trạng) từ\s+)?(?:số nhiều|ngôi thứ ba|quá khứ|phân từ|dạng|cách viết|thì|so sánh)[^.]*?\s(?:của|of)\s+([A-Za-z][A-Za-z' -]*?)\.?$/i;

function formOfTarget(value) {
  let target = null;
  for (const [, defs] of value[1] || []) {
    for (const def of defs) {
      const m = String(def).match(FORM_OF);
      if (!m) return null;
      target = target || m[1].trim();
    }
  }
  return target;
}

/**
 * Look a word/phrase up. getShard(key) -> Promise<object|null> loads one shard file.
 * Returns a result or null when the dictionary has no entry.
 */
export async function lookupDictionary(text, getShard) {
  for (const candidate of candidates(text)) {
    const shard = await getShard(shardKey(candidate));
    let value = shard && Object.prototype.hasOwnProperty.call(shard, candidate) ? shard[candidate] : undefined;
    let headword = candidate;
    if (typeof value === "string") {
      headword = value;
      const baseShard = await getShard(shardKey(value));
      value = baseShard ? baseShard[value] : undefined;
    }
    if (Array.isArray(value)) {
      const target = formOfTarget(value);
      if (target && target !== headword) {
        const targetShard = await getShard(shardKey(target));
        const targetValue = targetShard ? targetShard[target] : undefined;
        if (Array.isArray(targetValue)) {
          const result = toResult(String(text).trim(), target, targetValue);
          result.note = value[1][0][1][0]; // e.g. "Số nhiều của mean"
          if (!result.phonetic && value[0]) result.phonetic = String(value[0]).replace(/^\/|\/$/g, "");
          return result;
        }
      }
      return toResult(String(text).trim(), headword, value);
    }
  }
  return null;
}

