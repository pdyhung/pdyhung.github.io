/* Talk to the recognition worker: choose device/model, download progress, transcribe pieces of ≤ 30 s. */

export const LOCAL_WINDOW_MS = 28000;
export const LOCAL_SEARCH_MS = 8000;

// Sizes (MB) measured from the Hugging Face file lists (2026-12-08).
export const LOCAL_MODELS = {
  fast: { label: "Nhanh (whisper-base)", model: "onnx-community/whisper-base_timestamped", webgpu: { dtype: { encoder_model: "fp32", decoder_model_merged: "q4" }, mb: 206 }, wasm: { dtype: { encoder_model: "q8", decoder_model_merged: "q8" }, mb: 77 } },
  balanced: { label: "Cân bằng (whisper-small)", model: "onnx-community/whisper-small_timestamped", webgpu: { dtype: { encoder_model: "fp32", decoder_model_merged: "q4" }, mb: 586 }, wasm: { dtype: { encoder_model: "q8", decoder_model_merged: "q8" }, mb: 249 } },
  best: { label: "Chính xác nhất (whisper-large-v3-turbo)", model: "onnx-community/whisper-large-v3-turbo_timestamped", webgpu: { dtype: { encoder_model: "q4", decoder_model_merged: "q4" }, mb: 759 }, wasm: null }
};

let gpuCheck = null;
/** True when WebGPU can give us an adapter. */
export function hasWebGpu() {
  if (!gpuCheck) {
    gpuCheck = (async () => {
      try {
        return !!(navigator.gpu && (await navigator.gpu.requestAdapter()));
      } catch (err) {
        return false;
      }
    })();
  }
  return gpuCheck;
}

/** Device + model settings for a quality level ("best" needs WebGPU: falls back to "balanced" on WASM). */
export async function pickLocalModel(quality) {
  const gpu = await hasWebGpu();
  let q = LOCAL_MODELS[quality] ? quality : "balanced";
  if (!gpu && !LOCAL_MODELS[q].wasm) q = "balanced";
  const m = LOCAL_MODELS[q];
  const variant = gpu ? m.webgpu : m.wasm;
  return { quality: q, label: m.label, model: m.model, device: gpu ? "webgpu" : "wasm", dtype: variant.dtype, mb: variant.mb };
}

export class LocalWhisper {
  constructor() {
    this.worker = null;
    this.pending = new Map();
    this.nextId = 1;
    this.onDownload = null;
  }

  ensureWorker() {
    if (this.worker) return;
    this.worker = new Worker(new URL("./asr-worker.js", import.meta.url), { type: "module" });
    this.worker.onmessage = (e) => {
      const m = e.data;
      if (m.type === "download") {
        if (this.onDownload) this.onDownload(m);
        return;
      }
      const p = this.pending.get(m.id);
      if (!p) return;
      this.pending.delete(m.id);
      if (m.type === "error") p.reject(new Error(m.message));
      else p.resolve(m);
    };
    this.worker.onerror = (e) => {
      const err = new Error("Bộ nhận dạng trên máy bị lỗi: " + (e.message || "không rõ"));
      this.pending.forEach((p) => p.reject(err));
      this.pending.clear();
      this.terminate();
    };
  }

  call(msg, transfer) {
    this.ensureWorker();
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.worker.postMessage(Object.assign({ id: id }, msg), transfer || []);
    });
  }

  load(choice) {
    return this.call({ type: "load", model: choice.model, device: choice.device, dtype: choice.dtype });
  }

  /** audio: Float32Array (16 kHz mono, ≤ 30 s). Returns { text, chunks }. */
  transcribe(audio, language) {
    const copy = new Float32Array(audio);
    return this.call({ type: "transcribe", audio: copy, language: language }, [copy.buffer]);
  }

  terminate() {
    if (this.worker) this.worker.terminate();
    this.worker = null;
    this.pending.forEach((p) => p.reject(Object.assign(new Error("Đã dừng."), { aborted: true })));
    this.pending.clear();
  }
}

/** Size (bytes) of downloaded models in the browser cache, and a way to delete them. */
export async function modelCacheInfo() {
  if (!globalThis.caches) return { bytes: 0, count: 0 };
  let bytes = 0;
  let count = 0;
  for (const name of await caches.keys()) {
    if (!/transformers/i.test(name)) continue;
    const cache = await caches.open(name);
    for (const req of await cache.keys()) {
      const res = await cache.match(req);
      const len = Number(res && res.headers.get("content-length"));
      if (len) bytes += len;
      else if (res) bytes += (await res.clone().blob()).size;
      count++;
    }
  }
  return { bytes: bytes, count: count };
}

export async function deleteModelCache() {
  if (!globalThis.caches) return;
  for (const name of await caches.keys()) if (/transformers/i.test(name)) await caches.delete(name);
}
