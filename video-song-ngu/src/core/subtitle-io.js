/* Read / write subtitle files: SRT, WebVTT, LRC, bilingual TXT, and the app's own project JSON. */
import { tokensFromText } from "./segment.js";

function pad(n, width) {
  return String(n).padStart(width || 2, "0");
}

/** 3723456 -> "01:02:03,456" (SRT) or "01:02:03.456" (VTT). */
export function formatTimestamp(ms, sep) {
  const t = Math.max(0, Math.round(Number(ms) || 0));
  const h = Math.floor(t / 3600000);
  const m = Math.floor((t % 3600000) / 60000);
  const s = Math.floor((t % 60000) / 1000);
  return pad(h) + ":" + pad(m) + ":" + pad(s) + (sep || ",") + pad(t % 1000, 3);
}

/** "01:02:03,456" / "02:03.456" / "1:02:03.4" -> ms (NaN when not a time). */
export function parseTimestamp(text) {
  const m = String(text || "").trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[.,](\d{1,3}))?$/);
  if (!m) return NaN;
  const frac = m[4] ? Number(m[4].padEnd(3, "0")) : 0;
  return ((Number(m[1] || 0) * 60 + Number(m[2])) * 60 + Number(m[3])) * 1000 + frac;
}

function cleanCueText(lines) {
  return lines
    .join(" ")
    .replace(/<[^>]+>/g, "") // <i>, <b>, <c.color>, <00:00:01.000>
    .replace(/\{\\[^}]*\}/g, "") // {\an8}
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sortAndFix(cues) {
  const list = cues.filter((c) => c.text && Number.isFinite(c.start) && Number.isFinite(c.end)).sort((a, b) => a.start - b.start);
  for (let i = 0; i < list.length - 1; i++) if (list[i].end > list[i + 1].start) list[i].end = list[i + 1].start;
  return list.filter((c) => c.end > c.start);
}

/** SRT and WebVTT share the "start --> end" block structure. Returns [{ start, end, text }]. */
export function parseSrtOrVtt(text) {
  const blocks = String(text || "")
    .replace(/^﻿/, "")
    .replace(/\r\n?/g, "\n")
    .split(/\n{2,}/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split("\n");
    const at = lines.findIndex((l) => l.includes("-->"));
    if (at < 0) continue;
    const [a, b] = lines[at].split("-->");
    const start = parseTimestamp(a);
    const end = parseTimestamp(String(b || "").trim().split(/\s+/)[0]);
    const body = cleanCueText(lines.slice(at + 1));
    if (Number.isFinite(start) && Number.isFinite(end) && body) cues.push({ start: start, end: end, text: body });
  }
  return sortAndFix(cues);
}

/** LRC ([mm:ss.xx] text). A line ends where the next starts (last one: +4 s or durationMs). */
export function parseLrc(text, durationMs) {
  const items = [];
  for (const line of String(text || "").replace(/\r\n?/g, "\n").split("\n")) {
    const stamps = [];
    let rest = line;
    let m;
    while ((m = rest.match(/^\s*\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/))) {
      const sec = Number(m[2].replace(":", "."));
      stamps.push(Math.round((Number(m[1]) * 60 + sec) * 1000));
      rest = rest.slice(m[0].length);
    }
    const body = cleanCueText([rest]);
    stamps.forEach((t) => items.push({ start: t, text: body }));
  }
  items.sort((a, b) => a.start - b.start);
  const cues = items.map((it, i) => ({
    start: it.start,
    end: i + 1 < items.length ? items[i + 1].start : Math.max(it.start + 4000, durationMs || 0),
    text: it.text
  }));
  return sortAndFix(cues.filter((c) => c.text));
}

/** Pick the parser from the file name / content. */
export function parseSubtitle(text, fileName, durationMs) {
  const name = String(fileName || "").toLowerCase();
  const body = String(text || "");
  if (name.endsWith(".lrc") || /^\s*\[\d{1,3}:\d{1,2}/m.test(body.slice(0, 2000))) {
    if (!body.includes("-->")) return parseLrc(body, durationMs);
  }
  return parseSrtOrVtt(body);
}

/** Cue list -> sentences (words spread over each cue's time). */
export function cuesToSentences(cues, makeId) {
  return cues.map((c) => ({
    id: makeId(),
    start: c.start,
    end: c.end,
    text: c.text,
    words: tokensFromText(c.text, c.start, c.end),
    tr: c.translated || ""
  }));
}

function lineFor(s, which) {
  if (which === "translated") return s.tr || "";
  if (which === "both") return [s.text, s.tr].filter(Boolean).join("\n");
  return s.text;
}

function visible(sentences) {
  return (sentences || []).filter((s) => !s.hidden);
}

/** which: "original" | "translated" | "both" (2 lines per cue). */
export function toSrt(sentences, which) {
  return visible(sentences)
    .map((s, i) => i + 1 + "\n" + formatTimestamp(s.start, ",") + " --> " + formatTimestamp(s.end, ",") + "\n" + lineFor(s, which))
    .join("\n\n") + "\n";
}

export function toVtt(sentences, which) {
  return "WEBVTT\n\n" + visible(sentences)
    .map((s) => formatTimestamp(s.start, ".") + " --> " + formatTimestamp(s.end, ".") + "\n" + lineFor(s, which))
    .join("\n\n") + "\n";
}

export function toLrc(sentences, which, title) {
  const stamp = (ms) => {
    const t = Math.max(0, Math.round(ms / 10));
    return "[" + pad(Math.floor(t / 6000)) + ":" + pad(Math.floor((t % 6000) / 100)) + "." + pad(t % 100) + "]";
  };
  const head = title ? "[ti:" + String(title).replace(/[\[\]\n]/g, " ") + "]\n" : "";
  return head + visible(sentences)
    .map((s) => stamp(s.start) + lineFor(s, which).replace(/\n/g, " / "))
    .join("\n") + "\n";
}

/** Readable bilingual text: "[00:12] original" + indented translation. */
export function toTxt(sentences, title) {
  const clock = (ms) => formatTimestamp(ms, ".").replace(/^00:/, "").slice(0, -4);
  const head = title ? title + "\n" + "=".repeat(Math.min(60, String(title).length)) + "\n\n" : "";
  return head + visible(sentences)
    .map((s) => "[" + clock(s.start) + "] " + s.text + (s.tr ? "\n        " + s.tr : ""))
    .join("\n\n") + "\n";
}

export const PROJECT_FORMAT = "nghesongngu-project";

/** Project (without the audio) as JSON, re-importable with the same audio file. */
export function toProjectJson(project) {
  return JSON.stringify(
    {
      format: PROJECT_FORMAT,
      version: 1,
      name: project.name,
      fileName: project.fileName,
      lang: project.lang,
      targetLang: project.targetLang,
      durationMs: project.durationMs,
      sentences: (project.sentences || []).map((s) => ({
        start: s.start,
        end: s.end,
        text: s.text,
        tr: s.tr || "",
        words: s.words,
        hidden: s.hidden || undefined,
        hiddenReason: s.hiddenReason || undefined
      }))
    },
    null,
    1
  );
}

/** Parse a project JSON export. Returns { name, lang, targetLang, sentences } or throws a Vietnamese error. */
export function parseProjectJson(text, makeId) {
  let data;
  try {
    data = JSON.parse(String(text || "").replace(/^﻿/, ""));
  } catch (err) {
    throw new Error("File JSON không đọc được.");
  }
  if (!data || data.format !== PROJECT_FORMAT || !Array.isArray(data.sentences)) throw new Error("Đây không phải file dự án VideoSongNgu / NgheSongNgu.");
  const sentences = data.sentences
    .filter((s) => s && Number.isFinite(Number(s.start)) && Number.isFinite(Number(s.end)) && s.text)
    .map((s) => ({
      id: makeId(),
      start: Number(s.start),
      end: Number(s.end),
      text: String(s.text),
      tr: String(s.tr || ""),
      words: Array.isArray(s.words) && s.words.length ? s.words.map((w) => ({ text: String(w.text), start: Number(w.start), end: Number(w.end) })) : tokensFromText(s.text, Number(s.start), Number(s.end)),
      hidden: s.hidden === true || undefined,
      hiddenReason: s.hiddenReason || undefined
    }));
  return { name: String(data.name || ""), lang: data.lang === "vi" ? "vi" : data.lang === "en" ? "en" : "", targetLang: data.targetLang || "", sentences: sentences };
}
