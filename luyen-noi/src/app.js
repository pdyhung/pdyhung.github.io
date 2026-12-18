/* LuyenNoi — screens: home, mock test, one-question practice, conversation, results, history, settings. */
(function (root) {
  "use strict";
  var LN = root.LN, svc = LN.svc, ui = LN.ui, h = ui.h, clear = ui.clear, toast = ui.toast;
  var view = document.getElementById("view");
  var cleanup = []; // run when leaving a screen
  var sessions = {}; // sessions of this visit, with audio (history keeps text only)

  /** el.append that skips null/false children. */
  function put(el) {
    for (var i = 1; i < arguments.length; i++) if (arguments[i] != null && arguments[i] !== false) el.append(arguments[i]);
    return el;
  }

  function isDemo() {
    var s = svc.getSettings();
    return !s.geminiKey && !s.groqKey;
  }
  function leave() {
    cleanup.splice(0).forEach(function (f) { try { f(); } catch (e) { /* ignore */ } });
    svc.stopSpeaking();
  }
  function say(text, opts) {
    return svc.speak(text, function (msg) { toast(msg, "error"); }, opts);
  }
  function errMsg(err) {
    return (err && err.message) || String(err);
  }

  // ================================================================== AI wrapper (real or demo)
  var ai = {
    script: async function (o) {
      if (isDemo()) return LN.bank.bankScript(o.length, o.topic);
      try {
        var r = await svc.chatJson("fast", LN.SYS_EXAMINER, LN.scriptPrompt(o), { maxTokens: 2500 });
        var s = LN.normalizeScript(r.obj);
        if (s) return Object.assign(s, { source: r.provider });
        throw new Error("AI viết đề không đúng mẫu.");
      } catch (err) {
        toast("Không tạo được đề bằng AI (" + errMsg(err) + "). Dùng đề có sẵn.", "error");
        return LN.bank.bankScript(o.length, o.topic);
      }
    },
    followUp: async function (o) {
      if (isDemo()) return { followUp: false, say: "" };
      try {
        var r = await svc.chatJson("fast", LN.SYS_EXAMINER, LN.followUpPrompt(o), { maxTokens: 400, timeout: 20000 });
        return { followUp: r.obj.followUp === true && !!LN.str(r.obj.say), say: LN.str(r.obj.say, 300) };
      } catch (err) {
        return { followUp: false, say: "" };
      }
    },
    question: async function (o) {
      if (isDemo()) return LN.bank.bankQuestion(o.part, -1, o.avoid);
      var r = await svc.chatJson("fast", LN.SYS_EXAMINER, LN.questionPrompt(o), { maxTokens: 600 });
      var q = LN.str(r.obj.question, 400);
      if (!q) throw new Error("AI không trả về câu hỏi.");
      return { part: o.part, question: q, bullets: Array.isArray(r.obj.bullets) ? r.obj.bullets.map(function (b) { return LN.str(b, 200); }).filter(Boolean).slice(0, 5) : null, topic: o.topic || "" };
    },
    /** Feedback on one answer; turn: {part, question, answer, metrics, unclear, typed, rec} */
    feedback: async function (turn, ctl) {
      ctl = ctl || {};
      if (isDemo()) return Object.assign(LN.normalizeFeedback(LN.demo.feedback()), { by: "demo" });
      var s = svc.getSettings();
      var wantAudio = s.sendAudio && LN.activeBrain(s) === "gemini" && turn.rec && turn.rec.blob && !turn.typed;
      var audio = wantAudio ? [await svc.audioPart(turn.rec, "Recording of the answer:")] : null;
      var o = { part: turn.part, question: turn.question, answer: turn.answer, metrics: turn.metrics, unclear: turn.unclear, typed: turn.typed, target: s.targetBand, hasAudio: !!audio };
      var r;
      try {
        r = await svc.chatJson("score", LN.SYS_COACH, LN.answerFeedbackPrompt(o), { audio: audio, maxTokens: 6000, signal: ctl.signal, onStatus: ctl.onStatus });
      } catch (err) {
        if (!err.audioRefused) throw err;
        audio = [await svc.audioPart(turn.rec, "Recording of the answer:", true)];
        r = await svc.chatJson("score", LN.SYS_COACH, LN.answerFeedbackPrompt(o), { audio: audio, maxTokens: 6000, signal: ctl.signal, onStatus: ctl.onStatus });
      }
      if (audio && !r.heardAudio) {
        o.hasAudio = false; // answered by Groq after Gemini failed: the prompt already says audio is missing
      }
      var fb = LN.normalizeFeedback(r.obj);
      if (!fb) throw new Error("AI trả lời không đúng mẫu. Thử lại.");
      return Object.assign(fb, { by: r.provider + " · " + r.model, heard: r.heardAudio });
    },
    report: async function (session, onStep) {
      var turns = session.turns.filter(function (t) { return t.answer || t.typed; });
      if (isDemo()) return Object.assign(LN.normalizeReport(LN.demo.report(session.turns.length), session.turns.length), { by: "demo" });
      var s = svc.getSettings();
      var list = session.turns.map(function (t) { return { part: t.part, question: t.question, answer: t.answer, metrics: t.metrics, unclear: t.unclear, typed: t.typed }; });
      var total = LN.totalMetrics(session.turns.map(function (t) { return t.typed ? null : t.metrics; }));
      var audio = null, note = "";
      if (s.sendAudio && LN.activeBrain(s) === "gemini") {
        audio = await pickAudio(session.turns, false);
        if (audio.parts.length) note = "Recordings attached for answers: " + audio.which.join(", ") + (audio.which.length < turns.length ? " (the others are text only)." : ".");
      }
      if (onStep) onStep(audio && audio.parts.length ? "Đang gửi bài nói (cả giọng) cho giám khảo AI…" : "Đang gửi bài nói cho giám khảo AI…");
      var o = { mode: session.mode, turns: list, total: total, target: s.targetBand, hasAudio: !!(audio && audio.parts.length), audioNote: note };
      var r;
      try {
        r = await svc.chatJson("score", LN.SYS_COACH, LN.reportPrompt(o), { audio: audio && audio.parts.length ? audio.parts : null, maxTokens: 8000, timeout: 180000 });
      } catch (err) {
        if (!err.audioRefused) throw err;
        audio = await pickAudio(session.turns, true);
        o.hasAudio = audio.parts.length > 0;
        o.audioNote = audio.parts.length ? "Recordings attached for answers: " + audio.which.join(", ") + "." : "";
        r = await svc.chatJson("score", LN.SYS_COACH, LN.reportPrompt(o), { audio: audio.parts.length ? audio.parts : null, maxTokens: 8000, timeout: 180000 });
      }
      var rep = LN.normalizeReport(r.obj, list.length);
      if (!rep) throw new Error("AI trả lời không đúng mẫu.");
      return Object.assign(rep, { by: r.provider + " · " + r.model, heard: r.heardAudio, total: total });
    },
    /** Feedback on one shadowed sentence; o: {ref, said, align, spoken, modelSec, measured, rec} */
    shadowFeedback: async function (o, ctl) {
      ctl = ctl || {};
      if (isDemo()) { await new Promise(function (r) { setTimeout(r, 500); }); return Object.assign(LN.normalizeShadowFeedback(LN.demo.shadowFeedback(o.ref, o.align)), { by: "demo" }); }
      var s = svc.getSettings();
      var wantAudio = s.sendAudio && LN.activeBrain(s) === "gemini" && o.rec && o.rec.blob;
      var audio = wantAudio ? [await svc.audioPart(o.rec, "Recording of the learner repeating the model sentence:")] : null;
      var p = Object.assign({}, o, { target: s.targetBand, hasAudio: !!audio });
      var r;
      try {
        r = await svc.chatJson("fast", LN.SYS_COACH, LN.shadowFeedbackPrompt(p), { audio: audio, maxTokens: 3000, signal: ctl.signal, onStatus: ctl.onStatus });
      } catch (err) {
        if (!err.audioRefused) throw err;
        audio = [await svc.audioPart(o.rec, "Recording of the learner repeating the model sentence:", true)];
        r = await svc.chatJson("fast", LN.SYS_COACH, LN.shadowFeedbackPrompt(p), { audio: audio, maxTokens: 3000, signal: ctl.signal, onStatus: ctl.onStatus });
      }
      var fb = LN.normalizeShadowFeedback(r.obj);
      if (!fb) throw new Error("AI trả lời không đúng mẫu. Thử lại.");
      return Object.assign(fb, { by: r.provider + " · " + r.model, heard: r.heardAudio });
    },
    /** Pronunciation and fluency band estimate for a shadowing set; items: best attempt per sentence. */
    shadowReport: async function (title, items, ctl) {
      ctl = ctl || {};
      if (isDemo()) { await new Promise(function (r) { setTimeout(r, 700); }); return Object.assign(LN.normalizeShadowReport(LN.demo.shadowReport()), { by: "demo" }); }
      var s = svc.getSettings();
      var list = items.map(function (t) { return { ref: t.ref, said: t.said, score: t.score, spoken: t.spoken, modelSec: t.modelSec, align: t.align }; });
      async function collect(asWav) {
        var parts = [], which = [], used = 0;
        if (!(s.sendAudio && LN.activeBrain(s) === "gemini")) return { parts: parts, which: which };
        for (var i = 0; i < items.length && parts.length < 8; i++) {
          var rec = items[i].rec;
          if (!rec || !rec.blob) continue;
          var est = asWav ? (rec.durationMs / 1000) * 32000 * 1.37 : rec.blob.size * 1.37;
          if (used + est > 12 * 1024 * 1024) continue;
          used += est;
          parts.push(await svc.audioPart(rec, "Recording of sentence #" + (i + 1) + ":", asWav));
          which.push("#" + (i + 1));
        }
        return { parts: parts, which: which };
      }
      var audio = await collect(false);
      var o = { title: title, items: list, target: s.targetBand, hasAudio: audio.parts.length > 0, audioNote: audio.parts.length ? "Recordings attached for sentences " + audio.which.join(", ") + "." : "" };
      var r;
      try {
        r = await svc.chatJson("score", LN.SYS_COACH, LN.shadowReportPrompt(o), { audio: audio.parts.length ? audio.parts : null, maxTokens: 4000, signal: ctl.signal, onStatus: ctl.onStatus });
      } catch (err) {
        if (!err.audioRefused) throw err;
        audio = await collect(true);
        o.hasAudio = audio.parts.length > 0;
        o.audioNote = audio.parts.length ? "Recordings attached for sentences " + audio.which.join(", ") + "." : "";
        r = await svc.chatJson("score", LN.SYS_COACH, LN.shadowReportPrompt(o), { audio: audio.parts.length ? audio.parts : null, maxTokens: 4000, signal: ctl.signal, onStatus: ctl.onStatus });
      }
      var rep = LN.normalizeShadowReport(r.obj);
      if (!rep) throw new Error("AI trả lời không đúng mẫu. Thử lại.");
      return Object.assign(rep, { by: r.provider + " · " + r.model, heard: r.heardAudio });
    },
    chat: async function (o, i) {
      if (isDemo()) return LN.demo.chat(i);
      var r = await svc.chatJson("fast", LN.SYS_PARTNER, LN.chatPrompt(o), { maxTokens: 1000 });
      var c = LN.normalizeChat(r.obj);
      if (!c) throw new Error("AI trả lời không đúng mẫu. Thử lại.");
      return c;
    }
  };

  /** Recordings to send with the report: Part 2 first, then the longest, up to ~12 MB of base64. */
  async function pickAudio(turns, asWav) {
    var limit = 12 * 1024 * 1024;
    var idx = turns.map(function (t, i) { return i; }).filter(function (i) { return turns[i].rec && turns[i].rec.blob && !turns[i].typed && turns[i].answer; });
    idx.sort(function (a, b) {
      var pa = turns[a].part === 2 ? 1 : 0, pb = turns[b].part === 2 ? 1 : 0;
      return pb - pa || (turns[b].rec.durationMs || 0) - (turns[a].rec.durationMs || 0);
    });
    var used = 0, chosen = [];
    for (var k = 0; k < idx.length; k++) {
      var t = turns[idx[k]];
      var est = asWav ? (t.rec.durationMs / 1000) * 32000 * 1.37 : t.rec.blob.size * 1.37;
      if (used + est > limit) continue;
      used += est;
      chosen.push(idx[k]);
    }
    chosen.sort(function (a, b) { return a - b; });
    var parts = [];
    for (var j = 0; j < chosen.length; j++) parts.push(await svc.audioPart(turns[chosen[j]].rec, "Recording of answer #" + (chosen[j] + 1) + ":", asWav));
    return { parts: parts, which: chosen.map(function (i) { return "#" + (i + 1); }) };
  }

  /** Transcribe a recording into the turn (demo: sample text). */
  async function transcribeInto(turn, demoIndex) {
    if (isDemo()) {
      await new Promise(function (r) { setTimeout(r, 600); });
      var d = LN.demo.transcribe(turn.part || 1, demoIndex || 0, turn.rec && turn.rec.durationMs);
      turn.answer = d.text;
      turn.metrics = LN.speakingMetrics(d.words, d.text, (turn.rec && turn.rec.durationMs || 0) / 1000);
      turn.unclear = [];
      return turn;
    }
    var r = await svc.transcribe(turn.rec);
    turn.answer = r.text;
    turn.words = r.words;
    turn.unclear = r.unclear;
    turn.sttBy = r.provider;
    turn.metrics = LN.speakingMetrics(r.words, r.text, (turn.rec.durationMs || 0) / 1000);
    return turn;
  }

  // ================================================================== recorder widget
  /**
   * Big round mic button with timer and level meter.
   * opts: { maxSec, minHint, autoStart, allowSkip, onDone(result) } where result is
   * { rec } | { typed: "text" } | { skipped: true }.
   */
  function recorderWidget(opts) {
    var o = opts || {};
    var state = "idle", handle = null, tick = 0, startAt = 0, finished = false;
    var level = h("div.ln-level-bar");
    var timeEl = h("span.ln-rec-time", { text: "0:00" });
    var limitEl = h("span.ln-muted", { text: o.maxSec ? " / " + LN.fmtTime(o.maxSec) : "" });
    var hint = h("div.ln-rec-hint", { text: "Bấm để nói (phím Space)" });
    var btn = h("button.ln-mic", { type: "button", "aria-label": "Ghi âm" }, h("span.ln-mic-dot"));
    var typeBox = h("textarea.ln-input", { rows: 3, placeholder: "Gõ câu trả lời bằng tiếng Anh…", "aria-label": "Câu trả lời gõ" });
    var typeWrap = h("div.ln-type", { hidden: true }, typeBox, h("div.ln-row.ln-end", null, h("button.ln-btn.ln-primary", { type: "button", onclick: function () {
      var t = typeBox.value.trim();
      if (!t) return typeBox.focus();
      finish({ typed: t });
    } }, "Gửi câu trả lời")));
    var extra = h("div.ln-row.ln-center.ln-small",
      null,
      o.noType ? null : h("button.ln-link", { type: "button", onclick: function () { typeWrap.hidden = !typeWrap.hidden; if (!typeWrap.hidden) typeBox.focus(); } }, "⌨ Gõ thay vì nói"),
      o.allowSkip ? h("button.ln-link", { type: "button", onclick: function () { if (state === "rec" && handle) handle.cancel(); finish({ skipped: true }); } }, "Bỏ qua câu này") : null
    );
    var el = h("div.ln-recorder", null, h("div.ln-rec-main", null, btn, h("div.ln-rec-info", null, h("div", null, timeEl, limitEl), h("div.ln-level", null, level), hint)), extra, typeWrap);

    function finish(result) {
      if (finished) return;
      finished = true;
      clearInterval(tick);
      el.classList.add("ln-done");
      btn.disabled = true;
      hint.textContent = result.skipped ? "Đã bỏ qua." : "Đã xong.";
      if (o.onDone) o.onDone(result);
    }

    async function start() {
      if (state !== "idle" || finished) return;
      svc.stopSpeaking();
      state = "starting";
      hint.textContent = "Đang mở micro…";
      try {
        if (isDemo() && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) throw Object.assign(new Error("demo"), { demoNoMic: true });
        handle = await svc.record(function (v) { level.style.width = Math.round(v * 100) + "%"; });
      } catch (err) {
        if (isDemo()) {
          handle = fakeHandle();
        } else {
          state = "idle";
          hint.textContent = errMsg(err);
          hint.classList.add("ln-error");
          typeWrap.hidden = false;
          return;
        }
      }
      state = "rec";
      startAt = Date.now();
      if (o.onStart) o.onStart();
      el.classList.add("ln-recording");
      btn.setAttribute("aria-label", "Dừng ghi âm");
      hint.textContent = (o.minHint ? o.minHint + " · " : "") + "Bấm lần nữa khi nói xong";
      tick = setInterval(function () {
        var sec = (Date.now() - startAt) / 1000;
        timeEl.textContent = LN.fmtTime(sec);
        if (o.maxSec && sec >= o.maxSec) stop();
      }, 250);
    }

    function fakeHandle() {
      var started = Date.now(), t = setInterval(function () { level.style.width = Math.round(20 + Math.random() * 60) + "%"; }, 120);
      return {
        stop: function () { clearInterval(t); return Promise.resolve({ blob: null, mime: "", durationMs: Date.now() - started, fake: true }); },
        cancel: function () { clearInterval(t); }
      };
    }

    async function stop() {
      if (state !== "rec") return;
      state = "stopping";
      clearInterval(tick);
      el.classList.remove("ln-recording");
      level.style.width = "0";
      var rec = await handle.stop();
      state = "idle";
      if (!rec.fake && (!rec.blob || rec.blob.size < 800 || rec.durationMs < 700)) {
        hint.textContent = "Bản ghi quá ngắn. Bấm để nói lại.";
        return;
      }
      finish({ rec: rec.fake ? Object.assign(rec, { blob: null }) : rec });
    }

    btn.addEventListener("click", function () {
      if (state === "idle") start();
      else if (state === "rec") stop();
    });
    var onKey = function (e) {
      if (e.code !== "Space" || e.repeat || finished) return;
      var tag = (e.target && e.target.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(tag)) return;
      e.preventDefault();
      if (state === "idle") start();
      else if (state === "rec") stop();
    };
    document.addEventListener("keydown", onKey);
    cleanup.push(function () {
      document.removeEventListener("keydown", onKey);
      clearInterval(tick);
      if (state === "rec" && handle) handle.cancel();
    });
    if (o.autoStart) setTimeout(start, 250);
    return { el: el, start: start, stop: stop, isRecording: function () { return state === "rec"; }, finish: finish };
  }

  // ================================================================== pieces
  function bandChip(v, label) {
    var cls = v >= 7 ? ".ln-b-good" : v >= 6 ? ".ln-b-mid" : v > 0 ? ".ln-b-low" : "";
    return h("span.ln-band" + cls, { title: label || "" }, label ? h("small", { text: label + " " }) : null, LN.bandText(v));
  }

  function gapText(v) {
    var t = LN.band(svc.getSettings().targetBand) || 7;
    return v >= t ? " · đạt mục tiêu " + LN.bandText(t) + " ✓" : " · mục tiêu " + LN.bandText(t) + " · còn " + (t - v).toFixed(1);
  }

  /** Where a band sits on the IELTS scale, against the target, with what it takes to reach the next half band. */
  function levelBox(v, target, o) {
    o = o || {};
    v = LN.band(v);
    target = LN.band(target) || 7;
    if (!v) return null;
    var lv = LN.bandLevel(v);
    var next = LN.nextStep(v, target);
    var reached = v >= target;
    var lo = 3, hi = 9;
    function pos(x) { return Math.max(0, Math.min(100, (x - lo) / (hi - lo) * 100)) + "%"; }
    var ticks = [];
    for (var i = lo; i <= hi; i++) ticks.push(h("span", { style: { left: pos(i) }, text: String(i) }));
    var nextLv = LN.bandLevel(Math.ceil(next));
    return h("div.ln-level" + (o.compact ? ".ln-level-compact" : ""), null,
      o.noHead ? null : h("div.ln-level-head", null,
        h("span", { text: (o.label || "Bạn đang ở") + " " }),
        bandChip(v),
        h("b.ln-level-name", { text: " " + lv.nameVi }),
        h("span.ln-muted", { text: reached ? " · đạt mục tiêu " + LN.bandText(target) + " ✓" : " · mục tiêu " + LN.bandText(target) + " · còn " + (target - v).toFixed(1) })),
      h("div.ln-ladder", { role: "img", "aria-label": "Band " + LN.bandText(v) + " trên thang 9, mục tiêu " + LN.bandText(target) },
        h("div.ln-ladder-track", null,
          h("div.ln-ladder-fill" + (reached ? ".ln-fill-good" : ""), { style: { width: pos(v) } }),
          h("div.ln-ladder-target", { style: { left: pos(target) }, title: "Mục tiêu " + LN.bandText(target) }, h("small", { text: "🎯 " + LN.bandText(target) })),
          h("div.ln-ladder-dot", { style: { left: pos(v) }, title: "Bạn: " + LN.bandText(v) })),
        h("div.ln-ladder-ticks", null, ticks)),
      o.compact ? null : h("p.ln-small", null, h("b", { text: "Band " + Math.floor(v) + " (" + lv.nameVi + "): " }), lv.descVi),
      o.nextVi ? h("p.ln-level-next", null, h("b", { text: "Để lên " + LN.bandText(next) + ": " }), o.nextVi)
        : (!o.compact && Math.floor(next) > Math.floor(v) ? h("p.ln-level-next.ln-small", null, h("b", { text: "Band " + Math.floor(next) + " cần: " }), nextLv.descVi) : null));
  }

  /** "Where am I": level from the newest graded sessions (demo sessions only when there is nothing else). */
  function whereAmI(all) {
    var s = svc.getSettings();
    var real = all.filter(function (x) { return !x.demo; });
    var sum = LN.levelSummary(real.length ? real : all, s.targetBand);
    var card = h("section.ln-card.ln-where", null, h("h2", { text: "📍 Bạn đang ở đâu" }));
    if (!sum || !sum.overall) {
      card.appendChild(h("p", null, "Chưa có điểm nào. ", h("a", { href: "#thi-thu" }, "Thi thử một bài"), " hoặc ", h("a", { href: "#luyen-cau" }, "luyện vài câu"), " để app ước lượng bạn đang ở band mấy so với mục tiêu " + LN.bandText(s.targetBand) + "."));
      return card;
    }
    var w = sum.weakest;
    card.appendChild(levelBox(sum.overall, s.targetBand, {
      label: "Trình độ hiện tại ≈",
      nextVi: w ? "Tiêu chí thấp nhất là " + sum.weakestVi + " (" + LN.bandText(sum.crit[w]) + "). Band chung là trung bình 4 tiêu chí, nên kéo tiêu chí này lên trước là cách nhanh nhất." : ""
    }));
    card.appendChild(h("div.ln-row.ln-wrap", null, ["fc", "lr", "gra", "p"].map(function (k) { return sum.crit[k] ? bandChip(sum.crit[k], LN.CRIT_VI[k]) : null; })));
    card.appendChild(h("p.ln-small.ln-muted", { text: "Tính từ " + sum.sessions + " lần luyện có chấm gần nhất (bài thi thử và trò chuyện tính nặng gấp 3 câu luyện lẻ; shadowing chỉ tính Phát âm và Trôi chảy). Đây là ước lượng của AI, không phải điểm thi thật" + (sum.demo ? "; có " + sum.demo + " lần minh hoạ, điểm mẫu" : "") + "." }));
    return card;
  }

  function metricChips(m, typed) {
    if (typed) return h("div.ln-chips", null, h("span.ln-chip", { text: "⌨ câu gõ, không đo độ trôi chảy" }));
    if (!m) return null;
    var f = Object.keys(m.fillers || {}).filter(function (k) { return k.length <= 3; }).map(function (k) { return k + "×" + m.fillers[k]; }).join(" ");
    return h("div.ln-chips", null,
      h("span.ln-chip", { text: "⏱ " + LN.fmtTime(m.durationSec) }),
      h("span.ln-chip", { text: m.words + " từ" }),
      m.wpm ? h("span.ln-chip" + (m.wpm < 90 ? ".ln-chip-warn" : ""), { title: "Số từ mỗi phút (người bản xứ nói chuyện khoảng 130–170)", text: "🏃 " + m.wpm + " từ/phút" }) : null,
      m.timed ? h("span.ln-chip" + (m.longPauses > 2 ? ".ln-chip-warn" : ""), { title: "Số lần ngừng từ 1 giây trở lên", text: "⏸ " + m.pauses + " lần ngừng" + (m.longestPause >= 2 ? " (dài nhất " + m.longestPause + "s)" : "") }) : null,
      h("span.ln-chip" + (m.fillerCount > 4 ? ".ln-chip-warn" : ""), { title: "Từ đệm như um, uh, er", text: "💬 " + m.fillerCount + " từ đệm" + (f ? " (" + f + ")" : "") }),
      m.repeats ? h("span.ln-chip", { title: "Lặp lại cùng một từ liền nhau", text: "🔁 lặp " + m.repeats }) : null
    );
  }

  function speakBtn(text, label) {
    return h("button.ln-btn.ln-small", { type: "button", title: "Nghe", onclick: function () { say(text); } }, label || "🔊");
  }

  function audioEl(rec) {
    if (!rec || !rec.blob) return null;
    if (!rec.url) rec.url = URL.createObjectURL(rec.blob);
    return h("audio.ln-audio", { controls: true, src: rec.url, preload: "none" });
  }

  function list(title, items, render) {
    if (!items || !items.length) return null;
    return h("div.ln-fb-block", null, h("h4", { text: title }), h("ul.ln-list", null, items.map(function (x) { return h("li", null, render(x)); })));
  }

  /** Card with the detailed feedback for one answer. */
  function feedbackCard(fb) {
    if (!fb) return null;
    var b = fb.band || {};
    return h("div.ln-feedback", null,
      h("div.ln-row.ln-wrap", null,
        h("span.ln-overall", null, h("small", { text: "Câu này ≈ " }), LN.bandText(b.overall), b.overall ? h("small", { text: " " + LN.bandLevel(b.overall).nameVi + gapText(b.overall) }) : null),
        bandChip(b.fc, "FC"), bandChip(b.lr, "LR"), bandChip(b.gra, "GRA"), bandChip(b.p, "P"),
        h("span.ln-spacer"),
        fb.by ? h("span.ln-muted.ln-small", { text: (fb.by === "demo" ? "minh hoạ" : fb.by) + (fb.heard ? " · đã nghe giọng" : "") }) : null),
      levelBox(b.overall, svc.getSettings().targetBand, { noHead: true, nextVi: fb.nextBandVi }),
      fb.summaryVi ? h("p", { text: fb.summaryVi }) : null,
      list("👍 Điểm tốt", fb.strengths, function (s) { return s; }),
      list("✏️ Ngữ pháp", fb.grammar, function (g) { return [h("s.ln-wrong", { text: g.wrong }), " → ", h("b.ln-right", { text: g.right }), g.whyVi ? h("span.ln-muted", { text: " — " + g.whyVi }) : null]; }),
      list("📚 Từ vựng nâng cấp", fb.vocabulary, function (v) { return [v.used ? h("span", { text: v.used + " → " }) : null, h("b", { text: v.better }), v.whyVi ? h("span.ln-muted", { text: " — " + v.whyVi }) : null, " ", speakBtn(v.better)]; }),
      list("🗣 Phát âm" + (fb.heard ? "" : " (ước lượng, AI không nghe giọng)"), fb.pronunciation, function (p) { return [h("b", { text: p.word }), " ", speakBtn(p.word), h("span", { text: " " + p.tipVi })]; }),
      fb.fluencyVi ? h("div.ln-fb-block", null, h("h4", { text: "🌊 Độ trôi chảy" }), h("p", { text: fb.fluencyVi })) : null,
      fb.improved ? h("div.ln-fb-block.ln-improved", null, h("h4", null, "✨ Câu trả lời gợi ý ", speakBtn(fb.improved, "🔊 Nghe mẫu"), " ", h("button.ln-btn.ln-small", { type: "button", title: "Nghe từng câu rồi nói theo", onclick: function () { shadowText("Câu trả lời gợi ý", fb.improved); } }, "🗣 Nói theo"), " ", h("button.ln-btn.ln-small", { type: "button", onclick: function () { ui.copy(fb.improved); } }, "Chép")), h("p.ln-en", { text: fb.improved })) : null,
      list("🧩 Cụm từ nên học", fb.phrases, function (p) { return [h("b", { text: p.en }), " ", speakBtn(p.en), p.vi ? h("span.ln-muted", { text: " — " + p.vi }) : null]; }),
      fb.nextVi ? h("p.ln-next", null, h("b", { text: "Lần sau: " }), fb.nextVi) : null
    );
  }

  function demoBanner() {
    if (!isDemo()) return null;
    return h("div.ln-banner", null,
      h("b", { text: "Chế độ minh hoạ. " }),
      "Chưa có API key nên câu trả lời và điểm số là mẫu có sẵn, không chấm thật. ",
      h("button.ln-link", { type: "button", onclick: function () { LN.settingsPanel.open(); } }, "Nhập key Gemini / Groq"));
  }

  function head(title, sub) {
    return h("div.ln-page-head", null, h("h1", { text: title }), sub ? h("p.ln-muted", { text: sub }) : null);
  }

  // ================================================================== home
  function renderHome() {
    var s = svc.getSettings();
    var hist = svc.getHistory().slice(0, 5);
    var brain = LN.activeBrain(s);
    var modes = [
      { hash: "#thi-thu", icon: "🎓", title: "Thi thử IELTS Speaking", text: "Giám khảo AI hỏi đủ 3 phần (Part 1, cue card Part 2 có 1 phút chuẩn bị, Part 3 có hỏi vặn), rồi chấm band theo 4 tiêu chí.", time: s.testLength === "short" ? "≈ 7 phút" : "≈ 12–14 phút" },
      { hash: "#luyen-cau", icon: "🎯", title: "Luyện từng câu", text: "Chọn Part và chủ đề, trả lời một câu, nhận sửa lỗi ngay: ngữ pháp, từ vựng, phát âm, độ trôi chảy và câu trả lời mẫu. Trả lời lại để so điểm.", time: "1–3 phút / câu" },
      { hash: "#noi-theo", icon: "🗣", title: "Shadowing (nói theo)", text: "Nghe câu mẫu, nói lại ngay theo đúng nhịp. App tô màu từ bạn nói đúng, sai, thiếu và chấm % khớp. Có đọc chậm, ẩn chữ để luyện nghe.", time: "5–10 phút / đoạn" },
      { hash: "#tro-chuyen", icon: "💬", title: "Trò chuyện tự do", text: "Nói chuyện qua lại với AI về công việc, du lịch, phỏng vấn xin việc… AI sửa nhanh lỗi quan trọng nhất sau mỗi lượt.", time: "tuỳ bạn" }
    ];
    put(view, 
      h("section.ln-hero", null,
        h("div.ln-hero-text", null,
          h("h1", null, "Luyện nói tiếng Anh ", h("span.ln-accent", { text: "với giám khảo AI" })),
          h("p", { text: "Bạn nói vào micro, Groq Whisper chuyển giọng thành chữ và đo tốc độ, chỗ ngừng, từ đệm; Gemini hoặc Groq đóng vai giám khảo IELTS, hỏi tiếp và chấm điểm. Key của bạn chỉ lưu trong trình duyệt này." }),
          h("div.ln-status", null,
            h("span.ln-chip" + (s.groqKey ? ".ln-chip-ok" : ""), { text: (s.groqKey ? "✓" : "○") + " Groq (nghe giọng)" }),
            h("span.ln-chip" + (s.geminiKey ? ".ln-chip-ok" : ""), { text: (s.geminiKey ? "✓" : "○") + " Gemini" }),
            brain ? h("span.ln-chip", { text: "Giám khảo: " + (brain === "gemini" ? "Gemini" : "Groq") }) : null,
            h("button.ln-btn.ln-small", { type: "button", onclick: function () { LN.settingsPanel.open(); } }, "⚙ Cài đặt"))),
        h("div.ln-hero-art", { "aria-hidden": "true" }, waveArt())),
      demoBanner(),
      whereAmI(svc.getHistory()),
      h("div.ln-modes", null, modes.map(function (m) {
        return h("a.ln-mode", { href: m.hash }, h("div.ln-mode-icon", { text: m.icon }), h("h2", { text: m.title }), h("p", { text: m.text }), h("span.ln-muted.ln-small", { text: m.time }));
      })),
      hist.length ? h("section", null,
        h("div.ln-row", null, h("h2", { text: "Lần luyện gần đây" }), h("span.ln-spacer"), h("a", { href: "#lich-su" }, "Xem tất cả")),
        historyList(hist)) : null,
      h("section.ln-tips", null,
        h("h2", { text: "Mẹo dùng" }),
        h("ul", null,
          h("li", { text: "Dùng tai nghe có micro để giọng đọc của giám khảo không lọt vào bản ghi." }),
          h("li", { text: "Groq miễn phí và rất nhanh cho phần nghe giọng; Gemini nghe được cả file ghi âm nên nhận xét phát âm sát hơn." }),
          h("li", { text: "Không cần nói hoàn hảo: cứ nói tự nhiên như trong phòng thi, app sẽ chỉ ra lỗi sau." })))
    );
  }

  function waveArt() {
    var bars = [];
    for (var i = 0; i < 28; i++) {
      var v = Math.abs(Math.sin(i * 0.55) * 0.7 + Math.sin(i * 1.7) * 0.3);
      bars.push(h("i", { style: { height: Math.round(14 + v * 86) + "%", animationDelay: (i * 0.06).toFixed(2) + "s" } }));
    }
    return h("div.ln-wave", null, h("div.ln-wave-bars", null, bars), h("div.ln-bubble", null, h("b", { text: "Examiner: " }), "Can you start speaking now, please?"));
  }

  function historyList(items) {
    return h("div.ln-history", null, items.map(function (s) {
      var b = s.report ? s.report.overall : s.bestBand || 0;
      var icon = s.mode === "test" ? "🎓" : s.mode === "chat" ? "💬" : s.mode === "shadow" ? "🗣" : "🎯";
      return h("div.ln-hist-item", null,
        h("a.ln-hist-main", { href: "#ket-qua-" + s.id }, h("span.ln-hist-icon", { text: icon }), h("span", null, h("b", { text: s.title }), h("br"), h("span.ln-muted.ln-small", { text: LN.dateVi(s.started) + " · " + (s.turns || []).length + " câu" + (s.demo ? " · minh hoạ" : "") }))),
        s.mode === "shadow" ? h("span.ln-band" + (s.shadowAvg >= 85 ? ".ln-b-good" : s.shadowAvg >= 65 ? ".ln-b-mid" : ".ln-b-low"), { text: (s.shadowAvg || 0) + "%" }) : b ? bandChip(b) : h("span.ln-muted.ln-small", { text: "chưa chấm" }),
        h("button.ln-x", { type: "button", title: "Xoá", "aria-label": "Xoá", onclick: function (e) {
          ui.confirmBox("Xoá lần luyện này?", s.title + " — " + LN.dateVi(s.started), "Xoá").then(function (ok) {
            if (!ok) return;
            svc.deleteSession(s.id);
            e.target.closest(".ln-hist-item").remove();
          });
        } }, "×"));
    }));
  }

  function renderHistory() {
    var all = svc.getHistory();
    put(view, head("Lịch sử luyện nói", "Chỉ lưu chữ và điểm trong trình duyệt này (không lưu file ghi âm)."));
    if (!all.length) {
      put(view, h("div.ln-empty", null, "Chưa có lần luyện nào. ", h("a", { href: "#" }, "Bắt đầu")));
      return;
    }
    put(view, whereAmI(all));
    var tests = all.filter(function (s) { return s.report && s.report.overall; });
    if (tests.length >= 2) {
      var pts = tests.slice(0, 12).reverse();
      put(view, h("div.ln-trend", null, h("h3", { text: "Band các lần được chấm (cũ → mới)" }), h("div.ln-trend-bars", null, pts.map(function (s) {
        return h("div.ln-trend-col", { title: LN.dateVi(s.started) }, h("div.ln-trend-bar", { style: { height: (s.report.overall / 9) * 100 + "%" } }), h("small", { text: LN.bandText(s.report.overall) }));
      }))));
    }
    put(view, historyList(all));
  }

  // ================================================================== mock test
  var P2_INTRO = "Now, I'm going to give you a topic and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish. Here is your topic.";
  var P2_GO = "All right? Remember you have one to two minutes for this, so don't worry if I stop you. I'll tell you when the time is up. Can you start speaking now, please?";

  function renderTestStart() {
    var s = svc.getSettings();
    var topic = h("input.ln-input", { type: "text", placeholder: "Để trống = AI chọn chủ đề mới (hoặc gõ: technology, a bridge, a journey…)", "aria-label": "Chủ đề Part 2 và 3" });
    var length = h("select.ln-select", { "aria-label": "Độ dài" }, h("option", { value: "full", text: "Đầy đủ (≈ 12–14 phút)" }), h("option", { value: "short", text: "Rút gọn (≈ 7 phút)" }));
    length.value = s.testLength;
    var go = h("button.ln-btn.ln-primary.ln-big", { type: "button" }, "Bắt đầu thi thử");
    go.addEventListener("click", async function () {
      svc.setSettings({ testLength: length.value });
      go.disabled = true;
      go.textContent = "Đang chuẩn bị đề…";
      if (!isDemo()) {
        try {
          await svc.openMic();
        } catch (err) {
          toast(errMsg(err) + " Bạn vẫn có thể gõ câu trả lời.", "error");
        }
      }
      var script = await ai.script({ length: length.value, topic: topic.value.trim(), target: s.targetBand });
      runTest(script);
    });
    put(view, 
      head("Thi thử IELTS Speaking", "Giống phòng thi: giám khảo đọc câu hỏi, bạn trả lời ngay, không có nhận xét giữa chừng. Kết quả và sửa lỗi có ở cuối."),
      demoBanner(),
      h("div.ln-card", null,
        h("label.ln-field", null, h("span", { text: "Chủ đề cho Part 2 và Part 3 (không bắt buộc)" }), topic),
        h("label.ln-field", null, h("span", { text: "Độ dài" }), length),
        h("ul.ln-small.ln-muted", null,
          h("li", { text: "Part 1: hỏi đáp ngắn về bạn (công việc, sở thích…)." }),
          h("li", { text: "Part 2: 1 phút chuẩn bị, nói 1–2 phút về cue card (tự dừng ở 2:00)." }),
          h("li", { text: "Part 3: thảo luận sâu hơn; giám khảo có thể hỏi vặn theo câu bạn vừa nói." })),
        h("div.ln-row.ln-end", null, go))
    );
  }

  function runTest(script) {
    leave();
    clear(view);
    var s = svc.getSettings();
    var session = { id: LN.uid(), mode: "test", title: "Thi thử IELTS · " + (script.part2.topic || "Speaking"), started: Date.now(), script: script, turns: [], demo: isDemo(), target: s.targetBand };
    sessions[session.id] = session;
    var queue = [];
    queue.push({ type: "say", part: 1, text: "Good morning. Thank you for coming. In this first part, I'd like to ask you some questions about yourself." });
    script.part1.forEach(function (t, ti) {
      t.questions.forEach(function (q, qi) {
        queue.push({ type: "ask", part: 1, question: (qi === 0 && ti > 0 ? "Now let's talk about " + t.topic.toLowerCase() + ". " : "") + q, topic: t.topic, maxSec: 75 });
      });
    });
    queue.push({ type: "say", part: 2, text: P2_INTRO });
    queue.push({ type: "prep", part: 2 });
    queue.push({ type: "ask", part: 2, question: script.part2.cue, spoken: P2_GO, long: true, maxSec: 120 });
    if (script.part2.roundOff) queue.push({ type: "ask", part: 2, question: script.part2.roundOff, maxSec: 45 });
    queue.push({ type: "say", part: 3, text: "Thank you. We've been talking about " + (script.part2.topic || "this topic").toLowerCase() + ", and I'd like to discuss with you one or two more general questions related to this." });
    script.part3.questions.forEach(function (q) { queue.push({ type: "ask", part: 3, question: q, maxSec: 100, planned: true }); });
    queue.push({ type: "end", part: 3, text: "Thank you. That is the end of the speaking test." });

    var partEls = [1, 2, 3].map(function (p) { return h("span.ln-step", { text: "Phần " + p }); });
    var clock = h("span.ln-muted", { text: "0:00" });
    var t0 = Date.now();
    var clockTimer = setInterval(function () { clock.textContent = LN.fmtTime((Date.now() - t0) / 1000); }, 1000);
    cleanup.push(function () { clearInterval(clockTimer); });
    var stage = h("div.ln-stage");
    var log = h("div.ln-log");
    var stopBtn = h("button.ln-btn.ln-small", { type: "button" }, "Kết thúc sớm & chấm");
    put(view, 
      h("div.ln-test-head", null, h("div.ln-steps", null, partEls), h("span.ln-spacer"), clock, stopBtn),
      demoBanner(),
      stage,
      h("details.ln-log-wrap", null, h("summary", { text: "Các câu đã trả lời" }), log)
    );
    var ended = false;
    var followUps = 0;
    stopBtn.addEventListener("click", function () {
      ui.confirmBox("Kết thúc bài thi?", "App sẽ chấm phần bạn đã trả lời.", "Kết thúc & chấm").then(function (ok) {
        if (ok) finishTest();
      });
    });

    function setPart(p) {
      partEls.forEach(function (el, i) { el.classList.toggle("ln-on", i + 1 === p); el.classList.toggle("ln-past", i + 1 < p); });
    }

    function examinerBox(text, card) {
      var shown = s.showQuestion;
      var textEl = h("p.ln-q", { text: text });
      if (!shown) textEl.classList.add("ln-blur");
      return h("div.ln-examiner", null,
        h("div.ln-avatar", { text: "🧑‍🏫", "aria-hidden": "true" }),
        h("div.ln-ex-body", null,
          h("div.ln-row", null, h("b", { text: "Giám khảo" }), h("span.ln-spacer"), speakBtn(text, "🔊 Nghe lại"),
            shown ? null : h("button.ln-btn.ln-small", { type: "button", onclick: function () { textEl.classList.remove("ln-blur"); } }, "👁 Hiện chữ")),
          textEl,
          card || null));
    }

    function cueCard() {
      return h("div.ln-cue", null, h("b", { text: script.part2.cue }), h("div.ln-small.ln-muted", { text: "You should say:" }), h("ul", null, script.part2.bullets.map(function (b) { return h("li", { text: b }); })));
    }

    function logTurn(turn, i) {
      var ans = turn.typed ? ipaFill(h("p.ln-ans"), turn.answer) : h("p.ln-ans", { text: "Đang chuyển giọng nói thành chữ…" });
      var chips = h("div");
      var item = h("div.ln-log-item", null, h("div.ln-small.ln-muted", { text: "#" + (i + 1) + " · Part " + turn.part }), h("b", { text: turn.question }), ans, chips);
      log.prepend(item);
      if (turn.pending) {
        turn.pending.then(function () {
          if (turn.answer) ipaFill(ans, turn.answer); else ans.textContent = "(không nghe thấy gì)";
          put(clear(chips), metricChips(turn.metrics), audioEl(turn.rec));
        }, function (err) {
          ans.textContent = "⚠ " + errMsg(err);
          ans.classList.add("ln-error");
        });
      } else if (turn.typed) put(chips, metricChips(null, true));
    }

    async function next() {
      if (ended) return;
      var item = queue.shift();
      if (!item) return finishTest();
      setPart(item.part);
      clear(stage);
      if (item.type === "say") {
        put(stage, examinerBox(item.text));
        await say(item.text);
        await wait(400);
        return next();
      }
      if (item.type === "end") {
        put(stage, examinerBox(item.text));
        await say(item.text);
        return finishTest();
      }
      if (item.type === "prep") {
        var left = 60;
        var timerEl = h("div.ln-prep-time", { text: "1:00" });
        var notes = h("textarea.ln-input.ln-notes", { rows: 6, placeholder: "Ghi chú nhanh (từ khoá, ý chính)…", "aria-label": "Ghi chú" });
        var goNow = h("button.ln-btn.ln-primary", { type: "button" }, "Tôi sẵn sàng, bắt đầu nói");
        put(stage, examinerBox("You have one minute to prepare.", cueCard()), h("div.ln-prep", null, h("div", null, h("div.ln-small.ln-muted", { text: "Thời gian chuẩn bị" }), timerEl), notes, goNow));
        notes.focus();
        await new Promise(function (resolve) {
          var t = setInterval(function () {
            left--;
            timerEl.textContent = LN.fmtTime(left);
            if (left <= 10) timerEl.classList.add("ln-warn-text");
            if (left <= 0) { clearInterval(t); resolve(); }
          }, 1000);
          cleanup.push(function () { clearInterval(t); });
          goNow.addEventListener("click", function () { clearInterval(t); resolve(); });
        });
        session.notes = notes.value;
        return next();
      }
      // ask
      var turn = { part: item.part, question: item.question, topic: item.topic || "" };
      var keepCard = item.long ? h("div", null, cueCard(), session.notes ? h("div.ln-notes-view", null, h("small.ln-muted", { text: "Ghi chú của bạn: " }), session.notes) : null) : null;
      var recArea = h("div");
      put(stage, examinerBox(item.question, keepCard), recArea);
      await say(item.spoken || item.question);
      if (ended) return;
      var result = await new Promise(function (resolve) {
        var w = recorderWidget({ maxSec: item.maxSec, minHint: item.long ? "Nói 1–2 phút" : "", autoStart: s.autoRecord, allowSkip: true, onDone: resolve });
        put(recArea, w.el);
      });
      if (ended) return;
      if (item.long) say("Thank you.");
      if (result.skipped) {
        turn.answer = "";
        turn.skipped = true;
      } else if (result.typed) {
        turn.answer = result.typed;
        turn.typed = true;
        turn.metrics = null;
      } else {
        turn.rec = result.rec;
        var demoIdx = session.turns.filter(function (t) { return t.part === turn.part; }).length;
        turn.pending = transcribeInto(turn, demoIdx);
        turn.pending.catch(function () { /* shown in the log */ });
      }
      session.turns.push(turn);
      logTurn(turn, session.turns.length - 1);
      // Part 3: maybe a follow-up about what he just said
      if (item.part === 3 && !turn.skipped && followUps < (s.testLength === "short" ? 1 : 2)) {
        put(clear(stage), h("div.ln-thinking", null, h("span.ln-spin"), "Giám khảo đang nghe…"));
        try {
          if (turn.pending) await turn.pending;
        } catch (e) { /* no transcript: no follow-up */ }
        var nextPlanned = queue.filter(function (q) { return q.type === "ask"; })[0];
        if (turn.answer) {
          var fu = await ai.followUp({ theme: script.part3.theme, question: turn.question, answer: turn.answer, followUps: followUps, next: nextPlanned ? nextPlanned.question : "(none, the test ends)" });
          if (fu.followUp && !ended) {
            followUps++;
            queue.unshift({ type: "ask", part: 3, question: fu.say, maxSec: 90, followUp: true });
          }
        }
      }
      next();
    }

    function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    async function finishTest() {
      if (ended) return;
      ended = true;
      leave();
      clearInterval(clockTimer);
      svc.closeMic();
      gradeSession(session);
    }

    cleanup.push(function () { if (!ended) { ended = true; } });
    next();
  }

  /** Wait for transcripts, ask for the report, show the result. Used by the test and the conversation. */
  async function gradeSession(session) {
    clear(view);
    var status = h("p", { text: "Đang chờ chuyển giọng nói thành chữ…" });
    var bar = h("div.ln-progress-bar");
    var retry = h("div");
    put(view, h("div.ln-grading", null, h("div.ln-spin.ln-spin-big"), h("h2", { text: "Đang chấm bài" }), status, h("div.ln-progress", null, bar), retry));
    var pend = session.turns.filter(function (t) { return t.pending; });
    var done = 0;
    await Promise.all(pend.map(function (t) {
      return t.pending.then(function () {}, function (err) { t.error = errMsg(err); }).then(function () {
        done++;
        bar.style.width = Math.round((done / Math.max(1, pend.length)) * 50) + "%";
        status.textContent = "Đã chuyển " + done + "/" + pend.length + " câu thành chữ…";
      });
    }));
    session.turns.forEach(function (t) { delete t.pending; });
    var answered = session.turns.filter(function (t) { return t.answer; });
    if (!answered.length) {
      status.textContent = "Không có câu trả lời nào để chấm.";
      bar.style.width = "100%";
      put(retry, h("a.ln-btn", { href: "#" }, "Về trang đầu"));
      return;
    }
    bar.style.width = "60%";
    try {
      session.report = await ai.report(session, function (msg) { status.textContent = msg; });
      bar.style.width = "100%";
      svc.saveSession(session);
      location.hash = "#ket-qua-" + session.id;
    } catch (err) {
      status.textContent = "⚠ " + errMsg(err);
      status.classList.add("ln-error");
      svc.saveSession(session);
      put(clear(retry), h("div.ln-row.ln-center", null,
        h("button.ln-btn.ln-primary", { type: "button", onclick: function () { gradeSession(session); } }, "Chấm lại"),
        h("a.ln-btn", { href: "#ket-qua-" + session.id }, "Xem bài (chưa có điểm)")));
    }
  }

  // ================================================================== result
  function renderResult(id) {
    var session = sessions[id] || svc.getHistory().filter(function (x) { return x.id === id; })[0];
    if (!session) {
      put(view, h("div.ln-empty", null, "Không tìm thấy lần luyện này. ", h("a", { href: "#lich-su" }, "Xem lịch sử")));
      return;
    }
    var r = session.report;
    var s = svc.getSettings();
    put(view, h("div.ln-row.ln-wrap", null, h("a.ln-btn.ln-small", { href: "#lich-su" }, "← Lịch sử"), h("span.ln-spacer"),
      h("button.ln-btn.ln-small", { type: "button", onclick: function () { ui.download("luyen-noi-" + new Date(session.started).toISOString().slice(0, 10) + ".txt", LN.sessionText(session)); } }, "⬇ Tải .txt"),
      h("button.ln-btn.ln-small", { type: "button", onclick: function () { ui.copy(LN.sessionText(session)); } }, "Chép")));
    if (session.demo) put(view, h("div.ln-banner", null, h("b", { text: "Kết quả minh hoạ: " }), "câu trả lời và điểm là mẫu có sẵn, không phải đánh giá giọng của bạn."));
    if (!r && session.mode === "shadow") {
      put(view, head(session.title, "Shadowing · khớp trung bình " + (session.shadowAvg || 0) + "%"));
      if (session.shadowReport) put(view, shadowReportView(session.shadowReport));
    } else if (r) {
      var crit = [["fc", "Fluency & Coherence", "Trôi chảy & mạch lạc"], ["lr", "Lexical Resource", "Từ vựng"], ["gra", "Grammatical Range & Accuracy", "Ngữ pháp"], ["p", "Pronunciation", "Phát âm"]];
      var target = session.target || s.targetBand;
      put(view, 
        h("section.ln-result-top", null,
          h("div.ln-big-band", null, h("small", { text: "Band ước lượng" }), h("b", { text: LN.bandText(r.overall) }), h("small", { text: "mục tiêu " + LN.bandText(target) + (r.overall >= target ? " · đạt ✓" : " · còn " + (target - r.overall).toFixed(1)) })),
          h("div.ln-crit", null, crit.map(function (c) {
            var v = r[c[0]].band;
            return h("div.ln-crit-row", null,
              h("div.ln-crit-name", null, h("b", { text: c[2] }), h("small.ln-muted", { text: " " + c[1] })),
              h("div.ln-crit-track", null, h("div.ln-crit-fill" + (v >= target ? ".ln-fill-good" : ""), { style: { width: (v / 9) * 100 + "%" } }), h("div.ln-crit-target", { style: { left: (target / 9) * 100 + "%" }, title: "Mục tiêu" })),
              bandChip(v));
          }))),
        h("div.ln-card", null, h("h3", { text: "Bài này ở đâu trên thang IELTS" }), levelBox(r.overall, target, { noHead: true, nextVi: r.nextBandVi })),
        r.summaryVi ? h("p.ln-summary", { text: r.summaryVi }) : null,
        r.total ? h("div.ln-card", null, h("h3", { text: "Số đo từ bản ghi" }), h("div.ln-chips", null,
          h("span.ln-chip", { text: "Nói tổng " + LN.fmtTime(r.total.speechSec || r.total.durationSec) }),
          h("span.ln-chip", { text: r.total.words + " từ" }),
          r.total.wpm ? h("span.ln-chip", { text: r.total.wpm + " từ/phút" }) : null,
          r.total.timed ? h("span.ln-chip", { text: r.total.pausesPerMin + " lần ngừng ≥1s / phút" }) : null,
          h("span.ln-chip", { text: r.total.fillersPerMin + " từ đệm / phút" })),
          h("p.ln-small.ln-muted", { text: "Tham khảo: người nói trôi chảy thường 120–170 từ/phút, ít hơn 2 lần ngừng dài mỗi phút. " + (r.heard ? "Giám khảo AI đã nghe file ghi âm." : "Giám khảo AI chỉ đọc chữ, nên điểm phát âm là ước lượng.") + (r.by && r.by !== "demo" ? " (" + r.by + ")" : "") })) : null,
        h("div.ln-grid2", null,
          h("div.ln-card", null, h("h3", { text: "Nhận xét theo tiêu chí" }), crit.map(function (c) { return r[c[0]].commentVi ? h("p", null, h("b", { text: c[2] + " (" + LN.bandText(r[c[0]].band) + "): " }), r[c[0]].commentVi) : null; })),
          h("div.ln-card", null,
            h("h3", { text: "Ưu tiên luyện" }),
            h("ol.ln-prio", null, r.priorities.map(function (p) { return h("li", null, h("b", { text: p.titleVi }), h("div", { text: p.howVi }), p.example ? h("div.ln-en.ln-small", { text: p.example }) : null); })),
            r.strengths.length ? h("div", null, h("h4", { text: "Điểm mạnh" }), h("ul", null, r.strengths.map(function (x) { return h("li", { text: x }); }))) : null)),
        r.vocab.length ? h("div.ln-card", null, h("h3", { text: "Từ vựng nên học cho các chủ đề này" }), h("div.ln-vocab", null, r.vocab.map(function (v) {
          return h("div.ln-vocab-item", null, h("div", null, h("b", { text: v.en }), " ", speakBtn(v.en)), h("div.ln-muted", { text: v.vi }), v.example ? h("div.ln-en.ln-small", { text: v.example }) : null);
        }))) : null
      );
    } else {
      put(view, head(session.title, "Chưa có điểm cho lần này."), h("div.ln-row", null, h("button.ln-btn.ln-primary", { type: "button", onclick: function () { gradeSession(session); } }, "Chấm bài")));
    }
    put(view, h("h2.ln-section", { text: "Từng câu trả lời" }), h("p.ln-small.ln-muted", { text: "Bấm \"Nhận xét chi tiết\" để AI sửa lỗi, gợi ý từ vựng và viết câu trả lời mẫu cho riêng câu đó." }));
    session.turns.forEach(function (t, i) {
      var fbBox = h("div");
      if (t.feedback) put(fbBox, feedbackCard(t.feedback));
      var btn = t.feedback || !t.answer ? null : h("button.ln-btn.ln-small", { type: "button" }, "🔍 Nhận xét chi tiết");
      if (btn) btn.addEventListener("click", async function () {
        btn.disabled = true;
        var w = waitBox("Đang nhận xét…");
        put(clear(fbBox), w.el);
        try {
          t.feedback = await ai.feedback(t, w.opt);
          btn.remove();
          put(clear(fbBox), feedbackCard(t.feedback));
          svc.saveSession(session);
        } catch (err) {
          btn.disabled = false;
          clear(fbBox);
          toast(errMsg(err), "error");
        } finally {
          w.done();
        }
      });
      var note = r && r.perAnswer && r.perAnswer[i + 1];
      put(view, h("details.ln-turn", { open: i === 0 && !r ? true : null },
        h("summary", null, h("span.ln-muted", { text: "#" + (i + 1) + (t.part ? " · Part " + t.part : "") + " " }), h("b", { text: t.question })),
        h("div.ln-turn-body", null,
          t.answer ? ipaFill(h("p.ln-ans"), t.answer) : h("p.ln-ans", { text: t.error ? "⚠ " + t.error : "(không trả lời)" }),
          t.score != null ? h("div.ln-chips", null, h("span.ln-chip", { text: "Khớp " + t.score + "%" })) : metricChips(t.metrics, t.typed),
          audioEl(t.rec),
          note ? h("p.ln-note", null, h("b", { text: "Giám khảo: " }), note) : null,
          btn, fbBox)));
    });
    put(view, h("div.ln-row.ln-center.ln-gap", null, h("a.ln-btn.ln-primary", { href: session.mode === "chat" ? "#tro-chuyen" : session.mode === "shadow" ? "#noi-theo" : "#thi-thu" }, session.mode === "chat" ? "Trò chuyện tiếp" : session.mode === "shadow" ? "Nói theo tiếp" : "Thi thử lần nữa"), h("a.ln-btn", { href: "#luyen-cau" }, "Luyện từng câu")));
  }

  // ================================================================== practice one question
  var practice = { part: 1, topic: -1, asked: [] };

  function renderPractice() {
    var s = svc.getSettings();
    var partSel = h("div.ln-seg", { role: "group", "aria-label": "Chọn phần" });
    var topicSel = h("select.ln-select", { "aria-label": "Chủ đề" });
    var custom = h("input.ln-input", { type: "text", placeholder: "…hoặc gõ câu hỏi của bạn rồi bấm Dùng câu này", "aria-label": "Câu hỏi tự nhập" });
    var area = h("div");
    function fillTopics() {
      put(clear(topicSel), h("option", { value: "-1", text: "Chủ đề ngẫu nhiên" }));
      var listT = practice.part === 1 ? LN.bank.PART1 : LN.bank.CARDS;
      listT.forEach(function (t, i) { put(topicSel, h("option", { value: String(i), text: t.vi + " — " + t.topic })); });
      topicSel.value = String(practice.topic);
      if (topicSel.value !== String(practice.topic)) { practice.topic = -1; topicSel.value = "-1"; }
    }
    [1, 2, 3].forEach(function (p) {
      var b = h("button.ln-seg-btn" + (p === practice.part ? ".ln-on" : ""), { type: "button" }, "Part " + p);
      b.addEventListener("click", function () {
        practice.part = p;
        practice.topic = -1;
        partSel.querySelectorAll("button").forEach(function (x) { x.classList.remove("ln-on"); });
        b.classList.add("ln-on");
        fillTopics();
        newQuestion("bank");
      });
      put(partSel, b);
    });
    fillTopics();
    topicSel.addEventListener("change", function () { practice.topic = Number(topicSel.value); newQuestion("bank"); });
    var aiBtn = h("button.ln-btn", { type: "button", title: "AI viết câu hỏi mới theo chủ đề đang chọn" }, "✨ Câu hỏi mới bằng AI");
    aiBtn.addEventListener("click", function () { newQuestion("ai"); });
    put(view, 
      head("Luyện từng câu", "Trả lời một câu, xem lỗi và câu mẫu ngay, rồi trả lời lại để so điểm."),
      demoBanner(),
      h("div.ln-card.ln-controls", null,
        h("div.ln-row.ln-wrap", null, partSel, topicSel, h("button.ln-btn", { type: "button", onclick: function () { newQuestion("bank"); } }, "🔀 Câu khác"), aiBtn),
        h("div.ln-row", null, custom, h("button.ln-btn", { type: "button", onclick: function () {
          var q = custom.value.trim();
          if (!q) return custom.focus();
          showQuestion({ part: practice.part, question: q, topic: "" });
        } }, "Dùng câu này"))),
      area
    );

    async function newQuestion(source) {
      leave();
      put(clear(area), h("div.ln-thinking", null, h("span.ln-spin"), "Đang lấy câu hỏi…"));
      var q;
      if (source === "ai" && !isDemo()) {
        var listT = practice.part === 1 ? LN.bank.PART1 : LN.bank.CARDS;
        var topicName = practice.topic >= 0 && listT[practice.topic] ? listT[practice.topic].topic : "";
        try {
          q = await ai.question({ part: practice.part, topic: topicName, avoid: practice.asked, target: s.targetBand });
        } catch (err) {
          toast(errMsg(err), "error");
        }
      }
      if (!q) q = LN.bank.bankQuestion(practice.part, practice.topic, practice.asked);
      showQuestion(q);
    }

    function showQuestion(q) {
      leave();
      practice.asked.push(q.question);
      if (practice.asked.length > 30) practice.asked.shift();
      var session = { id: LN.uid(), mode: "practice", title: "Luyện Part " + q.part + " · " + q.question.slice(0, 60), started: Date.now(), turns: [], demo: isDemo(), target: s.targetBand };
      sessions[session.id] = session;
      clear(area);
      var bullets = q.bullets && q.bullets.length ? h("div.ln-cue", null, h("div.ln-small.ln-muted", { text: "You should say:" }), h("ul", null, q.bullets.map(function (b) { return h("li", { text: b }); }))) : null;
      var qText = q.question;
      put(area, h("div.ln-examiner", null, h("div.ln-avatar", { text: "🧑‍🏫", "aria-hidden": "true" }), h("div.ln-ex-body", null,
        h("div.ln-row", null, h("b", { text: "Part " + q.part + (q.topic ? " · " + q.topic : "") }), h("span.ln-spacer"), speakBtn(qText + (q.bullets ? ". You should say: " + q.bullets.join(", ") : ""), "🔊 Nghe")),
        h("p.ln-q", { text: qText }), bullets)));
      var attemptsBox = h("div.ln-attempts");
      var recArea = h("div");
      put(area, recArea, attemptsBox);
      say(qText).then(function () {
        if (q.part === 2) prep(); else ask();
      });

      function prep() {
        var left = 60;
        var timerEl = h("div.ln-prep-time", { text: "1:00" });
        var notes = h("textarea.ln-input.ln-notes", { rows: 4, placeholder: "Ghi chú nhanh…", "aria-label": "Ghi chú" });
        var goNow = h("button.ln-btn.ln-primary", { type: "button" }, "Bắt đầu nói");
        var box = h("div.ln-prep", null, h("div", null, h("div.ln-small.ln-muted", { text: "Chuẩn bị" }), timerEl), notes, goNow);
        put(clear(recArea), box);
        var t = setInterval(function () {
          left--;
          timerEl.textContent = LN.fmtTime(left);
          if (left <= 0) go();
        }, 1000);
        cleanup.push(function () { clearInterval(t); });
        goNow.addEventListener("click", go);
        function go() {
          clearInterval(t);
          ask(notes.value);
        }
      }

      function ask(notesText) {
        var n = session.turns.length + 1;
        var w = recorderWidget({ maxSec: q.part === 2 ? 120 : 90, minHint: q.part === 2 ? "Nói 1–2 phút" : "", autoStart: s.autoRecord && n === 1, onDone: function (res) { handle(res, n); } });
        put(clear(recArea), h("div.ln-small.ln-muted", { text: "Lần trả lời " + n }), notesText ? h("div.ln-notes-view", { text: "Ghi chú: " + notesText }) : null, w.el);
      }

      async function handle(res, n) {
        var turn = { part: q.part, question: qText, attempt: n };
        if (res.skipped) return;
        if (res.typed) { turn.answer = res.typed; turn.typed = true; } else turn.rec = res.rec;
        session.turns.push(turn);
        var body = h("div.ln-attempt-body", null, h("div.ln-thinking", null, h("span.ln-spin"), turn.typed ? "Đang nhận xét…" : "Đang chuyển giọng nói thành chữ…"));
        var box = h("div.ln-attempt", null, h("h3", { text: "Lần " + n }), body);
        attemptsBox.prepend(box);
        clear(recArea);
        try {
          if (!turn.typed) await transcribeInto(turn, n - 1);
          if (!turn.answer) throw new Error("Không nghe thấy gì trong bản ghi. Kiểm tra micro rồi thử lại.");
          var w = waitBox("Đang nhận xét…");
          put(clear(body), ipaFill(h("p.ln-ans"), turn.answer), metricChips(turn.metrics, turn.typed), audioEl(turn.rec), w.el);
          try { turn.feedback = await ai.feedback(turn, w.opt); } finally { w.done(); }
          w.el.remove();
          var prev = session.turns[session.turns.length - 2];
          if (prev && prev.feedback && prev.feedback.band.overall && turn.feedback.band.overall) {
            var diff = turn.feedback.band.overall - prev.feedback.band.overall;
            put(body, h("p.ln-diff" + (diff > 0 ? ".ln-up" : ""), { text: diff > 0 ? "▲ Tăng " + diff.toFixed(1) + " band so với lần trước" : diff < 0 ? "▼ Giảm " + (-diff).toFixed(1) + " band so với lần trước" : "= Bằng lần trước" }));
          }
          put(body, feedbackCard(turn.feedback));
          session.bestBand = Math.max.apply(null, session.turns.map(function (t) { return (t.feedback && t.feedback.band.overall) || 0; }));
          svc.saveSession(session);
        } catch (err) {
          var e = h("p.ln-error", { text: "⚠ " + errMsg(err) });
          put(clear(body), turn.answer ? ipaFill(h("p.ln-ans"), turn.answer) : null, e);
          if (turn.answer) {
            put(body, h("button.ln-btn.ln-small", { type: "button", onclick: function () {
              session.turns.pop();
              attemptsBox.removeChild(box);
              handle(res, n);
            } }, "Thử lại"));
          }
        }
        put(recArea, h("div.ln-row.ln-center.ln-gap", null,
          h("button.ln-btn.ln-primary", { type: "button", onclick: function () { ask(); } }, "🎙 Trả lời lại"),
          h("button.ln-btn", { type: "button", onclick: function () { newQuestion("bank"); } }, "Câu khác")));
      }
    }

    newQuestion("bank");
  }


  // ================================================================== shadowing
  var shadowPending = null; // { title, sentences } handed over from a feedback card

  function shadowText(title, text) {
    var list = LN.splitSentences(text);
    if (!list.length) return;
    shadowPending = { title: title, sentences: list };
    if (location.hash === "#noi-theo") route();
    else location.hash = "#noi-theo";
  }

  /** Model answers saved in history (from detailed feedback), newest first. */
  function savedModels() {
    var out = [];
    svc.getHistory().forEach(function (s) {
      (s.turns || []).forEach(function (t) {
        if (t.feedback && t.feedback.improved && out.length < 20) out.push({ title: t.question.slice(0, 70), text: t.feedback.improved });
      });
    });
    return out;
  }

  /** Spinner with elapsed seconds, the model being asked and a Stop button. */
  function waitBox(label) {
    var ctrl = new AbortController();
    var secs = h("span.ln-muted.ln-small", { text: "" });
    var model = h("span.ln-muted.ln-small", { text: "" });
    var t0 = Date.now();
    var timer = setInterval(function () {
      if (!el.isConnected && Date.now() - t0 > 2000) { clearInterval(timer); return; }
      secs.textContent = Math.round((Date.now() - t0) / 1000) + " giây";
    }, 1000);
    var el = h("div.ln-thinking.ln-wait", null, h("span.ln-spin"), h("span", { text: label }), secs, model,
      h("button.ln-btn.ln-small", { type: "button", onclick: function () { ctrl.abort(); } }, "Dừng"));
    return {
      el: el,
      opt: { signal: ctrl.signal, onStatus: function (t) { model.textContent = "· " + t; } },
      done: function () { clearInterval(timer); }
    };
  }

  /** Show text in el, then IPA under each word (ruby) once it is known. Returns el. */
  function ipaFill(el, text) {
    el.textContent = text;
    if (!text || !svc.getSettings().showIpa) return el;
    var parts = String(text).split(/(\s+)/);
    var keys = parts.map(function (p) { return /\S/.test(p) ? LN.ipaKey(p) : ""; });
    var want = keys.filter(Boolean);
    if (!want.length) return el;
    var stamp = String(Math.random());
    el.setAttribute("data-ipa", stamp);
    var got = isDemo() ? Promise.resolve(LN.demo.ipa(want)) : svc.ipa(want);
    got.then(function (map) {
      if (el.getAttribute("data-ipa") !== stamp || !Object.keys(map).length) return;
      clear(el);
      el.classList.add("ln-ipa");
      parts.forEach(function (p, i) {
        if (!p) return;
        if (!keys[i]) { el.appendChild(document.createTextNode(p)); return; }
        el.appendChild(h("ruby", null, p, h("rt", { text: map[keys[i]] || "\u00a0" })));
      });
    }, function () {});
    return el;
  }

  function shadowMean(a, b) {
    var v = [a, b].filter(function (x) { return x > 0; });
    return v.length ? Math.round(v.reduce(function (x, y) { return x + y; }, 0) / v.length * 2) / 2 : 0;
  }

  function shadowFbView(fb) {
    var rows = [["Trọng âm", fb.stressVi], ["Nối âm", fb.linkingVi], ["Ngữ điệu, nhịp", fb.intonationVi]].filter(function (x) { return x[1]; });
    return h("div.ln-card.ln-shadow-fb", null,
      h("h3", { text: "Nhận xét câu này" }),
      fb.band && (fb.band.p || fb.band.fc) ? h("div.ln-row.ln-wrap", null, h("span", { text: "Câu này ≈ " }), fb.band.p ? bandChip(fb.band.p, "Phát âm") : null, fb.band.fc ? bandChip(fb.band.fc, "Trôi chảy") : null) : null,
      fb.band && (fb.band.p || fb.band.fc) ? levelBox(shadowMean(fb.band.p, fb.band.fc), svc.getSettings().targetBand, { compact: true, noHead: true }) : null,
      fb.summaryVi ? h("p", { text: fb.summaryVi }) : null,
      fb.sounds.length ? h("ul.ln-sounds", null, fb.sounds.map(function (x) {
        return h("li", null, h("b.ln-en", { text: x.word }), x.ipa ? h("span.ln-muted", { text: " " + x.ipa }) : null, x.issueVi ? h("div", { text: x.issueVi }) : null, x.fixVi ? h("div.ln-small", null, h("b", { text: "Sửa: " }), x.fixVi) : null);
      })) : null,
      rows.map(function (x) { return h("p", null, h("b", { text: x[0] + ": " }), x[1]); }),
      fb.tipVi ? h("p.ln-note", null, h("b", { text: "Lần nói lại: " }), fb.tipVi) : null,
      h("p.ln-small.ln-muted", { text: (fb.heard ? "AI đã nghe bản ghi của bạn." : fb.by === "demo" ? "Nhận xét minh hoạ, không phải đánh giá giọng của bạn." : "AI chỉ đọc chữ máy nghe được, nên đây là ước lượng.") + (fb.by && fb.by !== "demo" ? " (" + fb.by + ")" : "") }));
  }

  function shadowReportView(r) {
    return h("div.ln-card.ln-shadow-report", null,
      h("h3", { text: "Band ước lượng từ bài nói theo" }),
      h("div.ln-row.ln-wrap.ln-center", null,
        h("div.ln-crit-mini", null, h("small", { text: "Phát âm" }), bandChip(r.p.band)),
        h("div.ln-crit-mini", null, h("small", { text: "Trôi chảy (nhịp, ngắt hơi)" }), bandChip(r.fc.band))),
      levelBox(shadowMean(r.p.band, r.fc.band), svc.getSettings().targetBand, { label: "Phát âm và nhịp nói ở", nextVi: r.nextBandVi }),
      r.summaryVi ? h("p.ln-summary", { text: r.summaryVi }) : null,
      r.p.commentVi ? h("p", null, h("b", { text: "Phát âm (" + LN.bandText(r.p.band) + "): " }), r.p.commentVi) : null,
      r.fc.commentVi ? h("p", null, h("b", { text: "Trôi chảy (" + LN.bandText(r.fc.band) + "): " }), r.fc.commentVi) : null,
      r.priorities.length ? h("div", null, h("h4", { text: "Nên luyện tiếp" }), h("ol.ln-prio", null, r.priorities.map(function (p) { return h("li", null, h("b", { text: p.titleVi }), p.howVi ? h("div", { text: p.howVi }) : null, p.example ? h("div.ln-en.ln-small", { text: p.example }) : null); }))) : null,
      h("p.ln-small.ln-muted", { text: "Nói theo mẫu dễ hơn tự nói, nên band khi thi thật có thể thấp hơn. " + (r.heard ? "AI đã nghe bản ghi của bạn." : r.by === "demo" ? "Điểm minh hoạ, không phải đánh giá giọng của bạn." : "AI chỉ đọc chữ máy nghe được, nên điểm phát âm là ước lượng.") + (r.by && r.by !== "demo" ? " (" + r.by + ")" : "") }));
  }

  function renderShadow() {
    var s = svc.getSettings();
    var sets = LN.bank.SHADOW;
    var saved = savedModels();
    var picker = h("select.ln-select", { "aria-label": "Đoạn mẫu" },
      h("optgroup", { label: "Đoạn có sẵn" }, sets.map(function (x, i) { return h("option", { value: "b" + i, text: x.vi + " — " + x.title }); })),
      saved.length ? h("optgroup", { label: "Câu trả lời gợi ý đã lưu" }, saved.map(function (x, i) { return h("option", { value: "s" + i, text: x.title }); })) : null);
    var paste = h("textarea.ln-input", { rows: 3, placeholder: "Dán một đoạn tiếng Anh (bài mẫu, đoạn hội thoại, lời thoại phim…). App tự tách thành từng câu.", "aria-label": "Đoạn tiếng Anh tự dán" });
    var topic = h("input.ln-input", { type: "text", placeholder: "Chủ đề, ví dụ: my favourite place to relax", "aria-label": "Chủ đề cho AI" });
    var aiBtn = h("button.ln-btn", { type: "button" }, "✨ AI viết đoạn mẫu");
    var area = h("div");
    picker.addEventListener("change", function () { start(fromPicker()); });
    aiBtn.addEventListener("click", async function () {
      if (isDemo()) { toast("Cần key Gemini hoặc Groq để AI viết đoạn mẫu. Đang dùng đoạn có sẵn."); return start(fromPicker()); }
      aiBtn.disabled = true;
      aiBtn.textContent = "Đang viết…";
      try {
        var r = await svc.chatJson("fast", LN.SYS_EXAMINER, LN.shadowPrompt({ topic: topic.value.trim(), target: s.targetBand, count: 6 }), { maxTokens: 1500 });
        var set = LN.normalizeShadow(r.obj);
        if (!set) throw new Error("AI trả lời không đúng mẫu. Thử lại.");
        start(set);
      } catch (err) {
        toast(errMsg(err), "error");
      } finally {
        aiBtn.disabled = false;
        aiBtn.textContent = "✨ AI viết đoạn mẫu";
      }
    });
    function fromPicker() {
      var v = picker.value;
      if (v[0] === "s") { var x = saved[Number(v.slice(1))]; return { title: x.title, sentences: LN.splitSentences(x.text) }; }
      return sets[Number(v.slice(1))];
    }
    put(view,
      head("Shadowing (nói theo)", "Nghe một câu, nói lại ngay với cùng nhịp và ngữ điệu. Lặp lại tới khi khớp trên 90%, rồi sang câu tiếp."),
      demoBanner(),
      h("div.ln-card.ln-controls", null,
        h("div.ln-row.ln-wrap", null, picker),
        h("details", null, h("summary.ln-small", { text: "Dán đoạn của bạn hoặc nhờ AI viết đoạn mẫu" }),
          paste, h("div.ln-row.ln-end", null, h("button.ln-btn", { type: "button", onclick: function () {
            var list = LN.splitSentences(paste.value);
            if (!list.length) return paste.focus();
            start({ title: "Đoạn của bạn", sentences: list });
          } }, "Dùng đoạn này")),
          h("div.ln-row", null, topic, aiBtn))),
      area);

    if (shadowPending) { var p = shadowPending; shadowPending = null; start(p); }
    else start(fromPicker());

    function start(set) {
      leave();
      clear(area);
      var session = { id: LN.uid(), mode: "shadow", title: "Nói theo · " + set.title, started: Date.now(), turns: [], demo: isDemo(), shadowAvg: 0 };
      sessions[session.id] = session;
      var best = set.sentences.map(function () { return null; });
      var modelSec = set.sentences.map(function () { return 0; });
      var attempts = set.sentences.map(function () { return 0; });
      var items = set.sentences.map(function () { return null; });
      var idx = 0;
      var hideText = false, overlap = false;
      var dots = h("div.ln-dots");
      var card = h("div");
      put(area,
        set.focusVi ? h("p.ln-note", null, h("b", { text: "Chú ý: " }), set.focusVi) : null,
        h("div.ln-row.ln-wrap", null, h("b", { text: set.title }), h("span.ln-spacer"), dots),
        card);

      function drawDots() {
        clear(dots);
        set.sentences.forEach(function (_, i) {
          var sc = best[i];
          var cls = i === idx ? ".ln-dot-on" : sc == null ? "" : sc >= 90 ? ".ln-dot-good" : sc >= 70 ? ".ln-dot-mid" : ".ln-dot-low";
          put(dots, h("button.ln-dot" + cls, { type: "button", title: "Câu " + (i + 1) + (sc != null ? " · " + sc + "%" : ""), "aria-label": "Câu " + (i + 1), onclick: function () { idx = i; show(); } }, String(i + 1)));
        });
      }

      async function playModel(slow) {
        var t0 = Date.now();
        await say(set.sentences[idx], { slow: slow });
        var sec = (Date.now() - t0) / 1000;
        if (!slow && sec > 0.6) modelSec[idx] = sec;
      }

      function show() {
        leave();
        drawDots();
        clear(card);
        var ref = set.sentences[idx];
        var textEl = ipaFill(h("p.ln-shadow-text" + (hideText ? ".ln-blur" : "")), ref);
        var hideBox = h("input", { type: "checkbox" });
        hideBox.checked = hideText;
        hideBox.addEventListener("change", function () { hideText = hideBox.checked; textEl.classList.toggle("ln-blur", hideText); });
        var overlapBox = h("input", { type: "checkbox" });
        overlapBox.checked = overlap;
        overlapBox.addEventListener("change", function () { overlap = overlapBox.checked; });
        var result = h("div");
        var recArea = h("div");
        put(card,
          h("div.ln-shadow-card", null,
            h("div.ln-small.ln-muted", { text: "Câu " + (idx + 1) + " / " + set.sentences.length }),
            textEl,
            h("div.ln-row.ln-wrap", null,
              h("button.ln-btn.ln-primary", { type: "button", onclick: function () { playModel(false); } }, "🔊 Nghe"),
              h("button.ln-btn", { type: "button", onclick: function () { playModel(true); } }, "🐢 Nghe chậm"),
              h("span.ln-spacer"),
              h("label.ln-check.ln-small", null, hideBox, h("span", { text: "Ẩn chữ" })),
              h("label.ln-check.ln-small", { title: "Mẫu phát trong lúc bạn nói. Dùng tai nghe để micro không thu tiếng loa." }, overlapBox, h("span", { text: "Nói cùng lúc với mẫu (cần tai nghe)" })))),
          recArea, result);
        newRecorder();
        playModel(false);

        function newRecorder() {
          var w = recorderWidget({ maxSec: 40, noType: true, onStart: function () { if (overlap) say(ref); }, onDone: function (res) { if (res.rec) check(res.rec); } });
          clear(recArea);
          put(recArea, w.el);
        }

        async function check(rec) {
          clear(result);
          put(result, h("div.ln-thinking", null, h("span.ln-spin"), "Đang nghe bạn nói…"));
          attempts[idx]++;
          var said = "", spoken = (rec.durationMs || 0) / 1000;
          try {
            if (isDemo()) {
              await new Promise(function (r) { setTimeout(r, 500); });
              said = LN.demo.shadowTranscribe(ref, attempts[idx]);
              spoken = Math.max(1, ref.split(/\s+/).length / 2.4 + 0.4);
            } else {
              var tr = await svc.transcribe(rec);
              said = tr.text;
              if (tr.words && tr.words.length) spoken = Math.max(0.5, tr.words[tr.words.length - 1].end - tr.words[0].start);
            }
          } catch (err) {
            clear(result);
            put(result, h("p.ln-error", { text: "⚠ " + errMsg(err) }));
            newRecorder();
            return;
          }
          var a = LN.alignWords(ref, said);
          best[idx] = Math.max(best[idx] || 0, a.score);
          var target = modelSec[idx] || ref.split(/\s+/).length / 2.6;
          var item = { ref: ref, said: said, score: a.score, spoken: spoken, modelSec: target, measured: !!modelSec[idx], align: a, rec: rec };
          if (!items[idx] || a.score >= items[idx].score) items[idx] = item;
          var fbBox = h("div");
          var fbBtn = h("button.ln-btn", { type: "button" }, "🔍 Nhận xét");
          fbBtn.addEventListener("click", async function () {
            fbBtn.disabled = true;
            clear(fbBox);
            var w = waitBox("AI đang nghe và nhận xét…");
            put(fbBox, w.el);
            try {
              var fb = await ai.shadowFeedback(item, w.opt);
              clear(fbBox);
              put(fbBox, shadowFbView(fb));
              fbBtn.textContent = "🔍 Nhận xét lại";
            } catch (err) {
              clear(fbBox);
              put(fbBox, h("p.ln-error", { text: "⚠ " + errMsg(err) }));
            } finally {
              w.done();
              fbBtn.disabled = false;
            }
          });
          var ratio = spoken / target;
          var pace = ratio > 1.35 ? "chậm hơn mẫu khá nhiều, thử nói liền mạch hơn" : ratio > 1.15 ? "hơi chậm hơn mẫu" : ratio < 0.8 ? "nhanh hơn mẫu, chú ý đừng nuốt âm" : "nhịp gần giống mẫu 👍";
          var turn = { part: 0, question: ref, answer: said, score: a.score, rec: rec };
          session.turns.push(turn);
          var scores = best.filter(function (x) { return x != null; });
          session.shadowAvg = Math.round(scores.reduce(function (x, y) { return x + y; }, 0) / scores.length);
          svc.saveSession(session);
          clear(result);
          var cls = a.score >= 90 ? ".ln-b-good" : a.score >= 70 ? ".ln-b-mid" : ".ln-b-low";
          put(result, h("div.ln-attempt", null,
            h("div.ln-row.ln-wrap", null, h("span.ln-band.ln-shadow-score" + cls, { text: a.score + "%" }), h("span", { text: a.score >= 90 ? "Rất khớp!" : a.score >= 70 ? "Khá khớp, nghe lại chỗ tô màu rồi nói lại." : "Nghe chậm vài lần rồi nói lại nhé." }), h("span.ln-spacer"), h("span.ln-muted.ln-small", { text: "Lần " + attempts[idx] })),
            h("p.ln-shadow-diff", null, a.items.map(function (x) {
              if (x.op === "ok") return [h("span.ln-w-ok", { text: x.ref }), " "];
              if (x.op === "near") return [h("span.ln-w-near", { title: "Bạn nói: " + x.said, text: x.ref }), " "];
              if (x.op === "sub") return [h("span.ln-w-bad", { title: "Bạn nói: " + x.said, text: x.ref }), h("sub.ln-w-said", { text: x.said }), " "];
              if (x.op === "miss") return [h("span.ln-w-miss", { title: "Bạn bỏ sót", text: x.ref }), " "];
              return [h("span.ln-w-extra", { title: "Từ thừa", text: "+" + x.said }), " "];
            })),
            h("div.ln-small.ln-legend", null, h("span.ln-w-ok", { text: "đúng" }), " ", h("span.ln-w-near", { text: "gần đúng" }), " ", h("span.ln-w-bad", { text: "sai" }), " ", h("span.ln-w-miss", { text: "bỏ sót" }), " ", h("span.ln-w-extra", { text: "+thừa" })),
            h("p.ln-small", null, h("b", { text: "Bạn nói: " }), said ? ipaFill(h("span"), said) : "(không nghe thấy gì)"),
            h("div.ln-chips", null, h("span.ln-chip", { text: "Bạn " + spoken.toFixed(1) + "s · mẫu " + (modelSec[idx] ? "" : "≈") + target.toFixed(1) + "s" }), h("span.ln-chip", { text: pace })),
            audioEl(rec),
            h("div.ln-row.ln-wrap", null,
              h("button.ln-btn", { type: "button", onclick: function () { playModel(false); } }, "🔊 Nghe mẫu"),
              h("button.ln-btn", { type: "button", onclick: function () { clear(result); newRecorder(); } }, "🎙 Nói lại"),
              fbBtn,
              h("span.ln-spacer"),
              idx < set.sentences.length - 1
                ? h("button.ln-btn.ln-primary", { type: "button", onclick: function () { idx++; show(); } }, "Câu tiếp ›")
                : h("button.ln-btn.ln-primary", { type: "button", onclick: finish }, "Xong đoạn này")),
            fbBox));
          drawDots();
        }
      }

      function finish() {
        leave();
        clear(card);
        var done = best.filter(function (x) { return x != null; }).length;
        put(card, h("div.ln-card.ln-center-text", null,
          h("h2", { text: "Xong đoạn \"" + set.title + "\"" }),
          h("div.ln-big-score", { text: (session.shadowAvg || 0) + "%" }),
          h("p.ln-muted", { text: "Khớp trung bình " + done + "/" + set.sentences.length + " câu đã nói. Câu dưới 90% nên luyện lại." }),
          h("div.ln-row.ln-center.ln-wrap", null,
            h("button.ln-btn", { type: "button", onclick: function () { idx = Math.max(0, best.findIndex(function (x) { return x == null || x < 90; })); show(); } }, "Luyện lại câu chưa tốt"),
            h("button.ln-btn.ln-primary", { type: "button", onclick: function () { say(set.sentences.join(" ")); } }, "🔊 Nghe cả đoạn"))),
          repBox);
        drawDots();
        if (done) grade();
      }

      var repBox = h("div");
      var graded = "";
      async function grade() {
        var got = items.filter(Boolean);
        var key = got.map(function (x) { return x.score + ":" + x.said; }).join("|");
        clear(repBox);
        if (key === graded && session.shadowReport) { put(repBox, shadowReportView(session.shadowReport)); return; }
        var w = waitBox("AI đang chấm band Phát âm và Trôi chảy…");
        put(repBox, w.el);
        try {
          var rep = await ai.shadowReport(set.title, got, w.opt);
          w.done();
          graded = key;
          session.shadowReport = rep;
          svc.saveSession(session);
          clear(repBox);
          put(repBox, shadowReportView(rep));
        } catch (err) {
          w.done();
          clear(repBox);
          put(repBox, h("p.ln-error", { text: "⚠ Chưa chấm được band: " + errMsg(err) }), h("button.ln-btn", { type: "button", onclick: grade }, "Thử lại"));
        }
      }

      show();
    }
  }

  // ================================================================== conversation
  function renderChatStart() {
    var topic = h("input.ln-input", { type: "text", placeholder: "Hoặc gõ chủ đề bạn muốn nói…", "aria-label": "Chủ đề" });
    var chips = h("div.ln-topic-chips", null, LN.bank.CHAT_TOPICS.map(function (t) {
      return h("button.ln-chip-btn", { type: "button", onclick: function () { topic.value = t; } }, t);
    }));
    put(view, 
      head("Trò chuyện tự do", "AI nói ngắn rồi hỏi bạn; sau mỗi lượt có một sửa lỗi nhanh. Bấm Kết thúc để nhận điểm và nhận xét."),
      demoBanner(),
      h("div.ln-card", null, h("h3", { text: "Chọn chủ đề" }), chips, topic,
        h("div.ln-row.ln-end", null, h("button.ln-btn.ln-primary.ln-big", { type: "button", onclick: function () { runChat(topic.value.trim()); } }, "Bắt đầu trò chuyện")))
    );
  }

  function runChat(topic) {
    leave();
    clear(view);
    var s = svc.getSettings();
    var session = { id: LN.uid(), mode: "chat", title: "Trò chuyện · " + (topic || "chủ đề tự do"), started: Date.now(), turns: [], demo: isDemo(), target: s.targetBand, topic: topic };
    sessions[session.id] = session;
    var history = [];
    var msgs = h("div.ln-chat");
    var recArea = h("div.ln-chat-rec");
    var endBtn = h("button.ln-btn.ln-small", { type: "button" }, "Kết thúc & chấm điểm");
    var ended = false;
    endBtn.addEventListener("click", function () {
      if (!session.turns.some(function (t) { return t.answer; })) {
        toast("Bạn chưa nói câu nào.", "error");
        return;
      }
      ended = true;
      leave();
      svc.closeMic();
      gradeSession(session);
    });
    put(view, h("div.ln-test-head", null, h("b", { text: "💬 " + (topic || "Trò chuyện tự do") }), h("span.ln-spacer"), endBtn), demoBanner(), msgs, recArea);
    var aiTurns = 0;

    function bubble(role, text, extra) {
      var b = h("div.ln-msg.ln-msg-" + role, null, h("div.ln-msg-text", null, text), extra || null);
      put(msgs, b);
      b.scrollIntoView({ block: "end", behavior: "smooth" });
      return b;
    }

    async function aiTurn() {
      var wait = bubble("ai", h("span.ln-thinking", null, h("span.ln-spin"), "…"));
      try {
        var r = await ai.chat({ topic: topic, history: history, target: s.targetBand }, aiTurns++);
        if (ended) return;
        wait.remove();
        var last = msgs.querySelector(".ln-msg-me:last-of-type");
        if (r.fix && last) put(last, h("div.ln-fix", null, h("s.ln-wrong", { text: r.fix.wrong }), " → ", h("b.ln-right", { text: r.fix.right }), r.fix.noteVi ? h("div.ln-small.ln-muted", { text: r.fix.noteVi }) : null));
        if (r.tipVi && last) put(last, h("div.ln-tip", { text: "💡 " + r.tipVi }));
        var lastTurn = session.turns[session.turns.length - 1];
        if (lastTurn) lastTurn.fix = r.fix;
        history.push({ role: "ai", text: r.reply });
        bubble("ai", r.reply, h("div.ln-msg-tools", null, speakBtn(r.reply)));
        await say(r.reply);
        if (!ended) me();
      } catch (err) {
        wait.remove();
        bubble("ai", h("span.ln-error", { text: "⚠ " + errMsg(err) }), h("button.ln-btn.ln-small", { type: "button", onclick: function () { this.parentNode.remove(); aiTurn(); } }, "Thử lại"));
      }
    }

    function me() {
      var question = history.length ? history[history.length - 1].text : "";
      var w = recorderWidget({ maxSec: 120, autoStart: s.autoRecord, allowSkip: false, onDone: async function (res) {
        clear(recArea);
        var turn = { part: 0, question: question };
        var b = bubble("me", h("span.ln-thinking", null, h("span.ln-spin"), "Đang nghe…"));
        if (res.typed) { turn.answer = res.typed; turn.typed = true; } else {
          turn.rec = res.rec;
          try {
            await transcribeInto(turn, session.turns.length);
          } catch (err) {
            put(clear(b.firstChild), h("span.ln-error", { text: "⚠ " + errMsg(err) }));
            me();
            return;
          }
        }
        if (!turn.answer) {
          put(clear(b.firstChild), h("span.ln-muted", { text: "(không nghe thấy gì, nói lại nhé)" }));
          me();
          return;
        }
        session.turns.push(turn);
        put(clear(b.firstChild), ipaFill(h("span"), turn.answer));
        put(b, h("div.ln-msg-tools", null, metricChips(turn.metrics, turn.typed), audioEl(turn.rec)));
        history.push({ role: "me", text: turn.answer });
        aiTurn();
      } });
      put(clear(recArea), w.el);
    }

    aiTurn();
  }

  // ================================================================== router
  function route() {
    leave();
    clear(view);
    var hash = location.hash || "#";
    document.querySelectorAll(".ln-nav a").forEach(function (a) { a.classList.toggle("ln-active", a.getAttribute("href") === hash || (hash === "#" && a.getAttribute("href") === "#")); });
    if (hash === "#thi-thu") renderTestStart();
    else if (hash === "#luyen-cau") renderPractice();
    else if (hash === "#tro-chuyen") renderChatStart();
    else if (hash === "#noi-theo") renderShadow();
    else if (hash === "#lich-su") renderHistory();
    else if (hash.indexOf("#ket-qua-") === 0) renderResult(hash.slice(9));
    else renderHome();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  document.getElementById("nav-settings").addEventListener("click", function () { LN.settingsPanel.open(); });
  svc.onSettings(function () {
    var h0 = location.hash || "#";
    if (h0 === "#" || h0 === "") route();
  });
  if (root.speechSynthesis) speechSynthesis.getVoices();
  route();
  LN.app = { route: route, ai: ai };
})(window);
