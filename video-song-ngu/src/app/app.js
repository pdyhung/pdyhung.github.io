/* VideoSongNgu: entry point — storage, header, routing (#/, #/p/<id>, #/d/<id>, #/words, #/review). */
import { openDb } from "../storage/db.js";
import { createMemoryDb } from "../storage/memory-db.js";
import { createRepo } from "../storage/repo.js";
import { attachRepo } from "./services.js";
import { initJobs, runningJobs } from "./jobs.js";
import { h, clear, toast } from "../ui/dom.js";
import { renderLibrary } from "../ui/library.js";
import { renderPlayer } from "../ui/player-view.js";
import { renderDictation } from "../ui/dictation-view.js";
import { renderWordbook, renderReview } from "../ui/wordbook-view.js";
import { toggleSettings } from "../ui/settings-panel.js";
import { dueCount } from "../core/review.js";

let repo;
let cleanup = null;
let routeToken = 0;
const view = document.getElementById("view");
const reviewLink = document.getElementById("nav-review");

async function start() {
  let db;
  try {
    db = await openDb();
  } catch (err) {
    db = createMemoryDb();
    toast("Không mở được bộ nhớ của trình duyệt (" + err.message + "). Dữ liệu sẽ mất khi đóng tab.", { kind: "error", ms: 15000 });
  }
  repo = createRepo(db);
  attachRepo(repo);
  initJobs(repo);
  document.getElementById("nav-settings").addEventListener("click", () => toggleSettings());
  repo.onChange((what) => {
    if (what === "wordbook") updateDue();
  });
  addEventListener("hashchange", route);
  addEventListener("beforeunload", (e) => {
    if (Object.values(runningJobs()).some((j) => j.kind === "asr")) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
  updateDue();
  setInterval(updateDue, 60000);
  route();
}

async function updateDue() {
  const n = dueCount(await repo.loadWordbook(), Date.now());
  reviewLink.textContent = "🔁 Ôn tập" + (n ? " (" + n + ")" : "");
}

async function route() {
  const token = ++routeToken;
  if (cleanup) {
    try {
      cleanup();
    } catch (err) {
      console.error(err);
    }
    cleanup = null;
  }
  clear(view);
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/p\/([\w-]+)(?:\?t=(\d+))?/);
  const d = hash.match(/^#\/d\/([\w-]+)(?:\?t=(\d+))?/);
  document.querySelectorAll(".nsn-nav a").forEach((a) => a.classList.toggle("nsn-active", hash.startsWith(a.getAttribute("href")) && (a.getAttribute("href") !== "#/" || hash === "#/" || !!m || !!d)));
  document.title = "VideoSongNgu — xem video phụ đề song ngữ Anh–Việt";
  let c;
  try {
    if (m) c = await renderPlayer(view, m[1], m[2] != null ? Number(m[2]) : null);
    else if (d) c = await renderDictation(view, d[1], d[2] != null ? Number(d[2]) : null);
    else if (hash.startsWith("#/words")) c = await renderWordbook(view);
    else if (hash.startsWith("#/review")) c = await renderReview(view);
    else c = await renderLibrary(view);
  } catch (err) {
    console.error(err);
    view.append(h("div.nsn-empty.nsn-error", { text: "Có lỗi khi mở trang: " + err.message }));
  }
  if (token !== routeToken) {
    if (typeof c === "function") c();
    return;
  }
  cleanup = typeof c === "function" ? c : null;
}

start();
