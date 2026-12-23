/* ch07_chung.js — Hàm dùng chung cho các widget chương 7 (nạp sau la.js, trước widget). */
(function () {
  'use strict';
  var H = {};
  H.f = function (x, d) { return GeoWidget.fmt(Math.abs(x) < 1e-9 ? 0 : x, d == null ? 2 : d); };
  H.pair = function (p) { return '(' + H.f(p[0]) + '; ' + H.f(p[1]) + ')'; };
  H.tn = function (x) { x = LA.num(x); return (+(Math.abs(x) < 1e-9 ? 0 : x).toFixed(2)).toString().replace('.', '{,}'); };
  H.tm = function (M) { return '\\begin{bmatrix}' + M.map(function (r) { return r.map(H.tn).join(' & '); }).join('\\\\') + '\\end{bmatrix}'; };
  H.tv = function (v) { return H.tm(v.map(function (x) { return [x]; })); };
  H.row = function (M) { return '[' + M.map(function (r) { return r.map(function (x) { return H.f(x); }).join(' '); }).join(' | ') + ']'; };
  H.mv = function (A, x) { return A.map(function (r) { return r.reduce(function (s, a, i) { return s + a * x[i]; }, 0); }); };
  H.same = function (X, Y) { return X.length === Y.length && X[0].length === Y[0].length && X.every(function (r, i) { return r.every(function (a, j) { return Math.abs(a - Y[i][j]) < 1e-9; }); }); };
  H.F = [[0, 0], [0, 2], [1.4, 2], [1.4, 1.6], [0.4, 1.6], [0.4, 1.2], [1.1, 1.2], [1.1, 0.8], [0.4, 0.8], [0.4, 0]];   // hình chữ F
  H.hid = function (board, fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false, fixed: true }); };
  H.poly = function (board, pts, T, color, o) {
    var v = pts.map(function (p) { return H.hid(board, function () { return T(p)[0]; }, function () { return T(p)[1]; }); });
    return board.create('polygon', v, Object.assign({ fillColor: color, fillOpacity: 0.22, highlight: false, vertices: { visible: false }, borders: { strokeColor: color, highlightStrokeColor: color, strokeWidth: 2, fixed: true }, fixed: true }, o || {}));
  };
  H.vec = function (board, get, color, o, from) {
    var p = from ? H.hid(board, function () { return from()[0]; }, function () { return from()[1]; }) : H.hid(board, 0, 0);
    return LA.arrow(board, p, H.hid(board, function () { return get()[0]; }, function () { return get()[1]; }), color, o);
  };
  H.label = function (board, get, text, color) {
    board.create('text', [function () { var p = get(); return p[0] + (p[0] < 0 ? -0.3 : 0.3); }, function () { var p = get(); return p[1] + (p[1] < 0 ? -0.35 : 0.35); }, text],
      { anchorX: 'middle', color: color, fixed: true, fontSize: 15, highlight: false });
  };
  H.drag = function (board, st, key, color, name, after) {
    var P = board.create('point', st[key].slice(), { name: name, size: 5, color: color, label: { offset: [9, 9] } });
    P.on('drag', function () { st[key] = [Math.round(P.X() * 2) / 2, Math.round(P.Y() * 2) / 2]; P.setPosition(JXG.COORDS_BY_USER, st[key]); board.update(); if (after) after(); });
    return P;
  };
  H.sync = function (input, v) { if (input && document.activeElement !== input) { input.value = v; input.classList.remove('invalid'); } };
  H.numM = function (M) { return LA.num(M); };
  /* Khung HTML (widget không có bảng vẽ) */
  H.htmlStage = function (ui) {
    ui.stage.style.height = 'auto'; ui.stage.style.padding = '14px 12px'; ui.stage.style.overflowX = 'auto'; ui.stage.style.minHeight = '220px';
    var d = document.createElement('div'); ui.stage.appendChild(d); return d;
  };
  window.CH07 = H;
})();
