/* Network side of the optional AI: one JSON-answer call with model fallback, and the "test" button.
 * Adapted from DocSongNgu (no extension permissions here: the providers allow CORS from web pages). */
import {
  normalizeAiConfig,
  resolveAi,
  aiConfigProblem,
  buildAiRequest,
  buildModelsRequest,
  parseModels,
  aiResponseText,
  extractJson,
  aiErrorMessage,
  isRetryableStatus,
  modelCandidates,
  buildExplainPrompt,
  AI_SYSTEM_EXPLAIN
} from "./ai.js";

const TIMEOUT_MS = 40000;
const QUICK_TIMEOUT_MS = 20000; // per attempt while another model / the backup provider is still left to try
const STICKY_BACKUP_MS = 10 * 60 * 1000;
const STICKY_MODEL_MS = 10 * 60 * 1000;

export function aiError(message, status) {
  const err = new Error(message);
  err.status = status || 0;
  return err;
}

/**
 * options.getConfig() -> AI config (already normalized or raw);
 * options.fetch: fetch implementation (tests); options.models: Map-like cache of model lists by provider.
 * options.getBackupConfig() -> AI config of another provider (e.g. Groq with the speech-recognition key) used
 * automatically when every model of the chosen provider is overloaded, out of quota or too slow; or null.
 */
export function createAiClient(options) {
  const opts = options || {};
  const doFetch = opts.fetch || ((url, init) => globalThis.fetch(url, init));
  const knownModels = new Map();
  let stickyModel = null; // { key, model, until }: a fallback model that worked recently
  let backupUntil = 0; // the backup provider answered recently while the main one failed: ask it first

  async function send(config, request, signal, timeoutMs) {
    const controller = new AbortController();
    const onAbort = () => controller.abort();
    if (signal) signal.addEventListener("abort", onAbort);
    const timer = setTimeout(() => controller.abort("timeout"), timeoutMs || TIMEOUT_MS);
    let response;
    try {
      response = await doFetch(request.url, Object.assign({ credentials: "omit", referrerPolicy: "no-referrer", signal: controller.signal }, request.init));
    } catch (err) {
      if (signal && signal.aborted) throw aiError("Đã dừng.", -1);
      throw aiError(
        controller.signal.aborted
          ? "AI trả lời quá lâu (quá " + Math.round((timeoutMs || TIMEOUT_MS) / 1000) + " giây). Vào Cài đặt → AI → chọn mô hình nhanh hơn."
          : aiErrorMessage(0, ""),
        0
      );
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener("abort", onAbort);
    }
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      const err = aiError(aiErrorMessage(response.status, body, resolveAi(config).model), response.status);
      err.body = body;
      throw err;
    }
    return response;
  }

  function candidatesFor(config) {
    const r = resolveAi(config);
    let list = modelCandidates(config, knownModels.get(r.provider));
    const key = r.provider + "|" + r.model;
    if (stickyModel && stickyModel.key === key && stickyModel.until > Date.now() && list.includes(stickyModel.model)) {
      list = [stickyModel.model].concat(list.filter((m) => m !== stickyModel.model));
    }
    return { list: list, key: key, main: r.model };
  }

  async function withFallback(config, attempt, moreAfter) {
    const c = candidatesFor(config);
    let lastError = null;
    for (let i = 0; i < c.list.length; i++) {
      const model = c.list[i];
      const timeoutMs = moreAfter || i < c.list.length - 1 ? QUICK_TIMEOUT_MS : TIMEOUT_MS;
      try {
        const result = await attempt(model, timeoutMs);
        stickyModel = model !== c.main ? { key: c.key, model: model, until: Date.now() + STICKY_MODEL_MS } : null;
        return { result: result, model: model };
      } catch (err) {
        lastError = err;
        if (!(isRetryableStatus(err.status) || (i > 0 && err.status === 404))) throw err;
      }
    }
    if (c.list.length > 1) {
      throw aiError("Tất cả mô hình AI đang quá tải hoặc hết lượt (" + c.list.join(", ") + "). " + lastError.message, lastError.status);
    }
    throw lastError;
  }

  async function currentConfig() {
    const config = normalizeAiConfig(await opts.getConfig());
    if (!config.enabled) throw aiError("AI đang tắt. Mở Cài đặt → AI để bật (có gói miễn phí).", 0);
    const problem = aiConfigProblem(config);
    if (problem) throw aiError(problem, 0);
    return config;
  }

  function providerName(cfg) {
    const names = { gemini: "Gemini", groq: "Groq", openai: "OpenAI", openrouter: "OpenRouter", custom: "AI" };
    return names[normalizeAiConfig(cfg).provider] || "AI";
  }

  function backupConfig(main) {
    if (!opts.getBackupConfig) return null;
    const raw = opts.getBackupConfig();
    if (!raw) return null;
    const backup = normalizeAiConfig(Object.assign({}, raw, { enabled: true }));
    if (backup.provider === main.provider || aiConfigProblem(backup)) return null;
    return backup;
  }

  async function callWith(cfg, system, prompt, maxTokens, signal, moreAfter) {
    const kind = resolveAi(cfg).kind;
    const answer = await withFallback(
      cfg,
      async (model, timeoutMs) => {
        let response;
        try {
          response = await send(cfg, buildAiRequest(cfg, system, prompt, { maxTokens: maxTokens, model: model }), signal, timeoutMs);
        } catch (err) {
          // The model doesn't accept our "think less" setting: retry with its defaults.
          if (err.status !== 400 || !/thinking|reasoning/i.test(err.body || "")) throw err;
          response = await send(cfg, buildAiRequest(cfg, system, prompt, { maxTokens: maxTokens, model: model, thinking: false }), signal, timeoutMs);
        }
        const obj = extractJson(aiResponseText(kind, await response.json()));
        if (!obj) throw aiError("AI trả về nội dung không đọc được.", 0);
        return obj;
      },
      moreAfter
    );
    return { obj: answer.result, model: answer.model, provider: resolveAi(cfg).provider };
  }

  /**
   * One JSON-answer call. Returns { obj, model, provider, backupFor? }. With an explicit config (the test button)
   * only that config is used; otherwise the backup provider takes over when the main one is overloaded.
   */
  async function callJson(system, prompt, maxTokens, signal, config) {
    if (config) return callWith(config, system, prompt, maxTokens, signal, false);
    const main = await currentConfig();
    const backup = backupConfig(main);
    if (!backup) {
      try {
        return await callWith(main, system, prompt, maxTokens, signal, false);
      } catch (err) {
        if (err.status !== -1 && resolveAi(main).provider !== "groq" && opts.getBackupConfig) {
          err.message += " Mẹo: nhập key Groq (miễn phí) ở Cài đặt → Nhận dạng giọng nói, app sẽ tự chuyển sang Groq khi AI chính lỗi.";
        }
        throw err;
      }
    }
    const mainLabel = providerName(main);
    if (backupUntil > Date.now()) {
      try {
        return Object.assign(await callWith(backup, system, prompt, maxTokens, signal, true), { backupFor: mainLabel });
      } catch (err) {
        if (err.status === -1) throw err;
        backupUntil = 0;
        return callWith(main, system, prompt, maxTokens, signal, false);
      }
    }
    try {
      return await callWith(main, system, prompt, maxTokens, signal, true);
    } catch (err) {
      // Any failure of the main provider (overloaded, out of quota, model not found, bad key, too slow…) → backup.
      if (err.status === -1) throw err;
      try {
        const answer = await callWith(backup, system, prompt, maxTokens, signal, false);
        backupUntil = Date.now() + STICKY_BACKUP_MS;
        return Object.assign(answer, { backupFor: mainLabel });
      } catch (err2) {
        if (err2.status === -1) throw err2;
        throw aiError(err.message + " Dự phòng " + providerName(backup) + " cũng lỗi: " + err2.message, err.status);
      }
    }
  }

  /** "Lưu & kiểm tra": list models for this config and time one small explanation call. */
  async function test(rawConfig) {
    const config = normalizeAiConfig(Object.assign({}, rawConfig, { enabled: true }));
    const r = resolveAi(config);
    let models = [];
    try {
      const response = await send(config, buildModelsRequest(config));
      models = parseModels(r.kind, await response.json());
      if (models.length) knownModels.set(r.provider, models);
    } catch (err) {
      if (err.status === 401 || err.status === 403 || err.status === 400 || /kết nối/.test(err.message)) throw err;
    }
    const problem = aiConfigProblem(config);
    if (problem) return { ok: false, error: problem, models: models };
    const started = Date.now();
    stickyModel = null;
    const answer = await callJson(
      AI_SYSTEM_EXPLAIN,
      buildExplainPrompt({ text: "cut", sentence: "The council plans to cut the number of buses on rural routes." }),
      700,
      null,
      config
    );
    return { ok: true, models: models, modelFound: !models.length || models.includes(r.model), usedModel: answer.model !== r.model ? answer.model : "", ms: Date.now() - started };
  }

  return { callJson: callJson, test: test, currentConfig: currentConfig };
}
