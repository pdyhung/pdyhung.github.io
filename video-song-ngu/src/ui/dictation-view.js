/* Dictation page (#/d/<id>): watch/hear one sentence of the video at a time, type it, check it word by word.
 * Words typed wrong go to the word book (and so to Ôn tập). */
import { h, clear, toast } from "./dom.js";
import { checkDictation, hintText, wordsToStudy, addMistakes, dictationWords } from "../core/dictation.js";
import { makeEntry, meaningFromResult } from "../core/wordbook.js";
import { lookupForm } from "../core/words.js";
import { lastStartedIndex } from "../core/timeline.js";
import { getRepo, getSettings, lookupOffline, lookupGtx } from "../app/services.js";
import { openSession } from "../app/jobs.js";

const PAD_BEFORE_MS = 80; // sentence times from speech recognition can clip the first / last sound
const PAD_AFTER_MS = 150;
const SLOW = 0.75;
const LOOKUP_TIMEOUT_MS = 5000;

function readStore(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "null");
    return v == null ? fallback : v;
  } catch (err) {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    /* storage full: progress just isn't remembered */
  }
}

export async function renderDictation(root, id, startMs) {
  const session = await openSession(id);
  if (!session) {
    root.append(h("div.nsn-empty", null, h("p", { text: "Không tìm thấy video này (có thể đã bị xóa)." }), h("a.nsn-btn", { href: "#/" }, "← Về thư viện")));
    return () => {};
  }
  const repo = getRepo();
  const progressKey = "vsn.dictation." + id;
  const progress = readStore(progressKey, {});
  if (!progress.best || typeof progress.best !== "object") progress.best = {};
  let project = session.project;
  let sentences = [];
  let index = 0;
  let checked = false;
  let slow = readStore("vsn.dictation.slow", false) === true;
  let showHint = false;
  let saveWrong = readStore("vsn.dictation.saveWrong", true) !== false;
  let stopAt = null;
  let rafId = 0;
  const cleanups = [];

  const pick = () => (session.project.sentences || []).filter((s) => !s.hidden && dictationWords(s.text).length);

  let hidePicture = readStore("vsn.dictation.hidePicture", false) === true;

  // ---------------------------------------------------------------- media (the video; "audio" below is this video element)
  const audio = h("video.vsn-video.nsn-dict-video", { preload: "auto", playsinline: true, disablePictureInPicture: true });
  audio.volume = getSettings().volume;
  const blob = await repo.getAudio(id);
  const url = blob ? URL.createObjectURL(blob) : "";
  if (url) audio.src = url;
  audio.preservesPitch = true;
  cleanups.push(() => {
    cancelAnimationFrame(rafId);
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    if (url) URL.revokeObjectURL(url);
  });

  function watchStop() {
    if (stopAt != null && audio.currentTime * 1000 >= stopAt) {
      audio.pause();
      stopAt = null;
    }
    rafId = audio.paused ? 0 : requestAnimationFrame(watchStop);
  }
  audio.addEventListener("play", () => {
    listenBtn.textContent = "⏸ Đang phát";
    if (!rafId) rafId = requestAnimationFrame(watchStop);
  });
  audio.addEventListener("pause", () => {
    listenBtn.textContent = "▶ Nghe câu (Ctrl)";
  });
  audio.addEventListener("error", () => toast("Trình duyệt không phát được file video này.", { kind: "error" }));

  /** Play the sentence from its start. The button (toggle) pauses it instead when it is already playing. */
  function play(toggle) {
    const s = sentences[index];
    if (!s || !url) return;
    if (toggle && !audio.paused && stopAt != null) {
      audio.pause();
      stopAt = null;
      return;
    }
    audio.playbackRate = slow ? SLOW : 1;
    audio.currentTime = Math.max(0, s.start - PAD_BEFORE_MS) / 1000;
    stopAt = s.end + PAD_AFTER_MS;
    audio.play().catch((err) => toast("Không phát được: " + err.message, { kind: "error" }));
  }

  // ---------------------------------------------------------------- layout
  const stats = h("span.nsn-muted");
  const picker = h("select.nsn-select", { "aria-label": "Chọn câu", title: "Chọn câu" });
  const countLabel = h("span.nsn-muted");
  const prevBtn = h("button.nsn-btn", { type: "button", title: "Câu trước", onclick: () => go(index - 1, true) }, "⏮ Câu trước");
  const nextBtn = h("button.nsn-btn", { type: "button", title: "Câu sau", onclick: () => go(index + 1, true) }, "Câu sau ⏭");
  const listenBtn = h("button.nsn-btn.nsn-primary.nsn-dict-listen", { type: "button", title: "Nghe lại câu này (phím Ctrl)", onclick: () => { play(true); area.focus(); } }, "▶ Nghe câu (Ctrl)");
  const slowBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Nghe chậm 0,75×", onclick: () => { slow = !slow; writeStore("vsn.dictation.slow", slow); renderToggles(); play(); area.focus(); } }, "🐢 Chậm 0,75×");
  const hintBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Hiện chữ cái đầu của mỗi từ", onclick: () => { showHint = !showHint; renderToggles(); area.focus(); } }, "💡 Gợi ý chữ đầu");
  const pictureBtn = h("button.nsn-btn.nsn-toggle", { type: "button", title: "Che hình video (khi video có sẵn phụ đề in trên hình, che đi để khỏi nhìn đáp án)", onclick: () => { hidePicture = !hidePicture; writeStore("vsn.dictation.hidePicture", hidePicture); renderToggles(); area.focus(); } }, "🙈 Che hình");
  const videoBox = h("div.nsn-dict-videobox", { onclick: () => { play(true); area.focus(); } }, audio, h("div.nsn-dict-cover", { text: "Hình đang được che · bấm để nghe câu" }));
  const hint = h("div.nsn-dict-hint", { hidden: true, "aria-live": "polite" });
  const area = h("textarea.nsn-input.nsn-dict-input", {
    rows: 3,
    spellcheck: "false",
    autocomplete: "off",
    autocapitalize: "off",
    "aria-label": "Gõ lại câu vừa nghe",
    placeholder: "Gõ lại câu bạn nghe được… Enter để kiểm tra, Ctrl để nghe lại."
  });
  const checkBtn = h("button.nsn-btn.nsn-primary", { type: "button", onclick: () => check() }, "Kiểm tra (Enter)");
  const revealBtn = h("button.nsn-btn", { type: "button", title: "Xem câu đúng mà không chấm điểm", onclick: () => check(true) }, "Xem đáp án");
  const result = h("div.nsn-dict-result", { hidden: true, "aria-live": "polite" });
  const saveBox = h("input", { type: "checkbox", checked: saveWrong });
  saveBox.addEventListener("change", () => {
    saveWrong = saveBox.checked;
    writeStore("vsn.dictation.saveWrong", saveWrong);
  });
  const saveOption = h("label.nsn-check", { title: "Từ gõ sai được thêm vào Sổ từ kèm câu gốc và nghĩa, rồi xuất hiện trong Ôn tập" }, saveBox, h("span", { text: "Tự thêm từ gõ sai vào Sổ từ để ôn tập" }));
  const card = h(
    "div.nsn-dict-card",
    null,
    h("div.nsn-dict-nav", null, h("span", { text: "Câu" }), picker, countLabel, h("span.nsn-spacer"), prevBtn, nextBtn),
    videoBox,
    h("div.nsn-dict-tools", null, listenBtn, slowBtn, hintBtn, pictureBtn),
    hint,
    area,
    h("div.nsn-actions", null, revealBtn, checkBtn),
    result
  );
  const body = h("div.nsn-dict-body");
  root.append(
    h(
      "section.nsn-dictation",
      null,
      h(
        "div.nsn-player-head",
        null,
        h("a.nsn-btn.nsn-back", { href: "#/p/" + id, title: "Về trang xem video" }, "←"),
        h("h1.nsn-dict-title", null, "✍ Chép chính tả ", h("span.nsn-muted", { text: "· " + project.name })),
        h("span.nsn-spacer"),
        stats
      ),
      body
    )
  );
  document.title = "Chép chính tả · " + project.name + " — VideoSongNgu";

  // ---------------------------------------------------------------- rendering
  function renderToggles() {
    slowBtn.classList.toggle("nsn-on", slow);
    hintBtn.classList.toggle("nsn-on", showHint);
    pictureBtn.classList.toggle("nsn-on", hidePicture);
    videoBox.classList.toggle("nsn-dict-hidden", hidePicture);
    const s = sentences[index];
    hint.hidden = !showHint || !s;
    hint.textContent = s ? hintText(s.text) : "";
  }

  function renderStats() {
    const ids = new Set(sentences.map((s) => s.id));
    const scores = Object.entries(progress.best).filter(([k]) => ids.has(k)).map(([, v]) => Number(v) || 0);
    stats.textContent = scores.length ? "Đã chép " + scores.length + "/" + sentences.length + " câu · điểm trung bình " + Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + "%" : sentences.length + " câu";
  }

  function renderPicker() {
    clear(picker);
    sentences.forEach((s, i) => {
      const best = progress.best[s.id];
      picker.append(h("option", { value: String(i) }, String(i + 1) + (best != null ? " · " + best + "%" : "")));
    });
    picker.value = String(index);
    countLabel.textContent = "/ " + sentences.length;
  }

  function renderBody() {
    clear(body);
    if (!url) {
      body.append(h("div.nsn-empty", { text: "Video này không còn file trong trình duyệt, nên chưa chép chính tả được." }));
      return;
    }
    if (!sentences.length) {
      body.append(h("div.nsn-empty", null, h("p", { text: session.job ? "Đang tạo transcript, video này chưa có câu nào để chép." : "Video này chưa có câu nào để chép." }), h("a.nsn-btn", { href: "#/p/" + id }, "← Về trang xem video")));
      return;
    }
    body.append(
      card,
      h(
        "div.nsn-dict-foot",
        null,
        project.lang === "en" ? saveOption : null,
        h("div.nsn-hints", { text: "Phím tắt: Ctrl (bấm rồi thả) nghe lại câu (hoặc bấm vào video) · Enter kiểm tra, Enter lần nữa sang câu sau. Không tính chữ hoa và dấu câu." })
      )
    );
  }

  function showSentence() {
    checked = false;
    area.value = "";
    area.classList.remove("nsn-dict-stale");
    result.hidden = true;
    clear(result);
    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= sentences.length - 1;
    picker.value = String(index);
    renderToggles();
    progress.i = index;
    writeStore(progressKey, progress);
  }

  function go(i, autoplay) {
    if (!sentences.length) return;
    index = Math.max(0, Math.min(sentences.length - 1, i));
    audio.pause();
    stopAt = null;
    showSentence();
    area.focus();
    if (autoplay) play();
  }

  function wordSpan(x) {
    if (x.status === "ok") return h("span.nsn-dw.nsn-dw-ok", { text: x.word });
    if (x.status === "missing") return h("span.nsn-dw.nsn-dw-missing", { text: x.word, title: "Bạn bỏ sót từ này" });
    if (x.status === "wrong") return h("span.nsn-dw.nsn-dw-wrong", { title: "Bạn gõ: " + x.typed }, x.word, h("del.nsn-dw-typed", { text: x.typed }));
    return h("del.nsn-dw.nsn-dw-extra", { text: x.typed, title: "Từ thừa" });
  }

  function check(reveal) {
    const s = sentences[index];
    if (!s) return;
    const typed = reveal ? "" : area.value;
    const r = checkDictation(s.text, typed);
    checked = true;
    area.classList.remove("nsn-dict-stale");
    clear(result);
    const typedSomething = dictationWords(typed).length > 0;
    if (!reveal) {
      const old = progress.best[s.id];
      if (old == null || r.score > old) progress.best[s.id] = r.score;
      writeStore(progressKey, progress);
      renderPicker();
      renderStats();
    }
    const level = r.score >= 90 ? "nsn-chip-ok" : r.score >= 60 ? "nsn-chip-warn" : "nsn-chip-error";
    const mistakes = r.items.filter((x) => x.status !== "ok").length;
    result.append(
      h(
        "div.nsn-dict-score",
        null,
        reveal ? h("span.nsn-chip.nsn-chip-busy", { text: "Đáp án" }) : h("span.nsn-chip." + level, { text: r.score + "%" }),
        reveal ? null : h("span.nsn-muted", { text: r.correct + "/" + r.total + " từ đúng" + (r.score === 100 ? " 🎉" : mistakes ? " · " + mistakes + " chỗ cần sửa" : "") })
      ),
      reveal ? null : h("div.nsn-dict-words", null, r.items.map((x, i) => [i ? " " : null, wordSpan(x)])),
      h("div.nsn-dict-answer", null, h("span.nsn-muted", { text: "Câu đúng: " }), h("span", { text: s.text })),
      s.tr ? h("div.nsn-dict-tr", { text: s.tr }) : null,
      h(
        "div.nsn-actions.nsn-left-actions",
        null,
        h("button.nsn-btn.nsn-small", { type: "button", onclick: () => { go(index, true); } }, "↺ Làm lại câu này"),
        index < sentences.length - 1 ? h("button.nsn-btn.nsn-small.nsn-primary", { type: "button", onclick: () => go(index + 1, true) }, "Câu sau (Enter) ⏭") : h("span.nsn-muted", { text: "Đây là câu cuối của bài." })
      )
    );
    result.hidden = false;
    if (!reveal && typedSomething && saveWrong && project.lang === "en") {
      const words = wordsToStudy(r);
      if (words.length) saveMistakes(words, s).catch((err) => toast("Không lưu được từ vào Sổ từ: " + err.message, { kind: "error" }));
    }
  }

  async function meaningOf(word) {
    let res = null;
    try {
      res = await lookupOffline(word);
    } catch (err) {
      res = null;
    }
    if (!res) {
      // Online fallback, but don't keep the word waiting for long when the network is slow or offline.
      const timeout = new Promise((resolve) => setTimeout(() => resolve(null), LOOKUP_TIMEOUT_MS));
      res = await Promise.race([lookupGtx(word, "en", "vi").catch(() => null), timeout]);
    }
    return res;
  }

  async function saveMistakes(words, s) {
    const forms = words.map(lookupForm);
    const results = await Promise.all(forms.map(meaningOf));
    const entries = forms.map((word, i) => {
      const res = results[i];
      return makeEntry({
        word: word,
        headword: res && res.headword && res.headword.toLowerCase() !== word.toLowerCase() ? res.headword : "",
        phonetic: res ? res.phonetic : "",
        meaning: meaningFromResult(res),
        sentence: s.text,
        sentenceTranslation: s.tr || "",
        sourceTitle: project.name,
        projectId: id,
        startMs: s.start,
        endMs: s.end
      });
    });
    const before = await repo.loadWordbook();
    const r = addMistakes(before, entries, Date.now());
    if (!r.added.length && !r.refreshed.length) return;
    await repo.storeWordbook(r.list);
    const parts = [];
    if (r.added.length) parts.push("thêm " + r.added.join(", "));
    if (r.refreshed.length) parts.push("đưa lại vào ôn tập " + r.refreshed.join(", "));
    const line = "Sổ từ: " + parts.join("; ") + ".";
    if (!result.hidden && sentences[index] === s) result.insertBefore(h("div.nsn-dict-saved", null, h("span", { text: "📒 " + line + " " }), h("a", { href: "#/review" }, "Ôn tập")), result.lastChild);
    toast("Đã " + parts.join("; ") + " trong Sổ từ.", { action: { label: "Hoàn tác", run: async () => { await repo.storeWordbook(before); toast("Đã hoàn tác thay đổi trong Sổ từ."); } } });
  }

  // ---------------------------------------------------------------- input & keys
  area.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (checked) {
        if (index < sentences.length - 1) go(index + 1, true);
      } else check();
    }
  });
  area.addEventListener("input", () => {
    if (checked) {
      checked = false; // typed again after checking: Enter checks the new text
      area.classList.add("nsn-dict-stale");
    }
  });
  picker.addEventListener("change", () => go(Number(picker.value), true));

  // Ctrl pressed and released on its own = replay the sentence (works while typing).
  let ctrlAlone = false;
  const onKeyDown = (e) => {
    if (document.querySelector("dialog[open]")) return;
    ctrlAlone = e.key === "Control" && !e.repeat && !e.shiftKey && !e.altKey && !e.metaKey;
  };
  const onKeyUp = (e) => {
    if (e.key === "Control" && ctrlAlone) {
      ctrlAlone = false;
      play();
    }
  };
  const onPointer = () => (ctrlAlone = false);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("keyup", onKeyUp);
  document.addEventListener("pointerdown", onPointer);
  cleanups.push(() => {
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("keyup", onKeyUp);
    document.removeEventListener("pointerdown", onPointer);
  });

  // ---------------------------------------------------------------- live updates (translation arriving, edits)
  const off = session.on((what) => {
    if (what === "position" || what === "job" || what === "audio") return;
    const currentId = sentences[index] && sentences[index].id;
    project = session.project;
    const wasEmpty = !sentences.length;
    sentences = pick();
    const i = sentences.findIndex((s) => s.id === currentId);
    if (wasEmpty && sentences.length) {
      index = 0;
      renderBody();
      renderPicker();
      showSentence();
    } else if (i >= 0) {
      index = i;
      renderPicker();
      const tr = result.querySelector(".nsn-dict-tr");
      if (!tr && checked && sentences[i].tr) result.insertBefore(h("div.nsn-dict-tr", { text: sentences[i].tr }), result.lastChild);
    } else if (sentences.length) {
      index = Math.min(index, sentences.length - 1);
      renderPicker();
      showSentence();
    } else renderBody();
    renderStats();
  });
  cleanups.push(off);

  // ---------------------------------------------------------------- start
  sentences = pick();
  if (startMs != null) index = Math.max(0, lastStartedIndex(sentences, startMs));
  else index = Math.max(0, Math.min(sentences.length - 1, Number(progress.i) || 0));
  renderBody();
  renderPicker();
  renderStats();
  if (sentences.length) {
    showSentence();
    setTimeout(() => area.focus(), 0);
  }

  return () => cleanups.forEach((fn) => fn());
}
