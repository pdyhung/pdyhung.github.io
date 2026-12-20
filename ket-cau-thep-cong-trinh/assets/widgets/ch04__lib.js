/* ch04__lib.js — Tiện ích riêng của chương 4 (Kết cấu thép bản).
   GeoWidget.ch04.cfg(el, D)   : đọc cấu hình JSON của widget, trộn với giá trị mặc định D
   GeoWidget.ch04.arrow(board, C, a, b, o) : mũi tên mảnh (o.color, o.width, o.size, o.dash)
   GeoWidget.ch04.f(x, d)      : định dạng số kiểu Việt Nam (dấu phẩy)
   GeoWidget.ch04.bar(board, C, M, o) : thanh ngang so sánh (x0, y, len, h, color, label, value) */
(function () {
  'use strict';
  var L = {};
  L.cfg = function (el, D) {
    var c = {};
    try { c = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { c = {}; }
    var o = JSON.parse(JSON.stringify(D));
    Object.keys(c).forEach(function (k) { if (c[k] != null) o[k] = c[k]; });
    return o;
  };
  L.f = function (x, d) { return GeoWidget.fmt(x, d == null ? 1 : d); };
  L.arrow = function (board, C, a, b, o) {
    o = o || {};
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-6) return null;
    return board.create('arrow', [a, b], { fixed: true, highlight: false, withLabel: false,
      strokeColor: o.color || C.red, strokeWidth: o.width || 1.6, dash: o.dash || 0,
      lastArrow: { type: 2, size: o.size || 3 }, firstArrow: o.both ? { type: 2, size: o.size || 3 } : false });
  };
  L.bar = function (board, C, M, o) {
    var len = Math.max(o.len, 0.001), h = o.h || 0.5;
    M.poly([[o.x0, o.y - h / 2], [o.x0 + len, o.y - h / 2], [o.x0 + len, o.y + h / 2], [o.x0, o.y + h / 2]],
      { fill: o.color, opacity: 0.85, color: o.color, width: 1 });
    if (o.label) M.text([o.x0 - 0.12, o.y], o.label, { ax: 'right', size: o.size || 13, color: o.labelColor || C.text });
    if (o.value) M.text([o.x0 + len + 0.12, o.y], o.value, { ax: 'left', size: o.size || 13, color: o.valueColor || C.text });
  };
  /* Nội suy tuyến tính trên bảng giá trị [[x,y],…] */
  L.interp = function (tab, x) {
    if (x <= tab[0][0]) return tab[0][1];
    for (var i = 1; i < tab.length; i++) if (x <= tab[i][0]) { var a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return tab[tab.length - 1][1];
  };
  GeoWidget.ch04 = L;
})();
