/* In-memory store with the same interface as db.js (tests, and fallback when IndexedDB is unavailable). */

export function createMemoryDb() {
  const stores = new Map();
  const store = (name) => {
    if (!stores.has(name)) stores.set(name, new Map());
    return stores.get(name);
  };
  const clone = (v) => (v instanceof Blob ? v : v === undefined ? undefined : structuredClone(v));
  return {
    kind: "memory",
    async get(name, key) {
      return clone(store(name).get(key));
    },
    async put(name, key, value) {
      store(name).set(key, clone(value));
    },
    async delete(name, key) {
      store(name).delete(key);
    },
    async getAll(name) {
      return [...store(name).values()].map(clone);
    },
    async keys(name) {
      return [...store(name).keys()];
    }
  };
}
