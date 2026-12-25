/* ch07_b1.js — Dán cảm biến lên thanh kéo nén: xoay cảm biến, đổi lực → biến dạng, ΔR, điện áp cầu 1/4. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch07_b1', function (ui, el) {
    var dau = { P: 48, th: 0, A: 600, E: 200, nu: 0.3, S: 2.05, R0: 120, U: 5 }, st = Object.assign({}, dau), sl = {}, B, tay;
    function so(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; dong(); ve(); } }); }
    so('P', 'Lực P (+ kéo, − nén)', -100, 100, 1, 'kN'); so('th', 'Góc θ của cảm biến', -90, 90, 1, '°'); so('A', 'Diện tích A', 200, 2000, 50, 'mm²'); so('E', 'Môđun E', 30, 210, 1, 'GPa'); so('nu', 'Hệ số Poisson ν', 0, 0.5, 0.01, '', 2); so('S', 'Hệ số cảm biến S', 1.8, 3.5, 0.01, '', 2);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); dong(); ve(); }, 'btn secondary');
    var out = ui.readout([['s', 'Ứng suất σ'], ['ex', 'Biến dạng dọc trục εx'], ['ey', 'Biến dạng ngang εy'], ['et', 'Cảm biến đọc εθ'], ['dR', 'ΔR (R = 120 Ω)'], ['U', 'Điện áp cầu 1/4 (nguồn 5 V)']]);
    B = GeoWidget.board2d(ui, { bbox: CH07.fit(ui, [-7, 4.7, 7, -4.7], 9.4 / 14), ratio: 9.4 / 14, aria: 'Thanh chịu lực dọc trục có dán cảm biến xoay được', hint: 'Kéo chấm đỏ để xoay cảm biến' });
    var P = CO.panel(ui);
    function tinh() {
      var s = st.P * 1000 / st.A, ex = s / (st.E * 1000) * 1e6, ey = -st.nu * ex, c = Math.cos(st.th * D), n = Math.sin(st.th * D), et = ex * c * c + ey * n * n;
      return { s: s, ex: ex, ey: ey, et: et, dR: st.R0 * st.S * et * 1e-6, U: st.U * st.S * et * 1e-6 / 4 };
    }
    function dong() { if (tay) tay.moveTo([2 * Math.cos(st.th * D), 2 * Math.sin(st.th * D)]); }
    function ve() {
      var r = tinh(), u = ' µε';
      out('s', CO.s(r.s, 1) + ' MPa'); out('ex', CO.s(r.ex, 1) + u); out('ey', CO.s(r.ey, 1) + u); out('et', CO.s(r.et, 1) + u);
      out('dR', CO.s(r.dR * 1000, 2) + ' mΩ'); out('U', CO.s(r.U * 1000, 3) + ' mV');
      P('$$\\varepsilon_\\theta = \\varepsilon_x\\cos^2\\theta + \\varepsilon_y\\sin^2\\theta = ' + CO.n(r.et, 1) + '\\,\\mu\\varepsilon$$$$\\dfrac{\\Delta R}{R} = S\\,\\varepsilon_\\theta = ' + CO.n(st.S * r.et, 1) + '\\times 10^{-6}$$');
      B && B.board && B.board.update();
    }
    function draw(board, C) {
      var gian = function () { return Math.max(-0.45, Math.min(0.45, tinh().ex / 2500)); };
      CO.draw(board, function () { var a = 4.2 + gian(), h = 1.45 * (1 - st.nu * gian() / 4.2); return [[[-a, -h], [a, -h], [a, h], [-a, h], [-a, -h]]]; }, { color: C.text, fill: C.muted, opacity: 0.14 });
      CO.draw(board, [[[-4.2, -1.45], [4.2, -1.45], [4.2, 1.45], [-4.2, 1.45], [-4.2, -1.45]]], { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return CH07.cam([0, 0], st.th, 1.7, 0.85).de; }, { color: C.orange, width: 1.2, fill: C.fillOrange, opacity: 0.35 });
      CO.draw(board, function () { return CH07.cam([0, 0], st.th, 1.7, 0.85).luoi; }, { color: C.orange, width: 2.2 });
      CO.draw(board, [[[0, 0], [2.6, 0]]], { color: C.muted, width: 1, dash: 2 });
      CO.draw(board, function () { return [[[0, 0], [2 * Math.cos(st.th * D), 2 * Math.sin(st.th * D)]]]; }, { color: C.red, width: 1.4, dash: 2 });
      CO.draw(board, function () { return Math.abs(st.th) < 3 ? [] : CO.shape.arc([0, 0], 1.45, 0, st.th); }, { color: C.red, width: 1.6 });
      [1, -1].forEach(function (d) {
        CO.force(board, function () { return [d * (4.35 + gian() + (st.P < 0 ? 1.4 : 0)), 0]; }, function () { return [d * (st.P < 0 ? -1 : 1) * (st.P ? 1.4 : 0), 0]; }, C.blue, {});
      });
      CO.text(board, [5.6, 0.55], 'P', C.blue, { fontSize: 16 }); CO.text(board, [-5.6, 0.55], 'P', C.blue, { fontSize: 16 });
      CO.text(board, [0, 2.9], function () { return 'θ = ' + CO.s(st.th, 0) + '°  →  đọc ' + CO.s(tinh().et, 1) + ' µε'; }, C.text, { fontSize: 16 });
      CO.text(board, [0, -2.6], function () { return st.P > 0 ? 'thanh chịu KÉO (biến dạng phóng đại)' : st.P < 0 ? 'thanh chịu NÉN (biến dạng phóng đại)' : 'chưa có lực'; }, C.muted, { fontSize: 14 });
      tay = board.create('point', [2 * Math.cos(st.th * D), 2 * Math.sin(st.th * D)], { name: '', size: 6, color: C.red });
      tay.on('drag', function () {
        var a = Math.atan2(tay.Y(), tay.X()) / D; if (a > 90) a -= 180; if (a < -90) a += 180;
        st.th = Math.round(a); dong(); sl.th.set(st.th); ve();
      });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
