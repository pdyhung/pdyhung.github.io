/* ch06_chung.js — Hàm dùng chung cho các widget chương 6 (nạp sau la.js, trước widget). */
(function () {
  'use strict';
  var H = {};
  H.f = function (x, d) { return GeoWidget.fmt(Math.abs(x) < 1e-9 ? 0 : x, d == null ? 2 : d); };
  H.pair = function (p) { return '(' + H.f(p[0]) + '; ' + H.f(p[1]) + ')'; };
  H.tn = function (x, d) { return LA.texN(Math.abs(x) < 1e-9 ? 0 : x, d == null ? 2 : d).replace(/\{,\}00?$/, '').replace(/(\{,\}\d)0$/, '$1'); };
  H.tm = function (M) { return '\\begin{bmatrix}' + M.map(function (r) { return r.map(function (x) { return H.tn(x); }).join(' & '); }).join('\\\\') + '\\end{bmatrix}'; };
  H.tv = function (v) { return H.tm(v.map(function (x) { return [x]; })); };
  H.mv = function (A, x) { return A.map(function (r) { return r.reduce(function (s, a, i) { return s + a * x[i]; }, 0); }); };
  H.F = [[0, 0], [0, 3], [2, 3], [2, 2.4], [0.6, 2.4], [0.6, 1.8], [1.6, 1.8], [1.6, 1.2], [0.6, 1.2], [0.6, 0]];   // hình chữ F
  H.hid = function (board, fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false, fixed: true }); };
  /* Đa giác có đỉnh là ảnh qua hàm T(p) → [x,y] */
  H.poly = function (board, pts, T, color, o) {
    var v = pts.map(function (p) { return H.hid(board, function () { return T(p)[0]; }, function () { return T(p)[1]; }); });
    return board.create('polygon', v, Object.assign({ fillColor: color, fillOpacity: 0.22, highlight: false, withLines: true, vertices: { visible: false }, borders: { strokeColor: color, highlightStrokeColor: color, strokeWidth: 2, fixed: true }, fixed: true }, o || {}));
  };
  /* Mũi tên từ O tới hàm trả về [x,y] */
  H.vec = function (board, get, color, o) {
    return LA.arrow(board, H.hid(board, 0, 0), H.hid(board, function () { return get()[0]; }, function () { return get()[1]; }), color, o);
  };
  H.label = function (board, get, text, color) {
    board.create('text', [function () { var p = get(); return p[0] + (p[0] < 0 ? -0.25 : 0.25); }, function () { var p = get(); return p[1] + (p[1] < 0 ? -0.35 : 0.35); }, text],
      { anchorX: 'middle', color: color, fixed: true, fontSize: 15, highlight: false });
  };
  /* Điểm kéo được, ghi vào st[key] = [x,y]; làm tròn theo bước 0,5 */
  H.drag = function (board, st, key, color, name, after, step) {
    var P = board.create('point', st[key].slice(), { name: name, size: 5, color: color, label: { offset: [9, 9] } });
    var s = step || 0.5;
    P.on('drag', function () { st[key] = [Math.round(P.X() / s) * s, Math.round(P.Y() / s) * s]; P.setPosition(JXG.COORDS_BY_USER, st[key]); board.update(); if (after) after(); });
    return P;
  };
  H.sync = function (input, v) { if (input && document.activeElement !== input) { input.value = v; input.classList.remove('invalid'); } };
  window.CH06 = H;
})();
