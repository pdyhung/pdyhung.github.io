/* ch08_chung.js — Tiện ích chung cho widget chương 8: khung HTML, bảng ma trận tô ô, in số. */
(function () {
  'use strict';
  var st = document.createElement('style');
  st.textContent = '.c8-wrap{display:inline-block;max-width:100%}.c8-mat{display:inline-table;border-collapse:separate;border-spacing:4px;margin:4px auto;border-left:2px solid var(--text);border-right:2px solid var(--text);border-radius:8px}' +
    '.c8-mat td{border:1px solid transparent;border-radius:6px;min-width:30px;padding:4px 7px;text-align:center;font-size:17px;background:transparent}' +
    '.c8-mat td.bar{border-left:3px solid var(--muted)}.c8-mat td.hi{background:rgba(59,130,246,.22);border-color:#3b82f6}.c8-mat td.or{background:rgba(232,89,12,.22);border-color:#e8590c}' +
    '.c8-mat td.gr{background:rgba(46,158,91,.22);border-color:#2e9e5b}.c8-mat td.off{opacity:.25}.c8-mat td.ghost{opacity:.55;font-style:italic}';
  document.head.appendChild(st);
  var C = {};
  C.stage = function (ui) {
    ui.stage.style.height = 'auto'; ui.stage.style.padding = '16px 10px'; ui.stage.style.overflowX = 'auto';
    var box = document.createElement('div'); box.style.textAlign = 'center'; ui.stage.appendChild(box); return box;
  };
  C.str = function (x) { x = LA.fr(x); var s = x.d === 1 ? String(Math.abs(x.n)) : Math.abs(x.n) + '/' + x.d; return (x.n < 0 ? '−' : '') + s; };
  /* bảng ma trận; cls(i, j) trả tên lớp; bar: chỉ số cột có vạch đứng */
  C.mat = function (M, cls, bar) {
    return '<table class="c8-mat">' + M.map(function (r, i) {
      return '<tr>' + r.map(function (x, j) { return '<td class="' + ((cls && cls(i, j)) || '') + (bar === j ? ' bar' : '') + '">' + C.str(x) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  };
  C.par = function (x) { x = LA.fr(x); var s = LA.texN(x); return x.n < 0 ? '(' + s + ')' : s; };
  window.CH08 = C;
})();
