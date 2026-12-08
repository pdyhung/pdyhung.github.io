/* The user's word book — pure helpers (storage is done by src/storage/repo.js).
 * Adapted from SubSongNgu / DocSongNgu: the source of an entry is a listening project + time in it. */
import { candidates as dictionaryCandidates } from "./dictionary.js";

export const MAX_ENTRIES = 5000;
const BOM = String.fromCharCode(0xfeff);
const COMBINING_MARKS = /[\u{300}-\u{36f}]/gu;
const REVIEW_FIELDS = ["box", "due", "reviews", "lapses", "lastReview"];

/** Key used to find duplicates / saved words: lowercase, straight apostrophes, single spaces. */
export function wordKey(text) {
  return String(text || "")
    .replace(/’/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function clean(value, max) {
  const s = String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  return max && s.length > max ? s.slice(0, max - 1) + "…" : s;
}

/** Short Vietnamese meaning from a lookup result: "danh từ: a; b · động từ: c". */
export function meaningFromResult(result) {
  if (!result) return "";
  const entries = Array.isArray(result.entries) ? result.entries : [];
  if (entries.length) {
    return entries
      .slice(0, 3)
      .map((e) => (e.posVi ? e.posVi + ": " : "") + (e.terms || []).slice(0, 3).map((t) => clean(t).replace(/[.;]$/, "")).join("; "))
      .join(" · ");
  }
  return clean(result.translation);
}

/** Build a word book entry. Source = project (listening file) + time of the example sentence. */
export function makeEntry(data, now) {
  const entry = {
    word: clean(data.word, 120),
    headword: clean(data.headword || "", 120),
    phonetic: clean(data.phonetic, 80),
    meaning: clean(data.meaning, 400),
    sentence: clean(data.sentence, 400),
    sentenceTranslation: clean(data.sentenceTranslation, 400),
    sourceTitle: clean(data.sourceTitle, 200),
    sourceUrl: /^https?:\/\//i.test(String(data.sourceUrl || "")) ? clean(data.sourceUrl, 600) : "",
    projectId: clean(data.projectId, 60),
    startMs: Number.isFinite(Number(data.startMs)) && data.startMs !== "" && data.startMs != null ? Math.max(0, Math.round(Number(data.startMs))) : null,
    endMs: Number.isFinite(Number(data.endMs)) && data.endMs !== "" && data.endMs != null ? Math.max(0, Math.round(Number(data.endMs))) : null,
    addedAt: Number(data.addedAt) || now || Date.now()
  };
  REVIEW_FIELDS.forEach((k) => {
    if (data[k] != null && data[k] !== "" && Number.isFinite(Number(data[k]))) entry[k] = Number(data[k]);
  });
  return entry;
}

/** Add or replace (same word) — newest first. Re-saving a word keeps its review progress. */
export function upsert(list, entry) {
  const key = wordKey(entry.word);
  const old = (list || []).find((e) => wordKey(e.word) === key);
  const merged = Object.assign({}, entry);
  if (old) {
    REVIEW_FIELDS.forEach((k) => {
      if (merged[k] == null && old[k] != null) merged[k] = old[k];
    });
  }
  const rest = (list || []).filter((e) => wordKey(e.word) !== key);
  return [merged].concat(rest).slice(0, MAX_ENTRIES);
}

/** Replace an entry in place (same word), e.g. after a review. */
export function replaceEntry(list, entry) {
  const key = wordKey(entry.word);
  return (list || []).map((e) => (wordKey(e.word) === key ? entry : e));
}

export function removeWord(list, word) {
  const key = wordKey(word);
  return (list || []).filter((e) => wordKey(e.word) !== key);
}

export function hasWord(list, word) {
  const key = wordKey(word);
  return (list || []).some((e) => wordKey(e.word) === key);
}

/** Case/diacritics-insensitive text for searching. */
export function fold(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(COMBINING_MARKS, "")
    .replace(/đ/g, "d");
}

export function filterEntries(list, query) {
  const q = fold(query).trim();
  if (!q) return list.slice();
  return list.filter((e) => [e.word, e.headword, e.meaning, e.sentence, e.sentenceTranslation, e.sourceTitle].some((f) => fold(f).includes(q)));
}

function csvCell(value) {
  let s = String(value == null ? "" : value);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // keep Excel from treating text as a formula
  return /[",\r\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

export function formatDate(ms) {
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
}

/** "1:02:03" / "02:03" from ms. */
export function clock(ms) {
  const total = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const p = (n) => String(n).padStart(2, "0");
  return (h ? h + ":" + p(m) : p(m)) + ":" + p(s);
}

/** "02:03" / "1:02:03" -> ms (NaN if not a time). */
export function parseClock(text) {
  const m = String(text || "").trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})(?:[.,](\d{1,3}))?$/);
  if (!m) return NaN;
  return ((Number(m[1] || 0) * 60 + Number(m[2])) * 60 + Number(m[3])) * 1000 + (m[4] ? Number(m[4].padEnd(3, "0")) : 0);
}

// Same columns as SubSongNgu / DocSongNgu (so files can move between the apps) + "Mốc thời gian".
export const CSV_HEADER = ["Từ", "Phiên âm", "Nghĩa", "Câu ví dụ", "Dịch câu", "Nguồn", "Link", "Ngày lưu", "Hộp ôn tập", "Mốc thời gian"];

/** CSV text for Excel: UTF-8 BOM, CRLF line endings, comma separated. */
export function toCsv(list) {
  const rows = [CSV_HEADER].concat(
    list.map((e) => [
      e.word,
      e.phonetic ? "/" + e.phonetic + "/" : "",
      e.meaning,
      e.sentence,
      e.sentenceTranslation,
      e.sourceTitle,
      e.sourceUrl,
      formatDate(e.addedAt),
      e.box || "",
      e.startMs != null ? clock(e.startMs) : ""
    ])
  );
  return BOM + rows.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n";
}

/** RFC 4180 CSV -> rows of cells (handles quotes, "" escapes, CRLF, BOM, ; or , separators). */
export function parseCsv(text) {
  let s = String(text || "");
  if (s.startsWith(BOM)) s = s.slice(1);
  const firstLine = s.split(/\r?\n/, 1)[0];
  const sep = (firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length ? ";" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"' && cell === "") quoted = true;
    else if (c === sep) {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && s[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

const IMPORT_COLUMNS = {
  word: ["từ", "word"],
  phonetic: ["phiên âm", "phonetic", "ipa"],
  meaning: ["nghĩa", "meaning"],
  sentence: ["câu ví dụ", "example", "sentence"],
  sentenceTranslation: ["dịch câu", "translation"],
  sourceTitle: ["nguồn", "video", "source"],
  sourceUrl: ["link", "url"],
  addedAt: ["ngày lưu", "date"],
  box: ["hộp ôn tập", "box"],
  time: ["mốc thời gian", "time"]
};

/** "2026-12-06 14:05" -> ms (local time), NaN if not a date. */
function parseDate(s) {
  const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
  return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)).getTime() : NaN;
}

/**
 * Merge a CSV file (exported by this app, SubSongNgu or DocSongNgu) into the word book.
 * Words already in the book are kept as they are. Returns { list, added, skipped }.
 */
export function importCsv(list, text, now) {
  const rows = parseCsv(text);
  if (!rows.length) throw new Error("File CSV trống.");
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const index = {};
  Object.entries(IMPORT_COLUMNS).forEach(([field, names]) => {
    const i = header.findIndex((h) => names.includes(h));
    if (i >= 0) index[field] = i;
  });
  if (index.word == null) throw new Error("Không thấy cột “Từ” trong file CSV.");
  let result = (list || []).slice();
  let added = 0;
  let skipped = 0;
  const base = now || Date.now();
  rows.slice(1).forEach((row, n) => {
    const get = (f) => (index[f] != null ? String(row[index[f]] || "").trim() : "");
    const word = get("word").replace(/^'(?=[=+\-@])/, "");
    if (!word || hasWord(result, word)) {
      skipped++;
      return;
    }
    const date = parseDate(get("addedAt"));
    const time = parseClock(get("time"));
    result.push(
      makeEntry(
        {
          word: word,
          phonetic: get("phonetic").replace(/^\/|\/$/g, ""),
          meaning: get("meaning"),
          sentence: get("sentence"),
          sentenceTranslation: get("sentenceTranslation"),
          sourceTitle: get("sourceTitle"),
          sourceUrl: get("sourceUrl"),
          startMs: Number.isFinite(time) ? time : null,
          addedAt: Number.isFinite(date) ? date : base - n,
          box: get("box") || undefined
        },
        base
      )
    );
    added++;
  });
  result = result.sort((a, b) => b.addedAt - a.addedAt).slice(0, MAX_ENTRIES);
  return { list: result, added: added, skipped: skipped };
}

/** Set of keys (word + headword) of saved words / phrases, for highlighting. */
export function savedKeys(list) {
  const keys = new Set();
  for (const e of list || []) {
    keys.add(wordKey(e.word));
    if (e.headword) keys.add(wordKey(e.headword));
  }
  return keys;
}

/** True if a transcript word matches a saved word, also through simple inflections (studies -> study). */
export function isSaved(keys, word) {
  if (!keys || keys.size === 0) return false;
  const key = wordKey(word);
  if (keys.has(key)) return true;
  return dictionaryCandidates(key).some((c) => keys.has(wordKey(c)));
}
