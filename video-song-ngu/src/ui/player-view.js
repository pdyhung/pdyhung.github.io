/* Player page: video with the bilingual subtitles drawn over it (karaoke, click a word to look it up, drag to move),
 * waveform seek bar, controls, transcript (with edit mode), practice shortcuts, full screen. */
import { h, clear, toast, download, safeFileName, promptDialog, confirmDialog } from "./dom.js";
import { openLookup, closeLookup, isLookupOpen, selectedTextIn } from "./lookup-card.js";
import { tokenize } from "../core/words.js";
import { findCueIndex, findWordIndex } from "../core/timeline.js";
import { targetIndex, actionForKey, isTypingTarget, toggledMode, stepSpeed, SPEEDS } from "../core/practice.js";
import { clock, savedKeys, isSaved, fold, savedPhrases, findSavedPhrases } from "../core/wordbook.js";
import { STATUS, langLabel, asrProgress, editSentenceText, mergeWithNext, splitSentence, setSentenceStart, setSentenceEnd, setHidden, History } from "../core/project.js";
import { toSrt, toVtt, toLrc, toTxt, toProjectJson } from "../core/subtitle-io.js";
import { getSettings, setSettings, onConfigChange, getRepo } from "../app/services.js";
import { openSession, startRecognition, startTranslation, stopJob, prepareAudio, releaseAudio } from "../app/jobs.js";

const AUTO_SCROLL_PAUSE_MS = 4000;

export async function renderPlayer(root, id, startMs) {
  const session = await openSession(id);
  if (!session) {
    root.append(h("div.nsn-empty", null, h("p", { text: "Không tìm thấy video này (có thể đã bị xóa)." }), h("a.nsn-btn", { href: "#/" }, "← Về thư viện")));
    return () => {};
  }
  const repo = getRepo();
  let settings = getSettings();
  let project = session.project;
  let sentences = [];
  let rows = new Map(); // id -> row element
  let activeIndex = -1;
  let activeWord = -1;
  let rafId = 0;
  let lastUserScroll = 0;
  let editMode = false;
  let loopSentence = null;
  let ab = { a: null, b: null };
  let autoPauseEnd = null;
  let hoverPaused = false;
  let playRangeEnd = null;
  let wordbookKeys = new Set();
  let savedPhraseList = []; // saved entries of 2+ words, highlighted in the subtitle and the transcript

  async function loadSaved() {
    const list = await repo.loadWordbook();
    wordbookKeys = savedKeys(list);
    savedPhraseList = savedPhrases(list);
  }
  let lastPositionSave = 0;
  const history = new History(50);
  const cleanups = [];

  // ---------------------------------------------------------------- media
  const media = h("video.vsn-video", { preload: "auto", playsinline: true });
  const blob = await repo.getAudio(id);
  const url = blob ? URL.createObjectURL(blob) : "";
  if (url) media.src = url;
  media.playbackRate = settings.speed;
  media.preservesPitch = true;
  media.volume = settings.volume;
  cleanups.push(() => {
    media.pause();
    media.removeAttribute("src");
    media.load();
    if (url) URL.revokeObjectURL(url);
  });

  // ---------------------------------------------------------------- layout
  const title = h("h1.nsn-title", { title: "Bấm để đổi tên", tabindex: 0 });
  const langBadge = h("span.nsn-badge");
  const editBtn = h("button.nsn-btn", { type: "button", title: "Sửa chữ, gộp/tách câu, chỉnh mốc thời gian" }, "✎ Sửa transcript");
  const undoBtn = h("button.nsn-btn", { type: "button", title: "Hoàn tác (Ctrl+Z)", hidden: true }, "↶ Hoàn tác");
  const dictationBtn = h("a.nsn-btn", { href: "#/d/" + id, title: "Nghe từng câu rồi gõ lại, chấm từng từ" }, "✍ Chép chính tả");
  const exportSel = h(
    "select.nsn-select",
    { "aria-label": "Xuất file", title: "Xuất transcript ra file" },
    h("option", { value: "" }, "⤓ Xuất file…"),
    h("option", { value: "srt-both" }, "SRT song ngữ"),
    h("option", { value: "srt-original" }, "SRT chỉ bản gốc"),
    h("option", { value: "srt-translated" }, "SRT chỉ bản dịch"),
    h("option", { value: "vtt-both" }, "VTT song ngữ"),
    h("option", { value: "lrc-both" }, "LRC (lời bài hát) song ngữ"),
    h("option", { value: "txt" }, "TXT song ngữ (để đọc / in)"),
    h("option", { value: "json" }, "JSON dự án (nhập lại được)")
  );
  const banner = h("div.nsn-banner", { hidden: true });
  const stageOrig = h("div.nsn-line.nsn-line-orig");
  const stageTr = h("div.nsn-line.nsn-line-tr");
  const dragHandle = h("button.vsn-drag", { type: "button", title: "Kéo để đổi vị trí phụ đề", "aria-label": "Kéo để đổi vị trí phụ đề" }, "⠿");
  const stage = h("div.nsn-stage.vsn-overlay", { "aria-live": "off" }, dragHandle, stageOrig, stageTr);
  const fsBtn = h("button.nsn-btn", { type: "button", title: "Toàn màn hình (F)", "aria-label": "Toàn màn hình" }, "⛶");
  const muteBtn = h("button.nsn-btn.vsn-mute", { type: "button", title: "Tắt/bật tiếng (M)", "aria-label": "Tắt tiếng" }, "🔈");
  const bigPlay = h("button.vsn-bigplay", { type: "button", "aria-label": "Phát", tabindex: -1 }, "▶");
  const videoBox = h("div.vsn-video-box", null, media, bigPlay, stage);
  const playBtn = h("button.nsn-btn.nsn-play", { type: "button", title: "Phát / tạm dừng (Space)", "aria-label": "Phát" }, "▶");
  const timeLabel = h("span.nsn-time-label", { text: "00:00 / 00:00" });
  const speedSel = h("select.nsn-select", { title: "Tốc độ ([ và ])", "aria-label": "Tốc độ" }, SPEEDS.map((s) => h("option", { value: String(s) }, String(s).replace(".", ",") + "×")));
  const loopBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Lặp câu hiện tại (L)" }, "🔁 Lặp câu");
  const autoBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Tự dừng cuối mỗi câu (Q)" }, "⏸ Dừng cuối câu");
  const abBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Lặp đoạn A–B: bấm lần 1 đặt A, lần 2 đặt B, lần 3 bỏ" }, "A–B");
  const trBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Ẩn/hiện dòng dịch (V)" }, "Dòng dịch");
  const placeBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Đưa phụ đề xuống dải riêng dưới video để không che hình / chữ trong video (U)" }, "⬇ Phụ đề dưới");
  const volume = h("input.nsn-range", { type: "range", min: 0, max: 1, step: 0.05, value: settings.volume, title: "Âm lượng", "aria-label": "Âm lượng" });
  const controls = h(
    "div.nsn-controls",
    null,
    h("button.nsn-btn", { type: "button", title: "Câu trước (A)", onclick: () => act("prev") }, "⏮"),
    h("button.nsn-btn", { type: "button", title: "Nghe lại câu (S)", onclick: () => act("replay") }, "⟲"),
    playBtn,
    h("button.nsn-btn", { type: "button", title: "Câu sau (D)", onclick: () => act("next") }, "⏭"),
    timeLabel,
    speedSel,
    loopBtn,
    autoBtn,
    abBtn,
    trBtn,
    placeBtn,
    h("span.nsn-vol", null, muteBtn, volume),
    fsBtn
  );
  const canvas = h("canvas.nsn-wave", { "aria-label": "Dạng sóng âm — bấm để tua" });
  const waveTip = h("div.nsn-wave-tip", { hidden: true });
  const wave = h("div.nsn-wave-box", null, canvas, waveTip);
  const hints = h("div.nsn-hints", { text: "Phím tắt: Space phát/dừng · A câu trước · D câu sau · S nghe lại · Q dừng cuối câu · L lặp câu · V ẩn/hiện dịch · F toàn màn hình · M tắt tiếng · U phụ đề trên/dưới video · ←/→ 5 giây · [ ] tốc độ · Bấm vào từ trên phụ đề để tra nghĩa, bôi đen để dịch cụm, kéo ⠿ để dời phụ đề." });
  const search = h("input.nsn-input.nsn-search", { type: "search", placeholder: "Tìm trong transcript…", "aria-label": "Tìm trong transcript" });
  const trStatus = h("div.nsn-tr-status");
  const list = h("div.nsn-list", { tabindex: -1 });
  const transcript = h("aside.nsn-transcript", null, h("div.nsn-transcript-head", null, h("strong", { text: "Transcript song ngữ" }), search), trStatus, list);
  const left = h("div.nsn-left", null, videoBox, controls, wave, hints);
  const grid = h("div.nsn-player-grid", null, left, transcript);
  root.append(
    h(
      "section.nsn-player",
      null,
      h("div.nsn-player-head", null, h("a.nsn-btn.nsn-back", { href: "#/", title: "Về thư viện" }, "←"), title, langBadge, h("span.nsn-spacer"), undoBtn, dictationBtn, editBtn, exportSel),
      banner,
      grid
    )
  );

  // ---------------------------------------------------------------- rendering
  function applySettings() {
    stage.style.setProperty("--nsn-scale", settings.fontScale / 100);
    stage.style.setProperty("--nsn-orig", settings.originalColor);
    stage.style.setProperty("--nsn-tr", settings.translatedColor);
    stage.dataset.mode = settings.mode;
    stage.style.setProperty("--vsn-bg", settings.subBg);
    const below = settings.subPlace === "below";
    if (below && stage.parentNode !== left) left.insertBefore(stage, controls);
    if (!below && stage.parentNode !== videoBox) videoBox.append(stage);
    stage.classList.toggle("vsn-below", below);
    left.classList.toggle("vsn-has-below", below);
    stage.style.bottom = below ? "" : settings.subBottom + "%";
    placeBtn.classList.toggle("nsn-on", below);
    list.dataset.mode = settings.mode;
    stage.classList.toggle("nsn-no-karaoke", !settings.karaoke);
    transcript.hidden = !settings.showTranscript;
    grid.classList.toggle("nsn-no-transcript", !settings.showTranscript);
    autoBtn.classList.toggle("nsn-on", settings.autoPause);
    trBtn.classList.toggle("nsn-on", settings.mode !== "original");
    speedSel.value = String(SPEEDS.includes(settings.speed) ? settings.speed : 1);
  }

  function renderHead() {
    title.textContent = project.name;
    document.title = project.name + " — VideoSongNgu";
    langBadge.textContent = project.lang ? (project.lang === "en" ? "EN → VI" : "VI → EN") : "…";
    langBadge.title = "Ngôn ngữ nói trong video: " + langLabel(project.lang);
  }

  function renderBanner() {
    const job = session.job;
    clear(banner);
    banner.className = "nsn-banner";
    if (job && job.kind === "asr") {
      const pct = Math.round((job.progress || 0) * 100);
      banner.append(
        h("div.nsn-banner-text", null, h("strong", { text: job.phase || "Đang nhận dạng…" }), " " + pct + "%" + (job.etaMs > 0 ? " · còn khoảng " + Math.max(1, Math.round(job.etaMs / 60000)) + " phút" : "")),
        h("progress", { max: 100, value: pct }),
        h("button.nsn-btn.nsn-small", { type: "button", onclick: () => stopJob(session) }, "Dừng")
      );
      banner.append(h("div.nsn-muted", { text: "Bạn có thể nghe ngay phần đã nhận dạng xong. Đừng đóng tab này cho tới khi xong (đóng thì lần sau bấm “Tiếp tục”)." }));
    } else if (project.status === STATUS.ERROR) {
      banner.classList.add("nsn-banner-error");
      banner.append(h("div.nsn-banner-text", { text: "⚠ " + project.error }), h("button.nsn-btn.nsn-small", { type: "button", onclick: () => startRecognition(session) }, "Thử lại"));
    } else if (project.status === STATUS.PAUSED || (project.status === STATUS.PROCESSING && !job)) {
      banner.append(
        h("div.nsn-banner-text", { text: "Nhận dạng đã dừng ở " + Math.round(asrProgress(project) * 100) + "%." }),
        h("button.nsn-btn.nsn-small.nsn-primary", { type: "button", onclick: () => startRecognition(session) }, "Tiếp tục nhận dạng")
      );
    } else {
      banner.hidden = true;
      return;
    }
    banner.hidden = false;
  }

  function renderTrStatus() {
    const job = session.job;
    const vis = sentences.filter((s) => !s.hidden);
    const missing = vis.filter((s) => !s.tr).length;
    clear(trStatus);
    const count = h("span", { text: vis.length + " câu" });
    trStatus.append(count);
    if (job && job.kind === "translate") trStatus.append(" · ", h("span", { text: job.phase }), " ", h("button.nsn-link", { type: "button", onclick: () => stopJob(session) }, "dừng"));
    else if (project.status === STATUS.READY && missing) trStatus.append(" · " + missing + " câu chưa dịch ", h("button.nsn-link", { type: "button", onclick: () => startTranslation(session, { aroundMs: media.currentTime * 1000 }) }, "dịch tiếp"));
    else if (project.status === STATUS.READY && vis.length) {
      const src = { ai: "AI", browser: "bộ dịch trong trình duyệt", google: "Google Dịch" }[project.trSource];
      if (src) trStatus.append(" · dịch bằng " + src + " ", h("button.nsn-link", { type: "button", title: "Dịch lại toàn bộ bằng nguồn dịch đang chọn trong Cài đặt", onclick: () => retranslateAll() }, "dịch lại"));
    }
    if (project.trError && !(job && job.kind === "translate")) trStatus.append(h("div.nsn-error", { text: project.trError }));
  }

  async function retranslateAll() {
    if (!(await confirmDialog("Dịch lại toàn bộ", "Xóa bản dịch hiện có và dịch lại bằng nguồn dịch đang chọn trong Cài đặt?", "Dịch lại"))) return;
    await session.update((p) => {
      p.trError = "";
    });
    startTranslation(session, { force: true, aroundMs: media.currentTime * 1000 });
  }

  /** Word spans for a line. timed: words with times (karaoke). clickable: English words open the card.
   * Saved phrases (2+ words) get one continuous highlight over their words and the gaps between them. */
  function lineNodes(sentence, timed, clickable) {
    const frag = document.createDocumentFragment();
    const words = timed && sentence.words && sentence.words.length ? sentence.words : null;
    const parts = words ? words : [{ text: sentence.text }];
    if (!words && !clickable) return document.createTextNode(sentence.text);
    const tokens = parts.map((w) => tokenize(w.text));
    const found = clickable && savedPhraseList.length ? findSavedPhrases(savedPhraseList, tokens.flat().filter((t) => t.word).map((t) => t.text)) : [];
    let wordIndex = -1;
    let k = 0; // next / current phrase in found
    const inPhrase = () => found[k] && wordIndex >= found[k].start; // between two words of the current phrase
    const markPhrase = (el, first, last) => {
      el.classList.add("nsn-phrase");
      if (first) el.classList.add("nsn-ph-start");
      if (last) el.classList.add("nsn-ph-end");
      el.title = "Cụm đã lưu: " + found[k].text;
    };
    const putText = (holder, text) => {
      if (!inPhrase()) return holder.append(text);
      const gap = h("span", { text: text });
      markPhrase(gap, false, false);
      holder.append(gap);
    };
    parts.forEach((w, i) => {
      if (i) putText(frag, " ");
      const holder = words ? h("span.nsn-k", { dataset: { i: String(i) } }) : frag;
      for (const t of tokens[i]) {
        if (t.word) wordIndex++;
        if (t.word && clickable) {
          const span = h("span.nsn-w", { text: t.text, dataset: { w: t.text, i: words ? String(i) : "" } });
          const phrase = found[k] && wordIndex >= found[k].start ? found[k] : null;
          if (phrase) markPhrase(span, wordIndex === phrase.start, wordIndex === phrase.end - 1);
          else if (isSaved(wordbookKeys, t.text)) span.classList.add("nsn-saved");
          holder.append(span);
          if (phrase && wordIndex === phrase.end - 1) k++;
        } else if (t.word) holder.append(t.text);
        else putText(holder, t.text);
      }
      if (words) frag.append(holder);
    });
    return frag;
  }

  function trNodes(sentence) {
    const english = project.lang === "vi";
    return sentence.tr ? lineNodes({ text: sentence.tr }, false, english) : document.createTextNode("");
  }

  function renderStage() {
    const s = sentences[activeIndex];
    clear(stageOrig);
    clear(stageTr);
    activeWord = -1;
    if (!s) {
      stage.classList.add("nsn-stage-idle");
      // Over a video, gaps between sentences show nothing (the picture stays clean).
      if (!sentences.length && session.job) stageOrig.textContent = "Đang tạo phụ đề…";
      return;
    }
    stage.classList.remove("nsn-stage-idle");
    stageOrig.append(lineNodes(s, true, project.lang !== "vi"));
    stageTr.append(trNodes(s));
    stageOrig.dataset.id = s.id;
    stageTr.dataset.id = s.id;
  }

  function updateKaraoke(t) {
    const s = sentences[activeIndex];
    if (!s || !settings.karaoke) return;
    const wi = findWordIndex(s.words, t);
    if (wi === activeWord) return;
    const spans = stageOrig.querySelectorAll(".nsn-k");
    const from = Math.min(wi, activeWord);
    const to = Math.max(wi, activeWord);
    for (let i = Math.max(0, from); i <= to && i < spans.length; i++) {
      spans[i].classList.toggle("nsn-past", i < wi);
      spans[i].classList.toggle("nsn-cur", i === wi);
    }
    activeWord = wi;
  }

  function rowFor(s, index) {
    const time = h("button.nsn-row-time", { type: "button", title: "Nghe từ câu này", text: clock(s.start) });
    const orig = h("div.nsn-row-orig", null, lineNodes(s, false, project.lang !== "vi"));
    const tr = h("div.nsn-row-tr", null, trNodes(s));
    const row = h("div.nsn-row", { dataset: { id: s.id, index: String(index) } }, time, h("div.nsn-row-text", null, orig, tr));
    if (s.hidden) {
      row.classList.add("nsn-row-hidden");
      row.title = "Đã ẩn: " + (s.hiddenReason || "");
    }
    if (editMode) row.append(editTools(s));
    return row;
  }

  function renderList() {
    const q = fold(search.value).trim();
    const frag = document.createDocumentFragment();
    rows = new Map();
    let shown = 0;
    project.sentences.forEach((s) => {
      if (s.hidden && !editMode) return;
      if (q && !fold(s.text + " " + (s.tr || "")).includes(q)) return;
      const idx = sentences.indexOf(s);
      const row = rowFor(s, idx);
      rows.set(s.id, row);
      frag.append(row);
      shown++;
    });
    clear(list).append(frag);
    if (!shown) list.append(h("div.nsn-muted.nsn-pad", { text: q ? "Không có câu nào khớp." : session.job ? "Transcript sẽ hiện ở đây khi nhận dạng xong từng đoạn…" : "Chưa có câu nào." }));
    markActiveRow(true);
  }

  function updateTranslations() {
    for (const s of project.sentences) {
      const row = rows.get(s.id);
      if (!row) continue;
      const tr = row.querySelector(".nsn-row-tr");
      if (tr.dataset.v !== s.tr) {
        clear(tr).append(trNodes(s));
        tr.dataset.v = s.tr || "";
      }
    }
    const s = sentences[activeIndex];
    if (s && stageTr.dataset.v !== s.tr) {
      clear(stageTr).append(trNodes(s));
      stageTr.dataset.v = s.tr || "";
    }
  }

  function markActiveRow(force) {
    list.querySelectorAll(".nsn-row-active").forEach((r) => r.classList.remove("nsn-row-active"));
    const s = sentences[activeIndex];
    const row = s && rows.get(s.id);
    if (!row) return;
    row.classList.add("nsn-row-active");
    if ((force || Date.now() - lastUserScroll > AUTO_SCROLL_PAUSE_MS) && !list.querySelector(".nsn-editing")) {
      const top = row.offsetTop - list.clientHeight / 2 + row.offsetHeight / 2;
      list.scrollTo({ top: Math.max(0, top), behavior: force ? "auto" : "smooth" });
    }
  }

  function refreshSentences() {
    project = session.project;
    sentences = project.sentences.filter((s) => !s.hidden);
    activeIndex = findCueIndex(sentences, media.currentTime * 1000);
    renderHead();
    renderList();
    renderStage();
    renderTrStatus();
    drawWave();
  }

  // ---------------------------------------------------------------- waveform
  function drawWave() {
    const dpr = devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const hh = canvas.clientHeight;
    if (!w || !hh) return;
    if (canvas.width !== Math.round(w * dpr)) canvas.width = Math.round(w * dpr);
    if (canvas.height !== Math.round(hh * dpr)) canvas.height = Math.round(hh * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, hh);
    const dur = project.durationMs || (media.duration || 0) * 1000;
    if (!dur) return;
    const x = (ms) => (ms / dur) * w;
    // A–B region
    if (ab.a != null) {
      ctx.fillStyle = "rgba(255, 170, 60, 0.25)";
      ctx.fillRect(x(ab.a), 0, Math.max(2, x(ab.b != null ? ab.b : ab.a) - x(ab.a)), hh);
    }
    // current sentence
    const cur = sentences[activeIndex];
    if (cur) {
      ctx.fillStyle = "rgba(20, 150, 140, 0.16)";
      ctx.fillRect(x(cur.start), 0, Math.max(2, x(cur.end) - x(cur.start)), hh);
    }
    const peaks = project.peaks || [];
    const played = (media.currentTime * 1000) / dur;
    const bars = Math.min(peaks.length || Math.floor(w / 3), Math.floor(w / 2));
    const mid = hh / 2;
    for (let i = 0; i < bars; i++) {
      const p = peaks.length ? peaks[Math.floor((i / bars) * peaks.length)] : 0.05;
      const bh = Math.max(1, p * (hh - 6));
      ctx.fillStyle = i / bars < played ? "#0f8f86" : "#b7c4cc";
      ctx.fillRect((i / bars) * w, mid - bh / 2, Math.max(1, w / bars - 1), bh);
    }
    // sentence starts
    ctx.fillStyle = "rgba(40, 50, 60, 0.35)";
    for (const s of sentences) ctx.fillRect(x(s.start), hh - 5, 1, 5);
    // play head
    ctx.fillStyle = "#e4572e";
    ctx.fillRect(x(media.currentTime * 1000) - 1, 0, 2, hh);
  }

  function timeAtEvent(e) {
    const r = canvas.getBoundingClientRect();
    const dur = project.durationMs || (media.duration || 0) * 1000;
    return Math.max(0, Math.min(dur, ((e.clientX - r.left) / r.width) * dur));
  }

  let dragging = false;
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    seek(timeAtEvent(e));
  });
  canvas.addEventListener("pointermove", (e) => {
    const t = timeAtEvent(e);
    waveTip.hidden = false;
    waveTip.textContent = clock(t);
    waveTip.style.left = e.clientX - canvas.getBoundingClientRect().left + "px";
    if (dragging) seek(t);
  });
  canvas.addEventListener("pointerup", () => (dragging = false));
  canvas.addEventListener("pointerleave", () => (waveTip.hidden = true));
  const ro = new ResizeObserver(() => drawWave());
  ro.observe(canvas);
  cleanups.push(() => ro.disconnect());

  // ---------------------------------------------------------------- playback
  function seek(ms) {
    media.currentTime = Math.max(0, ms / 1000);
    playRangeEnd = null;
    tick(true);
  }

  function playSentence(i) {
    const s = sentences[i];
    if (!s) return;
    media.currentTime = s.start / 1000;
    if (settings.autoPause) autoPauseEnd = s.end;
    if (loopSentence) loopSentence = s;
    playRangeEnd = null;
    media.play().catch(() => {});
    tick(true);
  }

  function playRange(start, end) {
    closeLookup();
    media.currentTime = start / 1000;
    playRangeEnd = end;
    media.play().catch(() => {});
  }

  function togglePlay() {
    if (media.paused) {
      const t = media.currentTime * 1000;
      if (settings.autoPause) {
        const i = findCueIndex(sentences, t);
        const s = sentences[i];
        // Paused at the end of a sentence: go on with the next one.
        autoPauseEnd = s ? (t >= s.end - 60 ? (sentences[i + 1] ? sentences[i + 1].end : null) : s.end) : null;
      }
      media.play().catch((err) => toast("Không phát được: " + err.message, { kind: "error" }));
    } else media.pause();
  }

  function tick(force) {
    const t = media.currentTime * 1000;
    if (playRangeEnd != null && t >= playRangeEnd) {
      media.pause();
      playRangeEnd = null;
    }
    if (!media.paused && ab.a != null && ab.b != null && t >= ab.b) {
      media.currentTime = ab.a / 1000;
      return;
    }
    if (!media.paused && loopSentence && t >= loopSentence.end) {
      media.currentTime = loopSentence.start / 1000;
      return;
    }
    if (!media.paused && settings.autoPause && autoPauseEnd != null && t >= autoPauseEnd - 20) {
      media.pause();
      media.currentTime = Math.max(0, (autoPauseEnd - 30) / 1000);
      autoPauseEnd = null;
    }
    const i = findCueIndex(sentences, t);
    if (i !== activeIndex) {
      // Keep showing the last sentence in a short gap (easier to read).
      if (i >= 0 || force || !sentences[activeIndex] || t > sentences[activeIndex].end + 1500 || t < sentences[activeIndex].start) {
        activeIndex = i;
        renderStage();
        markActiveRow(force);
        if (loopSentence && i >= 0 && !media.paused && force) loopSentence = sentences[i];
      }
    }
    updateKaraoke(t);
    const dur = project.durationMs || (media.duration || 0) * 1000;
    timeLabel.textContent = clock(t) + " / " + clock(dur);
    drawWave();
    if (Date.now() - lastPositionSave > 5000) {
      lastPositionSave = Date.now();
      session.update((p) => {
        p.position = Math.round(t);
      }, { what: "position", delay: 1500 });
    }
  }

  function loop() {
    tick(false);
    rafId = media.paused ? 0 : requestAnimationFrame(loop);
  }

  media.addEventListener("play", () => {
    playBtn.textContent = "⏸";
    playBtn.setAttribute("aria-label", "Tạm dừng");
    if (!rafId) rafId = requestAnimationFrame(loop);
  });
  media.addEventListener("pause", () => {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Phát");
    tick(false);
  });
  media.addEventListener("seeked", () => tick(true));
  media.addEventListener("loadedmetadata", () => {
    if (!project.durationMs && media.duration) session.update((p) => (p.durationMs = Math.round(media.duration * 1000)), { what: "position" });
    tick(true);
  });
  media.addEventListener("error", () => toast("Trình duyệt không phát được video này (có thể do định dạng, ví dụ MKV/AVI/HEVC). Hãy chuyển sang MP4 (H.264 + AAC) hoặc WebM rồi nhập lại.", { kind: "error", ms: 15000 }));
  cleanups.push(() => cancelAnimationFrame(rafId));

  function act(action) {
    const t = media.currentTime * 1000;
    switch (action) {
      case "togglePlay":
        togglePlay();
        break;
      case "prev":
      case "next":
      case "replay": {
        const i = targetIndex(sentences, t, action);
        if (i >= 0) playSentence(i);
        break;
      }
      case "toggleAutoPause":
        settings = setSettings({ autoPause: !settings.autoPause });
        toast(settings.autoPause ? "Bật tự dừng cuối mỗi câu (Q)" : "Tắt tự dừng cuối câu");
        if (settings.autoPause) {
          const s = sentences[findCueIndex(sentences, t)];
          autoPauseEnd = s ? s.end : null;
        }
        break;
      case "toggleTranslation":
        settings = setSettings({ mode: toggledMode(settings.mode) });
        break;
      case "toggleLoop": {
        const s = sentences[findCueIndex(sentences, t)] || sentences[targetIndex(sentences, t, "replay")];
        loopSentence = loopSentence ? null : s || null;
        loopBtn.classList.toggle("nsn-on", !!loopSentence);
        toast(loopSentence ? "Lặp câu hiện tại (L để tắt)" : "Tắt lặp câu");
        break;
      }
      case "back5":
        seek(t - 5000);
        break;
      case "forward5":
        seek(t + 5000);
        break;
      case "slower":
      case "faster":
        settings = setSettings({ speed: stepSpeed(settings.speed, action === "faster" ? 1 : -1) });
        media.playbackRate = settings.speed;
        toast("Tốc độ " + String(settings.speed).replace(".", ",") + "×", { ms: 1200 });
        break;
      case "escape":
        closeLookup();
        break;
      case "fullscreen":
        toggleFullscreen();
        break;
      case "toggleMute":
        media.muted = !media.muted;
        break;
      case "subPlace":
        settings = setSettings({ subPlace: settings.subPlace === "below" ? "over" : "below" });
        applySettings();
        toast(settings.subPlace === "below" ? "Phụ đề ở dưới video (U để đổi)" : "Phụ đề đè lên hình (U để đổi)", { ms: 1500 });
        break;
    }
  }

  const onKey = (e) => {
    if (isTypingTarget(e.target) || document.querySelector("dialog[open]")) return;
    if (editMode && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      undo();
      return;
    }
    const action = actionForKey(e);
    if (!action) return;
    if (action === "togglePlay" && e.target && /BUTTON|SELECT|A/.test(e.target.tagName || "")) e.target.blur();
    e.preventDefault();
    act(action);
  };
  document.addEventListener("keydown", onKey);
  cleanups.push(() => document.removeEventListener("keydown", onKey));

  playBtn.addEventListener("click", togglePlay);

  // ---------------------------------------------------------------- video: click to play, full screen, mute, drag the subtitles
  bigPlay.addEventListener("click", togglePlay);
  let clickTimer = 0;
  media.addEventListener("click", () => {
    // Single click: play / pause. Double click: full screen (the pending single click is dropped).
    clearTimeout(clickTimer);
    clickTimer = setTimeout(togglePlay, 220);
  });
  media.addEventListener("dblclick", () => {
    clearTimeout(clickTimer);
    toggleFullscreen();
  });
  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (left.requestFullscreen) left.requestFullscreen().catch((err) => toast("Không bật được toàn màn hình: " + err.message, { kind: "error" }));
  }
  fsBtn.addEventListener("click", toggleFullscreen);
  placeBtn.addEventListener("click", () => act("subPlace"));
  const onFullscreen = () => {
    const on = document.fullscreenElement === left;
    left.classList.toggle("vsn-fs", on);
    fsBtn.textContent = on ? "🗗" : "⛶";
    fsBtn.title = on ? "Thoát toàn màn hình (F)" : "Toàn màn hình (F)";
    closeLookup();
    requestAnimationFrame(drawWave);
  };
  document.addEventListener("fullscreenchange", onFullscreen);
  cleanups.push(() => {
    document.removeEventListener("fullscreenchange", onFullscreen);
    if (document.fullscreenElement === left) document.exitFullscreen().catch(() => {});
    clearTimeout(clickTimer);
  });
  muteBtn.addEventListener("click", () => act("toggleMute"));
  const updateMute = () => {
    muteBtn.textContent = media.muted || media.volume === 0 ? "🔇" : "🔈";
  };
  media.addEventListener("volumechange", updateMute);
  const updateBigPlay = () => {
    bigPlay.hidden = !media.paused;
  };
  media.addEventListener("play", updateBigPlay);
  media.addEventListener("pause", updateBigPlay);

  dragHandle.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragHandle.setPointerCapture(e.pointerId);
    const box = videoBox.getBoundingClientRect();
    const half = stage.offsetHeight / 2;
    const move = (ev) => {
      const pct = ((box.bottom - ev.clientY - half) / box.height) * 100;
      stage.style.bottom = Math.max(0, Math.min(85, pct)) + "%";
    };
    const up = () => {
      dragHandle.removeEventListener("pointermove", move);
      dragHandle.removeEventListener("pointerup", up);
      dragHandle.removeEventListener("pointercancel", up);
      settings = setSettings({ subBottom: Math.round(parseFloat(stage.style.bottom) || 0) });
    };
    dragHandle.addEventListener("pointermove", move);
    dragHandle.addEventListener("pointerup", up);
    dragHandle.addEventListener("pointercancel", up);
  });
  dragHandle.addEventListener("click", (e) => e.stopPropagation());
  speedSel.addEventListener("change", () => {
    settings = setSettings({ speed: Number(speedSel.value) });
    media.playbackRate = settings.speed;
  });
  volume.addEventListener("input", () => {
    media.volume = Number(volume.value);
    setSettings({ volume: Number(volume.value) });
  });
  loopBtn.addEventListener("click", () => act("toggleLoop"));
  autoBtn.addEventListener("click", () => act("toggleAutoPause"));
  trBtn.addEventListener("click", () => act("toggleTranslation"));
  abBtn.addEventListener("click", () => {
    const t = media.currentTime * 1000;
    if (ab.a == null) {
      ab = { a: t, b: null };
      toast("Đã đặt điểm A " + clock(t) + ". Bấm lần nữa để đặt B.");
    } else if (ab.b == null) {
      if (t <= ab.a + 500) {
        toast("Điểm B phải sau A.", { kind: "error" });
        return;
      }
      ab.b = t;
      media.currentTime = ab.a / 1000;
      media.play().catch(() => {});
      toast("Lặp đoạn " + clock(ab.a) + " – " + clock(ab.b) + ". Bấm A–B lần nữa để bỏ.");
    } else ab = { a: null, b: null };
    abBtn.classList.toggle("nsn-on", ab.a != null);
    abBtn.textContent = ab.a == null ? "A–B" : ab.b == null ? "A… (đặt B)" : "A–B ✓";
    drawWave();
  });

  // ---------------------------------------------------------------- hover pause + word lookup
  stage.addEventListener("mouseenter", () => {
    if (settings.pauseOnHover && !media.paused) {
      hoverPaused = true;
      media.pause();
    }
  });
  stage.addEventListener("mouseleave", () => {
    if (hoverPaused && !isLookupOpen() && !selectedTextIn(stage)) {
      hoverPaused = false;
      media.play().catch(() => {});
    }
  });

  function contextOf(sentenceId) {
    const i = sentences.findIndex((s) => s.id === sentenceId);
    const s = project.sentences.find((x) => x.id === sentenceId);
    return { s: s, prev: sentences[i - 1] ? sentences[i - 1].text : "", next: sentences[i + 1] ? sentences[i + 1].text : "" };
  }

  function lookupFrom(target, text, isTrLine) {
    const holder = target.closest("[data-id]");
    const id = holder && holder.dataset.id;
    const c = contextOf(id);
    if (!c.s) return;
    const wordIndex = target.dataset && target.dataset.i !== "" && target.dataset.i != null ? Number(target.dataset.i) : -1;
    const word = !isTrLine && wordIndex >= 0 && c.s.words && c.s.words[wordIndex] ? c.s.words[wordIndex] : null;
    const english = project.lang === "vi" ? isTrLine : !isTrLine;
    const wasPlaying = !media.paused;
    if (wasPlaying) {
      media.pause();
      hoverPaused = false;
    }
    openLookup({
      text: text,
      anchor: target,
      lang: english ? "en" : "vi",
      sentence: english ? (isTrLine ? c.s.tr : c.s.text) : c.s.text,
      sentenceTr: english ? (isTrLine ? c.s.text : c.s.tr) : c.s.tr,
      sentenceStart: c.s.start,
      sentenceEnd: c.s.end,
      prev: isTrLine ? "" : c.prev,
      next: isTrLine ? "" : c.next,
      word: word,
      project: project,
      onPlayRange: playRange,
      onSaved: refreshSaved,
      onClose: () => {
        if (wasPlaying && !stage.matches(":hover")) media.play().catch(() => {});
      }
    });
  }

  function onWordClick(e) {
    const w = e.target.closest(".nsn-w");
    if (!w || editMode) return false;
    if (getSelection && !getSelection().isCollapsed) return false;
    e.stopPropagation();
    lookupFrom(w, w.dataset.w, !!w.closest(".nsn-line-tr, .nsn-row-tr"));
    return true;
  }

  function onSelectionEnd(container) {
    return () => {
      setTimeout(() => {
        const sel = selectedTextIn(container);
        if (!sel || !/\s/.test(sel.text)) return;
        const node = getSelection().anchorNode;
        const el = node && (node.nodeType === 1 ? node : node.parentElement);
        if (!el) return;
        const anchor = h("span.nsn-sel-anchor");
        const r = getSelection().getRangeAt(0).getBoundingClientRect();
        Object.assign(anchor.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", pointerEvents: "none" });
        (document.fullscreenElement || document.body).append(anchor);
        lookupFrom(Object.assign(anchor, { closest: (sel2) => el.closest(sel2) }), sel.text, !!el.closest(".nsn-line-tr, .nsn-row-tr"));
        setTimeout(() => anchor.remove(), 0);
      }, 10);
    };
  }

  stage.addEventListener("click", onWordClick);
  stage.addEventListener("mouseup", onSelectionEnd(stage));
  list.addEventListener("mouseup", onSelectionEnd(list));
  list.addEventListener("click", (e) => {
    if (e.target.closest(".nsn-edit-tools, textarea, .nsn-editing")) return;
    if (onWordClick(e)) return;
    if (getSelection && !getSelection().isCollapsed) return;
    const row = e.target.closest(".nsn-row");
    if (!row) return;
    const i = sentences.findIndex((s) => s.id === row.dataset.id);
    if (i >= 0) playSentence(i);
  });
  list.addEventListener("wheel", () => (lastUserScroll = Date.now()), { passive: true });
  list.addEventListener("touchmove", () => (lastUserScroll = Date.now()), { passive: true });
  list.addEventListener("keydown", () => (lastUserScroll = Date.now()));
  search.addEventListener("input", () => renderList());

  async function refreshSaved() {
    await loadSaved();
    renderStage();
    renderList();
  }

  // ---------------------------------------------------------------- edit mode
  async function applyEdit(fn) {
    const before = session.project.sentences;
    let after;
    try {
      after = fn(before);
    } catch (err) {
      toast(err.message, { kind: "error" });
      return false;
    }
    if (after === before) return true;
    history.push(before);
    undoBtn.hidden = false;
    await session.update((p) => (p.sentences = after), { now: true, what: "sentences" });
    const changed = after.filter((s) => !s.hidden && !s.tr && s.text).map((s) => s.id);
    if (changed.length && project.status === STATUS.READY) startTranslation(session, { onlyIds: changed });
    return true;
  }

  async function undo() {
    const prev = history.pop();
    if (!prev) {
      toast("Không còn gì để hoàn tác.");
      return;
    }
    undoBtn.hidden = history.size === 0;
    await session.update((p) => (p.sentences = prev), { now: true, what: "sentences" });
  }

  function editTools(s) {
    const tool = (label, title, fn) => h("button.nsn-btn.nsn-small", { type: "button", title: title, onclick: (e) => { e.stopPropagation(); fn(); } }, label);
    const now = () => Math.round(media.currentTime * 1000);
    return h(
      "div.nsn-edit-tools",
      null,
      tool("✎", "Sửa chữ câu này", () => startTextEdit(s)),
      tool("▶", "Nghe câu này", () => playRange(s.start, s.end)),
      tool("⤓ Gộp", "Gộp với câu sau", () => applyEdit((list2) => mergeWithNext(list2, s.id))),
      tool("⏱ Đầu", "Đặt đầu câu = thời điểm đang phát (" + clock(now()) + ")", () => applyEdit((list2) => setSentenceStart(list2, s.id, now()))),
      tool("⏱ Cuối", "Đặt cuối câu = thời điểm đang phát", () => applyEdit((list2) => setSentenceEnd(list2, s.id, now()))),
      s.hidden ? tool("↺ Hiện", "Khôi phục câu (đang ẩn: " + (s.hiddenReason || "") + ")", () => applyEdit((list2) => setHidden(list2, s.id, false))) : tool("🗑 Ẩn", "Ẩn câu này (không xóa hẳn)", () => applyEdit((list2) => setHidden(list2, s.id, true)))
    );
  }

  function startTextEdit(s) {
    const row = rows.get(s.id);
    if (!row) return;
    const box = row.querySelector(".nsn-row-orig");
    const area = h("textarea.nsn-input.nsn-edit-area", { rows: 2, "aria-label": "Sửa câu" });
    area.value = s.text;
    const save = h("button.nsn-btn.nsn-small.nsn-primary", { type: "button" }, "Lưu");
    const split = h("button.nsn-btn.nsn-small", { type: "button", title: "Đặt con trỏ vào chỗ muốn tách rồi bấm" }, "✂ Tách tại con trỏ");
    const cancel = h("button.nsn-btn.nsn-small", { type: "button" }, "Hủy");
    const wrap = h("div.nsn-editing", null, area, h("div.nsn-actions", null, cancel, split, save));
    box.replaceWith(wrap);
    area.focus();
    const done = () => renderList();
    cancel.onclick = done;
    save.onclick = async () => {
      if (await applyEdit((list2) => editSentenceText(list2, s.id, area.value))) done();
    };
    split.onclick = async () => {
      const textBefore = area.value.slice(0, area.selectionStart);
      if (area.value.trim() !== s.text) {
        toast("Hãy lưu phần sửa chữ trước, rồi mới tách câu.", { kind: "error" });
        return;
      }
      const index = textBefore.trim() ? textBefore.trim().split(/\s+/).length : 0;
      if (await applyEdit((list2) => splitSentence(list2, s.id, index))) done();
    };
    area.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        save.click();
      } else if (e.key === "Escape") done();
    });
  }

  editBtn.addEventListener("click", () => {
    editMode = !editMode;
    editBtn.classList.toggle("nsn-on", editMode);
    editBtn.textContent = editMode ? "✓ Xong sửa" : "✎ Sửa transcript";
    list.classList.toggle("nsn-edit-mode", editMode);
    undoBtn.hidden = !editMode || history.size === 0;
    if (editMode) toast("Chế độ sửa: ✎ sửa chữ · ⤓ gộp · ✂ tách · ⏱ chỉnh mốc theo thời điểm đang phát · 🗑 ẩn. Câu bị máy lọc hiện mờ, bấm ↺ để khôi phục.", { ms: 9000 });
    renderList();
  });
  undoBtn.addEventListener("click", undo);

  // Start dictation at the sentence being watched.
  dictationBtn.addEventListener("click", () => {
    const t = media.currentTime * 1000;
    const s = sentences[findCueIndex(sentences, t)] || sentences[targetIndex(sentences, t, "replay")];
    dictationBtn.href = "#/d/" + id + (s ? "?t=" + Math.round(s.start) : "");
  });

  // ---------------------------------------------------------------- export, rename
  exportSel.addEventListener("change", () => {
    const v = exportSel.value;
    exportSel.value = "";
    if (!v) return;
    const base = safeFileName(project.name);
    const all = session.project.sentences;
    if (v === "txt") download(base + ".song-ngu.txt", toTxt(all, project.name));
    else if (v === "json") download(base + ".videosongngu.json", toProjectJson(session.project), "application/json");
    else {
      const [fmt, which] = v.split("-");
      const suffix = { both: ".song-ngu", original: "." + (project.lang || "goc"), translated: "." + (project.targetLang || "dich") }[which];
      const text = fmt === "srt" ? toSrt(all, which) : fmt === "vtt" ? toVtt(all, which) : toLrc(all, which, project.name);
      download(base + suffix + "." + fmt, text);
    }
  });

  const rename = async () => {
    const name = await promptDialog("Đổi tên video", "Tên mới", project.name);
    if (name) await session.update((p) => (p.name = name.slice(0, 200)), { now: true });
  };
  title.addEventListener("click", rename);
  title.addEventListener("keydown", (e) => {
    if (e.key === "Enter") rename();
  });

  // ---------------------------------------------------------------- live updates
  const off = session.on((what) => {
    if (what === "position") return;
    if (what === "job") {
      renderBanner();
      renderTrStatus();
      return;
    }
    if (what === "translation") {
      project = session.project;
      sentences = project.sentences.filter((s) => !s.hidden);
      updateTranslations();
      renderTrStatus();
      return;
    }
    if (what === "audio") {
      project = session.project;
      drawWave();
      return;
    }
    refreshSentences();
    renderBanner();
  });
  cleanups.push(off);
  const offCfg = onConfigChange((what) => {
    if (what !== "settings") return;
    settings = getSettings();
    media.playbackRate = settings.speed;
    applySettings();
  });
  cleanups.push(offCfg);

  // ---------------------------------------------------------------- start
  await loadSaved();
  cleanups.push(repo.onChange(async (what) => {
    if (what === "wordbook") {
      await loadSaved();
      renderStage();
      renderList();
    }
  }));
  applySettings();
  updateMute();
  updateBigPlay();
  refreshSentences();
  renderBanner();
  session.update((p) => (p.openedAt = Date.now()), { what: "position" });
  const at = startMs != null ? startMs : project.position || 0;
  if (at) media.currentTime = at / 1000;
  if (startMs != null) {
    const i = findCueIndex(sentences, startMs);
    if (i >= 0) {
      activeIndex = i;
      renderStage();
      markActiveRow(true);
    }
  }
  if (!project.peaks && blob) prepareAudio(session).catch(() => {});
  if (project.status === STATUS.READY && sentences.some((s) => !s.tr)) startTranslation(session, { aroundMs: at });

  return () => {
    closeLookup();
    cleanups.forEach((fn) => fn());
    session.update((p) => (p.position = Math.round(media.currentTime * 1000) || p.position), { what: "position", now: true }).catch(() => {});
    releaseAudio(id);
  };
}
