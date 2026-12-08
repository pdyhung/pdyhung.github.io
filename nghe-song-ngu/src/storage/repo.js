/* App data on top of a store (db.js or memory-db.js): projects, their audio, the word book, caches. */
import { upsert, removeWord, replaceEntry, importCsv, makeEntry } from "../core/wordbook.js";

const WORDBOOK_KEY = "wordbook";

export function createRepo(db) {
  const listeners = new Set();
  const emit = (what) => listeners.forEach((fn) => fn(what));

  async function listProjects() {
    const all = (await db.getAll("projects")) || [];
    return all.sort((a, b) => (b.openedAt || b.createdAt) - (a.openedAt || a.createdAt));
  }

  async function saveProject(project) {
    const p = Object.assign({}, project, { updatedAt: Date.now() });
    await db.put("projects", p.id, p);
    emit("projects");
    return p;
  }

  async function deleteProject(id) {
    await db.delete("projects", id);
    await db.delete("audio", id);
    emit("projects");
  }

  async function loadWordbook() {
    const list = await db.get("kv", WORDBOOK_KEY);
    return Array.isArray(list) ? list : [];
  }

  async function storeWordbook(list) {
    await db.put("kv", WORDBOOK_KEY, list);
    emit("wordbook");
    return list;
  }

  return {
    db: db,
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    listProjects: listProjects,
    getProject: (id) => db.get("projects", id),
    saveProject: saveProject,
    deleteProject: deleteProject,
    saveAudio: (id, blob) => db.put("audio", id, blob),
    getAudio: (id) => db.get("audio", id),
    loadWordbook: loadWordbook,
    storeWordbook: storeWordbook,
    async saveWord(data) {
      return storeWordbook(upsert(await loadWordbook(), makeEntry(data)));
    },
    async deleteWord(word) {
      return storeWordbook(removeWord(await loadWordbook(), word));
    },
    async replaceWord(entry) {
      return storeWordbook(replaceEntry(await loadWordbook(), entry));
    },
    async importWords(csvText) {
      const result = importCsv(await loadWordbook(), csvText);
      await storeWordbook(result.list);
      return result;
    },
    cacheGet: (key) => db.get("kv", "c|" + key),
    cacheSet: (key, value) => db.put("kv", "c|" + key, value)
  };
}
