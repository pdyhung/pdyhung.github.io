/* A "bài nghe" (listening project): metadata + transcript. Pure functions; editing returns new arrays. */
import { sentenceId, tokensFromText, joinTokens } from "./segment.js";

export const STATUS = Object.freeze({ PROCESSING: "processing", READY: "ready", ERROR: "error", PAUSED: "paused" });

export function newProjectId() {
  return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** Name shown in the library: file name without extension. */
export function displayName(fileName) {
  return String(fileName || "Bài nghe").replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[_]+/g, " ").trim() || "Bài nghe";
}

export function createProject(input, now) {
  const t = now || Date.now();
  return {
    id: input.id || newProjectId(),
    name: input.name || displayName(input.fileName),
    fileName: String(input.fileName || ""),
    fileType: String(input.fileType || ""),
    size: Number(input.size) || 0,
    durationMs: Number(input.durationMs) || 0,
    lang: input.lang === "en" || input.lang === "vi" ? input.lang : "", // spoken language ("" = not known yet)
    requestedLang: input.requestedLang || "auto",
    status: STATUS.PROCESSING,
    error: "",
    source: input.source || "groq", // "groq" | "openai" | "custom" | "local" | "import"
    asr: { windows: [], done: 0, model: input.model || "" }, // per-window results, to resume after closing the tab
    sentences: [],
    position: 0, // ms, where the user stopped listening
    createdAt: t,
    updatedAt: t,
    openedAt: 0
  };
}

/** Translation direction: the other language. */
export function targetLangOf(lang) {
  return lang === "vi" ? "en" : "vi";
}

export function langLabel(lang) {
  return lang === "en" ? "Tiếng Anh" : lang === "vi" ? "Tiếng Việt" : "Chưa rõ";
}

export function visibleSentences(sentences) {
  return (sentences || []).filter((s) => !s.hidden);
}

/** Progress 0..1 of recognition. */
export function asrProgress(project) {
  const w = (project.asr && project.asr.windows) || [];
  if (!w.length) return 0;
  const total = w.reduce((n, x) => n + (x.end - x.start), 0) || 1;
  const done = w.filter((x) => x.done).reduce((n, x) => n + (x.end - x.start), 0);
  return done / total;
}

function indexOfId(sentences, id) {
  const i = sentences.findIndex((s) => s.id === id);
  if (i < 0) throw new Error("Không tìm thấy câu.");
  return i;
}

function cleanText(text) {
  return String(text || "").normalize("NFC").replace(/\s+/g, " ").trim();
}

/** Change the text of a sentence: words re-timed over its span, translation cleared (to be redone). */
export function editSentenceText(sentences, id, text) {
  const i = indexOfId(sentences, id);
  const t = cleanText(text);
  if (!t) throw new Error("Câu không được để trống (dùng nút Ẩn để bỏ câu).");
  if (t === sentences[i].text) return sentences;
  const out = sentences.slice();
  out[i] = Object.assign({}, sentences[i], { text: t, words: tokensFromText(t, sentences[i].start, sentences[i].end), tr: "", edited: true });
  return out;
}

/** Merge a sentence with the next visible one. */
export function mergeWithNext(sentences, id) {
  const i = indexOfId(sentences, id);
  let k = i + 1;
  while (k < sentences.length && sentences[k].hidden) k++;
  if (k >= sentences.length) throw new Error("Đây là câu cuối, không có câu sau để gộp.");
  const a = sentences[i];
  const b = sentences[k];
  const words = (a.words || []).concat(b.words || []);
  const merged = Object.assign({}, a, {
    end: b.end,
    text: joinTokens([{ text: a.text }, { text: b.text }]),
    words: words,
    tr: a.tr && b.tr ? a.tr + " " + b.tr : "",
    edited: true
  });
  return sentences.slice(0, i).concat([merged]).concat(sentences.slice(i + 1, k).concat(sentences.slice(k + 1)));
}

/**
 * Split a sentence before word number wordIndex (0-based, 1..words-1).
 * The split time is the start of that word.
 */
export function splitSentence(sentences, id, wordIndex) {
  const i = indexOfId(sentences, id);
  const s = sentences[i];
  const words = s.words && s.words.length ? s.words : tokensFromText(s.text, s.start, s.end);
  if (!(wordIndex > 0 && wordIndex < words.length)) throw new Error("Chọn vị trí tách ở giữa câu.");
  const left = words.slice(0, wordIndex);
  const right = words.slice(wordIndex);
  const cut = right[0].start;
  const a = Object.assign({}, s, { end: Math.max(s.start + 1, cut), text: joinTokens(left), words: left, tr: "", edited: true });
  const b = { id: sentenceId(), start: cut, end: s.end, text: joinTokens(right), words: right, tr: "", edited: true };
  return sentences.slice(0, i).concat([a, b], sentences.slice(i + 1));
}

/** Move the start of a sentence (the previous sentence's end follows if they would overlap). */
export function setSentenceStart(sentences, id, startMs) {
  const i = indexOfId(sentences, id);
  const s = sentences[i];
  const prevStart = i > 0 ? sentences[i - 1].start + 100 : 0;
  const t = Math.round(Math.min(Math.max(startMs, prevStart), s.end - 100));
  if (!Number.isFinite(t) || t >= s.end) throw new Error("Thời điểm không hợp lệ (phải trước khi câu kết thúc).");
  const out = sentences.slice();
  out[i] = Object.assign({}, s, { start: t, words: tokensFromText(s.text, t, s.end), edited: true });
  if (i > 0 && out[i - 1].end > t) out[i - 1] = Object.assign({}, out[i - 1], { end: t });
  return out;
}

/** Move the end of a sentence (the next one's start follows if they would overlap). */
export function setSentenceEnd(sentences, id, endMs) {
  const i = indexOfId(sentences, id);
  const s = sentences[i];
  const nextEnd = i + 1 < sentences.length ? sentences[i + 1].end - 100 : Infinity;
  const t = Math.round(Math.max(Math.min(endMs, nextEnd), s.start + 100));
  const out = sentences.slice();
  out[i] = Object.assign({}, s, { end: t, words: tokensFromText(s.text, s.start, t), edited: true });
  if (i + 1 < out.length && out[i + 1].start < t) out[i + 1] = Object.assign({}, out[i + 1], { start: t, words: tokensFromText(out[i + 1].text, t, out[i + 1].end) });
  return out;
}

/** Hide / restore a sentence (user decision wins over the automatic filter). */
export function setHidden(sentences, id, hidden) {
  const i = indexOfId(sentences, id);
  const out = sentences.slice();
  out[i] = Object.assign({}, sentences[i], { hidden: !!hidden || undefined, userHidden: !!hidden, hiddenReason: hidden ? "Bạn đã ẩn" : undefined });
  return out;
}

/** Undo history of sentence arrays. */
export class History {
  constructor(limit) {
    this.limit = limit || 50;
    this.stack = [];
  }
  push(state) {
    this.stack.push(state);
    if (this.stack.length > this.limit) this.stack.shift();
  }
  pop() {
    return this.stack.pop();
  }
  get size() {
    return this.stack.length;
  }
  clear() {
    this.stack = [];
  }
}
