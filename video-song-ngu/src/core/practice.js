/* Listening practice helpers: sentence navigation, keyboard shortcuts. (From SubSongNgu, extended.) */
import { lastStartedIndex } from "./timeline.js";

/**
 * Target sentence index for a navigation action at timeMs.
 *  "prev":   the sentence before the current one (in a gap: the one just finished).
 *  "next":   the sentence after the current one (in a gap: the next to come).
 *  "replay": the current sentence (in a gap: the one just finished).
 * Returns -1 when there is nowhere to go.
 */
export function targetIndex(cues, timeMs, action) {
  if (!cues || cues.length === 0) return -1;
  const i = lastStartedIndex(cues, timeMs);
  const inside = i >= 0 && timeMs < cues[i].end;
  if (action === "replay") return i >= 0 ? i : 0;
  if (action === "next") return i + 1 < cues.length ? i + 1 : -1;
  if (action === "prev") {
    if (i < 0) return -1;
    if (inside) return i > 0 ? i - 1 : 0;
    return i;
  }
  return -1;
}

/** True when a key press should be left alone because the user is typing. */
export function isTypingTarget(element) {
  let el = element;
  while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement;
  if (!el || !el.tagName) return false;
  const tag = el.tagName.toUpperCase();
  if (tag === "TEXTAREA" || tag === "SELECT") return true;
  if (tag === "INPUT") {
    const type = String(el.type || "text").toLowerCase();
    return !["button", "checkbox", "radio", "range", "submit", "reset", "color", "file", "image"].includes(type);
  }
  if (el.isContentEditable) return true;
  const editable = el.getAttribute && el.getAttribute("contenteditable");
  return editable === "" || editable === "true" || editable === "plaintext-only";
}

const KEY_ACTIONS = {
  " ": "togglePlay",
  a: "prev",
  d: "next",
  s: "replay",
  q: "toggleAutoPause",
  v: "toggleTranslation",
  l: "toggleLoop",
  f: "fullscreen",
  m: "toggleMute",
  u: "subPlace",
  arrowleft: "back5",
  arrowright: "forward5",
  "[": "slower",
  "]": "faster",
  escape: "escape"
};

/** Action for a keyboard event, or null (modifier keys held / other keys). */
export function actionForKey(event) {
  if (!event || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return null;
  const key = String(event.key || "").toLowerCase();
  return KEY_ACTIONS[key] || null;
}

/** Display mode after pressing V: hide the translated line, or bring it back. */
export function toggledMode(mode) {
  return mode === "both" ? "original" : "both";
}

export const SPEEDS = [0.5, 0.6, 0.75, 0.85, 1, 1.15, 1.25, 1.5, 1.75, 2];

/** Next playback speed in the list (dir = +1 faster, -1 slower). */
export function stepSpeed(current, dir) {
  const cur = Number(current) || 1;
  let i = SPEEDS.findIndex((s) => Math.abs(s - cur) < 0.001);
  if (i < 0) i = SPEEDS.findIndex((s) => s > cur) - (dir > 0 ? 1 : 0);
  const next = Math.min(SPEEDS.length - 1, Math.max(0, i + (dir > 0 ? 1 : -1)));
  return SPEEDS[next];
}
