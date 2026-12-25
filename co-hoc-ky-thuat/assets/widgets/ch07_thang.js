
/* ch07_thang.js — Thang chữ A trên nền nhẵn: N_A, N_B và lực căng dây DE. Đơn vị m, kN. */
(function () {
  'use strict';
  var H = 2.4, K = 1.2;                                              // K: m hình cho 1 kN
  GeoWidget.register('ch07_thang', function (ui, el) {
    var dau = { P: 0.8, yp: 1.6, yd: 0.6, b: 0.7 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 2, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('P', 'Trọng lượng người', 0.2, 1.2, 0.05, 'kN'); truot('yp', 'Độ cao người đứng', 0, H, 0.05, 'm'); truot('yd', 'Độ cao buộc dây', 0.2, 1.8, 0.05, 'm'); truot('b', 'Nửa bề rộng chân b', 0.4, 1.1, 0.05, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['A', 'Phản lực nền N_A'], ['B', 'Phản lực nền N_B'], ['T', 'Lực căng dây DE']]);
    B = GeoWidget.board2d(ui, { bbox: [-1.6, 3.2, 3.6, -1.8], aria: 'Thang chữ A, kéo được người đứng trên thang' }); P = CO.panel(ui);
    function so() { var NB = st.P * st.yp / (2 * H); return { NA: st.P - NB, NB: NB, T: NB * st.b / (H - st.yd) }; }
    function ve() {
      var r = so();
      out('A', CO.s(r.NA, 3) + ' kN'); out('B', CO.s(r.NB, 3) + ' kN'); out('T', CO.s(r.T, 3) + ' kN');
      P('$$\\sum M_C^{\\text{chân phải}} = 0:$$$$N_B\\,b - T(H - y_D) = 0$$$$T = \\frac{' + CO.n(r.NB, 3) + ' \\cdot ' + CO.n(st.b, 2) + '}{' + CO.n(H - st.yd, 2) + '} = ' + CO.n(r.T, 3) + '\\text{ kN}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      var A = [0, 0], dinh = function () { return [st.b, H]; }, Bp = function () { return [2 * st.b, 0]; };
      var D = function () { return [st.b * st.yd / H, st.yd]; }, E = function () { return [2 * st.b - st.b * st.yd / H, st.yd]; }, nguoi = function () { return [st.b * st.yp / H, st.yp]; };
      CO.draw(board, CO.shape.ground(-0.6, 3, -0.02, 0.12), { color: C.muted });
      CO.draw(board, function () { return CO.shape.bar(A, dinh(), 0.07).concat(CO.shape.bar(dinh(), Bp(), 0.07)); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { return [[D(), E()]]; }, { color: C.orange, width: 3 });
      CO.draw(board, function () { return CO.shape.circle(dinh(), 0.05); }, { color: C.text, fill: C.text, opacity: 1 });
      CO.force(board, nguoi, function () { return [0, -st.P]; }, C.blue, { scale: 0.7 });
      CO.text(board, function () { return [nguoi()[0] - 0.55, nguoi()[1] - 0.25]; }, function () { return CO.s(st.P, 2) + ' kN'; }, C.blue);
      CO.force(board, A, function () { return [0, so().NA]; }, C.orange, { scale: K, into: true, label: function () { return 'N_A = ' + CO.s(so().NA, 2); }, off: 0.2 });
      CO.force(board, Bp, function () { return [0, so().NB]; }, C.orange, { scale: K, into: true, label: function () { return 'N_B = ' + CO.s(so().NB, 2); }, off: 0.2 });
      CO.text(board, [-0.18, 0.12], 'A', C.text); CO.text(board, function () { return [2 * st.b + 0.18, 0.12]; }, 'B', C.text); CO.text(board, function () { return [st.b, H + 0.22]; }, 'C', C.text);
      CO.text(board, function () { return [D()[0] - 0.18, st.yd]; }, 'D', C.text); CO.text(board, function () { return [E()[0] + 0.18, st.yd]; }, 'E', C.text);
      CO.text(board, function () { return [st.b, st.yd - 0.18]; }, function () { return 'T = ' + CO.s(so().T, 2) + ' kN'; }, C.orange);
      var p = board.create('point', nguoi(), { name: '', size: 7, color: C.blue, fillOpacity: 0.5, withLabel: false });
      p.on('drag', function () { st.yp = +Math.max(0, Math.min(H, p.Y())).toFixed(2); p.setPosition(JXG.COORDS_BY_USER, nguoi()); sl.yp.set(st.yp); ve(); });
      board.on('update', function () { var q = nguoi(); if (Math.abs(p.X() - q[0]) + Math.abs(p.Y() - q[1]) > 1e-9) p.coords.setCoordinates(JXG.COORDS_BY_USER, q); });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
