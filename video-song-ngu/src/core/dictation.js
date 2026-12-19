/* Dictation ("Chép chính tả"): hear a sentence, type it, check it word by word. Pure helpers (no DOM). */
import { wordKey, MAX_ENTRIES } from "./wordbook.js";

// Letters / digits (any script, so Vietnamese works too), with inner apostrophes: don't, it's. Hyphens split words.
const WORD = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;

/** Words of a line in order (punctuation dropped, hyphenated words split): "Well-known, isn't it?" -> [Well, known, isn't, it] */
export function dictationWords(line) {
  return String(line || "").normalize("NFC").replace(/[-‐‑–—]/g, " ").match(WORD) || [];
}

/** Comparison key: lowercase, apostrophes ignored (so "dont" = "don't"). */
export function compareKey(word) {
  return String(word || "").normalize("NFC").toLowerCase().replace(/['’]/g, "");
}

/**
 * Compare what was typed with the sentence, word by word (case and punctuation ignored).
 * Returns { items, correct, total, score } where items, in sentence order, are
 *   { status: "ok" | "wrong" | "missing", word, typed? }  for each word of the sentence, and
 *   { status: "extra", typed }                            for typed words that match nothing.
 * score = % of the sentence's words typed right (0..100).
 */
/** Letter-level edit distance scaled to 0..1 (0 = same, 1 = nothing in common). */
function letterDistance(x, y) {
  const p = Array.from(x);
  const q = Array.from(y);
  if (!p.length || !q.length) return 1;
  let prev = Array.from({ length: q.length + 1 }, (_, k) => k);
  for (let i = 1; i <= p.length; i++) {
    const row = [i];
    for (let j = 1; j <= q.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (p[i - 1] === q[j - 1] ? 0 : 1));
    prev = row;
  }
  return prev[q.length] / Math.max(p.length, q.length);
}

export function checkDictation(reference, typed) {
  const ref = dictationWords(reference);
  const got = dictationWords(typed);
  const a = ref.map(compareKey);
  const b = got.map(compareKey);
  const n = a.length;
  const m = b.length;
  // Edit distance on words; a substitution costs a bit less than a missing + extra pair, so one wrong
  // word shows as "wrong" (with what was typed) rather than as two separate mistakes. A misspelling
  // close to the word costs less than an unrelated word, so "bougt" lines up with "bought", not "three".
  const sub = (x, y) => (x === y ? 0 : 1 + 0.5 * letterDistance(x, y));
  const cost = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 0; i <= n; i++) cost[i][0] = i;
  for (let j = 0; j <= m; j++) cost[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      cost[i][j] = Math.min(cost[i - 1][j - 1] + sub(a[i - 1], b[j - 1]), cost[i - 1][j] + 1, cost[i][j - 1] + 1);
    }
  }
  const items = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && cost[i][j] === cost[i - 1][j - 1]) {
      items.push({ status: "ok", word: ref[i - 1], typed: got[j - 1] });
      i--;
      j--;
    } else if (i > 0 && j > 0 && Math.abs(cost[i][j] - (cost[i - 1][j - 1] + sub(a[i - 1], b[j - 1]))) < 1e-9) {
      items.push({ status: "wrong", word: ref[i - 1], typed: got[j - 1] });
      i--;
      j--;
    } else if (i > 0 && cost[i][j] === cost[i - 1][j] + 1) {
      items.push({ status: "missing", word: ref[i - 1] });
      i--;
    } else {
      items.push({ status: "extra", typed: got[j - 1] });
      j--;
    }
  }
  items.reverse();
  const correct = items.filter((x) => x.status === "ok").length;
  return { items: items, correct: correct, total: n, score: n ? Math.round((correct / n) * 100) : 0 };
}

/** First-letter hint: "Nice to meet you." -> "N___ t_ m___ y__" */
export function hintText(reference) {
  return dictationWords(reference)
    .map((w) => {
      const chars = Array.from(w);
      return chars[0] + chars.slice(1).map((c) => (c === "'" || c === "’" ? c : "_")).join("");
    })
    .join(" ");
}

// Very common short words: a mistake on these is usually a slip, not a word worth studying.
const SKIP = new Set(
  ("a an the and or but so of to in on at by for from with as is am are was were be been it its it's i you he she we they me him her us them " +
    "my your his our their this that these those do does did not no yes oh uh um ok okay if than then there here what who how")
    .split(" ")
);

/** Words of a check result worth adding to the word book (English only): wrong or missing, no tiny / common words, no numbers. */
export function wordsToStudy(result) {
  const seen = new Set();
  const out = [];
  for (const x of result.items) {
    if (x.status !== "wrong" && x.status !== "missing") continue;
    const w = x.word.replace(/’/g, "'");
    const key = wordKey(w);
    if (!/^[a-z]+(?:'[a-z]+)*$/i.test(w) || key.length < 3 || SKIP.has(key) || seen.has(key)) continue;
    seen.add(key);
    out.push(w);
  }
  return out;
}

/**
 * Add the words typed wrong to the word book. New words become new cards (due for review right away);
 * words already in the book keep their notes and progress but become due again now, so they come back in Ôn tập.
 * entries: word book entries built with makeEntry(). Returns { list, added, refreshed }.
 */
export function addMistakes(list, entries, now) {
  const t = now || Date.now();
  let out = (list || []).slice();
  const added = [];
  const refreshed = [];
  for (const e of entries) {
    const key = wordKey(e.word);
    const i = out.findIndex((x) => wordKey(x.word) === key || (x.headword && wordKey(x.headword) === key));
    if (i >= 0) {
      if (!(Number(out[i].due) <= t)) out[i] = Object.assign({}, out[i], { due: t });
      refreshed.push(out[i].word);
    } else {
      out = [e].concat(out);
      added.push(e.word);
    }
  }
  return { list: out.slice(0, MAX_ENTRIES), added: added, refreshed: refreshed };
}
