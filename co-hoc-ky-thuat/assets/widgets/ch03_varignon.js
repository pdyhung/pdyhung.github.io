/* ch03_varignon.js — Lực F đặt tại A: tách F_x, F_y và cộng x·F_y − y·F_x. Đơn vị hình: 10 đơn vị = 1 m. */
(function () {
  'use strict';
  var KS = 10, KF = 0.012, r2 = function (x) { return Math.round(x * 100) / 100; };
  GeoWidget.register('ch03_varignon', function (ui, el) {
    var dau = { x: 0.5, y: 0.2, fx: 100, fy: 240 }, st = Object.assign({}, dau), B, P, sl = {};
    function so_(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    so_('x', 'Điểm đặt: x', -0.6, 0.8, 0.01, 'm', 2); so_('y', 'Điểm đặt: y', -0.4, 0.6, 0.01, 'm', 2); so_('fx', 'F_x', -250, 250, 1, 'N', 0); so_('fy', 'F_y', -250, 250, 1, 'N', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['a', 'x·F_y'], ['b', '−y·F_x'], ['M', 'M_O'], ['d', 'Cánh tay đòn d']]);
    B = GeoWidget.board2d(ui, { bbox: [-10, 10, 12, -8], grid: true, axis: false, aria: 'Tách lực để tính mômen' }); P = CO.panel(ui);
    var A = function () { return [st.x * KS, st.y * KS]; }, F = function () { return [st.fx, st.fy]; }, M = function () { return st.x * st.fy - st.y * st.fx; };
    function dong() { Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); }
    function so() {
      var m = M(), l = CO.len(F());
      out('a', CO.s(st.x * st.fy, 2) + ' N·m'); out('b', CO.s(-st.y * st.fx, 2) + ' N·m'); out('M', CO.s(m, 2) + ' N·m'); out('d', l > 0.5 ? CO.s(Math.abs(m) / l, 3) + ' m' : '—');
      P('$$M_O = x F_y - y F_x = ' + CO.p(st.x, 2) + '\\cdot ' + CO.p(st.fy, 0) + ' - ' + CO.p(st.y, 2) + '\\cdot ' + CO.p(st.fx, 0) + '$$$$= ' + CO.n(m, 2) + '\\ \\text{N}\\cdot\\text{m}$$');
    }
    function ve() { so(); if (B) B.board.update(); }
    function draw(board, C) {
      var O = [0, 0];
      CO.draw(board, [[[-9.5, 0], [11.5, 0]], [[0, -7.5], [0, 9.5]]], { color: C.muted, width: 1.2, layer: 2 });
      CO.text(board, [11.3, -0.6], 'x', C.muted); CO.text(board, [-0.6, 9.3], 'y', C.muted); CO.text(board, [-0.6, -0.7], 'O', C.text, { fontSize: 16 });
      CO.draw(board, CO.shape.circle(O, 0.18), { color: C.text, fill: C.text, opacity: 1 });
      CO.draw(board, function () { var v = F(), u = CO.unit(v), a = A(); return CO.len(v) > 0.5 ? [[CO.sub(a, CO.mul(14, u)), CO.add(a, CO.mul(10, u))]] : []; }, { color: C.muted, width: 1.1, dash: 2 });
      CO.draw(board, function () { var v = F(), a = A(), u = CO.unit(v), h = CO.sub(a, CO.mul(CO.dot(a, u), u)); return CO.len(v) > 0.5 && CO.len(h) > 0.1 ? [[O, h]] : []; }, { color: C.purple, width: 3, dash: 2 });
      CO.draw(board, function () { return [[[A()[0], 0], A()], [[0, A()[1]], A()]]; }, { color: C.muted, width: 1, dash: 3 });
      CO.force(board, A, function () { return [st.fx, 0]; }, C.blue, { scale: KF, label: 'F_x', dash: 2, width: 2.5, off: 0.75 });
      CO.force(board, A, function () { return [0, st.fy]; }, C.blue, { scale: KF, label: 'F_y', dash: 2, width: 2.5, off: 0.6 });
      CO.couple(board, O, 1.3, function () { return Math.abs(M()) < 0.05 ? 0 : M(); }, C.purple);
      CO.force(board, A, F, C.blue, { scale: KF, label: 'F', off: 1.1 });
      var pA = board.create('point', A(), { name: '', size: 6, color: C.orange, withLabel: false }), tip = board.create('point', CO.add(A(), CO.mul(KF, F())), { name: '', size: 7, color: C.blue, fillOpacity: 0.35, withLabel: false });
      pA.on('drag', function () { st.x = r2(Math.max(-0.6, Math.min(0.8, pA.X() / KS))); st.y = r2(Math.max(-0.4, Math.min(0.6, pA.Y() / KS))); pA.setPosition(JXG.COORDS_BY_USER, A()); tip.setPosition(JXG.COORDS_BY_USER, CO.add(A(), CO.mul(KF, F()))); dong(); ve(); });
      tip.on('drag', function () { var v = CO.mul(1 / KF, CO.sub([tip.X(), tip.Y()], A())); st.fx = Math.round(Math.max(-250, Math.min(250, v[0]))); st.fy = Math.round(Math.max(-250, Math.min(250, v[1]))); tip.setPosition(JXG.COORDS_BY_USER, CO.add(A(), CO.mul(KF, F()))); dong(); ve(); });
      board.on('update', function () { if (board.mode !== board.BOARD_MODE_DRAG) { pA.setPositionDirectly(JXG.COORDS_BY_USER, A()); tip.setPositionDirectly(JXG.COORDS_BY_USER, CO.add(A(), CO.mul(KF, F()))); } });
    }
    B.build(draw); so();
    el.__debug = function () { return st; };
  });
})();
