
/* ch07_xy_lanh.js — Cần cẩu: khớp A, cần 5 m, xi lanh BD (thanh hai lực) với B(0; −1,5). kN, m. */
(function () {
  'use strict';
  var L = 5, h = 1.5;
  GeoWidget.register('ch07_xy_lanh', function (ui, el) {
    var dau = { th: 30, d: 2, W: 8 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: k === 'th' ? 0 : 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('th', 'Góc nâng cần', -10, 70, 1, 'độ'); truot('d', 'Khoảng cách AD', 1, 4, 0.1, 'm'); truot('W', 'Tải ở đầu cần', 0, 12, 0.5, 'kN');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['F', 'Lực xi lanh BD'], ['a', 'Cánh tay đòn của xi lanh'], ['x', 'Phản lực A_x'], ['y', 'Phản lực A_y']]);
    B = GeoWidget.board2d(ui, { bbox: [-3.2, 6.2, 7, -4.2], aria: 'Cần cẩu nâng bằng xi lanh, kéo được đầu cần' }); P = CO.panel(ui);
    function so() { var e = CO.polar(1, st.th), D = CO.mul(st.d, e), u = CO.unit(CO.sub(D, [0, -h])), tip = CO.mul(L, e), a = CO.M2(D, u), F = st.W * tip[0] / a; return { D: D, u: u, tip: tip, a: a, F: F, Ax: -F * u[0], Ay: st.W - F * u[1] }; }
    function ve() {
      var r = so();
      out('F', CO.s(r.F, 2) + ' kN (nén)'); out('a', CO.s(r.a, 2) + ' m'); out('x', CO.s(r.Ax, 2) + ' kN'); out('y', CO.s(r.Ay, 2) + ' kN');
      P('$$\\sum M_A = 0:$$$$F_{BD} \\cdot ' + CO.n(r.a, 3) + ' = ' + CO.n(st.W, 1) + ' \\cdot ' + CO.n(r.tip[0], 3) + '$$$$F_{BD} = ' + CO.n(r.F, 2) + '\\text{ kN (C)}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.ground(-0.9, 0.9, -2.2, 0.2), { color: C.muted });
      CO.draw(board, [[[0, -2.2], [0, 0]]], { color: C.muted, width: 7 });
      CO.draw(board, function () { return CO.shape.bar([0, 0], so().tip, 0.2); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { return [[[0, -h], so().D]]; }, { color: C.text, width: 6 });
      CO.draw(board, function () { var r = so(); return [[CO.sub([0, -h], CO.mul(1, r.u)), CO.add(r.D, CO.mul(1.8, r.u))]]; }, { color: C.muted, dash: 2, width: 1.2 });
      CO.draw(board, function () { return CO.shape.circle([0, 0], 0.09).concat(CO.shape.circle([0, -h], 0.09), CO.shape.circle(so().D, 0.09)); }, { color: C.text, fill: C.text, opacity: 1 });
      CO.force(board, function () { return so().tip; }, function () { return [0, -st.W]; }, C.blue, { scale: 0.16, label: function () { return CO.s(st.W, 1) + ' kN'; }, off: 0.35 });
      /* Lực xi lanh lên cần, giới hạn chiều dài vẽ */
      CO.force(board, function () { return so().D; }, function () { var r = so(); return CO.mul(Math.min(r.F * 0.05, 2.4), r.u); }, C.orange, { scale: 1, into: true });
      CO.text(board, function () { var r = so(); return CO.add(r.D, [1.1, -0.45]); }, function () { return 'F = ' + CO.s(so().F, 1) + ' kN'; }, C.orange);
      CO.text(board, [-0.35, 0.1], 'A', C.text); CO.text(board, [-0.35, -h], 'B', C.text); CO.text(board, function () { return CO.add(so().D, [-0.3, 0.3]); }, 'D', C.text);
      var p = board.create('point', so().tip, { name: '', size: 7, color: C.blue, fillOpacity: 0.4, withLabel: false });
      p.on('drag', function () { var a = Math.atan2(p.Y(), p.X()) * 180 / Math.PI; st.th = Math.round(Math.max(-10, Math.min(70, a))); p.setPosition(JXG.COORDS_BY_USER, so().tip); sl.th.set(st.th); ve(); });
      board.on('update', function () { var q = so().tip; if (Math.abs(p.X() - q[0]) + Math.abs(p.Y() - q[1]) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, q); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
