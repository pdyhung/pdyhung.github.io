/* ch03_co_le.js — Cờ lê: đổi chỗ đặt tay s, độ lớn F, hướng lực θ; xem cánh tay đòn d và mômen M_O. Đơn vị hình: 16 đơn vị = 1 m. */
(function () {
  'use strict';
  var D = Math.PI / 180, KS = 16, KF = 0.016, r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch03_co_le', function (ui, el) {
    var dau = { s: 0.25, F: 80, a: -60 }, st = Object.assign({}, dau), B, P, sl = {};
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('s', 'Đặt tay cách O', 0.05, 0.25, 0.01, 'm', 2); truot('F', 'Độ lớn lực', 0, 200, 1, 'N', 0); truot('a', 'Góc của lực với cán', -180, 180, 1, '°', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['d', 'Cánh tay đòn d'], ['M', 'Mômen M_O'], ['q', 'Chiều quay']]);
    B = GeoWidget.board2d(ui, { bbox: [-3.6, 3.9, 7.6, -3.9], grid: false, axis: false, aria: 'Cờ lê vặn đai ốc' }); P = CO.panel(ui);
    var A = function () { return [st.s * KS, 0]; }, F = function () { return CO.polar(st.F, st.a); }, M = function () { return st.s * F()[1]; };
    function dong() { Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); }
    function so() {
      var d = st.s * Math.abs(Math.sin(st.a * D)), m = M();
      out('d', CO.s(d, 3) + ' m'); out('M', (m > 0.005 ? '+' : '') + CO.s(m, 2) + ' N·m'); out('q', Math.abs(m) < 0.005 ? 'không quay' : m > 0 ? 'ngược chiều kim đồng hồ' : 'cùng chiều kim đồng hồ');
      P('$$d = ' + CO.n(st.s, 2) + '\\cdot |\\sin ' + CO.p(st.a, 0) + '^\\circ| = ' + CO.n(d, 3) + '\\text{ m}$$$$M_O = ' + (m < -0.005 ? '-' : '') + CO.n(st.F, 0) + '\\cdot ' + CO.n(d, 3) + ' = ' + CO.n(m, 2) + '\\ \\text{N}\\cdot\\text{m}$$');
    }
    function ve() { so(); if (B) B.board.update(); }
    function draw(board, C) {
      var O = [0, 0];
      CO.draw(board, CO.shape.rect([2.1, 0], 5.0, 0.36), { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, [[0, 1, 2, 3, 4, 5, 6].map(function (i) { return CO.polar(0.45, 60 * i); })], { color: C.text, fill: C.muted, opacity: 0.5 });
      CO.draw(board, function () { var u = CO.polar(1, st.a), a = A(); return st.F > 0 ? [[CO.sub(a, CO.mul(9, u)), CO.add(a, CO.mul(5, u))]] : []; }, { color: C.muted, width: 1.3, dash: 2 });
      CO.draw(board, function () { var u = CO.polar(1, st.a), a = A(), h = CO.sub(a, CO.mul(CO.dot(a, u), u)); return CO.len(h) > 0.05 && st.F > 0 ? [[O, h]] : []; }, { color: C.purple, width: 3, dash: 2 });
      CO.text(board, function () { var u = CO.polar(1, st.a), a = A(), h = CO.sub(a, CO.mul(CO.dot(a, u), u)), l = CO.len(h); return l > 0.35 ? CO.add(CO.mul(0.5, h), CO.mul(0.32, CO.unit([u[0], u[1]]))) : [-99, -99]; }, 'd', C.purple, { fontSize: 17 });
      CO.couple(board, O, 0.85, function () { return Math.abs(M()) < 0.005 ? 0 : M(); }, C.purple);
      CO.force(board, A, F, C.blue, { scale: KF, label: 'F', off: 0.7 });
      CO.text(board, [-0.75, -0.55], 'O', C.text, { fontSize: 16 });
      var pA = board.create('point', A(), { name: '', size: 6, color: C.orange, withLabel: false });
      var tip = board.create('point', CO.add(A(), CO.mul(KF, F())), { name: '', size: 7, color: C.blue, fillOpacity: 0.35, withLabel: false });
      pA.on('drag', function () { st.s = Math.round(Math.max(0.05, Math.min(0.25, pA.X() / KS)) * 100) / 100; pA.setPosition(JXG.COORDS_BY_USER, A()); tip.setPosition(JXG.COORDS_BY_USER, CO.add(A(), CO.mul(KF, F()))); dong(); ve(); });
      tip.on('drag', function () { var v = CO.mul(1 / KF, CO.sub([tip.X(), tip.Y()], A())), l = Math.min(200, CO.len(v)), a = l > 1 ? Math.atan2(v[1], v[0]) / D : st.a; st.F = Math.round(l); st.a = Math.round(a); tip.setPosition(JXG.COORDS_BY_USER, CO.add(A(), CO.mul(KF, F()))); dong(); ve(); });
      board.on('update', function () { if (board.mode !== board.BOARD_MODE_DRAG) { pA.setPositionDirectly(JXG.COORDS_BY_USER, A()); tip.setPositionDirectly(JXG.COORDS_BY_USER, CO.add(A(), CO.mul(KF, F()))); } });
    }
    B.build(draw); so();
    el.__debug = function () { return st; };
  });
})();
