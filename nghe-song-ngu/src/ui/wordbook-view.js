/* Word book page (search, delete with undo, play the sentence again, CSV export/import) and review (flashcards). */
import { h, clear, toast, download } from "./dom.js";
import { filterEntries, toCsv, clock, formatDate, replaceEntry, upsert } from "../core/wordbook.js";
import { dueEntries, dueCount, reviewEntry, dueLabel, reviewBox } from "../core/review.js";
import { getRepo, speak } from "../app/services.js";

export async function renderWordbook(root) {
  const repo = getRepo();
  const search = h("input.nsn-input.nsn-search", { type: "search", placeholder: "Tìm từ, nghĩa, câu… (không cần gõ dấu)", "aria-label": "Tìm trong sổ từ" });
  const count = h("span.nsn-muted");
  const importInput = h("input", { type: "file", accept: ".csv,text/csv", hidden: true });
  const reviewBtn = h("a.nsn-btn.nsn-primary", { href: "#/review" }, "Ôn tập");
  const table = h("div.nsn-words");
  root.append(
    h(
      "section.nsn-wordbook",
      null,
      h("div.nsn-section-head", null, h("h1", { text: "📒 Sổ từ vựng" }), count, h("span.nsn-spacer"), reviewBtn),
      h(
        "div.nsn-toolbar",
        null,
        search,
        h("button.nsn-btn", { type: "button", onclick: exportCsv, title: "Mở được bằng Excel (đúng tiếng Việt)" }, "⤓ Xuất CSV"),
        h("button.nsn-btn", { type: "button", onclick: () => importInput.click(), title: "Nhập CSV của app này, SubSongNgu hoặc DocSongNgu" }, "⤒ Nhập CSV"),
        importInput
      ),
      table
    )
  );

  let list = [];
  async function load() {
    list = await repo.loadWordbook();
    render();
  }

  function render() {
    const shown = filterEntries(list, search.value);
    const due = dueCount(list, Date.now());
    count.textContent = list.length + " từ" + (search.value ? " · " + shown.length + " khớp" : "");
    reviewBtn.textContent = "Ôn tập" + (due ? " (" + due + ")" : "");
    clear(table);
    if (!shown.length) {
      table.append(h("div.nsn-empty", { text: list.length ? "Không có từ nào khớp." : "Chưa có từ nào. Khi nghe, bấm vào một từ rồi bấm ☆ Lưu." }));
      return;
    }
    for (const e of shown.slice(0, 500)) table.append(row(e));
    if (shown.length > 500) table.append(h("div.nsn-muted.nsn-pad", { text: "…và " + (shown.length - 500) + " từ nữa (gõ để tìm)." }));
  }

  function row(e) {
    const link = e.projectId && e.startMs != null ? h("a.nsn-btn.nsn-small", { href: "#/p/" + e.projectId + "?t=" + e.startMs, title: "Mở bài và nghe lại câu này" }, "▶ " + clock(e.startMs)) : null;
    return h(
      "article.nsn-word",
      null,
      h(
        "div.nsn-word-main",
        null,
        h("div", null, h("strong.nsn-word-text", { text: e.word }), e.phonetic ? h("span.nsn-card-ipa", { text: " /" + e.phonetic + "/" }) : null, " ", h("button.nsn-link", { type: "button", title: "Nghe phát âm", onclick: () => speak(e.word, "en") }, "🔊")),
        h("div", { text: e.meaning }),
        e.sentence ? h("div.nsn-word-ex", null, h("span", { text: "“" + e.sentence + "”" }), e.sentenceTranslation ? h("div.nsn-muted", { text: e.sentenceTranslation }) : null) : null,
        h("div.nsn-muted.nsn-small-text", { text: [e.sourceTitle, formatDate(e.addedAt), "hộp " + reviewBox(e) + " · " + dueLabel(e, Date.now())].filter(Boolean).join(" · ") })
      ),
      h(
        "div.nsn-item-side",
        null,
        link,
        h("button.nsn-btn.nsn-small", {
          type: "button",
          title: "Xóa",
          "aria-label": "Xóa " + e.word,
          onclick: async () => {
            await repo.deleteWord(e.word);
            toast("Đã xóa “" + e.word + "”.", { action: { label: "Hoàn tác", run: async () => repo.storeWordbook(upsert(await repo.loadWordbook(), e)) } });
          }
        }, "🗑")
      )
    );
  }

  function exportCsv() {
    if (!list.length) {
      toast("Sổ từ đang trống.");
      return;
    }
    const d = new Date();
    download("so-tu-nghesongngu-" + d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") + ".csv", toCsv(list), "text/csv;charset=utf-8");
  }

  importInput.addEventListener("change", async () => {
    const f = importInput.files[0];
    importInput.value = "";
    if (!f) return;
    try {
      const r = await repo.importWords(await f.text());
      toast("Đã nhập " + r.added + " từ" + (r.skipped ? " (bỏ qua " + r.skipped + " từ đã có / trống)" : "") + ".", { kind: "ok" });
    } catch (err) {
      toast(err.message, { kind: "error" });
    }
  });
  search.addEventListener("input", render);
  const off = repo.onChange((what) => {
    if (what === "wordbook") load();
  });
  await load();
  return off;
}

export async function renderReview(root) {
  const repo = getRepo();
  const box = h("div.nsn-review");
  root.append(h("section.nsn-review-page", null, h("div.nsn-section-head", null, h("h1", { text: "🔁 Ôn tập từ vựng" }), h("span.nsn-spacer"), h("a.nsn-btn", { href: "#/words" }, "📒 Sổ từ")), box));
  let queue = [];
  let reviewAll = false;
  let done = 0;
  const player = h("audio", { preload: "none" });
  let playerUrl = "";
  let stopAt = null;
  player.addEventListener("timeupdate", () => {
    if (stopAt != null && player.currentTime * 1000 >= stopAt) {
      player.pause();
      stopAt = null;
    }
  });

  async function playSentence(e) {
    const blob = await repo.getAudio(e.projectId);
    if (!blob) {
      toast("Bài nghe chứa câu này đã bị xóa khỏi thư viện.");
      return;
    }
    if (playerUrl) URL.revokeObjectURL(playerUrl);
    playerUrl = URL.createObjectURL(blob);
    player.src = playerUrl;
    player.currentTime = e.startMs / 1000;
    stopAt = e.endMs || e.startMs + 8000;
    player.play().catch(() => {});
  }

  async function next() {
    const list = await repo.loadWordbook();
    queue = reviewAll ? list.slice().sort(() => Math.random() - 0.5) : dueEntries(list, Date.now());
    show();
  }

  function show() {
    clear(box);
    const e = queue[0];
    if (!e) {
      box.append(
        h("div.nsn-empty", null, h("p", { text: done ? "Xong! Bạn đã ôn " + done + " thẻ. 🎉" : "Không có từ nào đến hạn ôn." }), h("button.nsn-btn", { type: "button", onclick: () => { reviewAll = true; next(); } }, "Ôn tất cả từ (không tính lịch)"))
      );
      return;
    }
    let flipped = false;
    const back = h(
      "div.nsn-flash-back",
      { hidden: true },
      h("div.nsn-flash-meaning", { text: e.meaning || "(chưa có nghĩa)" }),
      e.sentence ? h("div.nsn-word-ex", null, "“" + e.sentence + "”", e.sentenceTranslation ? h("div.nsn-muted", { text: e.sentenceTranslation }) : null) : null,
      e.projectId && e.startMs != null ? h("button.nsn-btn.nsn-small", { type: "button", onclick: () => playSentence(e) }, "▶ Nghe lại câu trong bài") : null
    );
    const flipBtn = h("button.nsn-btn.nsn-primary", { type: "button" }, "Lật thẻ (Space)");
    const answers = h(
      "div.nsn-actions",
      { hidden: true },
      h("button.nsn-btn.nsn-danger", { type: "button", onclick: () => answer("again") }, "Quên (1)"),
      h("button.nsn-btn.nsn-primary", { type: "button", onclick: () => answer("good") }, "Nhớ (2)")
    );
    const flip = () => {
      flipped = true;
      back.hidden = false;
      flipBtn.hidden = true;
      answers.hidden = false;
    };
    flipBtn.onclick = flip;
    box.append(
      h("div.nsn-muted", { text: queue.length + " thẻ còn lại" + (reviewAll ? " (ôn tất cả)" : "") }),
      h(
        "div.nsn-flash",
        null,
        h("div.nsn-flash-word", null, e.word, " ", h("button.nsn-link", { type: "button", title: "Nghe phát âm", onclick: () => speak(e.word, "en") }, "🔊")),
        e.phonetic ? h("div.nsn-card-ipa", { text: "/" + e.phonetic + "/" }) : null,
        back
      ),
      h("div.nsn-actions.nsn-center", null, flipBtn),
      answers
    );
    box.onkey = (k) => {
      if (!flipped && (k === " " || k === "Enter")) flip();
      else if (flipped && k === "1") answer("again");
      else if (flipped && (k === "2" || k === " " || k === "Enter")) answer("good");
    };
    async function answer(a) {
      const list = await repo.loadWordbook();
      const updated = reviewEntry(e, a, Date.now());
      await repo.storeWordbook(replaceEntry(list, updated));
      done++;
      queue.shift();
      if (a === "again" && !reviewAll) queue.push(updated);
      show();
    }
  }

  const onKey = (ev) => {
    if (ev.target && /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
    if (box.onkey && [" ", "Enter", "1", "2"].includes(ev.key)) {
      ev.preventDefault();
      box.onkey(ev.key);
    }
  };
  document.addEventListener("keydown", onKey);
  await next();
  return () => {
    document.removeEventListener("keydown", onKey);
    player.pause();
    if (playerUrl) URL.revokeObjectURL(playerUrl);
  };
}
