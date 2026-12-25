/* ch06_thang.js — Người leo thang 5 m tựa tường nhẵn. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch06_thang', function (ui, el) {
    var dau = { th: 60, mu: 0.25, Wt: 150, Wn: 700, s: 1.5 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    var L = 5;
    truot('s', 'Người đã leo được s (dọc thang)', 0, 5, 0.05, 'm', 2); truot('th', 'Góc thang với sàn θ', 30, 80, 0.5, '°', 1); truot('mu', 'Hệ số ma sát sàn μs', 0.05, 0.8, 0.01, '', 2); truot('Wt', 'Trọng lượng thang', 50, 400, 10, 'N'); truot('Wn', 'Trọng lượng người', 300, 1000, 10, 'N');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['N1', 'Sàn đỡ N_1'], ['F', 'Ma sát cần có F_1'], ['max', 'Trần μs·N_1'], ['sm', 'Leo xa nhất (dọc thang)'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-2.4, 5.8, 6.8, -3], aria: 'Thang tựa tường' }); P = CO.panel(ui);
    function R() {
      var th = st.th * D, N1 = st.Wt + st.Wn, F = (st.Wt * L / 2 + st.Wn * st.s) / (L * Math.tan(th)), max = st.mu * N1;
      return { N1: N1, F: F, max: max, sm: (max * L * Math.tan(th) - st.Wt * L / 2) / st.Wn, ok: F <= max + 0.5 };
    }
    function ve() {
      var r = R();
      out('N1', CO.s(r.N1, 0) + ' N'); out('F', CO.s(r.F, 1) + ' N'); out('max', CO.s(r.max, 1) + ' N');
      out('sm', r.sm >= L ? 'leo tới đỉnh được' : r.sm <= 0 ? 'không leo được' : CO.s(r.sm, 2) + ' m'); out('s', r.ok ? 'Thang đứng yên' : 'Chân thang trượt!');
      P('$$F_1 = N_2 = \\frac{W_tL/2 + W_ns}{L\\tan\\theta} = ' + CO.n(r.F, 1) + (r.ok ? ' \\le ' : ' > ') + CO.n(r.max, 1) + '$$');
      B && B.board.update();
    }
    function at(s) { var c = Math.cos(st.th * D), n = Math.sin(st.th * D); return [(L - s) * c, s * n]; }
    function draw(board, C) {
      CO.draw(board, [[[0, 0], [0, 5.4]]], { color: C.muted, width: 4 });
      CO.draw(board, CO.shape.ground(0, 5.6, 0, 0.14), { color: C.muted, width: 1.5 });
      CO.draw(board, function () { return CO.shape.bar(at(0), at(L), 0.12); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { return CO.shape.circle(at(st.s), 0.14); }, { color: C.purple, fill: C.purple, opacity: 0.8 });
      CO.force(board, function () { return at(L / 2); }, function () { return [0, -0.8]; }, C.blue, { scale: 1, label: 'W_t', off: 0.25 });
      CO.force(board, function () { return at(st.s); }, function () { return [0, -0.95]; }, C.blue, { scale: 1, label: 'W_n', off: 0.25 });
      var sc = 1 / 500;
      CO.force(board, function () { return at(0); }, function () { return [0, R().N1]; }, C.orange, { scale: sc * 0.5, into: true, label: 'N_1', off: 0.3 });
      CO.force(board, function () { return [at(0)[0], -0.3]; }, function () { var r = R(); return [-Math.min(r.F, r.max), 0]; }, C.orange, { scale: sc * 2, label: 'F_1', off: 0.3 });
      CO.force(board, function () { return at(L); }, function () { return [R().F, 0]; }, C.orange, { scale: sc * 2, into: true, label: 'N_2', off: 0.3 });
      CO.text(board, [3.6, 5.2], function () { return R().ok ? 'Đứng yên' : 'Trượt!'; }, C.green, { fontSize: 17 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
