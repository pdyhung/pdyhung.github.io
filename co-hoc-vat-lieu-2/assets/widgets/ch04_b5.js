/* ch04_b5.js — Hai trục qua cặp bánh răng: lực ăn khớp, mômen, góc xoay. */
GeoWidget.register('ch04_b5', function (ui, el) {
  'use strict';
  var dau = { r1: 60, r2: 150, T: 200, d1: 30, d2: 45, L1: 0.6, L2: 0.8 }, st = Object.assign({}, dau), B, o = {}, v;
  var nhom = function (ten, ds) { var g = ui.group(ten); ds.forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (x) { st[q[0]] = x; ve(); } }, g); }); };
  nhom('Bánh răng', [['r1', 'r_1 (mm)', 20, 300, 5], ['r2', 'r_2 (mm)', 20, 300, 5], ['T', 'T_A (N·m)', -2000, 2000, 10]]);
  nhom('Trục vào AB', [['d1', 'd (mm)', 10, 120, 1], ['L1', 'L (m)', 0.1, 3, 0.1]]);
  nhom('Trục ra CD (ngàm D)', [['d2', 'd (mm)', 10, 150, 1], ['L2', 'L (m)', 0.1, 3, 0.1]]);
  function dong(s) { st = Object.assign({}, st, s); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); ve(); }
  CH4.mau(ui, [['Ví dụ 2', dau], ['Tỉ số 1', { r1: 90, r2: 90, d1: 40, d2: 40 }], ['Cùng ứng suất', { r1: 60, r2: 150, d1: 30, d2: 40.7 }]], dong);
  ui.button(ui.row(), '↺ Đặt lại', function () { dong(dau); B && B.resetView(); }, 'btn secondary');
  var out = ui.readout([['F', 'Lực ăn khớp F (N)'], ['T2', 'T_CD (N·m)'], ['t', 'τ: AB ; CD (MPa)'], ['pc', 'φ_C (°)'], ['pb', 'φ_B (°)'], ['pab', 'Xoắn riêng AB (°)'], ['pa', 'φ_A (°)']]);
  function tinh() {
    var F = st.T * 1000 / st.r1, T2 = F * st.r2 / 1000, J1 = XO.J(st.d1), J2 = XO.J(st.d2), D = 180 / Math.PI;
    var pc = T2 * 1000 * st.L2 * 1000 / (80000 * J2) * D, pb = pc * st.r2 / st.r1, pab = st.T * 1000 * st.L1 * 1000 / (80000 * J1) * D;
    v = { F: F, T2: T2, t1: Math.abs(st.T) * 1000 * st.d1 / 2 / J1, t2: Math.abs(T2) * 1000 * st.d2 / 2 / J2, pc: pc, pb: pb, pab: pab, pa: pb + pab };
    v.k = Math.abs(v.pb) > 1e-9 ? 35 / Math.abs(v.pb) : 1;
    var s = 6.3 / Math.max(st.r1 + st.r2, 1); v.R1 = st.r1 * s; v.R2 = st.r2 * s;
  }
  function ve() {
    tinh();
    var s = CH4.s;
    out('F', s(v.F, 0)); out('T2', s(v.T2, 1)); out('t', s(v.t1, 1) + ' ; ' + s(v.t2, 1)); out('pc', s(v.pc, 3)); out('pb', s(v.pb, 3)); out('pab', s(v.pab, 3)); out('pa', s(v.pa, 3));
    B && B.board && B.board.update();
  }
  tinh();
  B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1, 6.4, 15, -5.2], 0.68, 500), ratio: 0.68, maxH: 500, aria: 'Hai bánh răng nhìn dọc trục', hint: 'Góc xoay được phóng to' });
  B.build(function (board, C) {
    var banh = function (c, R, ang, mau, ten) {
      CO.draw(board, function () { return CO.shape.circle(c(), R()); }, { color: C.text, width: 2, fill: mau, opacity: 0.15 });
      CO.draw(board, function () { var a = 90 * Math.PI / 180, q = c(); return [[q, [q[0] + R() * Math.cos(a), q[1] + R() * Math.sin(a)]]]; }, { color: C.muted, width: 1.4, dash: 2 });
      CO.draw(board, function () { var a = (90 + ang()) * Math.PI / 180, q = c(); return [[q, [q[0] + R() * Math.cos(a), q[1] + R() * Math.sin(a)]]]; }, { color: C.red, width: 3 });
      CO.text(board, function () { var q = c(); return [q[0], -4.6]; }, ten, C.text, { fontSize: 14 });
    };
    var c2 = function () { return [v.R2, 0]; }, c1 = function () { return [2 * v.R2 + v.R1, 0]; };
    banh(c2, function () { return v.R2; }, function () { return v.pc * v.k; }, C.green, 'bánh C (ra)');
    banh(c1, function () { return v.R1; }, function () { return -v.pb * v.k; }, C.blue, 'bánh B (vào)');
    var P = function () { return [2 * v.R2, 0]; };
    CO.draw(board, function () { if (Math.abs(v.F) < 1e-9) return []; var p = P(), g = v.F > 0 ? 1 : -1; return [[p, [p[0] - 0.12, 1.6 * g]]].concat(CO.shape.head([p[0] - 0.12, 1.6 * g], [0, g], 0.3), [[p, [p[0] + 0.12, -1.6 * g]]], CO.shape.head([p[0] + 0.12, -1.6 * g], [0, -g], 0.3)); }, { color: C.orange, width: 3 });
    CO.text(board, function () { return [P()[0] - 0.5, 2]; }, 'F', C.orange, { fontSize: 16 });
    CO.text(board, [0.2, 5.8], function () { return 'vạch đỏ: góc xoay × ' + CH4.s(v.k, 0); }, C.muted, { fontSize: 13, anchorX: 'left' });
  });
  ve();
  el.__debug = function () { return st; };
});
