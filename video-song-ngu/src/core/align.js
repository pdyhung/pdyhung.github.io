/* Pair original cues with translated cues by time (from SubSongNgu). Used when importing 2 subtitle files. */

function overlapMs(aStart, aEnd, bStart, bEnd) {
  return Math.max(0, Math.min(aEnd, bEnd) - Math.max(aStart, bStart));
}

/**
 * Every translated cue is assigned to exactly one original: the one containing its midpoint
 * (or, failing that, the one it overlaps most). All pieces assigned to an original are joined.
 * An original that received nothing borrows the translated cue overlapping it most.
 * Returns [{ start, end, original, translated }].
 */
export function align(originals, translations) {
  const buckets = originals.map(() => []);
  for (const t of translations) {
    const mid = (t.start + t.end) / 2;
    let target = -1;
    let best = 0;
    for (let i = 0; i < originals.length; i += 1) {
      const o = originals[i];
      if (mid >= o.start && mid < o.end) {
        target = i;
        break;
      }
      const overlap = overlapMs(o.start, o.end, t.start, t.end);
      if (overlap > best) {
        best = overlap;
        target = i;
      }
    }
    if (target >= 0) buckets[target].push(t.text);
  }
  return originals.map((original, i) => {
    let text = buckets[i].join(" ");
    if (!text) {
      let best = 0;
      for (const t of translations) {
        const overlap = overlapMs(original.start, original.end, t.start, t.end);
        if (overlap > best) {
          best = overlap;
          text = t.text;
        }
      }
    }
    return { start: original.start, end: original.end, original: original.text, translated: text };
  });
}
