/* Offline support: same-origin files are fetched from the network first (always fresh), cached copies are used
 * when offline. Dictionary shards and vendored libraries are cache-first (they rarely change). */
const CACHE = "nsn-v3";

/* Static hosts such as GitHub Pages can't send COOP/COEP headers. Adding them here makes the page
 * cross-origin isolated (multi-threaded WASM for on-device recognition) after the first reload. */
function isolate(res) {
  if (!res || res.status === 0 || res.type === "opaque" || res.type === "opaqueredirect") return res;
  const headers = new Headers(res.headers);
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: headers });
}
const SHELL = ["./", "index.html", "src/styles.css", "src/app/app.js", "assets/icons/icon.svg", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("nsn-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const stable = /\/(data\/dict|vendor)\//.test(url.pathname);
  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (stable) {
        const hit = await cache.match(e.request);
        if (hit) return isolate(hit);
      }
      try {
        const res = await fetch(e.request, stable ? undefined : { cache: "no-cache" });
        if (res.ok && res.type === "basic") cache.put(e.request, res.clone()).catch(() => {});
        return isolate(res);
      } catch (err) {
        const hit = await cache.match(e.request, { ignoreSearch: true });
        if (hit) return isolate(hit);
        throw err;
      }
    })()
  );
});
