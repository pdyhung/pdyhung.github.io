/* LuyenNoi — settings drawer: API keys, examiner, voices, test options. Keys stay in this browser only. */
(function (root) {
  "use strict";
  var LN = root.LN, svc = LN.svc, ui = LN.ui, h = ui.h, clear = ui.clear, toast = ui.toast;
  var back = null;

  function close() {
    if (!back) return;
    back.remove();
    back = null;
    document.removeEventListener("keydown", onEsc);
  }
  function onEsc(e) { if (e.key === "Escape") close(); }

  function field(label, input, help) {
    return h("label.ln-field", null, h("span", { text: label }), input, help ? h("small.ln-muted", null, help) : null);
  }
  function check(label, checked, help) {
    var box = h("input", { type: "checkbox" });
    box.checked = !!checked;
    return { box: box, el: h("label.ln-check", null, box, h("span", null, label, help ? h("small.ln-muted", { text: " " + help }) : null)) };
  }
  function keyInput(value, placeholder) {
    var inp = h("input.ln-input", { type: "password", autocomplete: "off", spellcheck: "false", placeholder: placeholder, value: value || "" });
    var eye = h("button.ln-btn.ln-small", { type: "button", title: "Hiện/ẩn key", onclick: function () { inp.type = inp.type === "password" ? "text" : "password"; } }, "👁");
    return { input: inp, el: h("div.ln-row", null, inp, eye) };
  }
  function select(options, value) {
    var s = h("select.ln-select", null, options.map(function (o) { return h("option", { value: o[0], text: o[1] }); }));
    s.value = value;
    return s;
  }
  function link(href, text) {
    return h("a", { href: href, target: "_blank", rel: "noopener noreferrer" }, text);
  }

  function open() {
    if (back) return;
    var s = svc.getSettings();
    var gem = keyInput(s.geminiKey, "AIza…");
    var groq = keyInput(s.groqKey, "gsk_…");
    var sib = svc.siblingKeys();
    var importBtn = (sib.geminiKey && sib.geminiKey !== s.geminiKey) || (sib.groqKey && sib.groqKey !== s.groqKey)
      ? h("button.ln-btn.ln-small", { type: "button", onclick: function () {
          if (sib.geminiKey) gem.input.value = sib.geminiKey;
          if (sib.groqKey) groq.input.value = sib.groqKey;
          toast("Đã lấy key từ app Nghe song ngữ. Bấm Lưu để dùng.");
        } }, "Lấy key đã nhập ở app Nghe song ngữ")
      : null;
    var brain = select([["gemini", "Gemini (nghe được cả giọng nói, chấm phát âm sát hơn)"], ["groq", "Groq (rất nhanh, chỉ đọc chữ)"]], s.brain);
    var gFast = h("input.ln-input", { type: "text", value: s.geminiFast });
    var gScore = h("input.ln-input", { type: "text", value: s.geminiScore });
    var qFast = h("input.ln-input", { type: "text", value: s.groqFast });
    var qScore = h("input.ln-input", { type: "text", value: s.groqScore });
    var stt = select([["whisper-large-v3-turbo", "whisper-large-v3-turbo (nhanh, rẻ)"], ["whisper-large-v3", "whisper-large-v3 (chính xác hơn)"]], s.sttModel);
    var sendAudio = check("Gửi file ghi âm cho Gemini để chấm phát âm", s.sendAudio, "(chỉ khi giám khảo là Gemini)");
    var tts = select([["browser", "Giọng có sẵn của trình duyệt (miễn phí, không cần key)"], ["gemini", "Gemini TTS (tự nhiên hơn, dùng key Gemini)"], ["groq", "Groq Orpheus (dùng key Groq)"]], s.tts);
    var voices = svc.englishVoices();
    var bVoice = select([["", "Tự chọn (ưu tiên giọng Anh-Anh)"]].concat(voices.map(function (v) { return [v.name, v.name + " (" + v.lang + ")"]; })), s.browserVoice);
    var gVoice = select(LN.GEMINI_VOICES.map(function (v) { return [v, v]; }), s.geminiVoice);
    var qVoice = select(LN.GROQ_VOICES.map(function (v) { return [v, v]; }), s.groqVoice);
    var rate = h("input", { type: "range", min: "0.7", max: "1.2", step: "0.05", value: String(s.rate) });
    var rateOut = h("span.ln-muted", { text: "×" + s.rate });
    rate.addEventListener("input", function () { rateOut.textContent = "×" + rate.value; });
    var showQ = check("Hiện chữ câu hỏi", s.showQuestion, "(tắt để luyện nghe như phòng thi thật)");
    var showIpa = check("Hiện phiên âm IPA dưới từng từ", s.showIpa, "(transcript và câu mẫu; từ mới tra bằng AI rồi lưu lại trong trình duyệt)");
    var autoRec = check("Tự bật micro sau khi giám khảo hỏi xong", s.autoRecord);
    var target = select([5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5].map(function (b) { return [String(b), "Band " + LN.bandText(b)]; }), String(s.targetBand));
    var testOut = h("div.ln-small");

    function collect() {
      return {
        geminiKey: gem.input.value.trim(), groqKey: groq.input.value.trim(), brain: brain.value,
        geminiFast: gFast.value.trim(), geminiScore: gScore.value.trim(), groqFast: qFast.value.trim(), groqScore: qScore.value.trim(),
        sttModel: stt.value, sendAudio: sendAudio.box.checked, tts: tts.value, browserVoice: bVoice.value,
        rate: Number(rate.value), geminiVoice: gVoice.value, groqVoice: qVoice.value,
        showQuestion: showQ.box.checked, showIpa: showIpa.box.checked, autoRecord: autoRec.box.checked, targetBand: Number(target.value)
      };
    }

    var testBtn = h("button.ln-btn", { type: "button" }, "Kiểm tra key");
    testBtn.addEventListener("click", async function () {
      var c = LN.normalizeSettings(Object.assign({}, svc.getSettings(), collect()));
      if (!c.geminiKey && !c.groqKey) { testOut.textContent = "Chưa nhập key nào."; return; }
      testBtn.disabled = true;
      clear(testOut).append("Đang kiểm tra…");
      var r = await svc.testKeys(c);
      testBtn.disabled = false;
      clear(testOut);
      [["gemini", "Gemini"], ["groq", "Groq"]].forEach(function (p) {
        var x = r[p[0]];
        if (!x) return;
        testOut.append(h("div" + (x.ok ? ".ln-ok-text" : ".ln-error"), {
          text: x.ok ? "✓ " + p[1] + " dùng được (" + x.count + " model)" + (x.missing.length ? ". Không thấy model: " + x.missing.join(", ") + " — app sẽ tự thử model khác." : ".") : "✗ " + p[1] + ": " + x.error
        }));
      });
    });

    var voiceTest = h("button.ln-btn.ln-small", { type: "button", onclick: function () {
      var prev = svc.getSettings();
      svc.setSettings(collect());
      svc.speak("Hello! Let's talk about your hometown. Where did you grow up?", function (m) { toast(m, "error"); }).then(function () {
        svc.setSettings(prev);
      });
    } }, "🔊 Nghe thử");

    var clearHist = h("button.ln-btn.ln-small", { type: "button", onclick: function () {
      ui.confirmBox("Xoá toàn bộ lịch sử luyện nói?", "Điểm và chữ của mọi lần luyện trong trình duyệt này sẽ mất.", "Xoá hết").then(function (ok) {
        if (!ok) return;
        svc.getHistory().forEach(function (x) { svc.deleteSession(x.id); });
        toast("Đã xoá lịch sử.");
      });
    } }, "Xoá lịch sử");
    var forget = h("button.ln-btn.ln-small", { type: "button", onclick: function () {
      ui.confirmBox("Xoá key khỏi trình duyệt này?", "App sẽ về chế độ minh hoạ cho đến khi bạn nhập key lại.", "Xoá key").then(function (ok) {
        if (!ok) return;
        svc.setSettings({ geminiKey: "", groqKey: "" });
        gem.input.value = "";
        groq.input.value = "";
        toast("Đã xoá key.");
      });
    } }, "Xoá key");

    var save = h("button.ln-btn.ln-primary", { type: "button", onclick: function () {
      svc.setSettings(collect());
      toast("Đã lưu cài đặt.");
      close();
    } }, "Lưu");

    var panel = h("aside.ln-drawer", { role: "dialog", "aria-modal": "true", "aria-label": "Cài đặt" },
      h("div.ln-drawer-head", null, h("h2", { text: "⚙ Cài đặt" }), h("span.ln-spacer"), h("button.ln-x", { type: "button", "aria-label": "Đóng", onclick: close }, "×")),
      h("div.ln-drawer-body", null,
        h("section", null,
          h("h3", { text: "API key" }),
          h("p.ln-small.ln-muted", { text: "Key chỉ lưu trong trình duyệt này (localStorage) và chỉ gửi thẳng tới Google hoặc Groq khi bạn luyện. Không có máy chủ trung gian, không nằm trong mã nguồn." }),
          field("Gemini API key", gem.el, h("span", null, "Lấy miễn phí ở ", link("https://aistudio.google.com/apikey", "Google AI Studio"), ".")),
          field("Groq API key", groq.el, h("span", null, "Lấy miễn phí ở ", link("https://console.groq.com/keys", "GroqCloud"), ". Dùng để chuyển giọng nói thành chữ (Whisper); không có thì Gemini làm thay.")),
          importBtn,
          h("div.ln-row", null, testBtn, h("span.ln-spacer"), forget),
          testOut),
        h("section", null,
          h("h3", { text: "Giám khảo AI" }),
          field("Ai hỏi và chấm điểm", brain, "Nếu chỉ có một key, app dùng bên có key. Nếu bên chính lỗi, app thử bên còn lại."),
          sendAudio.el,
          field("Model nghe giọng (Groq)", stt),
          h("details", null, h("summary.ln-small", { text: "Đổi tên model (nâng cao)" }),
            field("Gemini: hỏi nhanh", gFast), field("Gemini: chấm điểm", gScore),
            field("Groq: hỏi nhanh", qFast), field("Groq: chấm điểm", qScore))),
        h("section", null,
          h("h3", { text: "Giọng đọc câu hỏi" }),
          field("Bộ đọc", tts),
          field("Giọng trình duyệt", bVoice),
          h("div.ln-grid2", null, field("Giọng Gemini", gVoice), field("Giọng Groq", qVoice)),
          field("Tốc độ đọc (giọng trình duyệt)", h("div.ln-row", null, rate, rateOut)),
          voiceTest),
        h("section", null,
          h("h3", { text: "Luyện tập" }),
          field("Band mục tiêu", target),
          showQ.el, showIpa.el, autoRec.el,
          h("div.ln-row", null, clearHist))),
      h("div.ln-drawer-foot", null, h("button.ln-btn", { type: "button", onclick: close }, "Huỷ"), save));

    back = h("div.ln-drawer-back", { onclick: function (e) { if (e.target === back) close(); } }, panel);
    document.body.append(back);
    document.addEventListener("keydown", onEsc);
    (s.geminiKey || s.groqKey ? brain : gem.input).focus();
  }

  LN.settingsPanel = { open: open, close: close };
})(window);
