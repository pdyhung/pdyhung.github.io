/* Tiny IndexedDB wrapper: key/value stores "projects", "audio" (Blob), "kv" (word book, caches). */

const DB_NAME = "videosongngu";
const DB_VERSION = 1;
export const STORES = ["projects", "audio", "kv"];

function promisify(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function openDb() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(new Error("Trình duyệt không hỗ trợ IndexedDB."));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const name of STORES) if (!db.objectStoreNames.contains(name)) db.createObjectStore(name);
    };
    req.onsuccess = () => resolve(wrap(req.result));
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("Dữ liệu đang bị một tab khác của app giữ. Đóng các tab VideoSongNgu khác rồi tải lại."));
  });
}

function wrap(db) {
  const tx = (name, mode) => db.transaction(name, mode).objectStore(name);
  const done = (store) =>
    new Promise((resolve, reject) => {
      store.transaction.oncomplete = () => resolve();
      store.transaction.onerror = () => reject(store.transaction.error);
      store.transaction.onabort = () => reject(store.transaction.error || new Error("Ghi dữ liệu bị hủy (có thể hết dung lượng)."));
    });
  return {
    kind: "indexeddb",
    get: (name, key) => promisify(tx(name, "readonly").get(key)),
    async put(name, key, value) {
      const s = tx(name, "readwrite");
      s.put(value, key);
      await done(s);
    },
    async delete(name, key) {
      const s = tx(name, "readwrite");
      s.delete(key);
      await done(s);
    },
    getAll: (name) => promisify(tx(name, "readonly").getAll()),
    keys: (name) => promisify(tx(name, "readonly").getAllKeys())
  };
}
