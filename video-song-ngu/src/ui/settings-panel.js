/* Settings drawer: display, speech recognition, translation, AI, data. Changes apply immediately. */
import { h, clear, toast, confirmDialog, formatBytes } from "./dom.js";
import { getSettings, setSettings, resetSettings, getAsrConfig, setAsrConfig, getStoredAiConfig, setAiConfig, getAiConfig, ai, aiTranslateEnabled, setAiTranslate, browserTranslatorState, getBrowserTranslator, onConfigChange } from "../app/services.js";
import { ASR_PROVIDERS, resolveAsr } from "../core/cloud-asr.js";
import { AI_PROVIDERS, resolveAi } from "../core/ai.js";
import { LOCAL_MODELS, modelCacheInfo, deleteModelCache, hasWebGpu } from "../asr/local-whisper.js";

let panel = null;

export function toggleSettings(open) {
  if (!panel) build();
  const show = open != null ? open : panel.hidden;
  panel.hidden = !show;
  if (show) {
    renderAll();
    panel.querySelector(".nsn-drawer-body").focus();
  }
}

let sections = null;

function build() {
  const body = h("div.nsn-drawer-body", { tabindex: -1 });
  panel = h(
    "aside.nsn-drawer",
    { hidden: true, "aria-label": "Cài đặt" },
    h("div.nsn-drawer-head", null, h("h2", { text: "⚙ Cài đặt" }), h("button.nsn-x", { type: "button", title: "Đóng", "aria-label": "Đóng", onclick: () => toggleSettings(false) }, "×")),
    body
  );
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleSettings(false);
  });
  sections = { body: body };
  document.body.append(panel);
  onConfigChange(() => {
    if (!panel.hidden && !panel.contains(document.activeElement)) renderAll();
  });
}

function field(label, control, hint) {
  return h("label.nsn-field", null, h("span", { text: label }), control, hint ? h("span.nsn-muted.nsn-small-text", { text: hint }) : null);
}

function check(label, value, onChange) {
  const input = h("input", { type: "checkbox", checked: value });
  input.addEventListener("change", () => onChange(input.checked));
  return h("label.nsn-check", null, input, h("span", { text: label }));
}

function renderAll() {
  const body = clear(sections.body);
  body.append(displaySection(), asrSection(), translateSection(), aiSection(), dataSection());
}

function displaySection() {
  const s = getSettings();
  const mode = h(
    "select.nsn-select",
    null,
    h("option", { value: "both" }, "Cả hai dòng"),
    h("option", { value: "original" }, "Chỉ bản gốc"),
    h("option", { value: "translated" }, "Chỉ bản dịch"),
    h("option", { value: "cover" }, "Che bản dịch (rê chuột để xem)")
  );
  mode.value = s.mode;
  mode.addEventListener("change", () => setSettings({ mode: mode.value }));
  const size = h("input.nsn-range", { type: "range", min: 60, max: 200, step: 5, value: s.fontScale });
  const sizeLabel = h("span", { text: s.fontScale + "%" });
  size.addEventListener("input", () => {
    sizeLabel.textContent = size.value + "%";
    setSettings({ fontScale: Number(size.value) });
  });
  const bg = h("input.nsn-range", { type: "range", min: 0, max: 100, step: 5, value: Math.round(s.subBg * 100) });
  const bgLabel = h("span", { text: Math.round(s.subBg * 100) + "%" });
  bg.addEventListener("input", () => {
    bgLabel.textContent = bg.value + "%";
    setSettings({ subBg: Number(bg.value) / 100 });
  });
  const pos = h("input.nsn-range", { type: "range", min: 0, max: 85, step: 1, value: s.subBottom });
  const posLabel = h("span", { text: s.subBottom + "%" });
  pos.addEventListener("input", () => {
    posLabel.textContent = pos.value + "%";
    setSettings({ subBottom: Number(pos.value) });
  });
  const place = h(
    "select.nsn-select",
    { "aria-label": "Chỗ đặt phụ đề" },
    h("option", { value: "over" }, "Đè lên hình video"),
    h("option", { value: "below" }, "Dải riêng dưới video (không che hình)")
  );
  place.value = s.subPlace;
  place.addEventListener("change", () => setSettings({ subPlace: place.value }));
  const c1 = h("input", { type: "color", value: s.originalColor });
  const c2 = h("input", { type: "color", value: s.translatedColor });
  c1.addEventListener("input", () => setSettings({ originalColor: c1.value }));
  c2.addEventListener("input", () => setSettings({ translatedColor: c2.value }));
  return h(
    "section.nsn-set",
    null,
    h("h3", { text: "Hiển thị & luyện nghe" }),
    field("Chế độ phụ đề (phím V)", mode),
    h("label.nsn-field", null, h("span", null, "Cỡ chữ phụ đề: ", sizeLabel), size),
    h("div.nsn-row-2", null, field("Màu dòng gốc", c1), field("Màu dòng dịch", c2)),
    h("label.nsn-field", null, h("span", null, "Độ đậm nền phụ đề: ", bgLabel), bg),
    field("Chỗ đặt phụ đề", place),
    h("label.nsn-field", null, h("span", null, "Vị trí phụ đề (cách đáy video): ", posLabel), pos, h("span.nsn-muted.nsn-small-text", { text: "Hoặc kéo nút ⠿ bên trái phụ đề trên video." })),
    check("Tô sáng từng từ đang nói (karaoke)", s.karaoke, (v) => setSettings({ karaoke: v })),
    check("Tạm dừng khi rê chuột vào phụ đề", s.pauseOnHover, (v) => setSettings({ pauseOnHover: v })),
    check("Tự dừng cuối mỗi câu (phím Q)", s.autoPause, (v) => setSettings({ autoPause: v })),
    check("Hiện bảng transcript bên cạnh", s.showTranscript, (v) => setSettings({ showTranscript: v }))
  );
}

function asrSection() {
  const s = getSettings();
  const c = getAsrConfig();
  const src = h("select.nsn-select", null, h("option", { value: "groq" }, "Đám mây (nhanh) — mặc định"), h("option", { value: "local" }, "Trên máy (riêng tư, chậm hơn)"));
  src.value = s.asrSource;
  src.addEventListener("change", () => setSettings({ asrSource: src.value }));
  const provider = h("select.nsn-select", null, Object.entries(ASR_PROVIDERS).map(([k, p]) => h("option", { value: k }, p.label)));
  provider.value = c.provider;
  const key = h("input.nsn-input", { type: "password", value: c.apiKey, placeholder: "API key", autocomplete: "off" });
  const model = h("select.nsn-select");
  const baseUrl = h("input.nsn-input", { type: "url", value: c.baseUrl, placeholder: "https://…/v1" });
  const urlField = field("Địa chỉ máy chủ (tương thích OpenAI)", baseUrl);
  const keyLink = h("a", { target: "_blank", rel: "noopener" });
  const msg = h("div.nsn-muted");
  const fillModels = () => {
    const p = ASR_PROVIDERS[provider.value];
    clear(model).append(...p.models.map((m) => h("option", { value: m }, m)));
    model.value = p.models.includes(c.model) ? c.model : p.models[0];
    urlField.hidden = provider.value !== "custom";
    keyLink.href = p.keyUrl || "#";
    keyLink.textContent = p.keyUrl ? "Lấy key" + (provider.value === "groq" ? " miễn phí" : "") : "";
  };
  fillModels();
  provider.addEventListener("change", fillModels);
  const save = h("button.nsn-btn.nsn-primary.nsn-small", { type: "button" }, "Lưu & kiểm tra");
  save.addEventListener("click", async () => {
    const cfg = setAsrConfig({ provider: provider.value, apiKey: key.value.trim(), model: model.value, baseUrl: baseUrl.value.trim() });
    msg.textContent = "Đang kiểm tra…";
    try {
      const r = resolveAsr(cfg);
      const res = await fetch(r.baseUrl + "/models", { headers: r.apiKey ? { Authorization: "Bearer " + r.apiKey } : {}, credentials: "omit" });
      if (res.status === 401 || res.status === 403) throw new Error("Key không hợp lệ.");
      if (!res.ok && res.status !== 404) throw new Error("Máy chủ trả lỗi " + res.status + ".");
      msg.textContent = "✓ Đã lưu, kết nối được " + r.label.replace(/ \(.*/, "") + ".";
    } catch (err) {
      msg.textContent = "✗ " + (err.message === "Failed to fetch" ? "Không kết nối được máy chủ." : err.message);
    }
  });
  const quality = h("select.nsn-select", null, Object.entries(LOCAL_MODELS).map(([k, m]) => h("option", { value: k }, m.label)));
  quality.value = s.localQuality;
  quality.addEventListener("change", () => setSettings({ localQuality: quality.value }));
  const cacheInfo = h("span.nsn-muted", { text: "…" });
  const delBtn = h("button.nsn-btn.nsn-small", { type: "button" }, "Xóa mô hình đã tải");
  const gpuInfo = h("div.nsn-muted.nsn-small-text");
  hasWebGpu().then((g) => (gpuInfo.textContent = g ? "Máy này có WebGPU: nhận dạng trên máy chạy bằng card đồ họa." : "Máy này không có WebGPU: nhận dạng trên máy chạy bằng CPU (chậm)."));
  modelCacheInfo().then((i) => (cacheInfo.textContent = i.count ? "Mô hình đã tải: " + formatBytes(i.bytes) : "Chưa tải mô hình nào."));
  delBtn.addEventListener("click", async () => {
    if (!(await confirmDialog("Xóa mô hình", "Xóa các mô hình nhận dạng đã tải về? Lần sau dùng chế độ trên máy sẽ phải tải lại.", "Xóa", true))) return;
    await deleteModelCache();
    cacheInfo.textContent = "Chưa tải mô hình nào.";
    toast("Đã xóa mô hình đã tải.");
  });
  return h(
    "section.nsn-set",
    null,
    h("h3", { text: "Nhận dạng giọng nói" }),
    field("Cách mặc định", src),
    h("h4", { text: "Đám mây" }),
    field("Nhà cung cấp", provider),
    h("label.nsn-field", null, h("span", null, "API key ", keyLink), key),
    field("Mô hình", model, "whisper-large-v3-turbo: nhanh; whisper-large-v3: chính xác hơn một chút (nên thử cho tiếng Việt)."),
    urlField,
    h("div.nsn-actions.nsn-left-actions", null, save),
    msg,
    h("p.nsn-muted.nsn-small-text", { text: "Chế độ đám mây gửi phần âm thanh của video tới nhà cung cấp đã chọn. Key chỉ lưu trong trình duyệt này." }),
    h("h4", { text: "Trên máy" }),
    field("Mức chất lượng", quality, "Tiếng Việt nên dùng “Chính xác nhất” (cần WebGPU)."),
    gpuInfo,
    h("div.nsn-actions.nsn-left-actions", null, cacheInfo, delBtn)
  );
}

function translateSection() {
  const s = getSettings();
  const src = h(
    "select.nsn-select",
    null,
    h("option", { value: "auto" }, "Tự động (AI nếu bật “dịch bằng AI” → bộ dịch trong trình duyệt → Google)"),
    h("option", { value: "ai" }, "AI (theo ngữ cảnh, cần bật AI)"),
    h("option", { value: "browser" }, "Bộ dịch trong trình duyệt (trên máy, Chrome/Edge)"),
    h("option", { value: "google" }, "Google Dịch")
  );
  src.value = s.translateSource;
  src.addEventListener("change", () => setSettings({ translateSource: src.value }));
  const state = h("div.nsn-muted.nsn-small-text", { text: "Đang kiểm tra bộ dịch trong trình duyệt…" });
  const dl = h("button.nsn-btn.nsn-small", { type: "button", hidden: true }, "Tải bộ dịch Anh ↔ Việt");
  (async () => {
    const [a, b] = await Promise.all([browserTranslatorState("en", "vi"), browserTranslatorState("vi", "en")]);
    const label = { available: "đã sẵn sàng", downloadable: "chưa tải (bấm nút để tải)", downloading: "đang tải", unavailable: "không có trên trình duyệt này" };
    state.textContent = "Bộ dịch trong trình duyệt: Anh→Việt " + label[a] + "; Việt→Anh " + label[b] + ".";
    dl.hidden = !(a === "downloadable" || b === "downloadable" || a === "downloading" || b === "downloading");
  })();
  dl.addEventListener("click", async () => {
    dl.disabled = true;
    try {
      await getBrowserTranslator("en", "vi", (p) => (state.textContent = "Đang tải bộ dịch Anh→Việt: " + Math.round(p * 100) + "%"));
      await getBrowserTranslator("vi", "en", (p) => (state.textContent = "Đang tải bộ dịch Việt→Anh: " + Math.round(p * 100) + "%"));
      state.textContent = "✓ Bộ dịch trong trình duyệt đã sẵn sàng.";
      dl.hidden = true;
    } catch (err) {
      state.textContent = "✗ Không tải được: " + err.message;
      dl.disabled = false;
    }
  });
  return h("section.nsn-set", null, h("h3", { text: "Dịch" }), field("Nguồn dịch transcript", src), state, h("div.nsn-actions.nsn-left-actions", null, dl));
}

function aiSection() {
  const c = getStoredAiConfig();
  const enabled = h("input", { type: "checkbox", checked: c.enabled });
  const provider = h("select.nsn-select", null, Object.entries(AI_PROVIDERS).map(([k, p]) => h("option", { value: k }, p.label)));
  provider.value = c.provider;
  const key = h("input.nsn-input", { type: "password", value: c.apiKey, placeholder: "API key", autocomplete: "off" });
  const keyHint = h("span.nsn-muted.nsn-small-text");
  const model = h("input.nsn-input", { type: "text", value: c.model, placeholder: "để trống = mặc định", list: "nsn-ai-models" });
  const models = h("datalist#nsn-ai-models");
  const baseUrl = h("input.nsn-input", { type: "url", value: c.baseUrl, placeholder: "để trống = mặc định" });
  const keyLink = h("a", { target: "_blank", rel: "noopener" });
  const msg = h("div.nsn-muted");
  const update = () => {
    const p = AI_PROVIDERS[provider.value];
    keyLink.href = p.keyUrl || "#";
    keyLink.textContent = p.keyUrl ? "Lấy key" : "";
    model.placeholder = p.model ? "để trống = " + p.model : "nhập tên mô hình";
    baseUrl.placeholder = p.baseUrl || "https://…/v1";
    keyHint.textContent = provider.value === "groq" && getAsrConfig().provider === "groq" && getAsrConfig().apiKey ? "Để trống = dùng chung key Groq của phần nhận dạng." : "";
  };
  update();
  provider.addEventListener("change", update);
  const aiTr = h("input", { type: "checkbox", checked: aiTranslateEnabled() });
  aiTr.addEventListener("change", () => setAiTranslate(aiTr.checked));
  const save = h("button.nsn-btn.nsn-primary.nsn-small", { type: "button" }, "Lưu & kiểm tra");
  save.addEventListener("click", async () => {
    const stored = setAiConfig({ provider: provider.value, apiKey: key.value.trim(), model: model.value.trim(), baseUrl: baseUrl.value.trim(), enabled: enabled.checked });
    msg.textContent = "Đang kiểm tra…";
    try {
      const r = await ai.test(getAiConfig());
      if (!r.ok) throw new Error(r.error);
      clear(models).append(...(r.models || []).slice(0, 200).map((m) => h("option", { value: m })));
      if (!stored.enabled) {
        setAiConfig({ enabled: true });
        enabled.checked = true;
      }
      msg.textContent = "✓ Kết nối được (" + (r.ms / 1000).toFixed(1).replace(".", ",") + " giây" + (r.usedModel ? ", dùng mô hình dự phòng " + r.usedModel : "") + "). AI đã bật." + (r.modelFound ? "" : " Lưu ý: không thấy mô hình “" + resolveAi(getAiConfig()).model + "” trong danh sách.");
    } catch (err) {
      msg.textContent = "✗ " + err.message;
    }
  });
  enabled.addEventListener("change", () => setAiConfig({ enabled: enabled.checked }));
  return h(
    "section.nsn-set",
    null,
    h("h3", { text: "🤖 AI (tùy chọn)" }),
    h("p.nsn-muted.nsn-small-text", { text: "Giải thích từ theo đúng câu đang nghe, chỉ ra cụm từ/thành ngữ, và dịch transcript theo ngữ cảnh. Dùng key của bạn (Gemini, Groq có gói miễn phí). Khi bật, từ bạn tra + câu chứa nó được gửi tới nhà cung cấp AI. Nếu đã có key Groq ở phần Nhận dạng giọng nói, app tự chuyển sang Groq khi AI chính quá tải, hết lượt hoặc trả lời quá chậm." }),
    h("label.nsn-check", null, enabled, h("span", { text: "Bật AI" })),
    field("Nhà cung cấp", provider),
    h("label.nsn-field", null, h("span", null, "API key ", keyLink), key, keyHint),
    field("Mô hình", model),
    models,
    field("Địa chỉ máy chủ", baseUrl),
    h("label.nsn-check", null, aiTr, h("span", { text: "Dịch cả transcript bằng AI (khi nguồn dịch là “Tự động”)" })),
    h("div.nsn-actions.nsn-left-actions", null, save),
    msg
  );
}

function dataSection() {
  const usage = h("span.nsn-muted", { text: "…" });
  if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then((e) => (usage.textContent = "Bộ nhớ trình duyệt đang dùng: " + formatBytes(e.usage)));
  const persisted = h("span.nsn-muted");
  if (navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then((p) => (persisted.textContent = p ? "Dữ liệu được giữ lâu dài (trình duyệt không tự xóa)." : "Trình duyệt có thể tự xóa dữ liệu khi thiếu chỗ — nên xuất JSON/CSV để sao lưu."));
  return h(
    "section.nsn-set",
    null,
    h("h3", { text: "Dữ liệu" }),
    h("p.nsn-small-text", null, usage, h("br"), persisted),
    h("p.nsn-muted.nsn-small-text", { text: "Video, transcript, sổ từ đều chỉ lưu trong trình duyệt này (IndexedDB). Dùng “Xuất file” ở trang xem và “Xuất CSV” ở sổ từ để sao lưu." }),
    h(
      "div.nsn-actions.nsn-left-actions",
      null,
      h("button.nsn-btn.nsn-small", {
        type: "button",
        onclick: async () => {
          if (await confirmDialog("Khôi phục mặc định", "Đưa phần Hiển thị & luyện nghe về mặc định? (Key, sổ từ, video giữ nguyên.)", "Khôi phục")) {
            resetSettings();
            renderAll();
          }
        }
      }, "Khôi phục cài đặt hiển thị mặc định")
    )
  );
}
