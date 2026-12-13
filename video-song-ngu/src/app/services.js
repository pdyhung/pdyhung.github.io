/* Browser services shared by the views: settings & configs (localStorage), dictionary, translation sources,
 * AI client, speech synthesis. */
import { normalizeSettings, SETTINGS_KEY } from "../core/settings.js";
import { normalizeAsrConfig, ASR_CONFIG_KEY } from "../core/cloud-asr.js";
import { normalizeAiConfig, AI_STORAGE_KEY } from "../core/ai.js";
import { createAiClient } from "../core/ai-client.js";
import { lookupDictionary } from "../core/dictionary.js";
import { lookup as lookupGtx, translateLines as gtxTranslateLines, setPersistentCache } from "../core/translate.js";

const AI_KEY = "nsn." + AI_STORAGE_KEY;
const listeners = new Set();

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch (err) {
    return null;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function onConfigChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit(what) {
  listeners.forEach((fn) => fn(what));
}

// Another tab changed the settings: apply here too.
addEventListener("storage", (e) => {
  if (e.key === SETTINGS_KEY) emit("settings");
  else if (e.key === ASR_CONFIG_KEY) emit("asr");
  else if (e.key === AI_KEY) emit("ai");
});

export function getSettings() {
  return normalizeSettings(readJson(SETTINGS_KEY));
}

export function setSettings(patch) {
  const next = normalizeSettings(Object.assign(getSettings(), patch));
  writeJson(SETTINGS_KEY, next);
  emit("settings");
  return next;
}

export function resetSettings() {
  localStorage.removeItem(SETTINGS_KEY);
  emit("settings");
}

export function getAsrConfig() {
  return normalizeAsrConfig(readJson(ASR_CONFIG_KEY));
}

export function setAsrConfig(patch) {
  const next = normalizeAsrConfig(Object.assign(getAsrConfig(), patch));
  writeJson(ASR_CONFIG_KEY, next);
  emit("asr");
  return next;
}

/** AI config; a Groq AI config without its own key uses the Groq key entered for speech recognition. */
export function getAiConfig() {
  const c = normalizeAiConfig(readJson(AI_KEY));
  if (c.provider === "groq" && !c.apiKey) {
    const asr = getAsrConfig();
    if (asr.provider === "groq" && asr.apiKey) c.apiKey = asr.apiKey;
  }
  return c;
}

export function getStoredAiConfig() {
  return normalizeAiConfig(readJson(AI_KEY));
}

export function setAiConfig(patch) {
  const next = normalizeAiConfig(Object.assign(getStoredAiConfig(), patch));
  writeJson(AI_KEY, next);
  emit("ai");
  return next;
}

export function aiTranslateEnabled() {
  return localStorage.getItem("nsn.aiTranslate") === "1";
}

export function setAiTranslate(on) {
  localStorage.setItem("nsn.aiTranslate", on ? "1" : "0");
  emit("ai");
}

/** Groq (with the speech-recognition key) takes over when the chosen AI provider is overloaded. */
export function getBackupAiConfig() {
  const asr = getAsrConfig();
  if (asr.provider !== "groq" || !asr.apiKey) return null;
  return { provider: "groq", apiKey: asr.apiKey, model: "", baseUrl: "", enabled: true };
}

export const ai = createAiClient({ getConfig: getAiConfig, getBackupConfig: getBackupAiConfig });

// ---------------------------------------------------------------- dictionary (data/dict, fetched by shard)
const shardCache = new Map();
function getShard(key) {
  if (!shardCache.has(key)) {
    shardCache.set(
      key,
      fetch(new URL("../../data/dict/" + key + ".json", import.meta.url))
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    );
  }
  return shardCache.get(key);
}

export function lookupOffline(text) {
  return lookupDictionary(text, getShard);
}

// ---------------------------------------------------------------- persistent cache for Google lookups
let repoRef = null;
export function attachRepo(repo) {
  repoRef = repo;
  setPersistentCache({ get: (k) => repo.cacheGet(k), set: (k, v) => repo.cacheSet(k, v) });
}

// ---------------------------------------------------------------- browser's built-in translator (Chrome/Edge)
const translators = new Map();

/** "available" | "downloadable" | "downloading" | "unavailable" */
export async function browserTranslatorState(from, to) {
  const T = globalThis.Translator;
  if (!T || !T.availability) return "unavailable";
  try {
    return await T.availability({ sourceLanguage: from, targetLanguage: to });
  } catch (err) {
    return "unavailable";
  }
}

/** Translator object, created on demand (creating may need a click when the model must be downloaded). */
export async function getBrowserTranslator(from, to, onProgress) {
  const key = from + ">" + to;
  if (translators.has(key)) return translators.get(key);
  const T = globalThis.Translator;
  if (!T || !T.create) throw new Error("Trình duyệt không có bộ dịch tích hợp.");
  const created = T.create({
    sourceLanguage: from,
    targetLanguage: to,
    monitor(m) {
      if (onProgress) m.addEventListener("downloadprogress", (e) => onProgress(e.loaded));
    }
  });
  translators.set(key, created);
  try {
    return await created;
  } catch (err) {
    translators.delete(key);
    throw err;
  }
}

export async function translateWithBrowser(lines, from, to) {
  const tr = await getBrowserTranslator(from, to);
  const out = [];
  for (const line of lines) out.push(line.trim() ? String(await tr.translate(line)).normalize("NFC") : "");
  return out;
}

export { gtxTranslateLines, lookupGtx };

// ---------------------------------------------------------------- pronunciation
export function speak(text, lang) {
  if (!globalThis.speechSynthesis) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "vi" ? "vi-VN" : "en-US";
  const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.replace("_", "-").startsWith(u.lang));
  if (voice) u.voice = voice;
  u.rate = 0.9;
  speechSynthesis.speak(u);
  return true;
}

export function getRepo() {
  return repoRef;
}
