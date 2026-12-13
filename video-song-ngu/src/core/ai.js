/* Optional AI provider (user's own key): context-aware explanations and transcript translation.
 * Pure helpers; network calls are in ai-client.js. From DocSongNgu (article/chat parts removed). */


const STORAGE_KEY = "aiConfig";

/** Supported providers. "openai" kind = any OpenAI-compatible /chat/completions API. */
const PROVIDERS = {
  gemini: {
    label: "Google Gemini (có gói miễn phí)",
    kind: "gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-3.5-flash-lite", // fastest, free tier (checked 2026-12-06)
    // Tried in order when the chosen model is overloaded / out of free quota (each has its own quota).
    fallbacks: ["gemini-3.1-flash-lite", "gemini-2.5-flash-lite", "gemini-3.6-flash"],
    needsKey: true,
    keyUrl: "https://aistudio.google.com/apikey"
  },
  groq: {
    label: "Groq (miễn phí, rất nhanh)",
    kind: "openai",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "openai/gpt-oss-20b",
    fallbacks: ["openai/gpt-oss-120b"],
    needsKey: true,
    keyUrl: "https://console.groq.com/keys"
  },
  openai: { label: "OpenAI", kind: "openai", baseUrl: "https://api.openai.com/v1", model: "gpt-4o-mini", needsKey: true, keyUrl: "https://platform.openai.com/api-keys" },
  openrouter: { label: "OpenRouter", kind: "openai", baseUrl: "https://openrouter.ai/api/v1", model: "", needsKey: true, keyUrl: "https://openrouter.ai/keys" },
  ollama: { label: "Ollama (chạy trên máy)", kind: "openai", baseUrl: "http://localhost:11434/v1", model: "", needsKey: false, keyUrl: "" },
  custom: { label: "Khác (tương thích OpenAI)", kind: "openai", baseUrl: "", model: "", needsKey: false, keyUrl: "" }
};

const DEFAULT_CONFIG = Object.freeze({
  enabled: false,
  provider: "gemini",
  apiKey: "",
  model: "",
  baseUrl: ""
});

function str(value, max) {
  const s = String(value == null ? "" : value).trim();
  return max ? s.slice(0, max) : s;
}

function normalizeAiConfig(input) {
  const raw = input && typeof input === "object" ? input : {};
  const provider = Object.prototype.hasOwnProperty.call(PROVIDERS, raw.provider) ? raw.provider : DEFAULT_CONFIG.provider;
  return {
    enabled: raw.enabled === true,
    provider: provider,
    apiKey: str(raw.apiKey, 300),
    model: str(raw.model, 120),
    baseUrl: str(raw.baseUrl, 300).replace(/\/+$/, "")
  };
}

/** Effective endpoint/model/kind for a config (provider defaults filled in). */
function resolveAi(config) {
  const c = normalizeAiConfig(config);
  const p = PROVIDERS[c.provider];
  return {
    provider: c.provider,
    kind: p.kind,
    baseUrl: c.baseUrl || p.baseUrl,
    model: c.model || p.model,
    apiKey: c.apiKey,
    needsKey: p.needsKey
  };
}

/** HTTP statuses worth retrying with another model: overloaded, out of quota, server errors, timeout (0). */
function isRetryableStatus(status) {
  return status === 0 || status === 429 || status === 408 || status >= 500;
}

/**
 * Models to try, in order: the chosen one, then the provider's fallbacks
 * (only those the key can use, when the list of available models is known).
 */
function modelCandidates(config, availableModels) {
  const r = resolveAi(config);
  const p = PROVIDERS[r.provider];
  const available = Array.isArray(availableModels) && availableModels.length ? new Set(availableModels) : null;
  const list = [r.model];
  for (const m of p.fallbacks || []) {
    if (m && !list.includes(m) && (!available || available.has(m))) list.push(m);
  }
  return list.filter(Boolean);
}

/** Problem that prevents using the AI, or "" when the config is usable. */
function aiConfigProblem(config) {
  const r = resolveAi(config);
  if (!/^https?:\/\/[^/]+/i.test(r.baseUrl)) return "Chưa nhập địa chỉ máy chủ AI.";
  if (r.needsKey && !r.apiKey) return "Chưa nhập API key.";
  if (!r.model) return "Chưa chọn mô hình (model).";
  return "";
}


// ---------------------------------------------------------------- prompts
const SYSTEM_EXPLAIN =
  "Bạn là gia sư tiếng Anh cho người Việt. Giải thích ngắn gọn, chính xác, bằng tiếng Việt. " +
  "Chỉ trả về JSON hợp lệ, không thêm chữ nào khác.";

/** Prompt asking what a word/phrase means in this exact sentence (+ the expression it belongs to). */
function buildExplainPrompt(input) {
  const lines = [
    'Từ/cụm người học bấm vào: "' + str(input.text, 200) + '"',
    'Câu chứa nó: "' + str(input.sentence, 600) + '"'
  ];
  if (input.prev) lines.push('Câu trước: "' + str(input.prev, 300) + '"');
  if (input.next) lines.push('Câu sau: "' + str(input.next, 300) + '"');
  if (input.translation) lines.push('Bản dịch máy của câu (có thể sai): "' + str(input.translation, 500) + '"');
  if (input.title) lines.push('Tên video: "' + str(input.title, 200) + '"');
  lines.push(
    "",
    "Trả về JSON với các khóa:",
    '- "meaning": nghĩa tiếng Việt của từ/cụm đó ĐÚNG TRONG CÂU NÀY (ngắn, 2–12 chữ).',
    '- "pos": từ loại trong câu này bằng tiếng Việt (vd "động từ", "danh từ", "cụm động từ", "thành ngữ").',
    '- "phrase": nếu từ đó thuộc một cụm cố định / cụm động từ / thành ngữ / collocation trong câu, ghi cụm ở dạng từ điển (vd "pull an all-nighter", "put off"); nếu không thì "".',
    '- "phraseMeaning": nghĩa tiếng Việt của cụm đó; "" nếu không có cụm.',
    '- "note": 1 câu ngắn tiếng Việt giải thích cách dùng hoặc sắc thái trong ngữ cảnh này; "" nếu không cần.',
    '- "sentenceVi": bản dịch tiếng Việt tự nhiên của cả câu.'
  );
  return lines.join("\n");
}

const SYSTEM_TRANSLATE =
  "Bạn là biên dịch viên phụ đề chuyên nghiệp. Đây là transcript lời nói trong video (phim, bài giảng, vlog, phỏng vấn) do máy nhận dạng, có thể sai chính tả. " +
  "Dịch tự nhiên như lời nói, đúng ngữ cảnh, giữ nguyên tên riêng và số liệu, mỗi câu dịch thành đúng một câu tương ứng. Chỉ trả về JSON hợp lệ.";

/**
 * Prompt to translate numbered transcript sentences (one output per input, same order).
 * context: the sentence(s) just before (not to translate).
 */
function buildTranslatePrompt(lines, from, to, context, title) {
  const names = { en: "tiếng Anh", vi: "tiếng Việt" };
  const out = [];
  if (title) out.push('Video: "' + str(title, 200) + '"');
  if (context && context.length) {
    out.push("Các câu ngay trước (chỉ để hiểu ngữ cảnh, KHÔNG dịch):");
    context.forEach((line) => out.push("- " + str(line, 600)));
  }
  out.push(
    "Dịch từng câu sau từ " + names[from] + " sang " + names[to] + ".",
    'Trả về JSON dạng {"t": ["bản dịch câu 1", "bản dịch câu 2", ...]} với đúng ' + lines.length + " phần tử, cùng thứ tự.",
    ""
  );
  lines.forEach((line, i) => out.push(i + 1 + ". " + str(line, 3000)));
  return out.join("\n");
}

// ---------------------------------------------------------------- HTTP
/**
 * Newer Gemini models "think" before answering, which can take tens of seconds.
 * A learner waiting on a word card needs a fast answer: ask for little/no thinking.
 * (If a model rejects the setting, the service worker retries without it.)
 */
function geminiThinking(model) {
  const m = String(model || "").toLowerCase();
  // Flash-Lite 3.x: "minimal" = near-off thinking, lowest latency (its default). Other 3.x: "low".
  if (/gemini-3[\d.]*-flash-lite|flash-lite-latest/.test(m)) return { thinkingLevel: "minimal" };
  if (/gemini-3|latest/.test(m)) return { thinkingLevel: "low" };
  if (/2\.5-flash/.test(m)) return { thinkingBudget: 0 };
  if (/2\.5-pro/.test(m)) return { thinkingBudget: 128 };
  return null;
}

/**
 * { url, init } for one chat request.
 * options.maxTokens: cap on the answer length; options.noThinking === false keeps the model default.
 */
function buildAiRequest(config, system, prompt, options) {
  const opts = options || {};
  const r = resolveAi(config);
  if (opts.model) r.model = opts.model;
  const maxTokens = opts.maxTokens || 1024;
  if (r.kind === "gemini") {
    const generationConfig = { temperature: 0.2, responseMimeType: "application/json", maxOutputTokens: maxTokens };
    const thinking = opts.thinking === false ? null : geminiThinking(r.model);
    if (thinking) generationConfig.thinkingConfig = thinking;
    return {
      url: r.baseUrl + "/models/" + encodeURIComponent(r.model) + ":generateContent",
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": r.apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: generationConfig
        })
      }
    };
  }
  const headers = { "Content-Type": "application/json" };
  if (r.apiKey) headers.Authorization = "Bearer " + r.apiKey;
  const body = {
    model: r.model,
    temperature: 0.2,
    max_tokens: maxTokens,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: system },
      { role: "user", content: prompt }
    ]
  };
  // Reasoning models (gpt-oss): think little, answer fast.
  if (/gpt-oss/i.test(r.model) && opts.thinking !== false) body.reasoning_effort = "low";
  return { url: r.baseUrl + "/chat/completions", init: { method: "POST", headers: headers, body: JSON.stringify(body) } };
}

/** Request listing the models available to this key (used by "Kiểm tra"). */
function buildModelsRequest(config) {
  const r = resolveAi(config);
  if (r.kind === "gemini") {
    return { url: r.baseUrl + "/models?pageSize=200", init: { headers: { "x-goog-api-key": r.apiKey } } };
  }
  return { url: r.baseUrl + "/models", init: { headers: r.apiKey ? { Authorization: "Bearer " + r.apiKey } : {} } };
}

function parseModels(kind, data) {
  if (kind === "gemini") {
    return ((data && data.models) || [])
      .filter((m) => !m.supportedGenerationMethods || m.supportedGenerationMethods.includes("generateContent"))
      .map((m) => String(m.name || "").replace(/^models\//, ""))
      .filter(Boolean);
  }
  return ((data && data.data) || []).map((m) => String(m.id || "")).filter(Boolean);
}

/** Text of the model's answer. */
function responseText(kind, data) {
  if (kind === "gemini") {
    const candidate = data && data.candidates && data.candidates[0];
    const parts = (candidate && candidate.content && candidate.content.parts) || [];
    return parts.filter((p) => !p.thought).map((p) => p.text || "").join("");
  }
  const choice = data && data.choices && data.choices[0];
  return (choice && choice.message && choice.message.content) || "";
}

/** First JSON object in a model answer (tolerates code fences / extra text). */
function extractJson(text) {
  const s = String(text || "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "");
  try {
    return JSON.parse(s);
  } catch (err) {
    const start = s.indexOf("{");
    const end = s.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(s.slice(start, end + 1));
      } catch (err2) {
        /* fall through */
      }
    }
  }
  return null;
}

function normalizeExplanation(obj) {
  if (!obj || typeof obj !== "object") return null;
  const result = {
    meaning: str(obj.meaning, 200),
    pos: str(obj.pos, 60),
    phrase: str(obj.phrase, 120),
    phraseMeaning: str(obj.phraseMeaning, 200),
    note: str(obj.note, 400),
    sentenceVi: str(obj.sentenceVi, 600)
  };
  if (!result.phrase) result.phraseMeaning = "";
  return result.meaning || result.phraseMeaning ? result : null;
}

/** Translated lines from the model answer, or null when the count doesn't match. */
function parseTranslatedLines(obj, count) {
  const list = obj && Array.isArray(obj.t) ? obj.t : Array.isArray(obj) ? obj : null;
  if (!list || list.length !== count) return null;
  return list.map((line) => str(line, 4000));
}

/** Vietnamese message for an HTTP error from a provider. */
function aiErrorMessage(status, bodyText, model) {
  const body = String(bodyText || "");
  if (status === 429) return "AI báo vượt giới hạn (hết lượt miễn phí hoặc gọi quá nhanh). Đợi một lúc rồi thử lại.";
  if (status === 401 || status === 403 || /API key not valid|invalid api key|Incorrect API key|API_KEY_INVALID/i.test(body)) {
    return "API key không hợp lệ hoặc không có quyền. Kiểm tra lại key trong Cài đặt → AI.";
  }
  if (status === 404) return 'Không tìm thấy mô hình "' + (model || "") + '". Vào Cài đặt → AI → "Lưu & kiểm tra" để chọn mô hình khác.';
  if (status === 402) return "Tài khoản AI đã hết hạn mức / cần nạp tiền.";
  if (status === 0) return "Không kết nối được tới máy chủ AI.";
  if (status === 503 || /overloaded|UNAVAILABLE/i.test(body)) return "Máy chủ AI đang quá tải. Thử lại sau ít phút hoặc chọn mô hình khác.";
  const detail = body.match(/"message"\s*:\s*"([^"]{1,160})/);
  return "AI trả lỗi " + status + (detail ? ": " + detail[1] : ".");
}

export {
  STORAGE_KEY as AI_STORAGE_KEY,
  PROVIDERS as AI_PROVIDERS,
  DEFAULT_CONFIG as AI_DEFAULT_CONFIG,
  SYSTEM_EXPLAIN as AI_SYSTEM_EXPLAIN,
  SYSTEM_TRANSLATE as AI_SYSTEM_TRANSLATE,
  normalizeAiConfig,
  resolveAi,
  aiConfigProblem,
  buildExplainPrompt,
  buildTranslatePrompt,
  buildAiRequest,
  buildModelsRequest,
  parseModels,
  responseText as aiResponseText,
  extractJson,
  normalizeExplanation,
  parseTranslatedLines,
  aiErrorMessage,
  isRetryableStatus,
  modelCandidates,
  geminiThinking
};
