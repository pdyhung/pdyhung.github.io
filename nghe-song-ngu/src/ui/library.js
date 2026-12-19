/* Library page: open MP3 files (drag & drop), list of listening projects, import dialog. */
import { h, clear, toast, modal, confirmDialog, promptDialog, formatBytes, formatDuration } from "./dom.js";
import { createProject, STATUS, asrProgress, langLabel, displayName, targetLangOf } from "../core/project.js";
import { parseSubtitle, cuesToSentences, parseProjectJson } from "../core/subtitle-io.js";
import { align } from "../core/align.js";
import { sentenceId } from "../core/segment.js";
import { detectLang } from "../core/langdetect.js";
import { ASR_PROVIDERS, resolveAsr } from "../core/cloud-asr.js";
import { getSettings, setSettings, getAsrConfig, setAsrConfig, getRepo } from "../app/services.js";
import { openSession, startRecognition, finishImported, runningJobs, forgetSession, existingSession } from "../app/jobs.js";
import { pickLocalModel, hasWebGpu, LOCAL_MODELS } from "../asr/local-whisper.js";
import { formatDate } from "../core/wordbook.js";

const AUDIO_EXT = /\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|webm|mp4|mpga|mpeg)$/i;
const LONG_MS = 90 * 60 * 1000;

export async function renderLibrary(root) {
  const repo = getRepo();
  const fileInput = h("input", { type: "file", accept: "audio/*,.mp3,.m4a,.wav,.ogg,.flac,.webm", multiple: true, hidden: true });
  const drop = h(
    "div.nsn-drop",
    { tabindex: 0, role: "button", "aria-label": "Chọn file MP3" },
    h("div.nsn-drop-icon", { text: "🎧" }),
    h("div.nsn-drop-title", { text: "Kéo thả file MP3 vào đây, hoặc bấm để chọn" }),
    h("div.nsn-muted", { text: "Podcast, bài nghe IELTS/TOEIC, bài giảng… tiếng Anh hoặc tiếng Việt. Nhận cả M4A, WAV, OGG, FLAC." }),
    fileInput
  );
  const listBox = h("div.nsn-library-list");
  const usage = h("div.nsn-muted.nsn-usage");
  root.append(
    h(
      "section.nsn-library",
      null,
      h("div.nsn-hero", null, h("h1", { text: "Nghe song ngữ Anh – Việt" }), h("p.nsn-muted", { text: "Mở một file âm thanh → app tạo transcript có mốc thời gian, dịch từng câu, và cho bạn luyện nghe từng câu, tra từ, lưu từ." })),
      drop,
      h("div.nsn-section-head", null, h("h2", { text: "Bài nghe của bạn" }), usage),
      listBox
    )
  );

  drop.addEventListener("click", () => fileInput.click());
  drop.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener("change", () => {
    const files = [...fileInput.files];
    fileInput.value = "";
    if (files.length) startImport(files);
  });
  const onDrag = (e) => {
    e.preventDefault();
    drop.classList.add("nsn-drop-over");
  };
  drop.addEventListener("dragover", onDrag);
  drop.addEventListener("dragenter", onDrag);
  drop.addEventListener("dragleave", () => drop.classList.remove("nsn-drop-over"));
  drop.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("nsn-drop-over");
    const files = [...(e.dataTransfer ? e.dataTransfer.files : [])];
    if (files.length) startImport(files);
  });

  async function renderList() {
    const projects = await repo.listProjects();
    const jobs = runningJobs();
    clear(listBox);
    if (!projects.length) {
      listBox.append(h("div.nsn-empty", { text: "Chưa có bài nào. Mở một file MP3 ở trên để bắt đầu." }));
    }
    for (const p of projects) listBox.append(projectCard(p, jobs[p.id]));
    if (navigator.storage && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      usage.textContent = "Đang dùng " + formatBytes(est.usage) + " bộ nhớ trình duyệt" + (est.quota ? " (tối đa khoảng " + formatBytes(est.quota) + ")" : "");
    }
  }

  function projectCard(p, job) {
    let status;
    if (job && job.kind === "asr") status = h("span.nsn-chip.nsn-chip-busy", { text: "Đang nhận dạng " + Math.round((job.progress || 0) * 100) + "%" });
    else if (job && job.kind === "translate") status = h("span.nsn-chip.nsn-chip-busy", { text: "Đang dịch…" });
    else if (p.status === STATUS.ERROR) status = h("span.nsn-chip.nsn-chip-error", { text: "Lỗi", title: p.error });
    else if (p.status === STATUS.PAUSED || p.status === STATUS.PROCESSING) status = h("span.nsn-chip.nsn-chip-warn", { text: "Dừng ở " + Math.round(asrProgress(p) * 100) + "%" });
    else status = h("span.nsn-chip.nsn-chip-ok", { text: (p.sentences || []).filter((s) => !s.hidden).length + " câu" });
    const resume = !job && p.status !== STATUS.READY ? h("button.nsn-btn.nsn-small.nsn-primary", { type: "button", onclick: async () => { const s = await openSession(p.id); startRecognition(s); location.hash = "#/p/" + p.id; } }, p.status === STATUS.ERROR ? "Thử lại" : "Tiếp tục") : null;
    return h(
      "article.nsn-card-item",
      null,
      h(
        "a.nsn-item-main",
        { href: "#/p/" + p.id },
        h("div.nsn-item-title", { text: p.name }),
        h(
          "div.nsn-muted",
          { text: [p.durationMs ? formatDuration(p.durationMs) : "", p.lang ? (p.lang === "en" ? "Anh → Việt" : "Việt → Anh") : "", formatBytes(p.size), "mở " + formatDate(p.openedAt || p.createdAt)].filter(Boolean).join(" · ") }
        ),
        p.status === STATUS.ERROR ? h("div.nsn-error.nsn-small-text", { text: p.error }) : null
      ),
      h(
        "div.nsn-item-side",
        null,
        status,
        resume,
        (p.sentences || []).some((x) => !x.hidden) ? h("a.nsn-btn.nsn-small", { href: "#/d/" + p.id, title: "Chép chính tả: nghe từng câu rồi gõ lại", "aria-label": "Chép chính tả" }, "✍") : null,
        h("button.nsn-btn.nsn-small", { type: "button", title: "Đổi tên", "aria-label": "Đổi tên", onclick: async () => { const name = await promptDialog("Đổi tên bài nghe", "Tên mới", p.name); if (name) { const s = await openSession(p.id); await s.update((x) => (x.name = name.slice(0, 200)), { now: true }); renderList(); } } }, "✎"),
        h("button.nsn-btn.nsn-small", { type: "button", title: "Xóa", "aria-label": "Xóa", onclick: async () => { if (await confirmDialog("Xóa bài nghe", "Xóa “" + p.name + "” cùng file âm thanh và transcript đã lưu trong trình duyệt? (Từ đã lưu trong sổ từ vẫn giữ.)", "Xóa", true)) { forgetSession(p.id); await repo.deleteProject(p.id); renderList(); } } }, "🗑")
      )
    );
  }

  const offRepo = repo.onChange((what) => {
    if (what === "projects") renderList();
  });
  const timer = setInterval(() => {
    if (Object.keys(runningJobs()).length) renderList();
  }, 2000);
  await renderList();
  return () => {
    offRepo();
    clearInterval(timer);
  };
}

/** Duration (ms) read from the file's metadata (quick, no full decode). */
function probeDuration(file) {
  return new Promise((resolve) => {
    const a = document.createElement("audio");
    const url = URL.createObjectURL(file);
    const done = (v) => {
      URL.revokeObjectURL(url);
      resolve(v);
    };
    a.preload = "metadata";
    a.onloadedmetadata = () => done(Number.isFinite(a.duration) ? Math.round(a.duration * 1000) : 0);
    a.onerror = () => done(-1);
    setTimeout(() => done(0), 8000);
    a.src = url;
  });
}

/** Import dialog → projects → recognition (or subtitle import). */
export async function startImport(files) {
  const audioFiles = files.filter((f) => AUDIO_EXT.test(f.name) || /^audio\//.test(f.type));
  const others = files.filter((f) => !audioFiles.includes(f));
  if (others.length && !audioFiles.length) {
    toast("“" + others[0].name + "” không phải file âm thanh. Hãy chọn file MP3 (hoặc M4A, WAV, OGG, FLAC).", { kind: "error" });
    return;
  }
  const durations = await Promise.all(audioFiles.map(probeDuration));
  const bad = audioFiles.filter((f, i) => durations[i] < 0);
  if (bad.length === audioFiles.length) {
    toast("Trình duyệt không đọc được “" + bad[0].name + "”. File có thể bị hỏng hoặc không phải âm thanh.", { kind: "error" });
    return;
  }
  const items = audioFiles.map((f, i) => ({ file: f, durationMs: Math.max(0, durations[i]) })).filter((x, i) => durations[i] >= 0);
  const options = await importDialog(items);
  if (!options) return;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  const repo = getRepo();
  let firstId = null;
  for (const item of items) {
    const f = item.file;
    const project = createProject({
      fileName: f.name,
      fileType: f.type,
      size: f.size,
      durationMs: item.durationMs,
      requestedLang: options.lang,
      lang: options.lang === "auto" ? "" : options.lang,
      source: options.source === "groq" ? getAsrConfig().provider : options.source
    });
    try {
      await repo.saveAudio(project.id, f);
    } catch (err) {
      toast("Không lưu được file vào bộ nhớ trình duyệt (có thể đã đầy): " + err.message, { kind: "error" });
      return;
    }
    if (options.source === "import") {
      project.sentences = options.sentences;
      project.lang = options.importLang;
      project.targetLang = targetLangOf(project.lang);
      project.status = STATUS.READY;
      project.asr = { windows: [], done: 0, model: "Nhập từ file phụ đề" };
      if (options.importName) project.name = options.importName;
    }
    await repo.saveProject(project);
    const session = await openSession(project.id);
    if (options.source === "import") finishImported(session);
    else startRecognition(session);
    if (!firstId) firstId = project.id;
    if (options.source === "import") break; // subtitle files belong to one audio file
  }
  if (firstId) location.hash = "#/p/" + firstId;
}

function importDialog(items) {
  const settings = getSettings();
  return modal(
    items.length === 1 ? "Tạo transcript cho “" + displayName(items[0].file.name) + "”" : "Tạo transcript cho " + items.length + " file",
    (close) => {
      let asr = getAsrConfig();
      const total = items.reduce((n, x) => n + x.durationMs, 0);
      const fileList = h(
        "ul.nsn-file-list",
        null,
        items.map((x) => h("li", null, h("strong", { text: x.file.name }), " — " + (x.durationMs ? formatDuration(x.durationMs) + " · " : "") + formatBytes(x.file.size)))
      );
      const long = items.some((x) => x.durationMs > LONG_MS)
        ? h("div.nsn-warn", { text: "⚠ File dài hơn 90 phút: trình duyệt có thể thiếu bộ nhớ khi xử lý. Nên cắt file thành các phần ngắn hơn." })
        : null;
      const autoOpt = h("option", { value: "auto" }, "Tự nhận (Anh hoặc Việt)");
      const lang = h("select.nsn-select", { "aria-label": "Ngôn ngữ" }, autoOpt, h("option", { value: "en" }, "Tiếng Anh"), h("option", { value: "vi" }, "Tiếng Việt"));
      const langHint = h("span.nsn-muted.nsn-small-text", { text: "Nhận dạng trên máy cần biết trước ngôn ngữ — hãy chọn Anh hoặc Việt." });
      const radio = (value, label, desc) =>
        h("label.nsn-choice", null, h("input", { type: "radio", name: "nsn-src", value: value, checked: settings.asrSource === value || (value === "groq" && settings.asrSource !== "local") }), h("span", null, h("strong", { text: label }), h("span.nsn-muted", { text: desc })));
      const pName = ASR_PROVIDERS[asr.provider].label.replace(/ \(.*/, "");
      const srcGroq = radio("groq", "Nhanh — nhận dạng qua " + pName + " (mặc định)", "Gửi file âm thanh tới " + pName + ", có kết quả sau vài chục giây. Cần API key (Groq: miễn phí).");
      const srcLocal = radio("local", "Riêng tư — nhận dạng ngay trên máy này", "File không rời khỏi máy. Chậm hơn; lần đầu tải mô hình nhận dạng (0,1–0,8 GB).");
      const srcImport = radio("import", "Đã có phụ đề — nhập file .srt / .vtt / .lrc / .json", "Bỏ qua bước nhận dạng. Có thể chọn 2 file: bản gốc + bản dịch.");
      srcImport.querySelector("input").checked = false;

      // Groq key (inline, when missing)
      const keyInput = h("input.nsn-input", { type: "password", placeholder: "gsk_…", autocomplete: "off", "aria-label": "API key" });
      const keyMsg = h("div.nsn-muted");
      const keyCheck = h("button.nsn-btn.nsn-small", { type: "button" }, "Lưu & kiểm tra");
      const keyBox = h(
        "div.nsn-sub",
        null,
        h("label.nsn-field", null, h("span", null, "API key " + pName + " ", ASR_PROVIDERS[asr.provider].keyUrl ? h("a", { href: ASR_PROVIDERS[asr.provider].keyUrl, target: "_blank", rel: "noopener" }, "(lấy key miễn phí ở đây)") : null), keyInput),
        h("div.nsn-actions.nsn-left-actions", null, keyCheck),
        keyMsg
      );
      const consent = h("input", { type: "checkbox" });
      const consentBox = h("label.nsn-check", null, consent, h("span", { text: "Tôi đồng ý gửi file âm thanh tới " + pName + " để nhận dạng (chỉ hỏi lần này)." }));
      keyCheck.addEventListener("click", async () => {
        const key = keyInput.value.trim();
        if (!key) return;
        keyMsg.textContent = "Đang kiểm tra…";
        try {
          const r = resolveAsr(Object.assign({}, asr, { apiKey: key }));
          const res = await fetch(r.baseUrl + "/models", { headers: { Authorization: "Bearer " + key }, credentials: "omit" });
          if (res.status === 401 || res.status === 403) throw new Error("Key không hợp lệ.");
          if (!res.ok) throw new Error("Máy chủ trả lỗi " + res.status + ".");
          asr = setAsrConfig({ apiKey: key });
          keyMsg.textContent = "✓ Key dùng được.";
          updateVisibility();
        } catch (err) {
          keyMsg.textContent = "✗ " + (err.message === "Failed to fetch" ? "Không kết nối được. Kiểm tra mạng." : err.message);
        }
      });

      // Local model
      const quality = h("select.nsn-select", { "aria-label": "Mức chất lượng" }, Object.entries(LOCAL_MODELS).map(([k, m]) => h("option", { value: k }, m.label)));
      quality.value = settings.localQuality;
      const localInfo = h("div.nsn-muted");
      const localBox = h("div.nsn-sub", null, h("label.nsn-field", null, h("span", { text: "Mức chất lượng" }), quality), localInfo);
      const updateLocal = async () => {
        const c = await pickLocalModel(quality.value);
        const gpu = await hasWebGpu();
        localInfo.textContent =
          (gpu ? "Máy có WebGPU: chạy bằng card đồ họa. " : "Máy không có WebGPU: chạy bằng CPU (chậm, nhất là bài dài). ") +
          "Mô hình: " + c.label + ", tải ~" + c.mb + " MB lần đầu." + (c.quality !== quality.value ? " (Mức này cần WebGPU — sẽ dùng mức Cân bằng.)" : "") + " Tiếng Việt nên dùng mức Chính xác nhất.";
      };
      quality.addEventListener("change", updateLocal);

      // Subtitle files
      const subInput = h("input", { type: "file", accept: ".srt,.vtt,.lrc,.json,.txt", multiple: true });
      const subInfo = h("div.nsn-muted", { text: "Chọn 1 file (bản gốc), hoặc 2 file: bản gốc + bản dịch. File .json là dự án đã xuất từ app này." });
      const importBox = h("div.nsn-sub", null, subInput, subInfo);

      const error = h("div.nsn-error");
      const startBtn = h("button.nsn-btn.nsn-primary", { type: "submit" }, "Bắt đầu");
      const source = () => (srcLocal.querySelector("input").checked ? "local" : srcImport.querySelector("input").checked ? "import" : "groq");
      function updateVisibility() {
        const s = source();
        keyBox.hidden = !(s === "groq" && !asr.apiKey && ASR_PROVIDERS[asr.provider].needsKey);
        consentBox.hidden = !(s === "groq" && !asr.consent);
        localBox.hidden = s !== "local";
        importBox.hidden = s !== "import";
        autoOpt.disabled = s === "local";
        if (s === "local" && lang.value === "auto") lang.value = "en";
        langHint.hidden = s !== "local";
        if (s === "local") updateLocal();
      }
      [srcGroq, srcLocal, srcImport].forEach((r) => r.querySelector("input").addEventListener("change", updateVisibility));
      updateVisibility();

      const form = h(
        "form.nsn-modal-body",
        {
          onsubmit: async (e) => {
            e.preventDefault();
            error.textContent = "";
            const s = source();
            if (s === "groq") {
              if (!asr.apiKey && ASR_PROVIDERS[asr.provider].needsKey) {
                error.textContent = "Hãy nhập API key rồi bấm “Lưu & kiểm tra” (hoặc chọn nhận dạng trên máy).";
                return;
              }
              if (!asr.consent) {
                if (!consent.checked) {
                  error.textContent = "Hãy tick ô đồng ý gửi file, hoặc chọn nhận dạng trên máy.";
                  return;
                }
                asr = setAsrConfig({ consent: true });
              }
              setSettings({ asrSource: "groq" });
              close({ source: "groq", lang: lang.value });
            } else if (s === "local") {
              setSettings({ asrSource: "local", localQuality: quality.value });
              close({ source: "local", lang: lang.value });
            } else {
              try {
                close(Object.assign({ source: "import", lang: lang.value }, await readSubtitles([...subInput.files], lang.value, total)));
              } catch (err) {
                error.textContent = err.message;
              }
            }
          }
        },
        fileList,
        long,
        h("label.nsn-field", null, h("span", { text: "Ngôn ngữ của bài nghe" }), lang, langHint),
        h("fieldset.nsn-fieldset", null, h("legend", { text: "Cách tạo transcript" }), srcGroq, keyBox, consentBox, srcLocal, localBox, srcImport, importBox),
        error,
        h("div.nsn-actions", null, h("button.nsn-btn", { type: "button", onclick: () => close(null) }, "Hủy"), startBtn)
      );
      return form;
    },
    { wide: true }
  );
}

async function readSubtitles(files, langChoice, durationMs) {
  if (!files.length) throw new Error("Chưa chọn file phụ đề.");
  if (files.length > 2) throw new Error("Chọn tối đa 2 file (bản gốc + bản dịch).");
  const texts = await Promise.all(files.map((f) => f.text()));
  if (files.length === 1 && /\.json$/i.test(files[0].name)) {
    const p = parseProjectJson(texts[0], sentenceId);
    if (!p.sentences.length) throw new Error("File dự án không có câu nào.");
    return { sentences: p.sentences, importLang: p.lang || detectLang(p.sentences.map((s) => s.text).join(" ")) || "en", importName: p.name };
  }
  const cueLists = texts.map((t, i) => parseSubtitle(t, files[i].name, durationMs));
  cueLists.forEach((c, i) => {
    if (!c.length) throw new Error("Không đọc được phụ đề trong “" + files[i].name + "”.");
  });
  const langs = cueLists.map((c) => detectLang(c.map((x) => x.text).join(" ")));
  let origIdx = 0;
  if (cueLists.length === 2) {
    // The original is the one in the chosen language (or English when not chosen).
    const want = langChoice === "vi" ? "vi" : langChoice === "en" ? "en" : langs[0] === "vi" && langs[1] === "en" ? "en" : langs[0] || "en";
    origIdx = langs[1] === want && langs[0] !== want ? 1 : 0;
  }
  const original = cueLists[origIdx];
  const lang = langChoice === "en" || langChoice === "vi" ? langChoice : langs[origIdx] || "en";
  if (cueLists.length === 1) return { sentences: cuesToSentences(original, sentenceId), importLang: lang };
  const pairs = align(original, cueLists[1 - origIdx]);
  return { sentences: cuesToSentences(pairs.map((p) => ({ start: p.start, end: p.end, text: p.original, translated: p.translated })), sentenceId), importLang: lang };
}

export { existingSession };
