/* Browser only: decode the audio of a (possibly huge) video file to 16 kHz mono, a little at a time.
 * The file is read in 4 MB pieces (demux.js) and decoded with WebCodecs AudioDecoder, so memory use is about
 * the size of the 16 kHz result (≈ 230 MB per hour) instead of the whole file + its full-rate audio. */
import { openAudioTrack, blobSource, UnsupportedMedia } from "./demux.js";
import { ASR_RATE } from "./audio.js";

export { UnsupportedMedia };

/** Streaming downmix + resample to ASR_RATE (each output sample = mean of the input samples it covers). */
export function createResampler(outRate) {
  const parts = [];
  let rate = 0;
  let ratio = 1; // input samples per output sample
  let pending = new Float32Array(0); // mono input not consumed yet
  let base = 0; // global index of pending[0]
  let produced = 0; // output samples so far (since the last rate change)
  let total = 0;
  function push(mono, inRate) {
    if (inRate !== rate) {
      rate = inRate;
      ratio = inRate / outRate;
      pending = new Float32Array(0);
      base = 0;
      produced = 0;
    }
    const merged = new Float32Array(pending.length + mono.length);
    merged.set(pending);
    merged.set(mono, pending.length);
    const end = base + merged.length;
    const n = Math.max(0, Math.floor(end / ratio) - produced);
    const out = new Float32Array(n);
    for (let k = 0; k < n; k++) {
      const a = Math.floor((produced + k) * ratio) - base;
      const b = Math.min(merged.length, Math.floor((produced + k + 1) * ratio) - base);
      if (b > a) {
        let sum = 0;
        for (let i = a; i < b; i++) sum += merged[i];
        out[k] = sum / (b - a);
      } else out[k] = merged[Math.min(a, merged.length - 1)] || 0;
    }
    produced += n;
    const keepFrom = Math.max(0, Math.min(merged.length, Math.floor(produced * ratio) - base));
    pending = merged.slice(keepFrom);
    base += keepFrom;
    if (n) {
      parts.push(out);
      total += n;
    }
  }
  function result() {
    const all = new Float32Array(total);
    let at = 0;
    for (const p of parts) {
      all.set(p, at);
      at += p.length;
    }
    parts.length = 0;
    return all;
  }
  return { push: push, result: result, get length() { return total; } };
}

function monoOf(ad) {
  const frames = ad.numberOfFrames;
  const channels = ad.numberOfChannels;
  const mono = new Float32Array(frames);
  const tmp = channels > 1 ? new Float32Array(frames) : mono;
  for (let c = 0; c < channels; c++) {
    ad.copyTo(tmp, { planeIndex: c, format: "f32-planar" });
    if (channels > 1) for (let i = 0; i < frames; i++) mono[i] += tmp[i];
  }
  if (channels > 1) for (let i = 0; i < frames; i++) mono[i] /= channels;
  return mono;
}

/** Uncompressed PCM bytes -> mono floats. */
export function pcmToMono(bytes, pcm) {
  const ch = Math.max(1, Math.round(pcm.frameBytes / (pcm.bits / 8)));
  const width = pcm.bits / 8;
  const frames = Math.floor(bytes.length / pcm.frameBytes);
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const le = !pcm.bigEndian;
  const out = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    let sum = 0;
    for (let c = 0; c < ch; c++) {
      const at = f * pcm.frameBytes + c * width;
      let v;
      if (pcm.float) v = width === 4 ? dv.getFloat32(at, le) : dv.getFloat64(at, le);
      else if (width === 1) v = pcm.unsigned ? (dv.getUint8(at) - 128) / 128 : dv.getInt8(at) / 128;
      else if (width === 2) v = dv.getInt16(at, le) / 32768;
      else if (width === 3) {
        const b0 = bytes[at], b1 = bytes[at + 1], b2 = bytes[at + 2];
        let x = le ? b0 | (b1 << 8) | (b2 << 16) : (b0 << 16) | (b1 << 8) | b2;
        if (x & 0x800000) x -= 0x1000000;
        v = x / 8388608;
      } else v = dv.getInt32(at, le) / 2147483648;
      sum += v;
    }
    out[f] = sum / ch;
  }
  return out;
}

/**
 * Decode the audio track of a video/audio Blob to { samples (16 kHz mono Float32Array), rate, durationMs }.
 * Throws UnsupportedMedia when the container/codec can't be handled this way (the caller may fall back).
 */
export async function decodeBlobStreaming(blob, opts) {
  const o = opts || {};
  if (typeof AudioDecoder === "undefined" || typeof EncodedAudioChunk === "undefined") throw new UnsupportedMedia("Trình duyệt chưa có WebCodecs.");
  const track = await openAudioTrack(blobSource(blob));
  if (track.pcm) {
    const resampler = createResampler(ASR_RATE);
    const durationUs = (track.durationMs || o.durationMs || 0) * 1000;
    let lastReport = 0;
    for await (const packet of track.packets()) {
      if (o.signal && o.signal.aborted) throw Object.assign(new Error("Đã dừng."), { aborted: true });
      resampler.push(pcmToMono(packet.data, track.pcm), track.sampleRate);
      if (o.onProgress && durationUs && Date.now() - lastReport > 250) {
        lastReport = Date.now();
        o.onProgress(Math.min(1, packet.timestampUs / durationUs));
      }
    }
    const samples = resampler.result();
    if (!samples.length) throw new UnsupportedMedia("Không đọc được âm thanh PCM.");
    return { samples: samples, rate: ASR_RATE, durationMs: Math.round((samples.length / ASR_RATE) * 1000) };
  }
  const config = { codec: track.codec, sampleRate: track.sampleRate, numberOfChannels: track.numberOfChannels };
  if (track.description) config.description = track.description;
  const support = await AudioDecoder.isConfigSupported(config).catch(() => ({ supported: false }));
  if (!support.supported) throw new UnsupportedMedia("Trình duyệt không giải mã được âm thanh " + track.codec + ".");
  const resampler = createResampler(ASR_RATE);
  let failure = null;
  const decoder = new AudioDecoder({
    output: (ad) => {
      try {
        resampler.push(monoOf(ad), ad.sampleRate);
      } catch (err) {
        failure = failure || err;
      } finally {
        ad.close();
      }
    },
    error: (err) => (failure = failure || err)
  });
  decoder.configure(config);
  const durationUs = (track.durationMs || o.durationMs || 0) * 1000;
  let lastReport = 0;
  try {
    for await (const packet of track.packets()) {
      if (failure) throw failure;
      if (o.signal && o.signal.aborted) throw Object.assign(new Error("Đã dừng."), { aborted: true });
      decoder.decode(new EncodedAudioChunk({ type: "key", timestamp: packet.timestampUs, data: packet.data }));
      while (decoder.decodeQueueSize > 32 && !failure) await new Promise((r) => setTimeout(r, 0));
      if (o.onProgress && durationUs && Date.now() - lastReport > 250) {
        lastReport = Date.now();
        o.onProgress(Math.min(1, packet.timestampUs / durationUs));
      }
    }
    await decoder.flush();
  } finally {
    if (decoder.state !== "closed") decoder.close();
  }
  if (failure) throw failure;
  const samples = resampler.result();
  if (!samples.length) throw new UnsupportedMedia("Không giải mã được đoạn âm thanh nào.");
  return { samples: samples, rate: ASR_RATE, durationMs: Math.round((samples.length / ASR_RATE) * 1000) };
}
