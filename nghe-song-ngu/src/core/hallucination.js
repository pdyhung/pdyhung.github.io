/* Hide sentences Whisper probably invented: on music/silence it "hears" stock phrases or repeats itself.
 * Hidden sentences stay in the project (hidden: true) and can be restored in edit mode. */
import { speechCoverage } from "./vad.js";
import { normWord } from "./segment.js";

// Typical hallucinations (normalized: lowercase letters/digits, single spaces).
const STOCK_PHRASES = [
  "thank you for watching",
  "thanks for watching",
  "thank you so much for watching",
  "please subscribe",
  "subscribe to my channel",
  "like and subscribe",
  "dont forget to like and subscribe",
  "see you in the next video",
  "subtitles by the amara org community",
  "transcribed by",
  "hãy subscribe cho kênh",
  "ghiền mì gõ",
  "cảm ơn các bạn đã theo dõi",
  "hẹn gặp lại các bạn trong những video tiếp theo",
  "đăng ký kênh",
  "music",
  "âm nhạc"
];

function normText(text) {
  return String(text || "")
    .split(/\s+/)
    .map(normWord)
    .filter(Boolean)
    .join(" ");
}

function isStock(norm) {
  if (!norm) return true; // only symbols (♪ ...)
  return STOCK_PHRASES.some((p) => norm.includes(p) && norm.length <= p.length + 25);
}

/**
 * Returns a new array: suspicious sentences get { hidden: true, hiddenReason }.
 * regions: speech regions from vad.js (optional). Sentences already hidden/restored by the user are kept as they are.
 */
export function flagHallucinations(sentences, regions) {
  const out = sentences.map((s) => Object.assign({}, s));
  const hide = (s, reason) => {
    if (s.userHidden != null) return; // the user decided
    s.hidden = true;
    s.hiddenReason = reason;
  };
  for (let i = 0; i < out.length; i++) {
    const s = out[i];
    const norm = normText(s.text);
    const coverage = regions ? speechCoverage(regions, s.start, s.end) : 1;
    if (!norm) hide(s, "Không có chữ (nhạc / tiếng động)");
    else if (isStock(norm) && (coverage < 0.6 || s.suspicious || i === out.length - 1)) hide(s, "Câu “ảo” hay gặp khi chỉ có nhạc / im lặng");
    else if (regions && coverage < 0.1 && s.end - s.start > 1500) hide(s, "Nằm trong đoạn im lặng");
    else if (s.suspicious && coverage < 0.5) hide(s, "Máy nhận dạng không chắc đây là lời nói");
  }
  // Runs of the same sentence (≥ 3 in a row): keep the first one.
  let i = 0;
  while (i < out.length) {
    const norm = normText(out[i].text);
    let k = i + 1;
    while (k < out.length && normText(out[k].text) === norm) k++;
    if (norm && k - i >= 3) for (let j = i + 1; j < k; j++) hide(out[j], "Câu lặp lại nhiều lần");
    i = k;
  }
  return out;
}
