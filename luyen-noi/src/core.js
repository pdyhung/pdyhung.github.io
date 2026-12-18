/* LuyenNoi — pure helpers (no DOM, no network): settings, speaking metrics, IELTS band maths,
 * prompts for the examiner / feedback / report, JSON parsing, WAV encoding, TTS text chunks.
 * Classic script: defines window.LN (also module.exports for the Node tests). */
(function (root) {
  "use strict";
  var LN = root.LN || (root.LN = {});

  // ------------------------------------------------------------------ small utils
  function str(v, max) {
    var s = String(v == null ? "" : v).trim();
    return max ? s.slice(0, max) : s;
  }
  function arr(v, max) {
    return Array.isArray(v) ? v.slice(0, max || 50) : [];
  }
  function num(v, min, max, fallback) {
    var n = Number(v);
    return isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
  }

  // ------------------------------------------------------------------ settings
  var SETTINGS_KEY = "ln.settings";
  var DEFAULTS = Object.freeze({
    geminiKey: "",
    groqKey: "",
    brain: "gemini", // who plays examiner / gives feedback: "gemini" | "groq"
    geminiFast: "gemini-3.5-flash-lite",
    geminiScore: "gemini-3.6-flash",
    groqFast: "openai/gpt-oss-20b",
    groqScore: "openai/gpt-oss-120b",
    sttModel: "whisper-large-v3-turbo",
    sendAudio: true, // Gemini also listens to the recording (pronunciation, intonation)
    tts: "browser", // "browser" | "gemini" | "groq"
    browserVoice: "",
    rate: 1,
    geminiVoice: "Kore",
    groqVoice: "Daniel",
    showQuestion: true,
    showIpa: true, // IPA under each word of transcripts and model sentences
    autoRecord: true,
    targetBand: 7,
    testLength: "full" // "short" | "full"
  });
  var BRAINS = ["gemini", "groq"];
  var TTS = ["browser", "gemini", "groq"];
  var GEMINI_VOICES = ["Kore", "Puck", "Charon", "Aoede", "Leda", "Orus", "Zephyr", "Fenrir", "Iapetus", "Schedar", "Sulafat", "Achird"];
  var GROQ_VOICES = ["Daniel", "Austin", "Troy", "Autumn", "Diana", "Hannah"];
  var MODEL_RE = /^[\w.\-\/:]{1,80}$/;

  function normalizeSettings(input) {
    var raw = input && typeof input === "object" ? input : {};
    var d = DEFAULTS;
    var model = function (k) {
      var v = str(raw[k], 80);
      return MODEL_RE.test(v) ? v : d[k];
    };
    var bool = function (k) {
      return typeof raw[k] === "boolean" ? raw[k] : d[k];
    };
    return {
      geminiKey: str(raw.geminiKey, 200).replace(/\s+/g, ""),
      groqKey: str(raw.groqKey, 200).replace(/\s+/g, ""),
      brain: BRAINS.indexOf(raw.brain) >= 0 ? raw.brain : d.brain,
      geminiFast: model("geminiFast"),
      geminiScore: model("geminiScore"),
      groqFast: model("groqFast"),
      groqScore: model("groqScore"),
      sttModel: model("sttModel"),
      sendAudio: bool("sendAudio"),
      tts: TTS.indexOf(raw.tts) >= 0 ? raw.tts : d.tts,
      browserVoice: str(raw.browserVoice, 120),
      rate: num(raw.rate, 0.6, 1.4, d.rate),
      geminiVoice: GEMINI_VOICES.indexOf(raw.geminiVoice) >= 0 ? raw.geminiVoice : d.geminiVoice,
      groqVoice: GROQ_VOICES.indexOf(raw.groqVoice) >= 0 ? raw.groqVoice : d.groqVoice,
      showQuestion: bool("showQuestion"),
      showIpa: bool("showIpa"),
      autoRecord: bool("autoRecord"),
      targetBand: num(raw.targetBand, 4, 9, d.targetBand),
      testLength: raw.testLength === "short" ? "short" : "full"
    };
  }

  /** Which provider answers: the chosen one if its key exists, otherwise the other one, otherwise "". */
  function activeBrain(s) {
    var has = { gemini: !!s.geminiKey, groq: !!s.groqKey };
    if (has[s.brain]) return s.brain;
    if (has.gemini) return "gemini";
    if (has.groq) return "groq";
    return "";
  }

  /** Keys saved by the sibling app Nghe song ngữ on the same site (pdyhung.github.io). */
  function keysFromNgheSongNgu(storage) {
    var out = { geminiKey: "", groqKey: "" };
    function read(k) {
      try {
        return JSON.parse(storage.getItem(k) || "null");
      } catch (e) {
        return null;
      }
    }
    var ai = read("nsn.aiConfig");
    var asr = read("nsn.asr");
    if (ai && ai.apiKey) {
      if (ai.provider === "gemini" || !ai.provider) out.geminiKey = str(ai.apiKey, 200);
      if (ai.provider === "groq") out.groqKey = str(ai.apiKey, 200);
    }
    if (asr && asr.apiKey && (asr.provider === "groq" || !asr.provider)) out.groqKey = str(asr.apiKey, 200);
    return out;
  }

  // ------------------------------------------------------------------ IELTS band maths
  /** Speaking overall band = mean of the four criteria, rounded to the nearest half band (.25 → .5, .75 → up). */
  function overallBand(b) {
    var keys = ["fc", "lr", "gra", "p"];
    var vals = [];
    keys.forEach(function (k) {
      var v = Number(b && b[k]);
      if (isFinite(v) && v > 0) vals.push(Math.min(9, Math.max(0, v)));
    });
    if (!vals.length) return 0;
    var avg = vals.reduce(function (a, c) { return a + c; }, 0) / vals.length;
    return Math.floor(avg * 2 + 0.5 + 1e-9) / 2;
  }
  function band(v) {
    var n = Number(v);
    if (!isFinite(n) || n <= 0) return 0;
    return Math.round(Math.min(9, Math.max(1, n)) * 2) / 2;
  }
  function bandText(v) {
    return v ? (v % 1 ? v.toFixed(1) : v.toFixed(1)) : "–";
  }

  // ------------------------------------------------------------------ where am I on the IELTS scale
  /** Short Vietnamese summary of what an IELTS Speaking band means (paraphrased from the public band descriptors). */
  var BAND_LEVELS = [
    { b: 9, nameVi: "Thành thạo", descVi: "Nói tự nhiên như người bản ngữ có học: trôi chảy, chính xác, dùng từ tinh tế, phát âm dễ hiểu tuyệt đối." },
    { b: 8, nameVi: "Rất tốt", descVi: "Trôi chảy, hiếm khi ngập ngừng; từ vựng phong phú và chính xác; phần lớn câu không lỗi; phát âm dễ hiểu suốt bài." },
    { b: 7, nameVi: "Tốt", descVi: "Nói dài không mấy khó khăn, nối ý linh hoạt; dùng được collocation và từ ít phổ biến; nhiều câu không lỗi; phát âm dễ hiểu dù còn giọng." },
    { b: 6, nameVi: "Khá", descVi: "Sẵn sàng nói dài nhưng đôi khi mất mạch, lặp từ hoặc ngập ngừng; đủ từ cho chủ đề quen; có câu phức nhưng còn lỗi; nhìn chung dễ hiểu." },
    { b: 5, nameVi: "Trung bình", descVi: "Nói được nhưng chậm, lặp, hay tự sửa; chủ yếu câu đơn, câu phức thường sai; một số từ phát âm sai làm người nghe khó hiểu." },
    { b: 4, nameVi: "Hạn chế", descVi: "Trả lời ngắn, ngừng nhiều; chỉ dùng từ quen thuộc; lỗi ngữ pháp thường xuyên; người nghe phải cố mới hiểu." },
    { b: 0, nameVi: "Mới bắt đầu", descVi: "Chỉ nói được từ rời hoặc câu học thuộc." }
  ];
  function bandLevel(v) {
    var n = band(v);
    for (var i = 0; i < BAND_LEVELS.length; i++) if (n >= BAND_LEVELS[i].b) return BAND_LEVELS[i];
    return BAND_LEVELS[BAND_LEVELS.length - 1];
  }
  /** The next half band to aim for: the target if still below it, otherwise half a band above. */
  function nextStep(v, target) {
    var n = band(v), t = band(target) || 7;
    if (!n) return t;
    return Math.min(9, n + 0.5);
  }

  var CRIT_VI = { fc: "Trôi chảy & mạch lạc", lr: "Từ vựng", gra: "Ngữ pháp", p: "Phát âm" };

  /**
   * Current level from saved sessions (newest first). Full test and conversation reports count 3x,
   * single practice answers 1x, shadowing sets 1x for P and FC only. Uses the 8 newest graded sessions.
   */
  function levelSummary(history, target) {
    var acc = { fc: [0, 0], lr: [0, 0], gra: [0, 0], p: [0, 0] };
    var used = 0, demo = 0, last = 0;
    function add(k, v, w) { v = band(v); if (v) { acc[k][0] += v * w; acc[k][1] += w; } }
    (history || []).some(function (s) {
      if (!s) return false;
      var had = false;
      if (s.report && s.report.overall) {
        ["fc", "lr", "gra", "p"].forEach(function (k) { add(k, s.report[k] && s.report[k].band, 3); });
        had = true;
      } else if (s.shadowReport) {
        add("p", s.shadowReport.p && s.shadowReport.p.band, 1);
        add("fc", s.shadowReport.fc && s.shadowReport.fc.band, 1);
        had = !!(band(s.shadowReport.p && s.shadowReport.p.band) || band(s.shadowReport.fc && s.shadowReport.fc.band));
      } else {
        (s.turns || []).forEach(function (t) {
          var b = t && t.feedback && t.feedback.band;
          if (!b || !b.overall) return;
          ["fc", "lr", "gra", "p"].forEach(function (k) { add(k, b[k], t.typed && (k === "fc" || k === "p") ? 0 : 1); });
          had = true;
        });
      }
      if (had) { used++; if (s.demo) demo++; if (!last) last = s.started || 0; }
      return used >= 8;
    });
    if (!used) return null;
    var crit = {};
    Object.keys(acc).forEach(function (k) { crit[k] = acc[k][1] ? Math.round(acc[k][0] / acc[k][1] * 2) / 2 : 0; });
    var overall = overallBand(crit);
    var t = band(target) || 7;
    var weakest = Object.keys(crit).filter(function (k) { return crit[k]; }).sort(function (a, b) { return crit[a] - crit[b]; })[0] || "";
    return { overall: overall, crit: crit, sessions: used, demo: demo, last: last, target: t, gap: overall ? Math.max(0, t - overall) : t, weakest: weakest, weakestVi: CRIT_VI[weakest] || "" };
  }

  // ------------------------------------------------------------------ speaking metrics
  var FILLER_RE = /^(u+m+|u+h+m*|e+r+m*|a+h+|h+m+|m+h*m+|uhm|eh)$/i;
  var STOP = "a an the and or but so to of in on at for with is are was were be been am i you he she it we they my your our their this that there as by from not do does did have has had will would can could".split(" ");

  function cleanWord(w) {
    return String(w || "").toLowerCase().replace(/[^a-z0-9']/g, "");
  }

  /** Words from plain text when no timestamps exist. */
  function wordsFromText(text) {
    return String(text || "").split(/\s+/).filter(Boolean).map(function (w) { return { word: w }; });
  }

  /**
   * Fluency evidence from Whisper word timestamps.
   * words: [{word, start, end}] (seconds) or [] ; text: transcript ; durationSec: recording length.
   */
  function speakingMetrics(words, text, durationSec) {
    var list = Array.isArray(words) && words.length ? words : wordsFromText(text);
    var timed = list.length > 0 && list.every(function (w) { return isFinite(Number(w.start)) && isFinite(Number(w.end)); });
    var fillers = {};
    var fillerCount = 0;
    var spoken = [];
    var repeats = 0;
    var prev = "";
    list.forEach(function (w) {
      var c = cleanWord(w.word);
      if (!c) return;
      if (FILLER_RE.test(c)) {
        fillerCount++;
        var key = c.replace(/(.)\1+/g, "$1");
        fillers[key] = (fillers[key] || 0) + 1;
        return;
      }
      if (c === prev && c.length > 0) repeats++;
      prev = c;
      spoken.push(c);
    });
    var lowerText = " " + String(text || list.map(function (w) { return w.word; }).join(" ")).toLowerCase().replace(/[^a-z' ]/g, " ") + " ";
    ["you know", "i mean", "sort of", "kind of"].forEach(function (p) {
      var m = lowerText.split(" " + p + " ").length - 1;
      if (m > 0) fillers[p] = m;
    });
    var pauses = 0, longPauses = 0, longest = 0, speechSec = 0;
    if (timed) {
      for (var i = 1; i < list.length; i++) {
        var gap = Number(list[i].start) - Number(list[i - 1].end);
        if (gap >= 1) pauses++;
        if (gap >= 2) longPauses++;
        if (gap > longest) longest = gap;
      }
      speechSec = Math.max(0, Number(list[list.length - 1].end) - Number(list[0].start));
    }
    var dur = Number(durationSec) > 0 ? Number(durationSec) : speechSec;
    var basis = speechSec > 1 ? speechSec : dur;
    var content = spoken.filter(function (w) { return STOP.indexOf(w) < 0; });
    var uniq = {};
    content.forEach(function (w) { uniq[w] = 1; });
    return {
      words: spoken.length,
      durationSec: Math.round(dur * 10) / 10,
      speechSec: Math.round(speechSec * 10) / 10,
      wpm: basis > 3 ? Math.round(spoken.length / (basis / 60)) : 0,
      timed: timed,
      pauses: pauses,
      longPauses: longPauses,
      longestPause: Math.round(longest * 10) / 10,
      fillerCount: fillerCount,
      fillers: fillers,
      repeats: repeats,
      variety: content.length >= 15 ? Math.round((Object.keys(uniq).length / content.length) * 100) : 0,
      longWordShare: spoken.length ? Math.round((spoken.filter(function (w) { return w.length >= 8; }).length / spoken.length) * 100) : 0
    };
  }

  /** Sum metrics of several answers (for the whole test). */
  function totalMetrics(list) {
    var t = { answers: 0, words: 0, speechSec: 0, durationSec: 0, pauses: 0, longPauses: 0, fillerCount: 0, repeats: 0, timed: true };
    (list || []).forEach(function (m) {
      if (!m) return;
      t.answers++;
      t.words += m.words || 0;
      t.speechSec += m.speechSec || 0;
      t.durationSec += m.durationSec || 0;
      t.pauses += m.pauses || 0;
      t.longPauses += m.longPauses || 0;
      t.fillerCount += m.fillerCount || 0;
      t.repeats += m.repeats || 0;
      if (!m.timed) t.timed = false;
    });
    var basis = t.speechSec > 1 ? t.speechSec : t.durationSec;
    t.wpm = basis > 3 ? Math.round(t.words / (basis / 60)) : 0;
    t.fillersPerMin = basis > 3 ? Math.round((t.fillerCount / (basis / 60)) * 10) / 10 : 0;
    t.pausesPerMin = basis > 3 ? Math.round((t.pauses / (basis / 60)) * 10) / 10 : 0;
    t.speechSec = Math.round(t.speechSec);
    t.durationSec = Math.round(t.durationSec);
    return t;
  }

  /** Short English description of the metrics, given to the AI as evidence. */
  function metricsForPrompt(m) {
    if (!m) return "";
    var f = Object.keys(m.fillers || {}).map(function (k) { return k + "×" + m.fillers[k]; }).join(", ");
    return [
      "words: " + m.words,
      "speaking time: " + (m.speechSec || m.durationSec) + " s",
      m.wpm ? "speed: " + m.wpm + " words/min" : "",
      m.timed ? "pauses ≥1 s: " + m.pauses + " (≥2 s: " + m.longPauses + ", longest " + m.longestPause + " s)" : "pause data: not available",
      "fillers: " + (f || "none detected"),
      m.repeats ? "immediate word repetitions: " + m.repeats : ""
    ].filter(Boolean).join("; ");
  }

  /** Segments Whisper itself was unsure about (possible pronunciation problems). */
  function unclearSegments(segments) {
    return arr(segments, 200)
      .filter(function (s) { return Number(s.avg_logprob) < -0.6 && Number(s.no_speech_prob) < 0.5 && str(s.text); })
      .map(function (s) { return str(s.text, 200); })
      .slice(0, 8);
  }

  // ------------------------------------------------------------------ JSON from model answers
  function extractJson(text) {
    var s = String(text || "").replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
    try {
      return JSON.parse(s);
    } catch (e) {
      var a = s.indexOf("{"), b = s.lastIndexOf("}");
      if (a >= 0 && b > a) {
        try {
          return JSON.parse(s.slice(a, b + 1));
        } catch (e2) { /* fall through */ }
      }
    }
    return null;
  }

  // ------------------------------------------------------------------ prompts
  var LEARNER =
    "The learner is a Vietnamese structural engineer (bridges, steel structures, lifting engineering) who also studies part-time and is preparing for IELTS Academic; target Speaking band {T}.";

  function learner(target) {
    return LEARNER.replace("{T}", bandText(band(target) || 7));
  }

  var SYS_EXAMINER =
    "You are a friendly, experienced IELTS Speaking examiner. You speak natural British English, keep your turns short like a real examiner, and never teach during the test. Reply with valid JSON only.";

  /** One call that writes the whole test script. */
  function scriptPrompt(o) {
    var opt = o || {};
    var short = opt.length === "short";
    var lines = [
      learner(opt.target),
      "Write a realistic IELTS Speaking test script" + (opt.topic ? ' whose Part 2 and Part 3 are about: "' + str(opt.topic, 120) + '"' : " with fresh, varied topics (avoid the most overused ones)") + ".",
      "Part 1: " + (short ? "2" : "3") + " topics. The first topic is always \"Work or studies\" (ask about his job or studies). Each topic has " + (short ? "3" : "4") + " short questions in typical examiner wording.",
      "Part 2: one cue card (\"Describe ...\" + four \"You should say:\" prompts, the last one starting with \"and explain\") and one short rounding-off question.",
      "Part 3: " + (short ? "3" : "5") + " discussion questions linked to the Part 2 theme, moving from concrete to abstract (compare, evaluate, predict).",
      "",
      "Return JSON:",
      '{"part1":[{"topic":"Work or studies","questions":["..."]}],',
      ' "part2":{"topic":"short topic name","cue":"Describe ...","bullets":["who/what ...","when ...","how ...","and explain ..."],"roundOff":"..."},',
      ' "part3":{"theme":"short theme","questions":["..."]}}'
    ];
    return lines.join("\n");
  }

  function normalizeScript(obj, fallback) {
    var o = obj && typeof obj === "object" ? obj : {};
    var p1 = arr(o.part1, 4)
      .map(function (t) {
        return { topic: str(t && t.topic, 80), questions: arr(t && t.questions, 6).map(function (q) { return str(q, 300); }).filter(Boolean) };
      })
      .filter(function (t) { return t.topic && t.questions.length; });
    var p2 = o.part2 && typeof o.part2 === "object" ? o.part2 : {};
    var card = {
      topic: str(p2.topic, 80),
      cue: str(p2.cue, 300),
      bullets: arr(p2.bullets, 5).map(function (b) { return str(b, 200); }).filter(Boolean),
      roundOff: str(p2.roundOff, 300)
    };
    var p3 = o.part3 && typeof o.part3 === "object" ? o.part3 : {};
    var part3 = { theme: str(p3.theme, 80), questions: arr(p3.questions, 7).map(function (q) { return str(q, 400); }).filter(Boolean) };
    if (!p1.length || !card.cue || card.bullets.length < 2 || part3.questions.length < 2) return fallback || null;
    return { part1: p1, part2: card, part3: part3 };
  }

  /** Part 3: ask a follow-up about what he just said, or move on. */
  function followUpPrompt(o) {
    return [
      "IELTS Speaking Part 3 is in progress. Theme: \"" + str(o.theme, 100) + "\".",
      'Question just asked: "' + str(o.question, 400) + '"',
      'Candidate\'s answer (speech-to-text): "' + str(o.answer, 2500) + '"',
      "Follow-ups already asked in Part 3: " + (o.followUps || 0) + " (maximum 2).",
      'Next planned question: "' + str(o.next, 400) + '"',
      "",
      "Decide like a real examiner. Ask ONE short follow-up (why / example / compare / what about ...) only if it would push the candidate to extend or justify an idea that is short, vague or interesting; otherwise move on.",
      'Return JSON {"followUp": true|false, "say": "the follow-up question, or empty when moving on"}'
    ].join("\n");
  }

  var SYS_COACH =
    "You are an expert IELTS Speaking teacher and certified examiner coaching a Vietnamese learner. Judge strictly by the official IELTS Speaking band descriptors (Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, Pronunciation). Explanations for the learner are in Vietnamese; English examples stay in English. Reply with valid JSON only.";

  var TRANSCRIPT_NOTE =
    "The transcript comes from speech recognition (Whisper). It usually keeps grammar mistakes but may drop some fillers, mishear unclear words or add punctuation; do not penalise punctuation or capital letters.";

  function audioNote(hasAudio) {
    return hasAudio
      ? "You also receive the candidate's actual recording(s). Base Pronunciation on what you HEAR: individual sounds (e.g. final consonants, /θ/ /ð/, /ʃ/, word stress, linking, intonation, chunking)."
      : "You do NOT have the audio, only text. For Pronunciation give a cautious estimate from the indirect evidence (words the recogniser found unclear, misrecognised words, speed, pauses), say clearly in Vietnamese that it is an estimate without audio, and list typical risks for Vietnamese speakers only for words he actually used.";
  }

  /** Detailed feedback on one answer. */
  function answerFeedbackPrompt(o) {
    var lines = [
      learner(o.target),
      "IELTS Speaking Part " + (o.part || 1) + ".",
      'Question: "' + str(o.question, 600) + '"',
      'Candidate\'s answer: "' + str(o.answer, 4000) + '"',
      "Measured from the recording: " + metricsForPrompt(o.metrics),
      o.unclear && o.unclear.length ? "Parts the recogniser was unsure about: " + o.unclear.map(function (u) { return '"' + u + '"'; }).join(", ") : "",
      o.typed ? "NOTE: this answer was TYPED, not spoken: do not judge fluency or pronunciation (set them to 0)." : "",
      TRANSCRIPT_NOTE,
      audioNote(o.hasAudio),
      "",
      "Return JSON:",
      "{",
      ' "band": {"fc": n, "lr": n, "gra": n, "p": n},   // each 1-9, half bands allowed; judge this answer only',
      ' "summaryVi": "2-3 câu nhận xét chung, nói thẳng điểm mạnh và vấn đề lớn nhất",',
      ' "strengths": ["điểm tốt cụ thể (tiếng Việt)"],',
      ' "grammar": [{"wrong": "exact words he said", "right": "corrected", "whyVi": "giải thích ngắn"}],   // max 6, only real errors',
      ' "vocabulary": [{"used": "plain word/phrase he used", "better": "more natural / higher-level option", "whyVi": "khi nào dùng"}],   // max 6',
      ' "pronunciation": [{"word": "word", "tipVi": "lỗi có thể gặp và cách sửa, kèm phiên âm IPA"}],   // max 6',
      ' "fluencyVi": "nhận xét độ trôi chảy dựa trên số liệu đo (tốc độ, ngừng, từ đệm) và cách nối ý",',
      ' "improved": "the SAME ideas rewritten as a natural band ' + bandText(Math.min(9, (band(o.target) || 7) + 1)) + ' spoken answer (Part 1: 3-5 sentences; Part 2: ~200-250 words; Part 3: 5-7 sentences)",',
      ' "phrases": [{"en": "useful phrase from the improved answer", "vi": "nghĩa"}],   // 3-6',
      ' "nextVi": "một việc cụ thể nên luyện ở lần trả lời tiếp theo",',
      ' "nextBandVi": "2-3 câu: câu trả lời này đang ở band mấy và vì sao; cụ thể cần thay đổi gì để lên nửa band tiếp theo (hướng tới mục tiêu ' + bandText(band(o.target) || 7) + ')"',
      "}",
      "Remove the // comments. Quote his exact words in \"wrong\" and \"used\"."
    ];
    return lines.filter(function (l) { return l !== ""; }).join("\n");
  }

  function normalizeFeedback(obj) {
    if (!obj || typeof obj !== "object") return null;
    var b = obj.band || {};
    var fb = {
      band: { fc: band(b.fc), lr: band(b.lr), gra: band(b.gra), p: band(b.p) },
      summaryVi: str(obj.summaryVi, 800),
      strengths: arr(obj.strengths, 6).map(function (s) { return str(s, 300); }).filter(Boolean),
      grammar: arr(obj.grammar, 8).map(function (g) { return { wrong: str(g && g.wrong, 200), right: str(g && g.right, 200), whyVi: str(g && g.whyVi, 300) }; }).filter(function (g) { return g.wrong && g.right; }),
      vocabulary: arr(obj.vocabulary, 8).map(function (v) { return { used: str(v && v.used, 120), better: str(v && v.better, 160), whyVi: str(v && v.whyVi, 300) }; }).filter(function (v) { return v.better; }),
      pronunciation: arr(obj.pronunciation, 8).map(function (p) { return { word: str(p && p.word, 80), tipVi: str(p && p.tipVi, 300) }; }).filter(function (p) { return p.word && p.tipVi; }),
      fluencyVi: str(obj.fluencyVi, 600),
      improved: str(obj.improved, 3000),
      phrases: arr(obj.phrases, 8).map(function (p) { return { en: str(p && p.en, 160), vi: str(p && p.vi, 200) }; }).filter(function (p) { return p.en; }),
      nextVi: str(obj.nextVi, 400),
      nextBandVi: str(obj.nextBandVi, 700)
    };
    fb.band.overall = overallBand(fb.band);
    return fb.summaryVi || fb.improved || fb.band.overall ? fb : null;
  }

  /** Report for a whole test or conversation. turns: [{part, question, answer, metrics, unclear, typed}] */
  function reportPrompt(o) {
    var lines = [
      learner(o.target),
      o.mode === "chat"
        ? "Below is a free English conversation between the learner and an AI partner. Assess the learner's speaking as an IELTS examiner would."
        : "Below is a complete IELTS Speaking test. Assess it as an official examiner would, for the whole performance.",
      TRANSCRIPT_NOTE,
      audioNote(o.hasAudio),
      o.audioNote ? o.audioNote : "",
      "Totals measured from the recordings: " + metricsForPrompt(o.total) + (o.total && o.total.wpm ? "; fillers per minute: " + o.total.fillersPerMin + "; pauses per minute: " + o.total.pausesPerMin : ""),
      "",
      "Transcript:"
    ];
    (o.turns || []).forEach(function (t, i) {
      lines.push(
        "#" + (i + 1) + (t.part ? " [Part " + t.part + "]" : "") + " Q: " + str(t.question, 500),
        "   A: " + (t.typed ? "(typed) " : "") + (str(t.answer, 3000) || "(no answer)"),
        t.metrics ? "   (" + metricsForPrompt(t.metrics) + ")" : "",
        t.unclear && t.unclear.length ? "   (recogniser unsure: " + t.unclear.join(" | ") + ")" : ""
      );
    });
    lines.push(
      "",
      "Return JSON:",
      "{",
      ' "fc": {"band": n, "commentVi": "nhận xét có dẫn chứng từ bài nói"},',
      ' "lr": {"band": n, "commentVi": "..."},',
      ' "gra": {"band": n, "commentVi": "..."},',
      ' "p": {"band": n, "commentVi": "..."},',
      ' "summaryVi": "3-4 câu: trình độ hiện tại so với mục tiêu ' + bandText(band(o.target) || 7) + ' và cần gì để đạt",',
      ' "strengths": ["..."],',
      ' "priorities": [{"titleVi": "việc cần sửa", "howVi": "cách luyện cụ thể", "example": "ví dụ tiếng Anh: câu của bạn → câu tốt hơn"}],   // 3 items, most important first',
      ' "perAnswer": [{"i": 1, "noteVi": "1 câu nhận xét ngắn cho câu trả lời #1"}],   // one per answer',
      ' "vocab": [{"en": "word or collocation worth learning for these topics", "vi": "nghĩa", "example": "example sentence"}],   // 6-10',
      ' "nextBandVi": "2-3 câu: điều gì đang giữ bạn ở band hiện tại, và 2 thay đổi cụ thể nhất để lên nửa band tiếp theo"',
      "}",
      "Bands 1-9, half bands allowed. Remove the // comments."
    );
    return lines.filter(function (l) { return l !== ""; }).join("\n");
  }

  function normalizeReport(obj, count) {
    if (!obj || typeof obj !== "object") return null;
    function crit(c) {
      c = c && typeof c === "object" ? c : { band: c };
      return { band: band(c.band), commentVi: str(c.commentVi, 1200) };
    }
    var r = {
      fc: crit(obj.fc), lr: crit(obj.lr), gra: crit(obj.gra), p: crit(obj.p),
      summaryVi: str(obj.summaryVi, 1500),
      strengths: arr(obj.strengths, 8).map(function (s) { return str(s, 400); }).filter(Boolean),
      priorities: arr(obj.priorities, 5).map(function (p) { return { titleVi: str(p && p.titleVi, 200), howVi: str(p && p.howVi, 600), example: str(p && p.example, 400) }; }).filter(function (p) { return p.titleVi; }),
      perAnswer: {},
      vocab: arr(obj.vocab, 12).map(function (v) { return { en: str(v && v.en, 120), vi: str(v && v.vi, 200), example: str(v && v.example, 300) }; }).filter(function (v) { return v.en; }),
      nextBandVi: str(obj.nextBandVi, 800)
    };
    arr(obj.perAnswer, 60).forEach(function (a) {
      var i = Math.round(Number(a && a.i));
      if (i >= 1 && (!count || i <= count) && str(a.noteVi)) r.perAnswer[i] = str(a.noteVi, 500);
    });
    r.overall = overallBand({ fc: r.fc.band, lr: r.lr.band, gra: r.gra.band, p: r.p.band });
    return r.overall || r.summaryVi ? r : null;
  }

  // --- practice mode: one new question
  function questionPrompt(o) {
    var part = Number(o.part) || 1;
    var what = part === 2
      ? '{"question":"Describe ...","bullets":["You should say: ...","...","...","and explain ..."]}'
      : '{"question":"..."}';
    return [
      learner(o.target),
      "Write ONE new IELTS Speaking Part " + part + " " + (part === 2 ? "cue card" : "question") + (o.topic ? ' about "' + str(o.topic, 120) + '"' : " on a random common IELTS topic") + ".",
      part === 3 ? "Make it an abstract discussion question (opinion, comparison, causes, future)." : "",
      o.avoid && o.avoid.length ? "Do not repeat these: " + o.avoid.slice(-8).map(function (q) { return '"' + str(q, 120) + '"'; }).join("; ") : "",
      "Return JSON " + what
    ].filter(Boolean).join("\n");
  }

  // --- conversation partner
  var SYS_PARTNER =
    "You are a warm, curious English conversation partner (native speaker) for a Vietnamese engineer practising for IELTS Speaking. Speak naturally like a real person: 1-3 short sentences, then usually ONE open question that invites a longer answer. Use everyday spoken English with a few good collocations he can learn. Never lecture inside the reply. Reply with valid JSON only.";

  function chatPrompt(o) {
    var lines = [
      learner(o.target),
      o.topic ? 'Conversation topic: "' + str(o.topic, 160) + '".' : "Topic: anything natural; start with something about his day, work or interests.",
      ""
    ];
    var history = arr(o.history, 40);
    if (!history.length) {
      lines.push("Start the conversation with a friendly opening line and a first question.");
    } else {
      lines.push("Conversation so far:");
      history.forEach(function (m) {
        lines.push((m.role === "ai" ? "You: " : "Learner: ") + str(m.text, 2000));
      });
    }
    lines.push(
      "",
      "Return JSON:",
      '{"reply": "your next spoken turn",',
      ' "fix": {"wrong": "his exact words with the most important mistake in his LAST turn", "right": "natural correction", "noteVi": "giải thích rất ngắn"} or null when his last turn has no real mistake or there is no learner turn yet,',
      ' "tipVi": "optional very short Vietnamese tip (better word / phrase he could have used) or empty"}'
    );
    return lines.join("\n");
  }

  function normalizeChat(obj) {
    if (!obj || typeof obj !== "object") return null;
    var reply = str(obj.reply, 1200);
    if (!reply) return null;
    var f = obj.fix && typeof obj.fix === "object" ? obj.fix : null;
    return {
      reply: reply,
      fix: f && str(f.wrong) && str(f.right) ? { wrong: str(f.wrong, 300), right: str(f.right, 300), noteVi: str(f.noteVi, 300) } : null,
      tipVi: str(obj.tipVi, 300)
    };
  }

  // --- transcription prompt for Whisper: fillers in the prompt make Whisper keep them (useful for fluency)
  var WHISPER_PROMPT = "Umm, let me think... uh, well, I mean, it's like, you know, I'd say, hmm, er.";

  function geminiTranscribePrompt() {
    return 'Transcribe this English speech VERBATIM. Keep fillers (um, uh, er), repetitions, false starts and grammar mistakes exactly as spoken; do not correct anything. Return JSON {"text": "..."}';
  }

  // ------------------------------------------------------------------ audio helpers
  /** 16-bit PCM WAV from Float32 samples (mono). */
  function encodeWav(samples, sampleRate) {
    var n = samples.length;
    var buf = new ArrayBuffer(44 + n * 2);
    var v = new DataView(buf);
    function s(o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); }
    s(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); s(8, "WAVE"); s(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, "data"); v.setUint32(40, n * 2, true);
    for (var i = 0, o = 44; i < n; i++, o += 2) {
      var x = Math.max(-1, Math.min(1, samples[i]));
      v.setInt16(o, x < 0 ? x * 0x8000 : x * 0x7fff, true);
    }
    return new Uint8Array(buf);
  }

  /** Raw 16-bit little-endian PCM bytes → WAV bytes (Gemini TTS may return headerless L16). */
  function pcm16ToWav(bytes, sampleRate, channels) {
    var ch = channels || 1, n = bytes.length;
    var out = new Uint8Array(44 + n);
    var v = new DataView(out.buffer);
    function s(o, t) { for (var i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); }
    s(0, "RIFF"); v.setUint32(4, 36 + n, true); s(8, "WAVE"); s(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
    v.setUint32(24, sampleRate, true); v.setUint32(28, sampleRate * 2 * ch, true);
    v.setUint16(32, 2 * ch, true); v.setUint16(34, 16, true); s(36, "data"); v.setUint32(40, n, true);
    out.set(bytes, 44);
    return out;
  }

  function isWav(bytes) {
    return bytes && bytes.length > 12 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70;
  }

  /** "audio/L16;codec=pcm;rate=24000" → 24000 */
  function rateFromMime(mime) {
    var m = String(mime || "").match(/rate=(\d+)/i);
    return m ? Number(m[1]) : 24000;
  }

  /** Split text into pieces ≤ max chars at sentence / comma / space boundaries (Groq Orpheus takes 200 chars). */
  function chunkText(text, max) {
    var limit = max || 200;
    var parts = String(text || "").replace(/\s+/g, " ").trim().match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [];
    var out = [];
    var cur = "";
    function pushPiece(p) {
      p = p.trim();
      if (!p) return;
      if ((cur + " " + p).trim().length <= limit) {
        cur = (cur + " " + p).trim();
        return;
      }
      if (cur) out.push(cur);
      cur = "";
      if (p.length <= limit) {
        cur = p;
        return;
      }
      var bits = p.split(/(?<=[,;:])\s+/);
      bits.forEach(function (b) {
        if ((cur + " " + b).trim().length <= limit) cur = (cur + " " + b).trim();
        else {
          if (cur) out.push(cur);
          cur = "";
          while (b.length > limit) {
            var cut = b.lastIndexOf(" ", limit);
            if (cut < limit / 2) cut = limit;
            out.push(b.slice(0, cut).trim());
            b = b.slice(cut).trim();
          }
          cur = b;
        }
      });
    }
    parts.forEach(pushPiece);
    if (cur) out.push(cur);
    return out;
  }

  /** File extension Groq accepts for a recorder MIME type. */
  function extForMime(mime) {
    var m = String(mime || "").toLowerCase();
    if (m.indexOf("webm") >= 0) return "webm";
    if (m.indexOf("ogg") >= 0) return "ogg";
    if (m.indexOf("mp4") >= 0 || m.indexOf("aac") >= 0 || m.indexOf("m4a") >= 0) return "m4a";
    if (m.indexOf("mpeg") >= 0 || m.indexOf("mp3") >= 0) return "mp3";
    if (m.indexOf("wav") >= 0) return "wav";
    if (m.indexOf("flac") >= 0) return "flac";
    return "webm";
  }

  /** MIME type to tell Gemini (without codec parameters). */
  function geminiMime(mime) {
    var ext = extForMime(mime);
    return { webm: "audio/webm", ogg: "audio/ogg", m4a: "audio/aac", mp3: "audio/mp3", wav: "audio/wav", flac: "audio/flac" }[ext];
  }

  /** Wait asked by a 429 answer: Retry-After seconds or "try again in 1m30.5s". */
  function retryAfterMs(header, body) {
    var h = Number(header);
    if (isFinite(h) && h > 0) return Math.ceil(h * 1000);
    var m = String(body || "").match(/(?:try again in|retry in|retryDelay"\s*:\s*")\s*(?:(\d+)h)?(?:(\d+)m(?!s))?(?:([\d.]+)s)?(?:([\d.]+)ms)?/i);
    if (!m || (!m[1] && !m[2] && !m[3] && !m[4])) return 0;
    return Math.ceil((Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0)) * 1000 + Number(m[4] || 0));
  }

  /** Vietnamese message for an HTTP error. who: "Gemini" | "Groq". */
  function apiErrorMessage(who, status, body, model) {
    var b = String(body || "");
    var detail = (b.match(/"message"\s*:\s*"([^"]{1,200})/) || [])[1] || "";
    if (status === 401 || status === 403 || /API key not valid|API_KEY_INVALID|invalid api key|Invalid API Key/i.test(b)) return "API key " + who + " không hợp lệ hoặc không có quyền. Kiểm tra lại trong ⚙ Cài đặt.";
    if (status === 429) {
      var w = retryAfterMs(0, b);
      return who + " báo hết lượt miễn phí hoặc gọi quá nhanh" + (w ? " (thử lại sau khoảng " + Math.max(1, Math.ceil(w / 1000)) + " giây)" : "") + ".";
    }
    if (status === 404) return who + ' không tìm thấy mô hình "' + (model || "") + '". Đổi mô hình trong ⚙ Cài đặt.';
    if (/terms|accept/i.test(detail) && who === "Groq") return "Groq yêu cầu chấp nhận điều khoản của mô hình đọc (Orpheus) trên trang console.groq.com trước khi dùng. " + detail;
    if (status === 413) return "File ghi âm quá lớn so với giới hạn của " + who + ".";
    if (status === 0) return "Không kết nối được tới " + who + ". Kiểm tra mạng.";
    if (status === 503 || /overloaded|UNAVAILABLE/i.test(b)) return who + " đang quá tải. Thử lại sau ít phút.";
    return who + " trả lỗi " + status + (detail ? ": " + detail : ".");
  }

  function isRetryable(status) {
    return status === 0 || status === 408 || status === 429 || status >= 500;
  }

  /** Gemini "think less" settings so answers come quickly. */
  function geminiThinking(model, deep) {
    var m = String(model || "").toLowerCase();
    if (/flash-lite/.test(m) && /gemini-3/.test(m)) return { thinkingLevel: "minimal" };
    if (/gemini-3|gemini-4|latest/.test(m)) return { thinkingLevel: deep ? "low" : "minimal" };
    if (/2\.5-flash/.test(m)) return { thinkingBudget: deep ? 512 : 0 };
    if (/2\.5-pro/.test(m)) return { thinkingBudget: 128 };
    return null;
  }

  // ------------------------------------------------------------------ misc
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function fmtTime(sec) {
    var s = Math.max(0, Math.round(Number(sec) || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function dateVi(ts) {
    var d = new Date(ts);
    return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  /** Plain-text export of a session. */
  function sessionText(s) {
    var lines = ["LuyenNoi — " + (s.title || "") + " — " + dateVi(s.started)];
    if (s.report) {
      var r = s.report;
      lines.push("", "Band ước lượng: " + bandText(r.overall) + "  (FC " + bandText(r.fc.band) + ", LR " + bandText(r.lr.band) + ", GRA " + bandText(r.gra.band) + ", P " + bandText(r.p.band) + ")", r.summaryVi);
      r.priorities.forEach(function (p, i) { lines.push((i + 1) + ". " + p.titleVi + " — " + p.howVi + (p.example ? " (" + p.example + ")" : "")); });
    }
    if (s.mode === "shadow") {
      lines.push("", "Khớp trung bình: " + (s.shadowAvg || 0) + "%");
      var sr = s.shadowReport;
      if (sr) {
        lines.push("Band ước lượng: Phát âm " + bandText(sr.p.band) + ", Trôi chảy " + bandText(sr.fc.band), sr.summaryVi);
        sr.priorities.forEach(function (p, i) { lines.push((i + 1) + ". " + p.titleVi + " — " + p.howVi + (p.example ? " (" + p.example + ")" : "")); });
      }
    }
    lines.push("");
    (s.turns || []).forEach(function (t, i) {
      lines.push("#" + (i + 1) + (t.part ? " Part " + t.part : "") + " — " + t.question);
      lines.push("Bạn: " + (t.answer || "(không trả lời)"));
      if (t.feedback && t.feedback.improved) lines.push("Gợi ý: " + t.feedback.improved);
      lines.push("");
    });
    return lines.join("\n");
  }


  // ------------------------------------------------------------------ shadowing
  /** Words of a sentence for comparison: lower case, curly quotes straightened, punctuation dropped. */
  function wordTokens(text) {
    return String(text || "")
      .replace(/[\u2018\u2019\u02bc]/g, "'")
      .split(/\s+/)
      .map(function (raw) {
        return { raw: raw, key: raw.toLowerCase().replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "").replace(/^'+|'+$/g, "") };
      })
      .filter(function (t) { return t.key; });
  }
  function similar(a, b) {
    if (a === b) return 1;
    var n = a.length, m = b.length;
    if (!n || !m) return 0;
    var prev = [], cur = [];
    for (var j = 0; j <= m; j++) prev[j] = j;
    for (var i = 1; i <= n; i++) {
      cur = [i];
      for (var k = 1; k <= m; k++) cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + (a[i - 1] === b[k - 1] ? 0 : 1));
      prev = cur;
    }
    return 1 - prev[m] / Math.max(n, m);
  }
  var NUMBER_WORDS = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", twenty: "20", hundred: "100" };
  function sameWord(a, b) {
    if (a === b) return true;
    if ((NUMBER_WORDS[a] || a) === (NUMBER_WORDS[b] || b)) return true;
    return a.replace(/'/g, "") === b.replace(/'/g, "");
  }

  /**
   * Line up what was said (hyp) against the model sentence (ref).
   * items: [{op: "ok"|"near"|"sub"|"miss"|"extra", ref, said}] in reading order.
   * score: % of model words said right (near counts half).
   */
  function alignWords(refText, hypText) {
    var R = wordTokens(refText), H = wordTokens(hypText);
    var n = R.length, m = H.length, i, j;
    var cost = function (a, b) {
      if (sameWord(a.key, b.key)) return 0;
      return a.key.length > 3 && similar(a.key, b.key) >= 0.75 ? 0.6 : 1.4;
    };
    var D = [], B = [];
    for (i = 0; i <= n; i++) { D.push(new Array(m + 1)); B.push(new Array(m + 1)); }
    D[0][0] = 0;
    for (i = 1; i <= n; i++) { D[i][0] = i; B[i][0] = "miss"; }
    for (j = 1; j <= m; j++) { D[0][j] = j; B[0][j] = "extra"; }
    for (i = 1; i <= n; i++) {
      for (j = 1; j <= m; j++) {
        var diag = D[i - 1][j - 1] + cost(R[i - 1], H[j - 1]), up = D[i - 1][j] + 1, left = D[i][j - 1] + 1;
        if (diag <= up && diag <= left) { D[i][j] = diag; B[i][j] = "diag"; }
        else if (up <= left) { D[i][j] = up; B[i][j] = "miss"; }
        else { D[i][j] = left; B[i][j] = "extra"; }
      }
    }
    var items = [];
    i = n; j = m;
    while (i > 0 || j > 0) {
      var b = B[i][j];
      if (b === "diag") {
        var r = R[i - 1], h = H[j - 1];
        var op = sameWord(r.key, h.key) ? "ok" : r.key.length > 3 && similar(r.key, h.key) >= 0.75 ? "near" : "sub";
        items.push({ op: op, ref: r.raw, said: h.raw });
        i--; j--;
      } else if (b === "miss") {
        items.push({ op: "miss", ref: R[i - 1].raw, said: "" });
        i--;
      } else {
        items.push({ op: "extra", ref: "", said: H[j - 1].raw });
        j--;
      }
    }
    items.reverse();
    var ok = 0, near = 0, extra = 0;
    items.forEach(function (x) { if (x.op === "ok") ok++; else if (x.op === "near") near++; else if (x.op === "extra") extra++; });
    var score = n ? Math.round(Math.max(0, (ok + near * 0.5 - extra * 0.25) / n) * 100) : 0;
    return { items: items, ok: ok, near: near, total: n, extra: extra, score: Math.min(100, score) };
  }

  /** Split pasted text into practice chunks: sentences, long ones cut at commas, about 25 words at most. */
  function splitSentences(text) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    var parts = clean.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [clean];
    var out = [];
    parts.forEach(function (p) {
      p = p.trim();
      if (!p) return;
      var words = p.split(" ");
      if (words.length <= 25) return out.push(p);
      var cur = [];
      words.forEach(function (w) {
        cur.push(w);
        if ((cur.length >= 10 && /[,;:]$/.test(w)) || cur.length >= 25) { out.push(cur.join(" ")); cur = []; }
      });
      if (cur.length) out.push(cur.join(" "));
    });
    return out.filter(function (x) { return /[a-z]/i.test(x); }).slice(0, 60);
  }

  function shadowPrompt(o) {
    return [
      "Write a short natural spoken English passage for SHADOWING practice (the learner listens and repeats each sentence).",
      "Topic: " + (o.topic || "an everyday IELTS Speaking topic of your choice") + ".",
      "Style: how a confident band " + (o.target || 7) + "–8 IELTS candidate would answer aloud: first person, contractions, linking words, 2–3 useful topic collocations, no rare or academic words.",
      "Exactly " + (o.count || 6) + " sentences, each 8–20 words, together forming one coherent answer.",
      'Return JSON only: {"title":"short English title","sentences":["...", "..."],"focusVi":"one short Vietnamese note on what to imitate (stress, linking, intonation)"}'
    ].join("\n");
  }
  function normalizeShadow(o) {
    if (!o || !Array.isArray(o.sentences)) return null;
    var list = o.sentences.map(function (x) { return str(x, 300); }).filter(function (x) { return x && /[a-z]/i.test(x); }).slice(0, 12);
    if (!list.length) return null;
    return { title: str(o.title, 80) || "AI", sentences: list, focusVi: str(o.focusVi, 300) };
  }

  // ------------------------------------------------------------------ IPA
  /** Dictionary key for a word as written in a transcript: lower case, edge punctuation dropped. */
  function ipaKey(token) {
    return String(token || "").toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "").replace(/^'+|'+$/g, "");
  }

  var SYS_IPA =
    "You are a careful English phonetics teacher. You give dictionary IPA transcriptions in standard Southern British English, as printed in the Cambridge and Oxford learner's dictionaries. Reply with valid JSON only.";

  function ipaPrompt(words) {
    return [
      "Give the IPA of each word below, as a learner's dictionary prints it in British English:",
      "- no slashes or brackets; mark primary stress ˈ (and secondary ˌ) for words of two or more syllables;",
      "- the usual (strong) dictionary form; for a word with two common pronunciations, give the most common one;",
      "- a number: how it is read aloud; a filler (um, uh, er): its sound; a name or place: its usual English pronunciation;",
      "- a hyphenated word: both parts, separated by a space.",
      "Words: " + JSON.stringify(words),
      'Return JSON {"ipa": {"word": "ipa", ...}} with every word above as a key, spelled exactly as given.'
    ].join("\n");
  }

  function normalizeIpa(obj, words) {
    var src = obj && typeof obj === "object" ? (obj.ipa && typeof obj.ipa === "object" ? obj.ipa : obj) : {};
    var lower = {};
    Object.keys(src).forEach(function (k) { lower[ipaKey(k)] = src[k]; });
    var out = {};
    (words || []).forEach(function (w) {
      var v = str(lower[w], 80).replace(/^[\/\[]+|[\/\]]+$/g, "").trim();
      if (v && /[^a-z0-9\s]/i.test(v + "ˈ") && v.length <= 60) out[w] = v;
    });
    return out;
  }

  // ------------------------------------------------------------------ shadowing feedback
  function alignSummary(a) {
    if (!a || !a.items) return "";
    var out = [];
    a.items.forEach(function (x) {
      if (x.op === "near" || x.op === "sub") out.push('"' + x.ref + '" heard as "' + x.said + '"');
      else if (x.op === "miss") out.push('"' + x.ref + '" missing');
      else if (x.op === "extra") out.push('extra "' + x.said + '"');
    });
    return out.slice(0, 12).join("; ");
  }

  function paceLine(o) {
    if (!o.spoken || !o.modelSec) return "";
    return "Duration: learner " + Number(o.spoken).toFixed(1) + " s, model " + (o.measured ? "" : "about ") + Number(o.modelSec).toFixed(1) + " s (ratio " + (o.spoken / o.modelSec).toFixed(2) + ").";
  }

  var SHADOW_NOTE =
    "This is a SHADOWING drill: the learner listened to a model sentence and repeated it with the same rhythm and intonation. Judge only delivery (sounds, word stress, linking, sentence stress, intonation, rhythm, pace), not ideas, vocabulary or grammar. The speech recogniser may also mishear correct speech, so treat recogniser differences as clues, not proof.";

  /** Feedback on one shadowed sentence. o: {ref, said, align, spoken, modelSec, measured, hasAudio, target} */
  function shadowFeedbackPrompt(o) {
    var lines = [
      learner(o.target),
      SHADOW_NOTE,
      'Model sentence: "' + str(o.ref, 400) + '"',
      'Recogniser heard: "' + (str(o.said, 600) || "(nothing)") + '"',
      "Word match: " + (o.align ? o.align.score : 0) + "%" + (alignSummary(o.align) ? " (" + alignSummary(o.align) + ")" : ""),
      paceLine(o),
      o.hasAudio
        ? "You also receive the learner's recording. Base every comment on what you HEAR compared with how a natural speaker says the model sentence."
        : "You do NOT have the audio, only the recogniser output and timing. Infer likely problems from misheard or missing words and pace, say in Vietnamese that this is an estimate without audio, and do not invent problems for words that matched.",
      "",
      "Return JSON:",
      "{",
      ' "band": {"p": n, "fc": n},   // rough IELTS estimate (1-9, half bands) for Pronunciation and delivery fluency in THIS sentence only; shadowing is easier than free speech, so be strict',
      ' "summaryVi": "1-2 câu: câu này nói tốt chỗ nào, vấn đề lớn nhất là gì",',
      ' "sounds": [{"word": "word from the model sentence", "ipa": "IPA of the correct pronunciation", "issueVi": "bạn đang đọc sai thế nào", "fixVi": "cách sửa cụ thể (khẩu hình, lưỡi, âm cuối…)"}],   // max 4, most important first',
      ' "stressVi": "trọng âm từ và nhấn câu: từ nào cần nhấn trong câu này", ',
      ' "linkingVi": "nối âm / nuốt âm tự nhiên trong câu này, ví dụ cụ thể (e.g. \'work_on_it\')",',
      ' "intonationVi": "ngữ điệu và nhịp: lên/xuống ở đâu, ngắt hơi ở đâu (đánh dấu bằng /)",',
      ' "tipVi": "một việc cụ thể nên làm ở lần nói lại tiếp theo"',
      "}",
      "Leave a field empty when there is nothing useful to say. Remove the // comments."
    ];
    return lines.filter(function (l) { return l !== ""; }).join("\n");
  }

  function normalizeShadowFeedback(obj) {
    if (!obj || typeof obj !== "object") return null;
    var fb = {
      summaryVi: str(obj.summaryVi, 600),
      sounds: arr(obj.sounds, 6).map(function (x) { return { word: str(x && x.word, 60), ipa: str(x && x.ipa, 80), issueVi: str(x && x.issueVi, 300), fixVi: str(x && x.fixVi, 300) }; }).filter(function (x) { return x.word && (x.issueVi || x.fixVi); }),
      stressVi: str(obj.stressVi, 400),
      linkingVi: str(obj.linkingVi, 400),
      intonationVi: str(obj.intonationVi, 400),
      tipVi: str(obj.tipVi, 300)
    };
    var b = obj.band || {};
    fb.band = { p: band(b.p), fc: band(b.fc) };
    return fb.summaryVi || fb.sounds.length || fb.tipVi ? fb : null;
  }

  /** Band estimate after a whole shadowing set. o: {title, items:[{ref, said, score, spoken, modelSec}], hasAudio, audioNote, target} */
  function shadowReportPrompt(o) {
    var lines = [
      learner(o.target),
      SHADOW_NOTE,
      "Estimate what IELTS Speaking band the learner's delivery in this drill suggests for two criteria: Pronunciation (P) and Fluency (FC, here only the delivery side: pace, rhythm, smooth chunks, hesitation). Use the official band descriptors. Shadowing is easier than free speech, so be strict and say so if the estimate is likely higher than in a real test.",
      o.hasAudio
        ? "You receive recordings of the learner's best attempt for some sentences. " + (o.audioNote || "") + " Base Pronunciation on what you HEAR."
        : "You do NOT have the audio. Give a cautious estimate from the recogniser output, word match and pace, and say in Vietnamese that it is an estimate without audio.",
      "",
      'Set: "' + str(o.title, 100) + '"'
    ];
    (o.items || []).forEach(function (t, i) {
      lines.push(
        "#" + (i + 1) + ' Model: "' + str(t.ref, 400) + '"',
        '   Heard: "' + (str(t.said, 600) || "(nothing)") + '" · match ' + (t.score || 0) + "%" + (t.spoken && t.modelSec ? " · " + Number(t.spoken).toFixed(1) + " s vs model " + Number(t.modelSec).toFixed(1) + " s" : "") + (alignSummary(t.align) ? " · " + alignSummary(t.align) : "")
      );
    });
    lines.push(
      "",
      "Return JSON:",
      "{",
      ' "p": {"band": n, "commentVi": "2-3 câu về phát âm: âm nào hay sai, trọng âm, ngữ điệu"},',
      ' "fc": {"band": n, "commentVi": "2-3 câu về nhịp, tốc độ, ngắt hơi, độ liền mạch"},',
      ' "summaryVi": "1-2 câu tổng kết, nói rõ đây là ước lượng từ bài nói theo",',
      ' "priorities": [{"titleVi": "việc nên luyện", "howVi": "cách luyện cụ thể", "example": "English example from this set"}],   // 2-3',
      ' "nextBandVi": "1-2 câu: cần sửa gì về phát âm và nhịp để lên nửa band tiếp theo"',
      "}",
      "Bands are 1-9, half bands allowed. Remove the // comments."
    );
    return lines.join("\n");
  }

  function normalizeShadowReport(obj) {
    if (!obj || typeof obj !== "object") return null;
    function crit(c) { c = c || {}; return { band: band(c.band), commentVi: str(c.commentVi, 600) }; }
    var r = {
      p: crit(obj.p),
      fc: crit(obj.fc),
      summaryVi: str(obj.summaryVi, 600),
      priorities: arr(obj.priorities, 4).map(function (x) { return { titleVi: str(x && x.titleVi, 160), howVi: str(x && x.howVi, 400), example: str(x && x.example, 300) }; }).filter(function (x) { return x.titleVi; }),
      nextBandVi: str(obj.nextBandVi, 600)
    };
    return r.p.band || r.fc.band ? r : null;
  }

  var api = {
    SETTINGS_KEY: SETTINGS_KEY, DEFAULTS: DEFAULTS, GEMINI_VOICES: GEMINI_VOICES, GROQ_VOICES: GROQ_VOICES,
    normalizeSettings: normalizeSettings, activeBrain: activeBrain, keysFromNgheSongNgu: keysFromNgheSongNgu,
    overallBand: overallBand, band: band, bandText: bandText, bandLevel: bandLevel, nextStep: nextStep, levelSummary: levelSummary, CRIT_VI: CRIT_VI, BAND_LEVELS: BAND_LEVELS,
    speakingMetrics: speakingMetrics, totalMetrics: totalMetrics, metricsForPrompt: metricsForPrompt, unclearSegments: unclearSegments,
    extractJson: extractJson,
    SYS_EXAMINER: SYS_EXAMINER, SYS_COACH: SYS_COACH, SYS_PARTNER: SYS_PARTNER, WHISPER_PROMPT: WHISPER_PROMPT,
    scriptPrompt: scriptPrompt, normalizeScript: normalizeScript, followUpPrompt: followUpPrompt,
    answerFeedbackPrompt: answerFeedbackPrompt, normalizeFeedback: normalizeFeedback,
    reportPrompt: reportPrompt, normalizeReport: normalizeReport,
    questionPrompt: questionPrompt, chatPrompt: chatPrompt, normalizeChat: normalizeChat, geminiTranscribePrompt: geminiTranscribePrompt,
    encodeWav: encodeWav, pcm16ToWav: pcm16ToWav, isWav: isWav, rateFromMime: rateFromMime, chunkText: chunkText,
    extForMime: extForMime, geminiMime: geminiMime, retryAfterMs: retryAfterMs, apiErrorMessage: apiErrorMessage, isRetryable: isRetryable,
    geminiThinking: geminiThinking, uid: uid, fmtTime: fmtTime, dateVi: dateVi, sessionText: sessionText, str: str,
    wordTokens: wordTokens, alignWords: alignWords, splitSentences: splitSentences, shadowPrompt: shadowPrompt, normalizeShadow: normalizeShadow,
    ipaKey: ipaKey, SYS_IPA: SYS_IPA, ipaPrompt: ipaPrompt, normalizeIpa: normalizeIpa,
    shadowFeedbackPrompt: shadowFeedbackPrompt, normalizeShadowFeedback: normalizeShadowFeedback, shadowReportPrompt: shadowReportPrompt, normalizeShadowReport: normalizeShadowReport
  };
  Object.keys(api).forEach(function (k) { LN[k] = api[k]; });
  if (typeof module !== "undefined" && module.exports) module.exports = LN;
})(typeof window !== "undefined" ? window : globalThis);
