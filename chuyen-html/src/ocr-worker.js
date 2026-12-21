/* Worker for reading text in images: Tesseract.js, plus a fallback so the
   language data can also be served as base64 text where .gz files can't be. */
const realFetch = self.fetch.bind(self);
self.fetch = async (url, opts) => {
  const res = await realFetch(url, opts);
  if (res.ok || !/\.traineddata\.gz$/.test(String(url))) return res;
  const alt = await realFetch(String(url) + ".b64.txt");
  if (!alt.ok) return res;
  const bin = atob((await alt.text()).trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes);
};
importScripts("../vendor/tesseract/worker.min.js");
