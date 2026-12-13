/* Settings schema (display, practice, speech recognition, translation). Stored in localStorage by the app. */

export const SETTINGS_KEY = "nsn.settings";

export const DEFAULTS = Object.freeze({
  mode: "both", // "both" | "original" | "translated" | "cover" (translation hidden until hovered)
  fontScale: 100, // % of the default stage font size
  originalColor: "#ffffff",
  translatedColor: "#ffd75e",
  karaoke: true, // highlight the word being spoken
  pauseOnHover: true, // pause while the mouse is over the subtitle stage
  autoPause: false, // pause at the end of every sentence (key Q)
  showTranscript: true, // bilingual sentence list next to the player
  subPlace: "over", // "over" = drawn over the picture | "below" = in its own strip under the video (never covers it)
  subBottom: 8, // subtitle position over the video: % of the video height from the bottom (drag ⠿ to change)
  subBg: 0.6, // opacity of the dark box behind the subtitle lines (0 = none)
  speed: 1,
  volume: 1,
  asrSource: "groq", // "groq" | "local" — default chosen by the user (2026-12-08): fast
  localQuality: "balanced", // "fast" | "balanced" | "best"
  translateSource: "auto" // "auto" | "ai" | "browser" | "google"
});

const MODES = ["both", "original", "translated", "cover"];
const ASR_SOURCES = ["groq", "local"];
const QUALITIES = ["fast", "balanced", "best"];
const TRANSLATE_SOURCES = ["auto", "ai", "browser", "google"];
const SUB_PLACES = ["over", "below"];
const COLOR = /^#[0-9a-f]{6}$/i;

function clamp(n, min, max, fallback) {
  const v = Number(n);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}

/** Fill in defaults and drop invalid values. */
export function normalizeSettings(input) {
  const raw = input && typeof input === "object" ? input : {};
  const d = DEFAULTS;
  const bool = (k) => (typeof raw[k] === "boolean" ? raw[k] : d[k]);
  return {
    mode: MODES.includes(raw.mode) ? raw.mode : d.mode,
    fontScale: Math.round(clamp(raw.fontScale, 60, 200, d.fontScale)),
    originalColor: COLOR.test(raw.originalColor || "") ? raw.originalColor : d.originalColor,
    translatedColor: COLOR.test(raw.translatedColor || "") ? raw.translatedColor : d.translatedColor,
    karaoke: bool("karaoke"),
    pauseOnHover: bool("pauseOnHover"),
    autoPause: bool("autoPause"),
    showTranscript: bool("showTranscript"),
    subPlace: SUB_PLACES.includes(raw.subPlace) ? raw.subPlace : d.subPlace,
    subBottom: Math.round(clamp(raw.subBottom, 0, 85, d.subBottom)),
    subBg: Math.round(clamp(raw.subBg, 0, 1, d.subBg) * 100) / 100,
    speed: clamp(raw.speed, 0.5, 2, d.speed),
    volume: clamp(raw.volume, 0, 1, d.volume),
    asrSource: ASR_SOURCES.includes(raw.asrSource) ? raw.asrSource : d.asrSource,
    localQuality: QUALITIES.includes(raw.localQuality) ? raw.localQuality : d.localQuality,
    translateSource: TRANSLATE_SOURCES.includes(raw.translateSource) ? raw.translateSource : d.translateSource
  };
}
