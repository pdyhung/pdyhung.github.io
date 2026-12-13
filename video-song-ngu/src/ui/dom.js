/* Small DOM helpers: element builder (text only, never raw HTML from data), toasts, dialogs, downloads. */

/** h("div.cls#id", { attrs / on* handlers / dataset }, ...children) */
export function h(tag, props, ...children) {
  const m = String(tag).match(/^([a-z0-9-]+)((?:[.#][\w-]+)*)$/i);
  const el = document.createElement(m ? m[1] : "div");
  if (m && m[2]) {
    for (const part of m[2].match(/[.#][\w-]+/g)) {
      if (part[0] === ".") el.classList.add(part.slice(1));
      else el.id = part.slice(1);
    }
  }
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "dataset") Object.assign(el.dataset, v);
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k in el && typeof v !== "string" && k !== "list") el[k] = v;
      else if (v === true) el.setAttribute(k, "");
      else el.setAttribute(k, String(v));
    }
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children) {
    if (c == null || c === false) continue;
    if (Array.isArray(c)) append(el, c);
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
  return el;
}

let toastBox = null;
/** Short message at the bottom. options: { action: { label, run }, ms, kind: "error" | "ok" } */
export function toast(message, options) {
  const o = options || {};
  if (!toastBox) toastBox = h("div.nsn-toasts", { role: "status", "aria-live": "polite" });
  const host = document.fullscreenElement || document.body; // visible in full screen too
  if (toastBox.parentNode !== host) host.append(toastBox);
  const el = h("div.nsn-toast" + (o.kind ? ".nsn-toast-" + o.kind : ""), null, h("span", { text: message }));
  const close = () => el.remove();
  if (o.action) el.append(h("button.nsn-link", { type: "button", onclick: () => { close(); o.action.run(); } }, o.action.label));
  el.append(h("button.nsn-x", { type: "button", title: "Đóng", "aria-label": "Đóng", onclick: close }, "×"));
  toastBox.append(el);
  setTimeout(close, o.ms || (o.action ? 8000 : o.kind === "error" ? 9000 : 4000));
  return close;
}

/** Modal dialog. build(close) returns the content element. Resolves with the value passed to close(). */
export function modal(title, build, options) {
  const o = options || {};
  return new Promise((resolve) => {
    const dialog = h("dialog.nsn-modal" + (o.wide ? ".nsn-modal-wide" : ""));
    const close = (value) => {
      dialog.close();
      dialog.remove();
      resolve(value);
    };
    dialog.append(
      h("div.nsn-modal-head", null, h("h2", { text: title }), h("button.nsn-x", { type: "button", title: "Đóng", "aria-label": "Đóng", onclick: () => close(undefined) }, "×")),
      build(close)
    );
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      if (!o.persistent) close(undefined);
    });
    document.body.append(dialog);
    dialog.showModal();
  });
}

export function confirmDialog(title, message, okLabel, danger) {
  return modal(title, (close) =>
    h(
      "div.nsn-modal-body",
      null,
      h("p", { text: message }),
      h(
        "div.nsn-actions",
        null,
        h("button.nsn-btn", { type: "button", onclick: () => close(false) }, "Hủy"),
        h("button.nsn-btn" + (danger ? ".nsn-danger" : ".nsn-primary"), { type: "button", onclick: () => close(true) }, okLabel || "Đồng ý")
      )
    )
  ).then((v) => v === true);
}

export function promptDialog(title, label, value) {
  return modal(title, (close) => {
    const input = h("input.nsn-input", { type: "text", value: value || "", "aria-label": label });
    const form = h(
      "form.nsn-modal-body",
      { onsubmit: (e) => { e.preventDefault(); close(input.value.trim()); } },
      h("label.nsn-field", null, h("span", { text: label }), input),
      h("div.nsn-actions", null, h("button.nsn-btn", { type: "button", onclick: () => close(undefined) }, "Hủy"), h("button.nsn-btn.nsn-primary", { type: "submit" }, "Lưu"))
    );
    setTimeout(() => input.select(), 0);
    return form;
  });
}

/** Save text/Blob as a file. */
export function download(fileName, content, type) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: type || "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = h("a", { href: url, download: fileName });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** File name safe on Windows. */
export function safeFileName(name) {
  return String(name || "bai-nghe").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "bai-nghe";
}

export function formatBytes(n) {
  const b = Number(n) || 0;
  if (b < 1024 * 1024) return Math.max(1, Math.round(b / 1024)) + " KB";
  if (b < 1024 * 1024 * 1024) return (b / 1048576).toFixed(b < 10 * 1048576 ? 1 : 0).replace(".", ",") + " MB";
  return (b / 1073741824).toFixed(1).replace(".", ",") + " GB";
}

export function formatDuration(ms) {
  const s = Math.round((Number(ms) || 0) / 1000);
  if (s < 60) return s + " giây";
  const m = Math.floor(s / 60);
  if (m < 60) return m + " phút" + (s % 60 ? " " + (s % 60) + " giây" : "");
  return Math.floor(m / 60) + " giờ " + (m % 60) + " phút";
}
