/* LuyenNoi — browser side: settings & history (localStorage), Gemini / Groq calls, recorder, read-aloud.
 * Keys never leave the browser except to the provider they belong to. */
(function (root) {
  "use strict";
  var LN = root.LN;
  var GEMINI = "https://generativelanguage.googleapis.com/v1beta";
  var GROQ = "https://api.groq.com/openai/v1";
  var HISTORY_KEY = "ln.history";

  // ------------------------------------------------------------------ storage
  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (e) {
      return null;
    }
  }
  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }
  var listeners = [];
  function getSettings() {
    return LN.normalizeSettings(readJson(LN.SETTINGS_KEY));
  }
  function setSettings(patch) {
    var next = LN.normalizeSettings(Object.assign({}, getSettings(), patch));
    writeJson(LN.SETTINGS_KEY, next);
    listeners.forEach(function (f) { try { f(next); } catch (e) { /* ignore */ } });
    return next;
  }
  function onSettings(f) {
    listeners.push(f);
  }
  function siblingKeys() {
    try {
      return LN.keysFromNgheSongNgu(localStorage);
    } catch (e) {
      return { geminiKey: "", groqKey: "" };
    }
  }

  /** History keeps text only (no audio), newest first, at most 60 sessions. */
  function getHistory() {
    var h = readJson(HISTORY_KEY);
    return Array.isArray(h) ? h : [];
  }
  function saveSession(s) {
    var copy = JSON.parse(JSON.stringify(s, function (k, v) { return k === "blob" || k === "audioUrl" || k === "pending" ? undefined : v; }));
    var list = getHistory().filter(function (x) { return x.id !== copy.id; });
    list.unshift(copy);
    while (list.length > 60) list.pop();
    if (!writeJson(HISTORY_KEY, list)) {
      list.length = Math.min(list.length, 20);
      writeJson(HISTORY_KEY, list);
    }
  }
  function deleteSession(id) {
    writeJson(HISTORY_KEY, getHistory().filter(function (x) { return x.id !== id; }));
  }

  // ------------------------------------------------------------------ HTTP
  function httpError(who, status, body, model) {
    var e = new Error(LN.apiErrorMessage(who, status, body, model));
    e.status = status;
    e.body = body || "";
    return e;
  }

  async function send(who, url, init, timeoutMs, model, signal) {
    var ctrl = new AbortController();
    var onAbort = function () { ctrl.abort(); };
    if (signal) signal.addEventListener("abort", onAbort);
    var timer = setTimeout(function () { ctrl.abort("timeout"); }, timeoutMs || 60000);
    var res;
    try {
      res = await fetch(url, Object.assign({ credentials: "omit", referrerPolicy: "no-referrer", signal: ctrl.signal }, init));
    } catch (err) {
      if (signal && signal.aborted) {
        var a = new Error("Đã dừng.");
        a.status = -1;
        throw a;
      }
      var e = new Error(ctrl.signal.aborted ? who + " trả lời quá lâu. Thử lại hoặc chọn mô hình nhanh hơn trong ⚙ Cài đặt." : LN.apiErrorMessage(who, 0));
      e.status = 0;
      e.timedOut = ctrl.signal.aborted;
      throw e;
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener("abort", onAbort);
    }
    if (!res.ok) {
      var body = await res.text().catch(function () { return ""; });
      var err2 = httpError(who, res.status, body, model);
      err2.retryAfter = LN.retryAfterMs(res.headers.get("retry-after"), body);
      throw err2;
    }
    return res;
  }

  function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  // ------------------------------------------------------------------ chat (JSON answers)
  var FALLBACK = {
    gemini: ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.6-flash", "gemini-2.5-flash-lite"],
    groq: ["openai/gpt-oss-20b", "openai/gpt-oss-120b", "llama-3.3-70b-versatile"]
  };

  function geminiBody(system, prompt, audio, model, maxTokens, deep, noThinking) {
    var parts = [{ text: prompt }];
    (audio || []).forEach(function (a) {
      if (a.label) parts.push({ text: a.label });
      parts.push({ inlineData: { mimeType: a.mime, data: a.base64 } });
    });
    var gen = { temperature: deep ? 0.3 : 0.7, responseMimeType: "application/json", maxOutputTokens: maxTokens || 2048 };
    var think = noThinking ? null : LN.geminiThinking(model, deep);
    if (think) gen.thinkingConfig = think;
    return JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: parts }], generationConfig: gen });
  }

  async function geminiCall(s, model, system, prompt, opt) {
    var url = GEMINI + "/models/" + encodeURIComponent(model) + ":generateContent";
    var headers = { "Content-Type": "application/json", "x-goog-api-key": s.geminiKey };
    var res;
    try {
      res = await send("Gemini", url, { method: "POST", headers: headers, body: geminiBody(system, prompt, opt.audio, model, opt.maxTokens, opt.deep) }, opt.timeout, model, opt.signal);
    } catch (err) {
      if (err.status !== 400 || !/thinking/i.test(err.body)) throw err;
      res = await send("Gemini", url, { method: "POST", headers: headers, body: geminiBody(system, prompt, opt.audio, model, opt.maxTokens, opt.deep, true) }, opt.timeout, model, opt.signal);
    }
    var data = await res.json();
    var c = data && data.candidates && data.candidates[0];
    var text = ((c && c.content && c.content.parts) || []).filter(function (p) { return !p.thought; }).map(function (p) { return p.text || ""; }).join("");
    if (!text && data && data.promptFeedback && data.promptFeedback.blockReason) throw httpError("Gemini", 400, '"message": "blocked: ' + data.promptFeedback.blockReason + '"');
    return text;
  }

  async function groqCall(s, model, system, prompt, opt) {
    var body = {
      model: model,
      temperature: opt.deep ? 0.3 : 0.7,
      max_completion_tokens: opt.maxTokens || 2048,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: system }, { role: "user", content: prompt }]
    };
    if (/gpt-oss/i.test(model)) body.reasoning_effort = opt.deep ? "medium" : "low";
    var res = await send("Groq", GROQ + "/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + s.groqKey }, body: JSON.stringify(body) }, opt.timeout, model, opt.signal);
    var data = await res.json();
    var ch = data && data.choices && data.choices[0];
    return (ch && ch.message && ch.message.content) || "";
  }

  /**
   * One JSON answer. kind: "fast" (examiner turns, chat) | "score" (feedback, report).
   * opt.audio: [{mime, base64, label}] — only Gemini hears it. Returns { obj, provider, model, heardAudio }.
   * Falls back to other models, then to the other provider (text only) when one is overloaded / out of quota.
   */
  async function chatJson(kind, system, prompt, opt) {
    opt = opt || {};
    var s = getSettings();
    var first = LN.activeBrain(s);
    if (!first) throw Object.assign(new Error("Chưa có API key. Mở ⚙ Cài đặt để nhập key Gemini hoặc Groq (đều có gói miễn phí)."), { status: 401 });
    var deep = kind === "score";
    var order = [first];
    var other = first === "gemini" ? "groq" : "gemini";
    if (s[other + "Key"]) order.push(other);
    var lastErr = null;
    // whole-call budget, so a slow or overloaded provider never leaves the screen waiting for minutes
    var deadline = Date.now() + (opt.deadline || (deep ? 150000 : 60000));
    var perCall = opt.timeout || (deep ? 75000 : 35000);
    for (var p = 0; p < order.length; p++) {
      var prov = order[p];
      var chosen = prov === "gemini" ? (deep ? s.geminiScore : s.geminiFast) : deep ? s.groqScore : s.groqFast;
      var models = [chosen].concat(FALLBACK[prov].filter(function (m) { return m !== chosen; })).slice(0, 3);
      for (var i = 0; i < models.length; i++) {
        var useAudio = prov === "gemini" && opt.audio && opt.audio.length;
        var left = deadline - Date.now();
        if (left < 4000) {
          if (lastErr) throw lastErr;
          throw Object.assign(new Error("AI trả lời quá lâu. Thử lại sau ít phút."), { status: 0, timedOut: true });
        }
        if (opt.onStatus) opt.onStatus((prov === "gemini" ? "Gemini" : "Groq") + " · " + models[i] + (p || i ? " (thử lại)" : ""));
        try {
          var text = prov === "gemini"
            ? await geminiCall(s, models[i], system, prompt, Object.assign({}, opt, { deep: deep, audio: useAudio ? opt.audio : null, timeout: Math.min(perCall, left) }))
            : await groqCall(s, models[i], system, prompt + (opt.audio && opt.audio.length ? "\n(The audio could not be attached for this model: judge Pronunciation from the text evidence only and say so.)" : ""), Object.assign({}, opt, { deep: deep, timeout: Math.min(perCall, left) }));
          var obj = LN.extractJson(text);
          if (!obj) throw Object.assign(new Error((prov === "gemini" ? "Gemini" : "Groq") + " trả về nội dung không đọc được."), { status: 0 });
          return { obj: obj, provider: prov, model: models[i], heardAudio: !!useAudio };
        } catch (err) {
          if (err.status === -1) throw err;
          lastErr = err;
          // a webm/m4a clip refused: the caller may retry with WAV
          if (useAudio && err.status === 400 && /mime|audio|inline|format|unsupported/i.test(err.body)) {
            err.audioRefused = true;
            throw err;
          }
          if (err.status === 401 || err.status === 403) break; // bad key: try the other provider
          if (err.timedOut) break; // this provider is slow right now: go to the other one
          if (!(LN.isRetryable(err.status) || err.status === 404)) {
            if (err.status === 400 && i < models.length - 1) continue;
            break;
          }
        }
      }
    }
    throw lastErr;
  }

  // ------------------------------------------------------------------ speech to text
  /** Blob → ArrayBuffer (FileReader fallback for older Safari). */
  function blobBuffer(blob) {
    if (blob.arrayBuffer) return blob.arrayBuffer();
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(fr.result); };
      fr.onerror = function () { reject(fr.error); };
      fr.readAsArrayBuffer(blob);
    });
  }

  async function blobToBase64(blob) {
    var buf = new Uint8Array(await blobBuffer(blob));
    var out = "";
    for (var i = 0; i < buf.length; i += 0x8000) out += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    return btoa(out);
  }

  /** Decode any recording and re-encode as 16 kHz mono WAV (for providers that refuse webm / m4a). */
  async function toWav16k(blob) {
    var Ctx = root.AudioContext || root.webkitAudioContext;
    var ctx = new Ctx();
    try {
      var decoded = await ctx.decodeAudioData(await blobBuffer(blob));
      var frames = Math.ceil(decoded.duration * 16000);
      var off = new OfflineAudioContext(1, Math.max(1, frames), 16000);
      var src = off.createBufferSource();
      src.buffer = decoded;
      src.connect(off.destination);
      src.start();
      var rendered = await off.startRendering();
      return new Blob([LN.encodeWav(rendered.getChannelData(0), 16000)], { type: "audio/wav" });
    } finally {
      if (ctx.close) ctx.close();
    }
  }

  async function audioPart(rec, label, asWav) {
    var blob = asWav ? await toWav16k(rec.blob) : rec.blob;
    return { mime: asWav ? "audio/wav" : LN.geminiMime(rec.mime || rec.blob.type), base64: await blobToBase64(blob), label: label || "" };
  }

  /**
   * Transcribe one recording. rec: {blob, mime, durationMs}.
   * Groq Whisper when a Groq key exists (word timestamps); otherwise Gemini (text only).
   * Returns { text, words, segments, unclear, provider }.
   */
  async function transcribe(rec, signal) {
    var s = getSettings();
    if (s.groqKey) {
      for (var attempt = 0; attempt < 2; attempt++) {
        var form = new FormData();
        form.append("file", rec.blob, "answer." + LN.extForMime(rec.mime || rec.blob.type));
        form.append("model", s.sttModel);
        form.append("response_format", "verbose_json");
        form.append("timestamp_granularities[]", "word");
        form.append("timestamp_granularities[]", "segment");
        form.append("language", "en");
        form.append("temperature", "0");
        form.append("prompt", LN.WHISPER_PROMPT);
        try {
          var res = await send("Groq", GROQ + "/audio/transcriptions", { method: "POST", headers: { Authorization: "Bearer " + s.groqKey }, body: form }, 90000, s.sttModel, signal);
          var data = await res.json();
          var words = Array.isArray(data.words) ? data.words.map(function (w) { return { word: String(w.word || ""), start: Number(w.start), end: Number(w.end) }; }) : [];
          var text = String(data.text || "").trim();
          // Whisper's habit on silence: a lone "Thank you." with no real speech
          if (/^(thank you|thanks for watching|you)\.?$/i.test(text) && (rec.durationMs || 0) < 4000 && words.length <= 3) text = "";
          return { text: text, words: words, segments: data.segments || [], unclear: LN.unclearSegments(data.segments), provider: "groq" };
        } catch (err) {
          if (err.status === 429 && attempt === 0 && err.retryAfter && err.retryAfter <= 20000) {
            await sleep(err.retryAfter + 300);
            continue;
          }
          if (!s.geminiKey || err.status === -1) throw err;
          break; // Groq failed: let Gemini try
        }
      }
    }
    if (!s.geminiKey) throw Object.assign(new Error("Chưa có API key để chuyển giọng nói thành chữ. Nhập key Groq (khuyên dùng) hoặc Gemini trong ⚙ Cài đặt."), { status: 401 });
    var models = [s.geminiFast].concat(FALLBACK.gemini.filter(function (m) { return m !== s.geminiFast; })).slice(0, 3);
    var lastErr = null;
    for (var i = 0; i < models.length; i++) {
      try {
        var part = await audioPart(rec, "", i > 0 && lastErr && lastErr.status === 400);
        var t = await geminiCall(s, models[i], "You are a precise speech transcriber.", LN.geminiTranscribePrompt(), { audio: [part], maxTokens: 4096, timeout: 90000, signal: signal });
        var o = LN.extractJson(t);
        return { text: String((o && o.text) || "").trim(), words: [], segments: [], unclear: [], provider: "gemini" };
      } catch (err2) {
        if (err2.status === -1) throw err2;
        lastErr = err2;
        if (!(LN.isRetryable(err2.status) || err2.status === 404 || err2.status === 400)) break;
      }
    }
    throw lastErr;
  }

  // ------------------------------------------------------------------ recorder
  function pickMime() {
    var list = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4"];
    if (!root.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported(list[i])) return list[i];
    return "";
  }

  var stream = null;
  var meterCtx = null;

  /** Ask for the microphone once per session. Throws a Vietnamese message when it can't. */
  async function openMic() {
    if (stream && stream.active) return stream;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !root.MediaRecorder) {
      throw new Error("Trình duyệt này không cho ghi âm. Dùng Chrome hoặc Edge bản mới, mở trang qua https (hoặc gõ câu trả lời).");
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (err) {
      var name = err && err.name;
      if (name === "NotAllowedError" || name === "SecurityError") throw new Error("Chưa được phép dùng micro. Bấm biểu tượng 🔒/🎤 cạnh thanh địa chỉ → cho phép Micro, rồi thử lại.");
      if (name === "NotFoundError") throw new Error("Không thấy micro nào. Cắm tai nghe có micro rồi thử lại.");
      throw new Error("Không mở được micro: " + (err && err.message ? err.message : name));
    }
    return stream;
  }
  function closeMic() {
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
    stream = null;
    if (meterCtx && meterCtx.close) meterCtx.close();
    meterCtx = null;
  }

  /**
   * Start recording. onLevel(0..1) is called ~15×/s for the meter.
   * Returns { stop(): Promise<{blob, mime, durationMs}>, cancel() }.
   */
  async function record(onLevel) {
    var st = await openMic();
    var mime = pickMime();
    var mr = new MediaRecorder(st, mime ? { mimeType: mime, audioBitsPerSecond: 48000 } : undefined);
    var chunks = [];
    var started = Date.now();
    mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    var raf = 0, analyser = null, timer = 0;
    try {
      var Ctx = root.AudioContext || root.webkitAudioContext;
      if (!meterCtx) meterCtx = new Ctx();
      if (meterCtx.state === "suspended") meterCtx.resume();
      analyser = meterCtx.createAnalyser();
      analyser.fftSize = 512;
      meterCtx.createMediaStreamSource(st).connect(analyser);
      var data = new Uint8Array(analyser.fftSize);
      timer = setInterval(function () {
        analyser.getByteTimeDomainData(data);
        var sum = 0;
        for (var i = 0; i < data.length; i++) { var x = (data[i] - 128) / 128; sum += x * x; }
        if (onLevel) onLevel(Math.min(1, Math.sqrt(sum / data.length) * 4));
      }, 66);
    } catch (e) { /* meter is optional */ }
    mr.start(1000);
    var done = new Promise(function (resolve) {
      mr.onstop = function () {
        clearInterval(timer);
        cancelAnimationFrame(raf);
        var type = mr.mimeType || mime || "audio/webm";
        resolve({ blob: new Blob(chunks, { type: type }), mime: type, durationMs: Date.now() - started });
      };
    });
    return {
      started: started,
      stop: function () {
        if (mr.state !== "inactive") mr.stop();
        return done;
      },
      cancel: function () {
        chunks = [];
        if (mr.state !== "inactive") mr.stop();
      }
    };
  }

  // ------------------------------------------------------------------ read aloud
  var ttsCache = new Map();
  var current = null; // { audio, utterance, resolve }
  var speakGen = 0;

  function stopSpeaking() {
    speakGen++;
    if (root.speechSynthesis) speechSynthesis.cancel();
    if (current && current.audio) {
      current.audio.pause();
      current.audio.src = "";
    }
    if (current && current.resolve) current.resolve();
    current = null;
  }

  function englishVoices() {
    if (!root.speechSynthesis) return [];
    return speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang) || v.lang === "en"; });
  }

  function bestVoice(name) {
    var list = englishVoices();
    if (name) {
      var exact = list.filter(function (v) { return v.name === name; })[0];
      if (exact) return exact;
    }
    var score = function (v) {
      var s = 0;
      if (/en-GB/i.test(v.lang)) s += 4;
      if (/natural|neural|online|google/i.test(v.name)) s += 3;
      if (/en-US/i.test(v.lang)) s += 1;
      return s;
    };
    return list.sort(function (a, b) { return score(b) - score(a); })[0] || null;
  }

  function speakBrowser(text, s) {
    return new Promise(function (resolve) {
      if (!root.speechSynthesis) return resolve();
      speechSynthesis.cancel();
      var myGen = speakGen;
      // Chrome stops long utterances after ~15 s: speak sentence by sentence
      var pieces = LN.chunkText(text, 180);
      var voice = bestVoice(s.browserVoice);
      var i = 0;
      current = { resolve: resolve };
      (function next() {
        if (!current || i >= pieces.length) {
          current = null;
          return resolve();
        }
        if (myGen !== speakGen) { current = null; return resolve(); }
        var u = new SpeechSynthesisUtterance(pieces[i++]);
        if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = "en-GB";
        u.rate = s.rate;
        u.onend = next;
        u.onerror = next;
        speechSynthesis.speak(u);
      })();
    });
  }

  function playBlob(blob, rate) {
    return new Promise(function (resolve, reject) {
      var a = new Audio(URL.createObjectURL(blob));
      a.playbackRate = rate || 1;
      current = { audio: a, resolve: resolve };
      a.onended = function () { current = null; resolve(); };
      a.onerror = function () { current = null; reject(new Error("Không phát được âm thanh.")); };
      a.play().catch(function (e) { current = null; reject(e); });
    });
  }

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function geminiTts(text, s) {
    var models = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview"];
    var lastErr = null;
    for (var i = 0; i < models.length; i++) {
      var url = GEMINI + "/models/" + models[i] + ":generateContent";
      var bodies = [
        { contents: [{ role: "user", parts: [{ text: text, speech_metadata: { style: "calm, clear and friendly, like an IELTS examiner" } }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { voice: s.geminiVoice } } } },
        { contents: [{ role: "user", parts: [{ text: text }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: s.geminiVoice } } } } }
      ];
      for (var j = 0; j < bodies.length; j++) {
        try {
          var res = await send("Gemini", url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": s.geminiKey }, body: JSON.stringify(bodies[j]) }, 60000, models[i]);
          var data = await res.json();
          var part = (((data.candidates || [])[0] || {}).content || {}).parts || [];
          var inline = part.map(function (p) { return p.inlineData || p.inline_data; }).filter(Boolean)[0];
          if (!inline || !inline.data) throw Object.assign(new Error("Gemini không trả về âm thanh."), { status: 0 });
          var bytes = b64ToBytes(inline.data);
          if (!LN.isWav(bytes)) bytes = LN.pcm16ToWav(bytes, LN.rateFromMime(inline.mimeType || inline.mime_type), 1);
          return new Blob([bytes], { type: "audio/wav" });
        } catch (err) {
          lastErr = err;
          if (err.status === 400 && j === 0) continue; // try the older request shape
          break;
        }
      }
      if (lastErr && !(lastErr.status === 404 || LN.isRetryable(lastErr.status) || lastErr.status === 400)) break;
    }
    throw lastErr;
  }

  async function groqTts(text, s) {
    var pieces = LN.chunkText(text, 200);
    var blobs = await Promise.all(pieces.map(async function (p) {
      var res = await send("Groq", GROQ + "/audio/speech", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + s.groqKey }, body: JSON.stringify({ model: "canopylabs/orpheus-v1-english", input: p, voice: s.groqVoice.toLowerCase(), response_format: "wav" }) }, 60000, "canopylabs/orpheus-v1-english");
      return res.blob();
    }));
    return blobs;
  }

  /**
   * Read text aloud with the chosen voice. Model voices are cached per text; on any error falls back to
   * the browser voice and reports it through onFallback(message).
   */
  /** Read text aloud. opts.slow: 75% speed (shadowing). */
  async function speak(text, onFallback, opts) {
    stopSpeaking();
    var myGen = speakGen;
    var s = getSettings();
    if (opts && opts.slow) s = Object.assign({}, s, { rate: Math.max(0.5, Math.round(s.rate * 0.75 * 100) / 100) });
    var clean = String(text || "").trim();
    if (!clean) return;
    var engine = s.tts;
    if (engine === "gemini" && !s.geminiKey) engine = "browser";
    if (engine === "groq" && !s.groqKey) engine = "browser";
    if (engine === "browser") return speakBrowser(clean, s);
    var key = engine + "|" + (engine === "gemini" ? s.geminiVoice : s.groqVoice) + "|" + clean;
    try {
      var blobs = ttsCache.get(key);
      if (!blobs) {
        blobs = engine === "gemini" ? [await geminiTts(clean, s)] : await groqTts(clean, s);
        ttsCache.set(key, blobs);
        if (ttsCache.size > 80) ttsCache.delete(ttsCache.keys().next().value);
      }
      for (var i = 0; i < blobs.length; i++) {
        if (myGen !== speakGen) break;
        await playBlob(blobs[i], s.rate);
      }
    } catch (err) {
      if (myGen !== speakGen) return;
      if (onFallback) onFallback("Giọng đọc " + (engine === "gemini" ? "Gemini" : "Groq") + " lỗi, dùng giọng trình duyệt. " + (err && err.message ? err.message : ""));
      return speakBrowser(clean, s);
    }
  }

  // ------------------------------------------------------------------ key check
  /** Quick check of both keys (lists models; free, no tokens used). */
  async function testKeys(s) {
    var out = {};
    if (s.geminiKey) {
      try {
        var r = await send("Gemini", GEMINI + "/models?pageSize=200", { headers: { "x-goog-api-key": s.geminiKey } }, 20000);
        var d = await r.json();
        var names = (d.models || []).map(function (m) { return String(m.name || "").replace(/^models\//, ""); });
        out.gemini = { ok: true, count: names.length, missing: [s.geminiFast, s.geminiScore].filter(function (m) { return names.length && names.indexOf(m) < 0; }) };
      } catch (e) {
        out.gemini = { ok: false, error: e.message };
      }
    }
    if (s.groqKey) {
      try {
        var r2 = await send("Groq", GROQ + "/models", { headers: { Authorization: "Bearer " + s.groqKey } }, 20000);
        var d2 = await r2.json();
        var ids = (d2.data || []).map(function (m) { return String(m.id || ""); });
        out.groq = { ok: true, count: ids.length, missing: [s.groqFast, s.groqScore, s.sttModel].filter(function (m) { return ids.length && ids.indexOf(m) < 0; }) };
      } catch (e2) {
        out.groq = { ok: false, error: e2.message };
      }
    }
    return out;
  }

  // ------------------------------------------------------------------ IPA (per word, cached in this browser)
  var IPA_KEY = "ln.ipa";
  var ipaCache = null, ipaQueue = {}, ipaWaiters = [], ipaTimer = null;
  function ipaStore() {
    if (!ipaCache) {
      var c = readJson(IPA_KEY);
      ipaCache = c && typeof c === "object" && !Array.isArray(c) ? c : {};
    }
    return ipaCache;
  }
  function ipaSave() {
    var keys = Object.keys(ipaCache);
    if (keys.length > 6000) keys.slice(0, keys.length - 5000).forEach(function (k) { delete ipaCache[k]; });
    writeJson(IPA_KEY, ipaCache);
  }
  function ipaPick(words) {
    var c = ipaStore(), out = {};
    words.forEach(function (w) { if (c[w]) out[w] = c[w]; });
    return out;
  }
  async function ipaFlush() {
    ipaTimer = null;
    var words = Object.keys(ipaQueue), waiters = ipaWaiters;
    ipaQueue = {};
    ipaWaiters = [];
    var c = ipaStore(), failed = null;
    for (var i = 0; i < words.length; i += 120) {
      var chunk = words.slice(i, i + 120);
      try {
        var r = await chatJson("fast", LN.SYS_IPA, LN.ipaPrompt(chunk), { maxTokens: 6000, timeout: 60000 });
        var got = LN.normalizeIpa(r.obj, chunk);
        Object.keys(got).forEach(function (w) { c[w] = got[w]; });
      } catch (err) {
        failed = err;
      }
    }
    ipaSave();
    waiters.forEach(function (w) { w(failed); });
  }
  /** IPA for word keys (LN.ipaKey). Resolves to {word: ipa}; words the AI could not give are left out. */
  function ipa(words) {
    var c = ipaStore();
    var want = [];
    words.forEach(function (w) { if (w && !c[w] && want.indexOf(w) < 0) want.push(w); });
    if (!want.length) return Promise.resolve(ipaPick(words));
    want.forEach(function (w) { ipaQueue[w] = 1; });
    return new Promise(function (resolve) {
      ipaWaiters.push(function () { resolve(ipaPick(words)); });
      if (!ipaTimer) ipaTimer = setTimeout(ipaFlush, 80);
    });
  }

  LN.svc = {
    getSettings: getSettings, setSettings: setSettings, onSettings: onSettings, siblingKeys: siblingKeys,
    getHistory: getHistory, saveSession: saveSession, deleteSession: deleteSession,
    chatJson: chatJson, transcribe: transcribe, audioPart: audioPart, toWav16k: toWav16k, blobToBase64: blobToBase64,
    openMic: openMic, closeMic: closeMic, record: record, pickMime: pickMime,
    speak: speak, stopSpeaking: stopSpeaking, englishVoices: englishVoices, testKeys: testKeys, ipa: ipa
  };
})(window);
