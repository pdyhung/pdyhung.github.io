/* Find the sentence / word playing at a time. (findCueIndex from SubSongNgu.) */

/**
 * Index of the cue active at timeMs (start <= t < end), or -1.
 * cues must be sorted by start and non-overlapping. Binary search.
 */
export function findCueIndex(cues, timeMs) {
  const i = lastStartedIndex(cues, timeMs);
  return i >= 0 && timeMs < cues[i].end ? i : -1;
}

/** Index of the last item whose start <= timeMs (-1 if none). */
export function lastStartedIndex(items, timeMs) {
  let lo = 0;
  let hi = (items ? items.length : 0) - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (items[mid].start <= timeMs) {
      found = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return found;
}

/** Index of the word being spoken in a sentence (last word started), or -1 before the first word. */
export function findWordIndex(words, timeMs) {
  return lastStartedIndex(words || [], timeMs);
}
