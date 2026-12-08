/* Cloud speech recognition (OpenAI-compatible /audio/transcriptions): Groq (default), OpenAI, others.
 * Pure helpers: build the request, read the answer, Vietnamese error messages. Network loop: src/asr/cloud-whisper.js. */
import { tokensFromVerbose } from "./segment.js";

export const ASR_CONFIG_KEY = "nsn.asr";
const MB = 1024 * 1024;

export const ASR_PROVIDERS = {
  groq: {
    label: "Groq (miễn phí, rất nhanh)",
    baseUrl: "https://api.groq.com/openai/v1",
    models: ["whisper-large-v3-turbo", "whisper-large-v3"],
    maxBytes: 25 * MB, // free tier file limit (larger with a paid plan)
    needsKey: true,
    keyUrl: "https://console.groq.com/keys"
  },
  openai: {
    label: "OpenAI (trả phí)",
    baseUrl: "https://api.openai.com/v1",
    models: ["whisper-1"],
    maxBytes: 25 * MB,
    needsKey: true,
    keyUrl: "https://platform.openai.com/api-keys"
  },
  custom: {
    label: "Máy chủ khác (tương thích OpenAI)",
    baseUrl: "",
    models: ["whisper-1"],
    maxBytes: 25 * MB,
    needsKey: false,
    keyUrl: ""
  }
};

export const ASR_DEFAULT_CONFIG = Object.freeze({ provider: "groq", apiKey: "", model: "", baseUrl: "", consent: false });

function str(value, max) {
  const s = String(value == null ? "" : value).trim();
  return max ? s.slice(0, max) : s;
}

export function normalizeAsrConfig(input) {
  const raw = input && typeof input === "object" ? input : {};
  const provider = Object.prototype.hasOwnProperty.call(ASR_PROVIDERS, raw.provider) ? raw.provider : "groq";
  return {
    provider: provider,
    apiKey: str(raw.apiKey, 300),
    model: str(raw.model, 120),
    baseUrl: str(raw.baseUrl, 300).replace(/\/+$/, ""),
    consent: raw.consent === true
  };
}

export function resolveAsr(config) {
  const c = normalizeAsrConfig(config);
  const p = ASR_PROVIDERS[c.provider];
  return {
    provider: c.provider,
    label: p.label,
    baseUrl: c.baseUrl || p.baseUrl,
    model: c.model || p.models[0],
    apiKey: c.apiKey,
    needsKey: p.needsKey,
    maxBytes: p.maxBytes
  };
}

/** Problem preventing cloud recognition, or "". */
export function asrConfigProblem(config) {
  const r = resolveAsr(config);
  if (!/^https?:\/\/[^/]+/i.test(r.baseUrl)) return "Chưa nhập địa chỉ máy chủ nhận dạng.";
  if (r.needsKey && !r.apiKey) return "Chưa nhập API key " + (r.provider === "groq" ? "Groq" : "") + ".";
  return "";
}

/**
 * { url, init } for one transcription request.
 * options.language: "en" | "vi" | "" (auto); options.prompt: text just before (helps continuity across chunks).
 */
export function buildTranscriptionRequest(config, blob, fileName, options) {
  const o = options || {};
  const r = resolveAsr(config);
  const form = new FormData();
  form.append("file", blob, fileName || "audio.wav");
  form.append("model", r.model);
  form.append("response_format", "verbose_json");
  form.append("timestamp_granularities[]", "word");
  form.append("timestamp_granularities[]", "segment");
  form.append("temperature", "0");
  if (o.language === "en" || o.language === "vi") form.append("language", o.language);
  if (o.prompt) form.append("prompt", str(o.prompt, 400));
  const headers = {};
  if (r.apiKey) headers.Authorization = "Bearer " + r.apiKey;
  return { url: r.baseUrl + "/audio/transcriptions", init: { method: "POST", headers: headers, body: form } };
}

const LANG_NAMES = { english: "en", en: "en", vietnamese: "vi", vi: "vi" };

/** "English" / "english" / "en" -> "en"; other languages -> their lowercase name; unknown -> "". */
export function languageCode(name) {
  const n = String(name || "").trim().toLowerCase();
  return LANG_NAMES[n] || n;
}

/** Read a verbose_json answer: { language, durationMs, tokens }. offsetMs = where this chunk starts in the file. */
export function parseTranscription(json, offsetMs) {
  const data = json && typeof json === "object" ? json : {};
  return {
    language: languageCode(data.language),
    durationMs: Math.round((Number(data.duration) || 0) * 1000),
    text: str(data.text),
    tokens: tokensFromVerbose(data, offsetMs || 0)
  };
}

/** Wait time asked by a 429 answer: Retry-After header (s) or "try again in 1m30.5s" in the body. */
export function retryAfterMs(headerValue, bodyText) {
  const h = Number(headerValue);
  if (Number.isFinite(h) && h > 0) return Math.ceil(h * 1000);
  const m = String(bodyText || "").match(/try again in\s+(?:(\d+)h)?(?:(\d+)m(?!s))?(?:([\d.]+)s)?(?:([\d.]+)ms)?/i);
  if (!m || (!m[1] && !m[2] && !m[3] && !m[4])) return 0;
  return Math.ceil((Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0)) * 1000 + Number(m[4] || 0));
}

/** Vietnamese message for an HTTP error from the transcription API. */
export function asrErrorMessage(status, bodyText) {
  const body = String(bodyText || "");
  if (status === 401 || status === 403 || /invalid api key|Incorrect API key/i.test(body)) return "API key nhận dạng không hợp lệ. Kiểm tra lại key trong Cài đặt → Nhận dạng giọng nói.";
  if (status === 413 || /too large|exceeds/i.test(body)) return "File gửi lên quá lớn so với giới hạn của máy chủ nhận dạng.";
  if (status === 429) {
    const wait = retryAfterMs(0, body);
    return "Đã dùng hết lượt nhận dạng miễn phí trong lúc này" + (wait ? " (thử lại sau khoảng " + Math.ceil(wait / 60000) + " phút)" : "") + ".";
  }
  if (status === 400 && /language/i.test(body)) return "Máy chủ không nhận ngôn ngữ đã chọn.";
  if (status === 400 && /file|audio|decode|media/i.test(body)) return "Máy chủ không đọc được file âm thanh này.";
  if (status === 0) return "Không kết nối được tới máy chủ nhận dạng. Kiểm tra mạng.";
  if (status >= 500) return "Máy chủ nhận dạng đang lỗi / quá tải (" + status + "). Thử lại sau ít phút.";
  const detail = body.match(/"message"\s*:\s*"([^"]{1,160})/);
  return "Máy chủ nhận dạng trả lỗi " + status + (detail ? ": " + detail[1] : ".");
}
