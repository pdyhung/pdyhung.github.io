/* Open projects ("sessions") and the background work on them: speech recognition, then translation.
 * Work keeps running while the user moves around the app (same tab). Results are saved after every piece,
 * so closing the tab loses at most one piece: the library offers "Tiếp tục". */
import { decodeToMono16k, computePeaks, sliceMs, ASR_RATE } from "../core/audio.js";
import { decodeBlobStreaming, UnsupportedMedia } from "../core/audio-stream.js";
import { frameRms, speechRegions, planWindows, speechCoverage } from "../core/vad.js";
import { encodeWav } from "../core/wav.js";
import { buildSentences, tokensFromChunks } from "../core/segment.js";
import { flagHallucinations } from "../core/hallucination.js";
import { asrConfigProblem } from "../core/cloud-asr.js";
import { STATUS, targetLangOf, asrProgress } from "../core/project.js";
import { detectLang } from "../core/langdetect.js";
import { buildTranslatePrompt, parseTranslatedLines, AI_SYSTEM_TRANSLATE } from "../core/ai.js";
import { findCueIndex, lastStartedIndex } from "../core/timeline.js";
import { transcribePiece, canSendWhole, CLOUD_WINDOW_MS, CLOUD_SEARCH_MS } from "../asr/cloud-whisper.js";
import { LocalWhisper, pickLocalModel, LOCAL_WINDOW_MS, LOCAL_SEARCH_MS } from "../asr/local-whisper.js";
import { getAsrConfig, getSettings, getAiConfig, aiTranslateEnabled, ai, translateWithBrowser, browserTranslatorState, gtxTranslateLines } from "./services.js";

const FRAME_MS = 30;
const PEAKS = 2400;

// ---------------------------------------------------------------- sessions
class Session {
  constructor(repo, project) {
    this.repo = repo;
    this.project = project;
    this.listeners = new Set();
    this.saveTimer = 0;
    this.job = null; // { kind, phase, progress, message, controller, startedAt }
  }
  on(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  emit(what) {
    this.listeners.forEach((fn) => fn(what || "project", this));
  }
  /** Change the project (mutator gets a shallow copy), save soon (or now), notify views. */
  async update(mutator, options) {
    const next = Object.assign({}, this.project);
    mutator(next);
    this.project = next;
    this.emit((options && options.what) || "project");
    clearTimeout(this.saveTimer);
    if (options && options.now) return this.save();
    this.saveTimer = setTimeout(() => this.save().catch(() => {}), (options && options.delay) || 600);
  }
  async save() {
    clearTimeout(this.saveTimer);
    this.project = await this.repo.saveProject(this.project);
    return this.project;
  }
  setJob(job) {
    this.job = job;
    this.emit("job");
  }
}

const sessions = new Map();
let repoRef = null;

export function initJobs(repo) {
  repoRef = repo;
}

export async function openSession(id) {
  if (sessions.has(id)) return sessions.get(id);
  const project = await repoRef.getProject(id);
  if (!project) return null;
  const s = new Session(repoRef, project);
  sessions.set(id, s);
  return s;
}

export function existingSession(id) {
  return sessions.get(id) || null;
}

export function forgetSession(id) {
  const s = sessions.get(id);
  if (s && s.job && s.job.controller) s.job.controller.abort();
  sessions.delete(id);
}

/** Running jobs (for the library page). */
export function runningJobs() {
  const out = {};
  sessions.forEach((s, id) => {
    if (s.job) out[id] = s.job;
  });
  return out;
}

// ---------------------------------------------------------------- audio preparation
const audioCache = new Map(); // id -> { samples, rms, regions } (only the open project + running jobs)

/** Decode the stored audio (16 kHz mono), compute waveform / speech regions once and keep them on the project. */
export async function prepareAudio(session) {
  const id = session.project.id;
  if (audioCache.has(id)) return audioCache.get(id);
  const blob = await repoRef.getAudio(id);
  if (!blob) throw new Error("Không còn file video của bài này. Hãy nhập lại file.");
  let decoded;
  try {
    decoded = await decodeStored(blob, session);
  } catch (err) {
    if (err.aborted || err.tooBig) throw err;
    throw new Error("Trình duyệt không đọc được tiếng của video này (" + (err.message || "lỗi giải mã") + "). Video có thể không có tiếng, hoặc dùng định dạng âm thanh trình duyệt không hỗ trợ — thử chuyển sang MP4 (H.264 + AAC) rồi nhập lại, hoặc nhập file phụ đề có sẵn.");
  }
  const rms = frameRms(decoded.samples, ASR_RATE, FRAME_MS);
  const regions = speechRegions(rms, FRAME_MS);
  const data = { samples: decoded.samples, rms: rms, regions: regions, durationMs: decoded.durationMs };
  audioCache.clear(); // keep memory for one file only
  audioCache.set(id, data);
  if (!session.project.peaks || !session.project.durationMs) {
    const peaks = Array.from(computePeaks(decoded.samples, PEAKS), (v) => Math.round(v * 1000) / 1000);
    await session.update((p) => {
      p.peaks = peaks;
      p.durationMs = p.durationMs || decoded.durationMs;
      p.speech = regions;
    }, { now: true, what: "audio" });
  }
  return data;
}

/**
 * Video files can be several GB: read them in pieces and decode only the audio track (WebCodecs).
 * The old way (whole file in memory + decodeAudioData) crashed the tab with "Out of Memory" on long videos,
 * so it is only a fallback for small files in formats the streaming decoder doesn't handle.
 */
const WHOLE_DECODE_MAX_BYTES = 200 * 1024 * 1024;

async function decodeStored(blob, session) {
  const report = (f) => {
    if (session.job && session.job.kind === "asr") setProgress(session, { phase: "Đang tách tiếng từ video: " + Math.round(f * 100) + "%…" });
  };
  try {
    return await decodeBlobStreaming(blob, { onProgress: report, durationMs: session.project.durationMs, signal: session.job && session.job.controller ? session.job.controller.signal : null });
  } catch (err) {
    if (err.aborted) throw err;
    console.warn("Streaming audio decode failed, trying the whole-file decoder:", err);
    if (blob.size > WHOLE_DECODE_MAX_BYTES) {
      throw Object.assign(new Error("Không tách được tiếng của video này theo từng phần (" + err.message + "), và file quá lớn (" + Math.round(blob.size / 1048576) + " MB) để giải mã cả một lần mà không làm treo trình duyệt. Hãy chuyển video sang MP4 (H.264 + AAC) hoặc WebM (Opus) rồi nhập lại, hoặc nhập file phụ đề có sẵn."), { tooBig: true });
    }
    return decodeToMono16k(await blob.arrayBuffer());
  }
}

export function releaseAudio(id) {
  const s = sessions.get(id);
  if (s && s.job) return; // still working on it
  audioCache.delete(id);
}

// ---------------------------------------------------------------- speech recognition
const localWhisper = new LocalWhisper();

function keepOld(oldList, newList) {
  // Sentences that did not change keep their id, translation and user decisions.
  const byKey = new Map(oldList.map((s) => [s.start + "|" + s.text, s]));
  return newList.map((s) => {
    const old = byKey.get(s.start + "|" + s.text);
    if (!old) return s;
    return Object.assign({}, s, { id: old.id, tr: old.tr, hidden: old.userHidden != null ? old.hidden : s.hidden, userHidden: old.userHidden, hiddenReason: old.userHidden != null ? old.hiddenReason : s.hiddenReason });
  });
}

function rebuildSentences(project, regions) {
  const tokens = [];
  for (const w of project.asr.windows) if (w.done && w.tokens) tokens.push(...w.tokens);
  const built = flagHallucinations(buildSentences(tokens), regions);
  return keepOld(project.sentences || [], built);
}

function setProgress(session, patch) {
  session.setJob(Object.assign({}, session.job, patch));
}

/**
 * Recognize the project's audio (resumes where it stopped). Then translates.
 * Errors are stored on the project (status "error") and shown by the views.
 */
export async function startRecognition(session) {
  if (session.job) return;
  const controller = new AbortController();
  session.setJob({ kind: "asr", phase: "Đang chuẩn bị âm thanh…", progress: asrProgress(session.project), controller: controller, startedAt: Date.now() });
  try {
    await session.update((p) => {
      p.status = STATUS.PROCESSING;
      p.error = "";
    }, { now: true });
    const audio = await prepareAudio(session);
    const project = session.project;
    const local = project.source === "local";
    const asrConfig = getAsrConfig();
    if (!local) {
      const problem = asrConfigProblem(asrConfig);
      if (problem) throw new Error(problem + " Mở Cài đặt → Nhận dạng giọng nói.");
    }
    const blob = await repoRef.getAudio(project.id);
    if (!project.asr.windows.length) {
      let windows;
      if (local) windows = planWindows(audio.durationMs, audio.rms, FRAME_MS, LOCAL_WINDOW_MS, LOCAL_SEARCH_MS);
      else if (canSendWhole(asrConfig, { name: project.fileName, type: blob.type, size: blob.size })) windows = [{ start: 0, end: audio.durationMs, whole: true }];
      else windows = planWindows(audio.durationMs, audio.rms, FRAME_MS, CLOUD_WINDOW_MS, CLOUD_SEARCH_MS);
      await session.update((p) => {
        p.asr = Object.assign({}, p.asr, { windows: windows.map((w) => Object.assign({ done: false, tokens: null }, w)) });
        p.durationMs = audio.durationMs;
      }, { now: true });
    }

    let choice = null;
    if (local) {
      choice = await pickLocalModel(getSettings().localQuality);
      setProgress(session, { phase: "Đang tải mô hình " + choice.label + " (~" + choice.mb + " MB, chỉ lần đầu)…" });
      localWhisper.onDownload = (m) => {
        if (m.total) setProgress(session, { phase: "Đang tải mô hình nhận dạng: " + Math.round((m.loaded / m.total) * 100) + "% (" + Math.round(m.total / 1048576) + " MB, chỉ lần đầu)" });
      };
      const abort = () => localWhisper.terminate();
      controller.signal.addEventListener("abort", abort, { once: true });
      await localWhisper.load(choice);
      await session.update((p) => {
        p.asr = Object.assign({}, p.asr, { model: choice.model + " (" + choice.device + ")" });
      });
    }

    const started = Date.now();
    const startProgress = asrProgress(session.project);
    for (let i = 0; i < session.project.asr.windows.length; i++) {
      if (controller.signal.aborted) throw Object.assign(new Error("Đã dừng."), { aborted: true });
      const w = session.project.asr.windows[i];
      if (w.done) continue;
      const progress = asrProgress(session.project);
      const elapsed = Date.now() - started;
      const eta = progress > startProgress && elapsed > 3000 ? (elapsed / (progress - startProgress)) * (1 - progress) : 0;
      setProgress(session, {
        phase: local ? "Đang nhận dạng trên máy (" + (choice.device === "webgpu" ? "WebGPU" : "CPU") + ")…" : w.whole ? "Đang gửi file tới máy chủ nhận dạng…" : "Đang nhận dạng đoạn " + (i + 1) + "/" + session.project.asr.windows.length + "…",
        progress: progress,
        etaMs: eta
      });
      let lang = session.project.lang || (session.project.requestedLang === "en" || session.project.requestedLang === "vi" ? session.project.requestedLang : "");
      if (local && !lang) lang = "en"; // the on-device model can't detect the language: the dialog asks for it
      let tokens = [];
      let detected = "";
      if (local) {
        if (speechCoverage(audio.regions, w.start, w.end) < 0.02) {
          tokens = []; // silence / music only: nothing to recognize (and nothing to hallucinate)
        } else {
          const out = await localWhisper.transcribe(sliceMs(audio.samples, ASR_RATE, w.start, w.end), lang);
          tokens = tokensFromChunks(out.chunks, w.start, w.end);
          detected = lang || detectLang(out.text);
          if (!lang && out.text.trim().split(/\s+/).length >= 4 && !detected) throw unsupported();
        }
      } else {
        const prev = session.project.asr.windows.slice(0, i).filter((x) => x.tokens).flatMap((x) => x.tokens);
        const prompt = prev.slice(-40).map((t) => t.text).join(" ");
        const piece = w.whole ? blob : new Blob([encodeWav(sliceMs(audio.samples, ASR_RATE, w.start, w.end), ASR_RATE)], { type: "audio/wav" });
        const name = w.whole ? project.fileName || "audio.mp3" : "part-" + (i + 1) + ".wav";
        const out = await transcribePiece(asrConfig, piece, name, {
          language: lang,
          prompt: prompt,
          offsetMs: w.whole ? 0 : w.start,
          signal: controller.signal,
          onWait: (ms) => setProgress(session, { phase: "Máy chủ báo hết lượt tạm thời — tự thử lại sau " + Math.ceil(ms / 1000) + " giây…" })
        });
        tokens = out.tokens;
        detected = out.language;
        if (!lang && detected && detected !== "en" && detected !== "vi" && out.text.trim()) throw unsupported();
      }
      await session.update((p) => {
        const windows = p.asr.windows.slice();
        windows[i] = Object.assign({}, windows[i], { done: true, tokens: tokens });
        p.asr = Object.assign({}, p.asr, { windows: windows });
        if (!p.lang && (detected === "en" || detected === "vi")) p.lang = detected;
        p.sentences = rebuildSentences(p, audio.regions);
      }, { now: true, what: "sentences" });
    }
    if (!session.project.sentences.some((s) => !s.hidden)) {
      throw new Error("Không nhận ra lời nói nào trong file này (có thể chỉ có nhạc hoặc im lặng).");
    }
    await session.update((p) => {
      if (!p.lang) p.lang = detectLang(p.sentences.map((s) => s.text).join(" ")) || "en";
      p.targetLang = targetLangOf(p.lang);
      p.status = STATUS.READY;
      p.error = "";
      // Word timings are now in the sentences: drop the per-window copies (smaller project).
      p.asr = Object.assign({}, p.asr, { windows: p.asr.windows.map((w) => Object.assign({}, w, { tokens: null })) });
    }, { now: true });
    session.setJob(null);
    startTranslation(session);
  } catch (err) {
    const aborted = err && (err.aborted || err.status === -1);
    await session.update((p) => {
      p.status = aborted ? STATUS.PAUSED : STATUS.ERROR;
      p.error = aborted ? "" : String((err && err.message) || err);
    }, { now: true }).catch(() => {});
    session.setJob(null);
  }
}

function unsupported() {
  return new Error("Chỉ hỗ trợ tiếng Anh và tiếng Việt — file này có vẻ là ngôn ngữ khác. Nếu chắc là Anh/Việt, nhập lại và chọn ngôn ngữ cụ thể.");
}

export function stopJob(session) {
  if (session.job && session.job.controller) session.job.controller.abort();
  if (session.project.source === "local") localWhisper.terminate();
}

/** Import finished sentences (subtitle files): ready right away, then translate what is missing. */
export async function finishImported(session) {
  try {
    await prepareAudio(session);
  } catch (err) {
    /* waveform is optional */
  }
  startTranslation(session);
}

// ---------------------------------------------------------------- translation
const AI_BATCH = 30;
const GOOGLE_BATCH = 40;

/** Which source to use now: "ai" | "browser" | "google". */
async function chooseSource(from, to) {
  const pref = getSettings().translateSource;
  const aiOn = getAiConfig().enabled;
  if (pref === "ai" || (pref === "auto" && aiOn && aiTranslateEnabled())) {
    if (aiOn) return "ai";
  }
  if (pref === "google") return "google";
  const state = await browserTranslatorState(from, to);
  if (state === "available") return "browser";
  return "google";
}

/** Sentences still to translate, starting at the one being listened to. */
function pendingOrder(sentences, aroundMs, onlyIds) {
  const visible = sentences.filter((s) => !s.hidden && !s.tr && s.text && (!onlyIds || onlyIds.includes(s.id)));
  if (!visible.length) return [];
  let at = Math.max(0, lastStartedIndex(visible, aroundMs || 0));
  return visible.slice(at).concat(visible.slice(0, at));
}

/**
 * Translate missing lines (all, or onlyIds). Runs in the background; the session's job shows progress.
 * options: { aroundMs, onlyIds, force: retranslate everything with the current source }
 */
export async function startTranslation(session, options) {
  const o = options || {};
  if (session.job) {
    if (session.job.kind === "translate") session.pendingTranslate = Object.assign({}, session.pendingTranslate, o);
    return;
  }
  const p0 = session.project;
  if (p0.status !== STATUS.READY || !p0.lang) return;
  if (o.force) {
    await session.update((p) => {
      p.sentences = p.sentences.map((s) => Object.assign({}, s, { tr: "" }));
    });
  }
  const from = p0.lang;
  const to = targetLangOf(from);
  const controller = new AbortController();
  let todo = pendingOrder(session.project.sentences, o.aroundMs != null ? o.aroundMs : session.project.position, o.onlyIds);
  if (!todo.length) return;
  const total = todo.length;
  let source = await chooseSource(from, to);
  session.setJob({ kind: "translate", phase: "Đang dịch…", progress: 0, controller: controller, startedAt: Date.now() });
  const labels = { ai: "AI", browser: "bộ dịch trong trình duyệt", google: "Google Dịch" };
  let lastError = "";
  try {
    while (todo.length) {
      if (controller.signal.aborted) break;
      const batch = todo.slice(0, source === "ai" ? AI_BATCH : source === "google" ? GOOGLE_BATCH : 15);
      setProgress(session, { phase: "Đang dịch bằng " + labels[source] + "… " + (total - todo.length) + "/" + total, progress: (total - todo.length) / total });
      let lines;
      try {
        lines = await translateBatch(source, session.project, batch, from, to, controller.signal);
      } catch (err) {
        if (controller.signal.aborted) break;
        lastError = String((err && err.message) || err);
        const next = source === "ai" ? ((await browserTranslatorState(from, to)) === "available" ? "browser" : "google") : source === "browser" ? "google" : null;
        if (!next) throw err;
        source = next;
        continue;
      }
      const map = new Map(batch.map((s, i) => [s.id, { text: s.text, tr: lines[i] || "" }]));
      await session.update((p) => {
        p.sentences = p.sentences.map((s) => {
          const t = map.get(s.id);
          return t && t.text === s.text && t.tr ? Object.assign({}, s, { tr: t.tr }) : s;
        });
        p.trSource = source;
      }, { what: "translation" });
      const done = new Set(batch.map((s) => s.id));
      todo = todo.filter((s) => !done.has(s.id));
    }
    await session.save();
  } catch (err) {
    await session.update((p) => {
      p.trError = "Chưa dịch được: " + String((err && err.message) || err);
    }, { now: true }).catch(() => {});
  }
  session.setJob(null);
  if (lastError && !session.project.trError) console.warn("[VideoSongNgu] translation fallback:", lastError);
  if (session.pendingTranslate) {
    const next = session.pendingTranslate;
    session.pendingTranslate = null;
    startTranslation(session, next);
  }
}

async function translateBatch(source, project, batch, from, to, signal) {
  const texts = batch.map((s) => s.text);
  if (source === "ai") {
    const first = project.sentences.findIndex((s) => s.id === batch[0].id);
    const context = project.sentences.slice(Math.max(0, first - 3), first).filter((s) => !s.hidden).map((s) => s.text);
    const answer = await ai.callJson(AI_SYSTEM_TRANSLATE, buildTranslatePrompt(texts, from, to, context, project.name), 6000, signal);
    const lines = parseTranslatedLines(answer.obj, texts.length);
    if (!lines) throw new Error("AI trả về số câu không khớp.");
    return lines;
  }
  if (source === "browser") return translateWithBrowser(texts, from, to);
  return gtxTranslateLines(texts, from, to);
}

/** Translation for one sentence right now (lookup card / edited line). */
export async function translateOne(text, from, to) {
  const source = await chooseSource(from, to);
  const project = { sentences: [], name: "" };
  const s = { id: "one", text: text };
  try {
    return (await translateBatch(source, project, [s], from, to))[0];
  } catch (err) {
    if (source !== "google") return (await gtxTranslateLines([text], from, to))[0];
    throw err;
  }
}

export { findCueIndex };
