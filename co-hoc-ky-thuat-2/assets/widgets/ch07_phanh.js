/* ch07_phanh.js — Phanh đai nửa vòng: trống bán kính r; đầu trái ở chốt A, đầu phải ở cần cách A 2r; lực P cách A đoạn L. */
(function () {
  'use strict';
  GeoWidget.register('ch07_phanh', function (ui, el) {
    var dau = { r: 0.2, L: 0.9, mu: 0.3, P: 437, quay: 'nguoc' }, st = Object.assign({}, dau), sl = {}, B, pn;
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    var chon = ui.select({ label: 'Chiều quay của trống', value: st.quay, options: [['nguoc', 'Ngược chiều kim'], ['thuan', 'Thuận chiều kim']], onChange: function (v) { st.quay = v; ve(); } });
    truot('r', 'Bán kính trống r', 0.15, 0.3, 0.01, 'm', 2); truot('L', 'Chiều dài cần L', 0.8, 1.4, 0.05, 'm', 2); truot('mu', 'Hệ số ma sát μ', 0.1, 0.6, 0.01, '', 2); truot('P', 'Lực tay P', 0, 600, 1, 'N', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); var s = chon && (chon.tagName ? chon : chon.input); if (s) s.value = st.quay; ve(); }, 'btn secondary');
    var out = ui.readout([['TA', 'Đoạn đai ở A'], ['TB', 'Đoạn đai ở B'], ['M', 'Mômen hãm'], ['Ay', 'Phản lực A_y']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo thanh trượt hoặc gõ số · Cuộn để phóng to · Shift + kéo để dời', bbox: [-2.8, 3, 7.2, -4.6], aria: 'Phanh đai có cần gạt' }); pn = CO.panel(ui);
    function tinh() {
      var TB = st.P * st.L / (2 * st.r), k = Math.exp(st.mu * Math.PI), TA = st.quay === 'nguoc' ? TB / k : TB * k;
      return { k: k, TA: TA, TB: TB, M: Math.abs(TA - TB) * st.r, Ay: st.P - TA - TB };
    }
    var yl = -2.6, R = function () { return 5 * st.r; }, ex = function () { return -R() + 5 * st.L; };
    var dai = function (T) { var v = tinh(), m = Math.max(v.TA, v.TB, st.P, 1); return T > 0 ? 0.6 + 0.8 * T / m : 0; };
    function ve() {
      var v = tinh(), ng = st.quay === 'nguoc';
      out('TA', CO.s(v.TA, 1) + ' N (' + (ng ? 'T2' : 'T1') + ')'); out('TB', CO.s(v.TB, 1) + ' N (' + (ng ? 'T1' : 'T2') + ')'); out('M', CO.s(v.M, 2) + ' N·m'); out('Ay', CO.s(v.Ay, 1) + ' N');
      pn('$$T_B = \\frac{P L}{2r} = ' + CO.n(v.TB, 1) + '\\text{ N},\\quad e^{\\mu\\pi} = ' + CO.n(v.k, 3) + '$$$$M = (T_1 - T_2)\\, r = ' + CO.n(v.M, 2) + '\\text{ N}\\cdot\\text{m}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, function () { return CO.shape.pulley([0, 0], R()); }, { color: C.text, fill: C.muted, opacity: 0.2 });
      CO.draw(board, function () { return [[[-R(), yl]].concat(CO.shape.arc([0, 0], R(), 0, 180)[0].slice().reverse(), [[R(), yl]])]; }, { color: C.orange, width: 3.5 });
      CO.couple(board, [0, 0], 0.45, function () { return st.quay === 'nguoc' ? 1 : -1; }, C.purple);
      CO.draw(board, function () { return CO.shape.bar([-R(), yl], [ex(), yl], 0.16); }, { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, function () { return CO.shape.pin([-R(), yl - 0.08], 0.5); }, { color: C.muted });
      CO.force(board, function () { return [ex(), yl]; }, function () { return [0, -dai(st.P)]; }, C.blue, { into: true, label: function () { return 'P = ' + CO.s(st.P, 0); }, off: 0.35 });
      CO.force(board, function () { return [-R(), yl]; }, function () { return [0, dai(tinh().TA)]; }, C.green);
      CO.force(board, function () { return [R(), yl]; }, function () { return [0, dai(tinh().TB)]; }, C.green);
      CO.text(board, function () { return [-R() - 0.45, yl + 0.8]; }, function () { return st.quay === 'nguoc' ? 'T₂' : 'T₁'; }, C.green);
      CO.text(board, function () { return [R() + 0.45, yl + 0.8]; }, function () { return st.quay === 'nguoc' ? 'T₁' : 'T₂'; }, C.green);
      CO.text(board, function () { return [-R() - 0.6, yl]; }, 'A', C.text);
      CO.text(board, function () { return [R(), yl - 0.45]; }, 'B', C.text);
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
