
/* ch07_bien_bao.js — Cột biển báo ngàm chân: gió F (ngang) và trọng lượng W đặt tại (e, h). kN, m. */
(function () {
  'use strict';
  GeoWidget.register('ch07_bien_bao', function (ui, el) {
    var dau = { F: 1.8, W: 1.2, h: 4, e: 1.5 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('F', 'Lực gió (dương: sang phải)', -3, 3, 0.1, 'kN'); truot('W', 'Trọng lượng biển', 0, 3, 0.1, 'kN'); truot('h', 'Độ cao biển h', 2, 5, 0.1, 'm'); truot('e', 'Độ lệch e', -2, 2, 0.1, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['x', 'Phản lực A_x'], ['y', 'Phản lực A_y'], ['M', 'Mômen ngàm M_A'], ['c', 'Chiều của M_A']]);
    B = GeoWidget.board2d(ui, { bbox: [-4.6, 6.8, 4.6, -2.6], aria: 'Cột biển báo, kéo được tấm biển' }); P = CO.panel(ui);
    function M() { return st.F * st.h + st.W * st.e; }
    function ve() {
      var m = M();
      out('x', CO.s(-st.F, 2) + ' kN'); out('y', CO.s(st.W, 2) + ' kN'); out('M', CO.s(m, 2) + ' kN·m'); out('c', Math.abs(m) < 1e-6 ? 'bằng 0' : m > 0 ? 'ngược chiều kim đồng hồ' : 'thuận chiều kim đồng hồ');
      P('$$\\sum M_A = 0:$$$$M_A - ' + CO.p(st.F, 1) + ' \\cdot ' + CO.n(st.h, 1) + ' - ' + CO.n(st.W, 1) + ' \\cdot ' + CO.p(st.e, 1) + ' = 0$$$$M_A = ' + CO.n(m, 2) + '\\text{ kN}\\cdot\\text{m}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { return CO.shape.bar([0, 0], [0, st.h], 0.16); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, CO.shape.fixed([0, 0], 0.8, 90), { color: C.muted });
      CO.draw(board, function () { return [[[0, st.h], [st.e, st.h]]]; }, { color: C.text, width: 5 });
      CO.draw(board, function () { return CO.shape.rect([st.e, st.h], 0.9, 1); }, { color: C.text, fill: C.muted, opacity: 0.35 });
      CO.force(board, function () { return [st.e - (st.F >= 0 ? 0.45 : -0.45), st.h + 0.2]; }, function () { return [st.F, 0]; }, C.blue, { scale: 0.7, into: true, label: function () { return CO.s(Math.abs(st.F), 1) + ' kN'; }, off: 0.55 });
      CO.force(board, function () { return [st.e, st.h - 0.5]; }, function () { return [0, -st.W]; }, C.blue, { scale: 0.6, label: function () { return CO.s(st.W, 1) + ' kN'; }, off: 0.3 });
      CO.force(board, [0, 0], function () { return [-st.F, 0]; }, C.orange, { scale: 0.6, into: true, label: 'A_x', off: 0.35 });
      CO.force(board, [0, -0.05], function () { return [0, st.W]; }, C.orange, { scale: 0.6, into: true, label: 'A_y', off: 0.3 });
      CO.couple(board, [0, 0], 0.75, M, C.purple);
      CO.text(board, [1.45, 0.65], function () { return 'M_A = ' + CO.s(M(), 1) + ' kN·m'; }, C.purple);
      CO.text(board, [-0.35, 0.35], 'A', C.text);
      var p = board.create('point', [st.e, st.h], { name: '', size: 7, color: C.blue, fillOpacity: 0.4, withLabel: false });
      p.on('drag', function () { st.e = +Math.max(-2, Math.min(2, p.X())).toFixed(1); st.h = +Math.max(2, Math.min(5, p.Y())).toFixed(1); p.setPosition(JXG.COORDS_BY_USER, [st.e, st.h]); sl.e.set(st.e); sl.h.set(st.h); ve(); });
      board.on('update', function () { if (Math.abs(p.X() - st.e) + Math.abs(p.Y() - st.h) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, [st.e, st.h]); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
