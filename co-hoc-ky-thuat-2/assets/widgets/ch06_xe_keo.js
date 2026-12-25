/* ch06_xe_keo.js — Xe tải cầu sau chủ động kéo cáp; hai cầu cách 4 m, móc sau cầu sau 1 m, cao 1,2 m. */
(function () {
  'use strict';
  var D = Math.PI / 180, kep = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  GeoWidget.register('ch06_xe_keo', function (ui, el) {
    var dau = { T: 10, al: 25, mu: 0.6, W: 30, a: 2.4 }, st = Object.assign({}, dau), sl = {}, B, P;
    function truot(k, label, a, b, buoc, dv, d) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: d || 0, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    var L = 4, c = 1, hc = 1.2;
    truot('T', 'Lực căng cáp T', 0, 40, 0.1, 'kN', 1); truot('al', 'Góc cáp chúc xuống α', 0, 45, 0.5, '°', 1); truot('mu', 'Hệ số ma sát μs', 0.1, 1, 0.01, '', 2); truot('W', 'Trọng lượng xe W', 10, 60, 1, 'kN'); truot('a', 'Trọng tâm cách cầu sau a', 1, 3.2, 0.1, 'm', 1);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B && B.resetView(); ve(); }, 'btn secondary');
    var out = ui.readout([['Ns', 'Cầu sau N_s'], ['Nt', 'Cầu trước N_t'], ['F', 'Ma sát cần có'], ['max', 'Trần μs·N_s'], ['Tm', 'T lớn nhất'], ['s', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { bbox: [-3.6, 5, 5.8, -3.2], aria: 'Xe tải kéo bằng cáp' }); P = CO.panel(ui);
    function R() {
      var co = Math.cos(st.al * D), si = Math.sin(st.al * D), k = c * si + hc * co, Nt = (st.W * st.a - st.T * k) / L, Ns = st.W + st.T * si - Nt, F = st.T * co;
      var d = co - st.mu * si - st.mu * k / L, Tt = d > 0 ? st.mu * st.W * (1 - st.a / L) / d : Infinity, Tl = st.W * st.a / k;
      return { Nt: Nt, Ns: Ns, F: F, max: st.mu * Ns, Tm: Math.min(Tt, Tl), lat: Tl < Tt, tt: Nt < -1e-6 ? 2 : F > st.mu * Ns + 0.02 ? 1 : 0 };
    }
    var TEN = ['Đủ bám, xe đứng vững', 'Bánh sau trượt quay', 'Đầu xe nhấc bổng'];
    function ve() {
      var r = R();
      out('Ns', CO.s(r.Ns, 2) + ' kN'); out('Nt', CO.s(r.Nt, 2) + ' kN'); out('F', CO.s(r.F, 2) + ' kN'); out('max', CO.s(r.max, 2) + ' kN');
      out('Tm', CO.s(r.Tm, 2) + ' kN' + (r.lat ? ' (giới hạn do đầu xe nhấc)' : ' (giới hạn do trượt)')); out('s', TEN[r.tt]);
      P('$$N_t = \\frac{Wa - T(c\\sin\\alpha + h\\cos\\alpha)}{L} = ' + CO.n(r.Nt, 2) + '$$$$T\\cos\\alpha = ' + CO.n(r.F, 2) + (r.F <= r.max ? ' \\le ' : ' > ') + '\\mu_sN_s = ' + CO.n(r.max, 2) + '$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.ground(-3.4, 5.2, 0, 0.14), { color: C.muted, width: 1.5 });
      CO.draw(board, [[[-c, hc], [2.5, hc], [2.5, 2.3], [3.5, 2.3], [4.6, 1.35], [4.6, 0.62], [-c, 0.62], [-c, hc]]], { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, CO.shape.circle([0, 0.42], 0.42).concat(CO.shape.circle([L, 0.42], 0.42)), { color: C.text, fill: C.muted, opacity: 0.6, width: 2.5 });
      CO.force(board, function () { return [st.a, 1.25]; }, function () { return [0, -st.W]; }, C.blue, { scale: 1.1 / 40, label: 'W', off: 0.25 });
      CO.draw(board, function () { return CO.shape.circle([st.a, 1.25], 0.08); }, { color: C.text, fill: C.text, opacity: 1 });
      CO.force(board, [-c, hc], function () { return CO.polar(st.T, 180 + st.al); }, C.blue, { scale: 2.2 / 40, label: 'T', off: 0.25 });
      var sc = 1.4 / 40;
      CO.force(board, [0, 0], function () { return [0, Math.max(0, R().Ns)]; }, C.orange, { scale: sc, into: true, label: 'N_s', off: 0.3 });
      CO.force(board, [L, 0], function () { return [0, Math.max(0, R().Nt)]; }, C.orange, { scale: sc, into: true, label: 'N_t', off: 0.3 });
      CO.force(board, [0, -0.3], function () { var r = R(); return [Math.min(r.F, Math.max(0, r.max)), 0]; }, C.orange, { scale: 2 / 30, label: 'F_{ms}', off: 0.45 });
      CO.text(board, [1, 3.6], function () { return TEN[R().tt]; }, C.green, { fontSize: 16 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
