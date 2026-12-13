/* Very small energy-based voice activity detection: speech regions, quiet points to cut long audio. */

/** RMS energy per frame. */
export function frameRms(samples, rate, frameMs) {
  const size = Math.max(1, Math.round((rate * (frameMs || 30)) / 1000));
  const count = Math.ceil(samples.length / size);
  const out = new Float32Array(count);
  for (let f = 0; f < count; f++) {
    const a = f * size;
    const b = Math.min(samples.length, a + size);
    let sum = 0;
    for (let i = a; i < b; i++) sum += samples[i] * samples[i];
    out[f] = Math.sqrt(sum / Math.max(1, b - a));
  }
  return out;
}

function percentile(values, p) {
  if (!values.length) return 0;
  const sorted = Float32Array.from(values).sort();
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(p * (sorted.length - 1))))];
}

/**
 * Speech regions [{ start, end }] (ms). Threshold adapts to the file: a few times the noise floor
 * (10th percentile of frame energy), at least a small absolute level.
 */
export function speechRegions(rms, frameMs, options) {
  const o = Object.assign({ minSpeechMs: 200, minSilenceMs: 500, padMs: 200, minLevel: 0.004 }, options || {});
  const floor = percentile(rms, 0.1);
  const loud = percentile(rms, 0.95);
  const threshold = Math.max(o.minLevel, floor * 3, Math.min(loud * 0.08, floor * 6 + o.minLevel));
  const regions = [];
  let start = -1;
  let lastSpeech = -1;
  for (let f = 0; f < rms.length; f++) {
    if (rms[f] >= threshold) {
      if (start < 0) start = f;
      lastSpeech = f;
    } else if (start >= 0 && (f - lastSpeech) * frameMs >= o.minSilenceMs) {
      if ((lastSpeech - start + 1) * frameMs >= o.minSpeechMs) regions.push({ start: start * frameMs, end: (lastSpeech + 1) * frameMs });
      start = -1;
    }
  }
  if (start >= 0 && (lastSpeech - start + 1) * frameMs >= o.minSpeechMs) regions.push({ start: start * frameMs, end: (lastSpeech + 1) * frameMs });
  const total = rms.length * frameMs;
  return regions.map((r) => ({ start: Math.max(0, r.start - o.padMs), end: Math.min(total, r.end + o.padMs) }));
}

/** Fraction (0..1) of [startMs, endMs] covered by speech regions. */
export function speechCoverage(regions, startMs, endMs) {
  const span = endMs - startMs;
  if (span <= 0) return 0;
  let covered = 0;
  for (const r of regions || []) {
    if (r.end <= startMs) continue;
    if (r.start >= endMs) break;
    covered += Math.min(r.end, endMs) - Math.max(r.start, startMs);
  }
  return Math.min(1, covered / span);
}

/** Time (ms) of the quietest ~300 ms between fromMs and toMs (where cutting the audio hurts least). */
export function quietestPoint(rms, frameMs, fromMs, toMs) {
  const a = Math.max(0, Math.floor(fromMs / frameMs));
  const b = Math.min(rms.length, Math.ceil(toMs / frameMs));
  if (b <= a) return Math.round(toMs);
  const win = Math.max(1, Math.round(300 / frameMs));
  let best = a;
  let bestSum = Infinity;
  let sum = 0;
  for (let f = a; f < b; f++) {
    sum += rms[f];
    if (f - a >= win) sum -= rms[f - win];
    if (f - a >= win - 1 && sum < bestSum) {
      bestSum = sum;
      best = f - Math.floor(win / 2);
    }
  }
  return Math.max(Math.round(fromMs), Math.round(best * frameMs));
}

/**
 * Split [0, totalMs] into windows of at most targetMs, each cut at the quietest point of the last searchMs
 * before the limit. Returns [{ start, end }] (ms).
 */
export function planWindows(totalMs, rms, frameMs, targetMs, searchMs) {
  const windows = [];
  let start = 0;
  while (totalMs - start > targetMs) {
    const cut = rms && rms.length ? quietestPoint(rms, frameMs, start + targetMs - searchMs, start + targetMs) : start + targetMs;
    const end = cut > start + 1000 ? cut : start + targetMs;
    windows.push({ start: start, end: end });
    start = end;
  }
  if (totalMs - start > 0 || !windows.length) windows.push({ start: start, end: totalMs });
  return windows;
}
