/* LuyenNoi — DOM helpers: element builder (text only, never raw HTML from data), toasts, dialog, downloads. */
(function (root) {
  "use strict";
  var LN = root.LN;

  /** h("div.cls#id", { attrs / on* handlers }, ...children) */
  function h(tag, props) {
    var m = String(tag).match(/^([a-z0-9-]+)((?:[.#][\w-]+)*)$/i);
    var el = document.createElement(m ? m[1] : "div");
    if (m && m[2]) {
      m[2].match(/[.#][\w-]+/g).forEach(function (part) {
        if (part[0] === ".") el.classList.add(part.slice(1));
        else el.id = part.slice(1);
      });
    }
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === "text") el.textContent = v;
        else if (k === "class") el.className = v;
        else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
        else if (k === "value" || k === "checked" || k === "disabled" || k === "selected") el[k] = v;
        else if (v === true) el.setAttribute(k, "");
        else el.setAttribute(k, String(v));
      });
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  function clear(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
    return el;
  }

  var box = null;
  function toast(msg, kind, ms) {
    if (!box) {
      box = h("div.ln-toasts", { role: "status", "aria-live": "polite" });
      document.body.append(box);
    }
    var el = h("div.ln-toast" + (kind ? ".ln-toast-" + kind : ""), null, h("span", { text: msg }), h("button.ln-x", { type: "button", "aria-label": "Đóng", onclick: function () { el.remove(); } }, "×"));
    box.append(el);
    setTimeout(function () { el.remove(); }, ms || (kind === "error" ? 9000 : 4500));
  }

  /** Small in-page confirm dialog (window.confirm is blocked in some frames). Resolves true/false. */
  function confirmBox(title, text, okLabel) {
    return new Promise(function (resolve) {
      var back = h("div.ln-modal-back");
      function close(v) { back.remove(); resolve(v); }
      back.append(
        h("div.ln-modal", { role: "dialog", "aria-modal": "true", "aria-label": title },
          h("h3", { text: title }),
          text ? h("p", { text: text }) : null,
          h("div.ln-row.ln-end", null,
            h("button.ln-btn", { type: "button", onclick: function () { close(false); } }, "Huỷ"),
            h("button.ln-btn.ln-primary", { type: "button", onclick: function () { close(true); } }, okLabel || "Đồng ý")))
      );
      back.addEventListener("click", function (e) { if (e.target === back) close(false); });
      back.addEventListener("keydown", function (e) { if (e.key === "Escape") close(false); });
      document.body.append(back);
      back.querySelector(".ln-primary").focus();
    });
  }

  function download(name, text) {
    try {
      var a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" })), download: name });
      document.body.append(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    } catch (e) {
      toast("Trình duyệt chặn tải file. Dùng nút Chép.", "error");
    }
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { toast("Đã chép.", "ok"); }, function () { toast("Không chép được.", "error"); });
    }
    toast("Không chép được.", "error");
    return Promise.resolve();
  }

  LN.ui = { h: h, clear: clear, toast: toast, confirmBox: confirmBox, download: download, copy: copy };
})(window);
