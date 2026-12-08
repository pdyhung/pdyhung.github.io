/* Audio helpers: decode a file to 16 kHz mono PCM (what Whisper wants), resample, waveform peaks. */

export const ASR_RATE = 16000;

/** Average of all channels. */
export function mixToMono(channels) {
  if (!channels || !channels.length) return new Float32Array(0);
  if (channels.length === 1) return channels[0];
  const n = channels[0].length;
  const out = new Float32Array(n);
  for (const ch of channels) for (let i = 0; i < n; i++) out[i] += ch[i];
  const k = 1 / channels.length;
  for (let i = 0; i < n; i++) out[i] *= k;
  return out;
}

/**
 * Resample by linear interpolation; when downsampling, each output sample is the average of the input
 * samples it covers (simple anti-aliasing, good enough for speech recognition).
 */
export function resample(samples, fromRate, toRate) {
  if (fromRate === toRate) return samples;
  const ratio = fromRate / toRate;
  const outLength = Math.floor(samples.length / ratio);
  const out = new Float32Array(outLength);
  if (ratio > 1) {
    for (let i = 0; i < outLength; i++) {
      const a = Math.floor(i * ratio);
      const b = Math.min(samples.length, Math.floor((i + 1) * ratio));
      let sum = 0;
      for (let k = a; k < b; k++) sum += samples[k];
      out[i] = b > a ? sum / (b - a) : samples[a] || 0;
    }
  } else {
    for (let i = 0; i < outLength; i++) {
      const x = i * ratio;
      const a = Math.floor(x);
      const t = x - a;
      out[i] = (samples[a] || 0) * (1 - t) + (samples[Math.min(a + 1, samples.length - 1)] || 0) * t;
    }
  }
  return out;
}

/** Max |amplitude| in each of count buckets (for drawing the waveform), values 0..1. */
export function computePeaks(samples, count) {
  const n = Math.max(1, count | 0);
  const out = new Float32Array(n);
  const size = samples.length / n;
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * size);
    const b = Math.min(samples.length, Math.floor((i + 1) * size));
    let max = 0;
    // Stride over long buckets: the peak of a sample of points is plenty for a picture.
    const step = Math.max(1, Math.floor((b - a) / 400));
    for (let k = a; k < b; k += step) {
      const v = Math.abs(samples[k]);
      if (v > max) max = v;
    }
    out[i] = Math.min(1, max);
  }
  return out;
}

/** Slice of samples between two times (ms). */
export function sliceMs(samples, rate, startMs, endMs) {
  const a = Math.max(0, Math.floor((startMs / 1000) * rate));
  const b = Math.min(samples.length, Math.ceil((endMs / 1000) * rate));
  return samples.subarray(a, Math.max(a, b));
}

/**
 * Browser only: decode an audio file (ArrayBuffer) to 16 kHz mono Float32Array.
 * OfflineAudioContext.decodeAudioData resamples to the context rate while decoding,
 * so a long stereo 44.1 kHz file never exists in memory at full rate.
 */
export async function decodeToMono16k(arrayBuffer) {
  const Ctx = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
  if (!Ctx) throw new Error("Trình duyệt không hỗ trợ giải mã âm thanh (Web Audio).");
  const ctx = new Ctx(1, 1, ASR_RATE);
  const buffer = await ctx.decodeAudioData(arrayBuffer);
  const channels = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) channels.push(buffer.getChannelData(c));
  let mono = mixToMono(channels);
  if (buffer.sampleRate !== ASR_RATE) mono = resample(mono, buffer.sampleRate, ASR_RATE);
  return { samples: mono, rate: ASR_RATE, durationMs: Math.round((mono.length / ASR_RATE) * 1000) };
}
