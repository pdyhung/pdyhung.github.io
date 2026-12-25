/* ch04_b5b.js — Trục ngàm trái chịu mômen phân bố t và mômen đầu mút M_B. */
GeoWidget.register('ch04_b5b', function (ui, el) {
  'use strict';
  var dau = { t: -0.5, M: 0.6, L: 2, D: 45, x: 0.8 }, st = Object.assign({}, dau), B, o = {};
  var g = ui.group('Tải (dấu + theo trục x)');
  [['t', 't (kN·m/m)', -3, 3, 0.1], ['M', 'M_B (kN·m)', -5, 5, 0.1]].forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; ve(); } }, g); });
  var g2 = ui.group('Trục thép, G = 80 GPa');
  [['L', 'L (m)', 0.2, 6, 0.1], ['D', 'D (mm)', 15, 150, 1]].forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; ve(); } }, g2); });
  var sx = ui.slider({ label: 'Mặt cắt dò x', min: 0, max: st.L, step: 0.01, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; ve(); } });
  function dong(s) { st = Object.assign({}, st, s); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); ve(); }
  CH4.mau(ui, [['Ví dụ 5', dau], ['Chỉ có t', { t: 0.6, M: 0, L: 3, D: 60 }], ['Chỉ có M_B', { t: 0, M: 1.8, L: 3, D: 60 }]], dong);
  ui.button(ui.row(), '↺ Đặt lại', function () { dong(dau); B && B.resetView(); }, 'btn secondary');
  var out = ui.readout([['T0', 'T tại ngàm A (kN·m)'], ['TL', 'T tại B (kN·m)'], ['z', 'Chỗ T = 0'], ['tm', 'τ lớn nhất (MPa)'], ['pb', 'φ_B (°)'], ['x', 'Tại x: T ; τ ; φ']]);
  var T = function (x) { return st.M + st.t * (st.L - x); };
  var phi = function (x) { return ((st.M + st.t * st.L) * x - st.t * x * x / 2) * 1e9 / (80000 * XO.J(st.D)) * 180 / Math.PI; };
  var tau = function (x) { return Math.abs(T(x)) * 1e6 * st.D / 2 / XO.J(st.D); };
  var X = function (x) { return 10 * x / st.L; }, mT = function () { return Math.max(Math.abs(T(0)), Math.abs(T(st.L)), 1e-9); };
  var mP = function () { var m = 1e-9; for (var i = 0; i <= 40; i++) m = Math.max(m, Math.abs(phi(st.L * i / 40))); return m; };
  function ve() {
    sx.input.max = st.L; st.x = Math.min(st.x, st.L); sx.set(st.x);
    var s = CH4.s, z = st.t ? st.L + st.M / st.t : NaN;
    out('T0', s(T(0))); out('TL', s(T(st.L))); out('z', z > 0 && z < st.L ? 'x = ' + s(z) + ' m' : 'không có trong trục');
    out('tm', s(Math.max(tau(0), tau(st.L)), 1)); out('pb', s(phi(st.L), 3));
    out('x', s(T(st.x)) + ' kN·m ; ' + s(tau(st.x), 1) + ' MPa ; ' + s(phi(st.x), 3) + '°');
    B && B.board && B.board.update();
  }
  B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.6, 4.6, 11.6, -6], 0.85, 600), ratio: 0.85, maxH: 600, aria: 'Trục chịu mômen phân bố, biểu đồ T và φ', hint: 'Đường đứt cam: mặt cắt dò' });
  B.build(function (board, C) {
    var y = 2.6, tr = XO.shape.tru(0, 10, 0.55, { y: y });
    CO.draw(board, tr.than, { color: C.text, width: 0, fill: C.muted, opacity: 0.18 });
    CO.draw(board, tr.vien, { color: C.text, width: 1.6 });
    CO.draw(board, function () { var L = [[[-0.2, y - 1], [-0.2, y + 1]]]; for (var k = 0; k < 7; k++) { var a = y - 1 + k / 3; L.push([[-0.2, a], [-0.5, a - 0.25]]); } return L; }, { color: C.muted, width: 1.5 });
    CO.draw(board, function () { var L = []; if (st.t) for (var i = 0; i < 8; i++) L = L.concat(XO.shape.mm(0.9 + i * 1.15, 0.8, st.t, { y: y })); return L; }, { color: C.purple, width: 1.6 });
    CO.draw(board, function () { return st.M ? XO.shape.mm(10.25, 1.15, st.M, { y: y }) : []; }, { color: C.purple, width: 3 });
    CO.text(board, [10.3, 4.2], function () { return st.M ? CH4.s(Math.abs(st.M)) : ''; }, C.purple, { fontSize: 14 });
    CO.text(board, [4.6, 4.1], function () { return 't = ' + CH4.s(Math.abs(st.t)) + ' kN·m/m'; }, C.purple, { fontSize: 14 });
    var yT = -0.4, yP = -3.8;
    CO.draw(board, [[[-0.2, yT], [10.6, yT]], [[-0.2, yP], [10.6, yP]]], { color: C.text, width: 1.2 });
    CO.text(board, [-0.8, yT], 'T', C.purple, { fontSize: 15 }); CO.text(board, [-0.9, yP], 'φ', C.green, { fontSize: 15 });
    var hT = function (x) { return yT + 1.1 * T(x) / mT(); }, hP = function (x) { return yP + 1.4 * phi(x) / mP(); };
    CO.draw(board, function () { return [[[0, yT], [0, hT(0)], [10, hT(st.L)], [10, yT]]]; }, { color: C.purple, width: 2, fill: C.purple, opacity: 0.14 });
    CO.draw(board, function () { var p = [[0, yP]]; for (var i = 0; i <= 40; i++) p.push([i / 4, hP(st.L * i / 40)]); p.push([10, yP]); return [p]; }, { color: C.green, width: 2.4, fill: C.green, opacity: 0.1 });
    CO.text(board, function () { return [0.45, hT(0) + (T(0) < 0 ? -0.35 : 0.35)]; }, function () { return CH4.s(T(0)); }, C.purple, { fontSize: 13 });
    CO.text(board, function () { return [9.6, hT(st.L) + (T(st.L) < 0 ? -0.35 : 0.35)]; }, function () { return CH4.s(T(st.L)); }, C.purple, { fontSize: 13 });
    CO.text(board, function () { return [10.8, hP(st.L)]; }, function () { return CH4.s(phi(st.L)) + '°'; }, C.green, { fontSize: 13 });
    CO.draw(board, function () { return [[[X(st.x), y + 1], [X(st.x), yP - 1.6]]]; }, { color: C.orange, width: 2, dash: 2 });
  });
  ve();
  el.__debug = function () { return st; };
});
