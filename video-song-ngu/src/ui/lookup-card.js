/* Word card: meaning (offline dictionary → Google), pronunciation, save to word book, play the word in the
 * recording, AI explanation in context. Idea and behaviour from SubSongNgu's lookup card. */
import { h, clear, toast } from "./dom.js";
import { lookupOffline, lookupGtx, speak, getAiConfig, ai, getRepo } from "../app/services.js";
import { meaningFromResult, hasWord } from "../core/wordbook.js";
import { lookupForm } from "../core/words.js";
import { buildExplainPrompt, normalizeExplanation, AI_SYSTEM_EXPLAIN } from "../core/ai.js";
import { translateOne } from "../app/jobs.js";

let current = null;

export function closeLookup() {
  if (current) {
    current.el.remove();
    document.removeEventListener("mousedown", current.outside, true);
    const done = current.onClose;
    current = null;
    if (done) done();
  }
}

export function isLookupOpen() {
  return !!current;
}

function place(el, anchor) {
  const r = anchor.getBoundingClientRect();
  el.style.visibility = "hidden";
  // In full screen only the full-screen element is visible: put the card inside it, positioned on the viewport.
  const fs = document.fullscreenElement;
  el.style.position = fs ? "fixed" : "";
  (fs || document.body).append(el);
  const w = el.offsetWidth;
  const hgt = el.offsetHeight;
  let left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
  let top = r.bottom + 8;
  if (top + hgt > innerHeight - 8) top = Math.max(8, r.top - hgt - 8);
  el.style.left = left + (fs ? 0 : scrollX) + "px";
  el.style.top = top + (fs ? 0 : scrollY) + "px";
  el.style.visibility = "";
}

/**
 * opts: { text, anchor (element), lang ("en"|"vi": language of the text), sentence, sentenceTr, sentenceStart, sentenceEnd,
 *         word: { start, end } | null, project, onPlayRange(start, end), onClose, onSaved, prev, next }
 */
export async function openLookup(opts) {
  closeLookup();
  const isPhrase = /\s/.test(opts.text.trim());
  const query = isPhrase ? opts.text.trim().replace(/\s+/g, " ") : lookupForm(opts.text);
  const english = opts.lang !== "vi";
  const body = h("div.nsn-card-body", null, h("div.nsn-muted", { text: "Đang tra…" }));
  const saveBtn = h("button.nsn-btn.nsn-small", { type: "button", disabled: true }, "☆ Lưu");
  const buttons = h(
    "div.nsn-card-tools",
    null,
    h("button.nsn-btn.nsn-small", { type: "button", title: "Nghe phát âm (giọng máy)", onclick: () => speak(query, english ? "en" : "vi") }, "🔊"),
    opts.word && opts.onPlayRange
      ? h("button.nsn-btn.nsn-small", { type: "button", title: "Nghe đúng chỗ này trong bài", onclick: () => opts.onPlayRange(Math.max(0, opts.word.start - 150), opts.word.end + 200) }, "▶ Trong bài")
      : null,
    saveBtn
  );
  const head = h("div.nsn-card-head", null, h("strong.nsn-card-word", { text: query }), h("span.nsn-card-ipa"), h("button.nsn-x", { type: "button", title: "Đóng (Esc)", "aria-label": "Đóng", onclick: closeLookup }, "×"));
  const aiBox = h("div.nsn-card-ai", { hidden: true });
  const el = h("div.nsn-card", { role: "dialog", "aria-label": "Nghĩa của " + query }, head, aiBox, buttons, body);
  const outside = (e) => {
    if (!el.contains(e.target) && !(opts.anchor && opts.anchor.contains(e.target))) closeLookup();
  };
  current = { el: el, outside: outside, onClose: opts.onClose };
  place(el, opts.anchor);
  setTimeout(() => document.addEventListener("mousedown", outside, true), 0);

  let aiAnswer = null;
  let dictDone = false;
  let refreshSaved = () => {};
  let entryData = (word, meaningText, phonetic, headword, sentenceVi) => ({ word, headword: headword || "", phonetic: phonetic || "", meaning: meaningText, sentence: opts.sentence || "", sentenceTranslation: sentenceVi || opts.sentenceTr || "", sourceTitle: opts.project ? opts.project.name : "", projectId: opts.project ? opts.project.id : "", startMs: opts.sentenceStart, endMs: opts.sentenceEnd });
  // 🤖 meaning in this sentence (optional AI)
  const aiConfig = getAiConfig();
  const aiTask = (async () => {
  if (aiConfig.enabled && english && opts.sentence) {
    aiBox.hidden = false;
    aiBox.append(h("div.nsn-ai-title", { text: "🤖 Trong câu này" }), h("div.nsn-muted", { text: "AI đang phân tích…" }));
    try {
      const answer = await ai.callJson(
        AI_SYSTEM_EXPLAIN,
        buildExplainPrompt({ text: query, sentence: opts.sentence, prev: opts.prev, next: opts.next, translation: opts.sentenceTr, title: opts.project && opts.project.name }),
        700
      );
      const x = normalizeExplanation(answer.obj);
      if (!current || current.el !== el) return;
      clear(aiBox);
      if (!x) throw new Error("AI không trả lời được.");
      aiAnswer = x;
      aiBox.append(
        ...[h("div.nsn-ai-title", { text: "🤖 Trong câu này" }),
        h("div.nsn-ai-meaning", null, h("strong", { text: x.meaning }), x.pos ? h("span.nsn-pos", { text: x.pos }) : null),
        x.phrase && x.phrase.toLowerCase() !== query.toLowerCase()
          ? h(
              "div.nsn-ai-phrase",
              null,
              "Cụm: ",
              h("strong", { text: x.phrase }),
              " — " + x.phraseMeaning + " ",
              h("button.nsn-btn.nsn-small", {
                type: "button",
                onclick: async (e) => {
                  await getRepo().saveWord(entryData(x.phrase, [x.phraseMeaning, x.note].filter(Boolean).join(" — "), "", "", x.sentenceVi));
                  e.target.textContent = "★ Đã lưu cụm";
                  e.target.disabled = true;
                  if (opts.onSaved) opts.onSaved();
                }
              }, "☆ Lưu cụm")
            )
          : null,
        x.note ? h("div.nsn-ai-note", { text: x.note }) : null,
        x.sentenceVi ? h("div.nsn-ai-sentence", { text: "Câu: " + x.sentenceVi }) : null,
        answer.backupFor ? h("div.nsn-source", { text: answer.backupFor + " đang lỗi hoặc quá tải — trả lời bởi Groq (" + answer.model + ")" }) : null].filter(Boolean)
      );
      if (dictDone) refreshSaved();
      if (opts.anchor && opts.anchor.isConnected) place(el, opts.anchor);
    } catch (err) {
      if (current && current.el === el) clear(aiBox).append(h("div.nsn-ai-title", { text: "🤖 Trong câu này" }), h("div.nsn-muted", { text: err.message || String(err) }));
    }
  }
  })();

  const repo = getRepo();
  let result = null;
  const started = performance.now();
  try {
    if (english && !isPhrase) result = await lookupOffline(query);
    if (!result) {
      try {
        result = await lookupGtx(query, english ? "en" : "vi", english ? "vi" : "en");
      } catch (err) {
        result = { text: query, translation: await translateOne(query, english ? "en" : "vi", english ? "vi" : "en"), entries: [] };
      }
    }
  } catch (err) {
    if (current && current.el === el) clear(body).append(h("div.nsn-error", { text: "Không tra được: " + (err.message || err) + ". Kiểm tra mạng rồi thử lại." }));
    return;
  }
  if (!current || current.el !== el) return;
  el.dataset.ms = String(Math.round(performance.now() - started));
  clear(body);
  if (result.phonetic) head.querySelector(".nsn-card-ipa").textContent = "/" + result.phonetic + "/";
  if (result.headword && result.headword.toLowerCase() !== query.toLowerCase()) body.append(h("div.nsn-muted", { text: "→ " + result.headword + (result.note ? " (" + result.note + ")" : "") }));
  if (result.entries && result.entries.length) {
    for (const e of result.entries.slice(0, 4)) {
      body.append(h("div.nsn-sense", null, e.posVi ? h("span.nsn-pos", { text: e.posVi }) : null, h("ol", null, e.terms.slice(0, 4).map((t) => h("li", { text: t })))));
    }
  } else if (result.translation) {
    body.append(h("div.nsn-sense", null, h("div", { text: result.translation })));
  } else {
    body.append(h("div.nsn-muted", { text: "Không tìm thấy nghĩa." }));
  }
  if (result.source === "wiktionary") body.append(h("div.nsn-source", { text: "Từ điển Wiktionary (CC BY-SA 4.0)" }));
  else body.append(h("div.nsn-source", { text: "Google Dịch" }));

  const meaning = meaningFromResult(result);
  refreshSaved = async () => {
    const list = await repo.loadWordbook();
    const saved = hasWord(list, query);
    saveBtn.textContent = saved ? "★ Đã lưu" : "☆ Lưu";
    saveBtn.disabled = false;
    saveBtn.onclick = async () => {
      if (saved) await repo.deleteWord(query);
      else if (aiAnswer) await repo.saveWord(entryData(query, "Trong câu: " + aiAnswer.meaning + (aiAnswer.pos ? " (" + aiAnswer.pos + ")" : "") + " · " + meaningFromResult({ translation: result.translation, entries: (result.entries || []).slice(0, 1) }), result.phonetic, result.headword, aiAnswer.sentenceVi));
      else await repo.saveWord(entryData(query, meaning, result.phonetic, result.headword));
      if (opts.onSaved) opts.onSaved();
      refreshSaved();
    };
  };
  dictDone = true;
  refreshSaved();
  place(el, opts.anchor);
  await aiTask;

}

/** Selected text inside a container (for "bôi đen để dịch cụm"). */
export function selectedTextIn(container) {
  const sel = getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
  const range = sel.getRangeAt(0);
  if (!container.contains(range.commonAncestorContainer)) return null;
  const text = sel.toString().replace(/\s+/g, " ").trim();
  if (!text || text.length > 300) return null;
  return { text: text, rect: range.getBoundingClientRect() };
}

export function toastError(err) {
  toast(String((err && err.message) || err), { kind: "error" });
}
