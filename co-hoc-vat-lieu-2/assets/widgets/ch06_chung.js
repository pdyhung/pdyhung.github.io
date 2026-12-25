/* ch06_chung.js — Hàm vẽ dùng chung cho các minh họa Chương 6 (trục, ngàm, mômen, biểu đồ). Cần 'co','vl','xo' nạp trước. */
(function () {
  'use strict';
  var W = {};
  W.f = function (x, d) { return CO.s(Math.abs(x) < 1e-9 ? 0 : x, d == null ? 2 : d); };
  /* trục tròn từ x0 tới x1, tâm y, bán kính hình r (số hoặc hàm) */
  W.tru = function (board, C, x0, x1, r, o) {
    o = o || {};
    var f = function (v) { return typeof v === 'function' ? v() : v; }, g = function () { return XO.shape.tru(f(x0), f(x1), f(r), { y: o.y || 0 }); };
    CO.draw(board, function () { return [g().than[0]]; }, { color: 'none', width: 0, fill: o.color || C.muted, opacity: 0.2 });
    CO.draw(board, function () { return g().vien; }, { color: C.text, width: 1.8 });
  };
  W.ngam = function (board, C, x, y, h, dir) {   // dir = 1: thân ngàm nằm bên trái, −1: bên phải
    CO.draw(board, function () {
      var L = [[[x, y - h], [x, y + h]]], i, n = 7;
      for (i = 0; i <= n; i++) { var yy = y - h + 2 * h * i / n; L.push([[x, yy], [x - 0.28 * dir, yy - 0.24]]); }
      return L;
    }, { color: C.text, width: 1.6 });
  };
  /* mũi tên mômen quanh trục tại x; dau: hàm trả số có dấu (ẩn khi 0) */
  W.mm = function (board, x, r, dau, color, y) {
    var f = function (v) { return typeof v === 'function' ? v() : v; };
    CO.draw(board, function () {
      var d = f(dau); if (Math.abs(d) < 1e-9) return [];
      return XO.shape.mm(f(x), f(r), d, { y: y || 0 });
    }, { color: color, width: 3 });
  };
  /* biểu đồ bậc thang / gấp khúc: pts() → [[x, giá trị]], đường chuẩn y0, hệ số k() */
  W.bieuDo = function (board, C, o) {
    var P = function () { var k = o.k(); return o.pts().map(function (p) { return [p[0], o.y0 + k * p[1]]; }); };
    CO.draw(board, function () { var p = P(); return [[[p[0][0], o.y0]].concat(p, [[p[p.length - 1][0], o.y0], [p[0][0], o.y0]])]; }, { color: o.color, width: 2.4, fill: o.color, opacity: 0.15 });
    CO.draw(board, [[[o.x0 - 0.2, o.y0], [o.x1 + 0.3, o.y0]]], { color: C.text, width: 1.4 });
    CO.text(board, [o.x0 - 0.35, o.y0], o.ten, o.color, { fontSize: 15, anchorX: 'right', cssStyle: 'font-weight:600' });
  };
  window.CH06 = W;
})();
