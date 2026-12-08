/* Cloud recognition loop: send the file (or ~10-minute WAV pieces cut at quiet points), wait on rate limits. */
import { buildTranscriptionRequest, parseTranscription, asrErrorMessage, retryAfterMs, resolveAsr } from "../core/cloud-asr.js";

const TIMEOUT_MS = 10 * 60 * 1000;
export const CLOUD_WINDOW_MS = 10 * 60 * 1000; // 10 min of 16 kHz mono WAV ≈ 19 MB < 25 MB (Groq free tier)
export const CLOUD_SEARCH_MS = 60 * 1000;

function errorWith(message, status, extra) {
  const err = new Error(message);
  err.status = status || 0;
  return Object.assign(err, extra || {});
}

/** Can the original file be sent as it is (one request, no re-encoding)? */
export function canSendWhole(config, file) {
  const r = resolveAsr(config);
  const okType = /\.(mp3|m4a|mp4|mpeg|mpga|wav|webm|ogg|flac|opus)$/i.test(file.name || "") || /^audio\//.test(file.type || "");
  return okType && file.size > 0 && file.size <= r.maxBytes - 512 * 1024;
}

/**
 * Transcribe one piece. Returns parseTranscription(...) output.
 * options: { language, prompt, offsetMs, signal, onWait(ms) }. Retries on 429 / 5xx a few times.
 */
export async function transcribePiece(config, blob, fileName, options) {
  const o = options || {};
  for (let attempt = 0; ; attempt++) {
    const req = buildTranscriptionRequest(config, blob, fileName, { language: o.language, prompt: o.prompt });
    const controller = new AbortController();
    const onAbort = () => controller.abort();
    if (o.signal) o.signal.addEventListener("abort", onAbort);
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let response;
    try {
      response = await (o.fetch || fetch)(req.url, Object.assign({ signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer" }, req.init));
    } catch (err) {
      if (o.signal && o.signal.aborted) throw errorWith("Đã dừng.", -1, { aborted: true });
      if (attempt < 2) {
        await wait(3000 * (attempt + 1), o.signal);
        continue;
      }
      throw errorWith(asrErrorMessage(0, ""), 0);
    } finally {
      clearTimeout(timer);
      if (o.signal) o.signal.removeEventListener("abort", onAbort);
    }
    if (response.ok) return parseTranscription(await response.json(), o.offsetMs || 0);
    const body = await response.text().catch(() => "");
    const status = response.status;
    if ((status === 429 || status >= 500) && attempt < 4) {
      let ms = status === 429 ? retryAfterMs(response.headers.get("retry-after"), body) : 0;
      if (!ms) ms = 5000 * 2 ** attempt;
      if (ms > 15 * 60 * 1000) throw errorWith(asrErrorMessage(status, body), status, { retryAfterMs: ms });
      if (o.onWait) o.onWait(ms);
      await wait(ms, o.signal);
      continue;
    }
    throw errorWith(asrErrorMessage(status, body), status, { retryAfterMs: status === 429 ? retryAfterMs(response.headers.get("retry-after"), body) : 0 });
  }
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(resolve, ms);
    if (signal)
      signal.addEventListener(
        "abort",
        () => {
          clearTimeout(t);
          reject(errorWith("Đã dừng.", -1, { aborted: true }));
        },
        { once: true }
      );
  });
}
