/* Speech recognition output -> timed tokens -> sentences.
 * Token: { text, start, end } (ms, text keeps its punctuation). Sentence: { id, start, end, text, words: tokens }.
 * Sentence rules follow SubSongNgu's merging of YouTube auto captions (punctuation, pauses, ~12 s max). */

const SENTENCE_END = /[.!?…。]+["'”’)\]]*$/;
const CLAUSE_END = /[,;:—–]["'”’)\]]*$/;
// Words ending with "." that usually don't end a sentence.
const ABBREVIATIONS = new Set(["mr.", "mrs.", "ms.", "dr.", "prof.", "st.", "vs.", "etc.", "e.g.", "i.e.", "u.s.", "u.k.", "a.m.", "p.m.", "no.", "jr.", "sr."]);

export const SENTENCE_DEFAULTS = Object.freeze({ maxGapMs: 700, hardGapMs: 1500, maxDurationMs: 12000, softDurationMs: 4000 });

/** Letters/digits only, lowercase (for matching words with the punctuated segment text). */
export function normWord(text) {
  return String(text || "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

function ms(sec) {
  return Math.round((Number(sec) || 0) * 1000);
}

/** Spread a text over [startMs, endMs]: one token per space-separated word, time proportional to length. */
export function tokensFromText(text, startMs, endMs) {
  const parts = String(text || "").normalize("NFC").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return [];
  const total = parts.reduce((n, p) => n + p.length + 1, 0);
  const span = Math.max(0, endMs - startMs);
  let pos = 0;
  return parts.map((p) => {
    const start = startMs + Math.round((span * pos) / total);
    pos += p.length + 1;
    const end = pos >= total ? endMs : startMs + Math.round((span * (pos - 1)) / total);
    return { text: p, start: start, end: Math.max(end, start) };
  });
}

/** Is this segment probably not real speech (OpenAI/Groq verbose_json quality fields)? */
function suspiciousSegment(seg) {
  const noSpeech = Number(seg.no_speech_prob);
  const logprob = Number(seg.avg_logprob);
  const compression = Number(seg.compression_ratio);
  return (noSpeech > 0.6 && logprob < -1) || compression > 2.6 || noSpeech > 0.9;
}

/**
 * OpenAI-compatible verbose_json ({ segments:[{start,end,text,...}], words:[{word,start,end}] }, seconds)
 * -> tokens with punctuation taken from the segment text and times from the word list.
 */
export function tokensFromVerbose(data, offsetMs) {
  const off = offsetMs || 0;
  const segments = Array.isArray(data && data.segments) ? data.segments : [];
  const words = (Array.isArray(data && data.words) ? data.words : []).map((w) => ({
    norm: normWord(w.word),
    start: off + ms(w.start),
    end: off + ms(w.end)
  }));
  if (!segments.length) {
    if (words.length) return (data.words || []).map((w, i) => ({ text: String(w.word).trim(), start: words[i].start, end: words[i].end })).filter((t) => t.text);
    return data && data.text ? tokensFromText(data.text, off, off + ms(data.duration)) : [];
  }
  const tokens = [];
  let wi = 0;
  for (const seg of segments) {
    const segStart = off + ms(seg.start);
    const segEnd = off + ms(seg.end);
    const parts = String(seg.text || "").normalize("NFC").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) continue;
    const bad = suspiciousSegment(seg);
    // Words belonging to this segment (by midpoint), in order.
    const segWords = [];
    while (wi < words.length && (words[wi].start + words[wi].end) / 2 <= segEnd + 50) {
      segWords.push(words[wi]);
      wi++;
    }
    const out = [];
    let j = 0;
    for (const part of parts) {
      const n = normWord(part);
      if (!n) {
        // Pure punctuation ("-", "—"): glue to the previous token.
        if (out.length) out[out.length - 1].text += " " + part;
        else out.push({ text: part, start: null, end: null });
        continue;
      }
      // Look ahead a little for the word(s) matching this part (ASR word lists sometimes skip/split words).
      let matched = false;
      for (let look = j; look < Math.min(segWords.length, j + 4) && !matched; look++) {
        let acc = "";
        for (let k = look; k < segWords.length && acc.length < n.length; k++) {
          acc += segWords[k].norm;
          if (acc === n) {
            out.push({ text: part, start: segWords[look].start, end: segWords[k].end });
            j = k + 1;
            matched = true;
            break;
          }
          if (!n.startsWith(acc)) break;
        }
      }
      if (!matched) out.push({ text: part, start: null, end: null });
    }
    fillTimes(out, segStart, segEnd);
    out.forEach((t) => {
      if (bad) t.bad = true;
      tokens.push(t);
    });
  }
  return tokens;
}

/** Give tokens without times a time between their timed neighbours (or the segment bounds). */
function fillTimes(tokens, segStart, segEnd) {
  let i = 0;
  while (i < tokens.length) {
    if (tokens[i].start != null) {
      i++;
      continue;
    }
    let k = i;
    while (k < tokens.length && tokens[k].start == null) k++;
    const from = i > 0 ? tokens[i - 1].end : segStart;
    const to = k < tokens.length ? tokens[k].start : segEnd;
    const spread = tokensFromText(tokens.slice(i, k).map((t) => t.text).join(" "), from, Math.max(from, to));
    for (let n = i; n < k; n++) {
      tokens[n].start = spread[n - i] ? spread[n - i].start : from;
      tokens[n].end = spread[n - i] ? spread[n - i].end : from;
    }
    i = k;
  }
}

/** transformers.js word chunks ([{ text, timestamp: [s, e] }], seconds) -> tokens. */
export function tokensFromChunks(chunks, offsetMs, windowEndMs) {
  const off = offsetMs || 0;
  const out = [];
  for (const c of chunks || []) {
    const text = String(c.text || "").normalize("NFC").trim();
    if (!text) continue;
    const ts = c.timestamp || [];
    const start = off + ms(ts[0]);
    let end = ts[1] == null ? start + 300 : off + ms(ts[1]);
    if (windowEndMs) end = Math.min(end, windowEndMs);
    out.push({ text: text, start: start, end: Math.max(start, end) });
  }
  return out;
}

function endsSentence(text) {
  const t = String(text || "");
  if (!SENTENCE_END.test(t)) return false;
  return !ABBREVIATIONS.has(t.toLowerCase().replace(/["'”’)\]]+$/, ""));
}

/** Join token texts with spaces (no space before closing punctuation glued as separate tokens). */
export function joinTokens(tokens) {
  return tokens
    .map((t) => t.text)
    .join(" ")
    .replace(/\s+([,.!?;:…%)\]”’])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

let idCounter = 0;
export function sentenceId() {
  idCounter = (idCounter + 1) % 1e6;
  return "s" + Date.now().toString(36) + idCounter.toString(36) + Math.random().toString(36).slice(2, 5);
}

function makeSentence(tokens) {
  const words = tokens.map((t) => ({ text: t.text, start: t.start, end: t.end }));
  const s = { id: sentenceId(), start: tokens[0].start, end: Math.max(tokens[tokens.length - 1].end, tokens[0].start + 200), text: joinTokens(tokens), words: words, tr: "" };
  const bad = tokens.filter((t) => t.bad).length;
  if (bad && bad >= tokens.length / 2) s.suspicious = true;
  return s;
}

/**
 * Group tokens into sentences. Break:
 *  - after a token ending a sentence (. ! ? …), except common abbreviations;
 *  - before a token after a long pause (hardGapMs), or a medium pause (maxGapMs) once the sentence is long enough
 *    or the previous token ends a clause (comma...);
 *  - when the sentence would last more than maxDurationMs: at the last comma if any, else before this token.
 */
export function buildSentences(tokens, options) {
  const o = Object.assign({}, SENTENCE_DEFAULTS, options || {});
  const list = (tokens || []).filter((t) => t && String(t.text || "").trim()).slice().sort((a, b) => a.start - b.start);
  const sentences = [];
  let cur = [];
  const flush = (part) => {
    if (part.length) sentences.push(makeSentence(part));
  };
  for (const tok of list) {
    if (cur.length) {
      const prev = cur[cur.length - 1];
      const gap = tok.start - prev.end;
      const dur = prev.end - cur[0].start;
      const breakByGap = gap > o.hardGapMs || (gap > o.maxGapMs && (dur > o.softDurationMs || CLAUSE_END.test(prev.text)));
      if (breakByGap) {
        flush(cur);
        cur = [];
      } else if (tok.end - cur[0].start > o.maxDurationMs) {
        let cutAt = -1;
        for (let k = cur.length - 1; k > 0; k--) {
          if (CLAUSE_END.test(cur[k].text)) {
            cutAt = k + 1;
            break;
          }
        }
        if (cutAt > 0 && cutAt < cur.length) {
          flush(cur.slice(0, cutAt));
          cur = cur.slice(cutAt);
        } else {
          flush(cur);
          cur = [];
        }
      }
    }
    cur.push(tok);
    if (endsSentence(tok.text)) {
      flush(cur);
      cur = [];
    }
  }
  flush(cur);
  // Sentences must not overlap (the player finds the current one by binary search).
  for (let i = 0; i < sentences.length - 1; i++) {
    if (sentences[i].end > sentences[i + 1].start) sentences[i].end = Math.max(sentences[i].start + 1, sentences[i + 1].start);
  }
  return sentences;
}

/** Re-time the words of a sentence whose text was edited (spread over its time span). */
export function retimeWords(sentence) {
  return tokensFromText(sentence.text, sentence.start, sentence.end);
}
