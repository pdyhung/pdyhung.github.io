/* Web Worker: Whisper on this computer with transformers.js (WebGPU when available, else WASM). */
// Local copy first (npm run vendor); the published website leaves it out and loads the same pinned version from jsDelivr.
const TRANSFORMERS_CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
// The message handler is installed right away (below); messages that arrive while the library loads wait for it.
const ready = import("../../vendor/transformers/transformers.min.js")
  .catch(() => import(TRANSFORMERS_CDN))
  .then((lib) => {
    lib.env.allowLocalModels = false;
    lib.env.useBrowserCache = true;
    lib.env.backends.onnx.wasm.wasmPaths = new URL("../../vendor/transformers/", import.meta.url).href;
    return lib;
  });

let asr = null;
let loadedKey = "";

async function load(msg) {
  const key = msg.model + "|" + msg.device + "|" + JSON.stringify(msg.dtype);
  if (asr && loadedKey === key) return;
  if (asr && asr.dispose) await asr.dispose().catch(() => {});
  asr = null;
  const files = {};
  const { pipeline } = await ready;
  asr = await pipeline("automatic-speech-recognition", msg.model, {
    device: msg.device,
    dtype: msg.dtype,
    progress_callback: (p) => {
      if (p.status === "progress" && p.file) {
        files[p.file] = { loaded: p.loaded || 0, total: p.total || 0 };
        const all = Object.values(files);
        self.postMessage({ type: "download", loaded: all.reduce((n, f) => n + f.loaded, 0), total: all.reduce((n, f) => n + f.total, 0), file: p.file });
      }
    }
  });
  loadedKey = key;
}

self.onmessage = async (event) => {
  const msg = event.data;
  try {
    if (msg.type === "load") {
      await load(msg);
      self.postMessage({ type: "loaded", id: msg.id });
    } else if (msg.type === "transcribe") {
      const options = { return_timestamps: "word", chunk_length_s: 30, task: "transcribe" };
      if (msg.language === "en" || msg.language === "vi") options.language = msg.language;
      const out = await asr(msg.audio, options);
      self.postMessage({ type: "result", id: msg.id, text: out.text || "", chunks: out.chunks || [] });
    }
  } catch (err) {
    self.postMessage({ type: "error", id: msg.id, message: String((err && err.message) || err) });
  }
};
