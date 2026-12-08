/* Google "gtx" free endpoint: sentence translation + word/phrase lookup, with caches. From DocSongNgu, ES module.
 * Works from a web page: the endpoint answers with Access-Control-Allow-Origin: * (checked 2026-12-08). */

const GTX_ENDPOINT = "https://translate.googleapis.com/translate_a/single";
const DEFAULT_MAX_CHARS = 1500;

const memoryCache = new Map();
// credentials: "omit" — never send the user's Google cookies: it's private data the request doesn't
// need, and with cookies Google rate-limits the extension (HTTP 429) almost immediately.
let fetchImpl = (url) => globalThis.fetch(url, { credentials: "omit", referrerPolicy: "no-referrer" });

function cacheKey(text, from, to) {
  return from + "|" + to + "|" + text;
}

/** Free unofficial Google endpoint (client=gtx). Returns the translated string. */
async function translateGtx(text, from, to) {
  const params = new URLSearchParams();
  params.set("client", "gtx");
  params.set("sl", from);
  params.set("tl", to);
  params.append("dt", "t");
  params.append("dt", "bd");
  params.set("dj", "1");
  params.set("q", text);

  const response = await fetchImpl(GTX_ENDPOINT + "?" + params.toString());
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data = await response.json();
  if (!data || !Array.isArray(data.sentences)) return "";
  return data.sentences.map((s) => s.trans || "").join("").normalize("NFC");
}

const providers = { gtx: translateGtx };
let currentProvider = "gtx";

function setProvider(name) {
  if (!providers[name]) throw new Error("Unknown provider: " + name);
  currentProvider = name;
}

function getProvider() {
  return currentProvider;
}

/** Register an extra provider: fn(text, from, to) => Promise<string>. */
function registerProvider(name, fn) {
  providers[name] = fn;
}

let retryDelayMs = 800;

/** Call the current provider, retrying on rate limit / server errors with exponential backoff. */
async function callProvider(text, from, to, attempts = 4) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await providers[currentProvider](text, from, to);
    } catch (err) {
      const status = Number(String((err && err.message) || "").replace("HTTP ", ""));
      const retriable = status === 429 || status >= 500 || !status;
      if (!retriable || attempt >= attempts - 1) throw err;
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs * 2 ** attempt));
    }
  }
}

async function translate(text, from, to) {
  if (!text || !text.trim()) return "";
  const key = cacheKey(text, from, to);
  if (memoryCache.has(key)) return memoryCache.get(key);
  const result = await callProvider(text, from, to);
  memoryCache.set(key, result);
  return result;
}

// ---- Word / phrase lookup (dictionary data from gtx: dt=bd entries, dt=rm phonetic) ----
const POS_VI = {
  noun: "danh từ",
  verb: "động từ",
  adjective: "tính từ",
  adverb: "trạng từ",
  pronoun: "đại từ",
  preposition: "giới từ",
  conjunction: "liên từ",
  interjection: "thán từ",
  abbreviation: "viết tắt",
  phrase: "cụm từ",
  article: "mạo từ",
  "auxiliary verb": "trợ động từ"
};

/** Turn a gtx dj=1 response into { text, translation, phonetic, entries:[{pos, posVi, terms}] }. */
function parseLookup(data, text) {
  const sentences = (data && Array.isArray(data.sentences) && data.sentences) || [];
  const translation = sentences.map((s) => s.trans || "").join("").trim().normalize("NFC");
  const translit = sentences.find((s) => s.src_translit);
  const entries = ((data && Array.isArray(data.dict) && data.dict) || [])
    .map((d) => ({
      pos: d.pos || "",
      posVi: POS_VI[d.pos] || d.pos || "",
      terms: (Array.isArray(d.terms) ? d.terms : []).slice(0, 5).map((t) => String(t).normalize("NFC"))
    }))
    .filter((e) => e.terms.length > 0)
    .slice(0, 4);
  return { text: text, translation: translation, phonetic: translit ? translit.src_translit : "", entries: entries };
}

async function lookupGtx(text, from, to) {
  const params = new URLSearchParams();
  params.set("client", "gtx");
  params.set("sl", from);
  params.set("tl", to);
  ["t", "bd", "rm"].forEach((v) => params.append("dt", v));
  params.set("dj", "1");
  params.set("q", text);
  const response = await fetchImpl(GTX_ENDPOINT + "?" + params.toString());
  if (!response.ok) throw new Error("HTTP " + response.status);
  return parseLookup(await response.json(), text);
}

const lookupCache = new Map();
let persistentCache = null; // { get(key) => Promise<value|undefined>, set(key, value) => Promise }

/** Optional second-level cache (e.g. chrome.storage.local in the service worker). */
function setPersistentCache(cache) {
  persistentCache = cache;
}

function normalizeQuery(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

/** Look up a word or phrase. Memory cache, then persistent cache, then network (with retry). */
async function lookup(text, from, to) {
  const q = normalizeQuery(text);
  if (!q) return parseLookup(null, "");
  const key = "lk|" + from + "|" + to + "|" + q.toLowerCase();
  if (lookupCache.has(key)) return Object.assign({ cached: true }, lookupCache.get(key));
  if (persistentCache) {
    try {
      const stored = await persistentCache.get(key);
      if (stored) {
        lookupCache.set(key, stored);
        return Object.assign({ cached: true }, stored);
      }
    } catch (err) {
      /* ignore cache errors */
    }
  }
  let result;
  for (let attempt = 0; ; attempt += 1) {
    try {
      result = await lookupGtx(q, from, to);
      break;
    } catch (err) {
      const status = Number(String((err && err.message) || "").replace("HTTP ", ""));
      if (!(status === 429 || status >= 500 || !status) || attempt >= 2) throw err;
      // gtx rate-limits browsers in short bursts: wait a little longer than for batch translation.
      await new Promise((resolve) => setTimeout(resolve, retryDelayMs * 2 * 2 ** attempt));
    }
  }
  lookupCache.set(key, result);
  if (persistentCache) persistentCache.set(key, result).catch(() => {});
  return Object.assign({ cached: false }, result);
}

/** Split lines into chunks whose joined length stays under maxChars. */
function chunkLines(lines, maxChars = DEFAULT_MAX_CHARS) {
  const chunks = [];
  let current = [];
  let size = 0;
  lines.forEach((line, index) => {
    const len = line.length + 1;
    if (current.length > 0 && size + len > maxChars) {
      chunks.push(current);
      current = [];
      size = 0;
    }
    current.push(index);
    size += len;
  });
  if (current.length > 0) chunks.push(current);
  return chunks;
}

/**
 * Translate many lines with few requests: each chunk is sent as one newline-joined text.
 * If the provider changes the line count, that chunk falls back to one request per line.
 * Result has the same length/order as input.
 */
async function translateLines(lines, from, to, { maxChars = DEFAULT_MAX_CHARS } = {}) {
  const clean = lines.map((line) => String(line || "").replace(/\s+/g, " ").trim());
  const result = new Array(clean.length).fill("");
  const todo = [];
  clean.forEach((line, i) => {
    if (!line) return;
    const key = cacheKey(line, from, to);
    if (memoryCache.has(key)) result[i] = memoryCache.get(key);
    else todo.push(i);
  });

  const chunks = chunkLines(todo.map((i) => clean[i]), maxChars).map((chunk) => chunk.map((k) => todo[k]));

  let failed = 0;
  let lastError = null;
  for (const chunk of chunks) {
    try {
      const joined = chunk.map((i) => clean[i]).join("\n");
      const translated = await callProvider(joined, from, to);
      const parts = translated.split("\n").map((p) => p.trim());
      if (parts.length === chunk.length) {
        chunk.forEach((i, k) => {
          result[i] = parts[k];
          memoryCache.set(cacheKey(clean[i], from, to), parts[k]);
        });
        continue;
      }
      // Line count changed: translate this chunk line by line (sequentially, to avoid rate limits).
      for (const i of chunk) result[i] = await translate(clean[i], from, to);
    } catch (err) {
      failed += chunk.length;
      lastError = err;
    }
  }
  if (failed > 0 && failed === todo.length) throw lastError;
  return result;
}


const defaultFetch = fetchImpl;

export {
  translate,
  translateLines,
  chunkLines,
  lookup,
  parseLookup,
  setPersistentCache,
  setProvider as setTranslateProvider,
  getProvider as getTranslateProvider,
  registerProvider as registerTranslateProvider,
  POS_VI
};

/** Test hooks. */
export function _setFetch(fn) {
  fetchImpl = fn || defaultFetch;
}
export function _clearTranslateCache() {
  memoryCache.clear();
  lookupCache.clear();
}
export function _setRetryDelay(ms) {
  retryDelayMs = ms;
}
