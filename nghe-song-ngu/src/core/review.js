/* Leitner-box spaced repetition for the word book. From DocSongNgu. */

const DAY = 24 * 60 * 60 * 1000;
// Days to wait after a correct answer, by the box the card moves into (box 1..5).
const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
const MAX_BOX = 5;

function boxOf(entry) {
  const b = Math.floor(Number(entry && entry.box));
  return b >= 1 && b <= MAX_BOX ? b : 1;
}

/** When the card should be shown next (new cards: right away). */
function dueOf(entry) {
  const due = Number(entry && entry.due);
  return Number.isFinite(due) && due > 0 ? due : Number(entry && entry.addedAt) || 0;
}

function isDue(entry, now) {
  return dueOf(entry) <= now;
}

/** Cards due now, oldest due first. */
function dueEntries(list, now) {
  return (list || []).filter((e) => isDue(e, now)).sort((a, b) => dueOf(a) - dueOf(b));
}

function dueCount(list, now) {
  return (list || []).reduce((n, e) => n + (isDue(e, now) ? 1 : 0), 0);
}

/**
 * New entry state after a review: "good" moves the card up one box (longer wait),
 * "again" sends it back to box 1, due again in 10 minutes.
 */
function reviewEntry(entry, answer, now) {
  const box = boxOf(entry);
  const reviews = (Number(entry.reviews) || 0) + 1;
  if (answer === "good") {
    // A card answered before it was due (e.g. "review all") does not jump a box.
    const next = isDue(entry, now) ? Math.min(MAX_BOX, box + (entry.box ? 1 : 0)) : box;
    const level = Math.max(1, next);
    return Object.assign({}, entry, { box: level, due: now + INTERVAL_DAYS[level] * DAY, reviews: reviews, lastReview: now });
  }
  return Object.assign({}, entry, { box: 1, due: now + 10 * 60 * 1000, reviews: reviews, lastReview: now, lapses: (Number(entry.lapses) || 0) + 1 });
}

/** Human text for when a card is due: "hôm nay", "ngày mai", "3 ngày nữa". */
function dueLabel(entry, now) {
  const diff = dueOf(entry) - now;
  if (diff <= 0) return "đến hạn";
  if (diff < DAY) return diff < 60 * 60 * 1000 ? Math.max(1, Math.round(diff / 60000)) + " phút nữa" : Math.round(diff / 3600000) + " giờ nữa";
  const days = Math.round(diff / DAY);
  return days === 1 ? "ngày mai" : days + " ngày nữa";
}


export { INTERVAL_DAYS, boxOf as reviewBox, dueOf as reviewDue, isDue, dueEntries, dueCount, reviewEntry, dueLabel };
