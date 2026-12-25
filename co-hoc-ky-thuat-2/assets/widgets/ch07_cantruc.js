/* ch07_cantruc.js — Cần trục tháp: tự trọng G = 120 kN tại trục, đế rộng 4 m, đối trọng Q cách trục a, tải P cách trục b. */
(function () {
  'use strict';
  var G = 120, E = 2;
  GeoWidget.register('ch07_cantruc', function (ui, el) {
    var dau = { P: 30, b: 14, Q: 40, a: 6 }, st = Object.assign({}, dau), sl = {}, B, pn;
    function truot(k, label, a, b, buoc, dv) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: 1, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('P', 'Tải ở móc P', 0, 60, 1, 'kN'); truot('b', 'Tầm với b', 4, 16, 0.5, 'm'); truot('Q', 'Đối trọng Q', 0, 90, 1, 'kN'); truot('a', 'Vị trí đối trọng a', 4, 8, 0.5, 'm');
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['C', 'Chân trái N_C'], ['D', 'Chân phải N_D'], ['mn', 'Q nhỏ nhất (có tải)'], ['mx', 'Q lớn nhất (không tải)'], ['tt', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo thanh trượt hoặc gõ số · Cuộn để phóng to · Shift + kéo để dời', bbox: [-10, 13.5, 18, -8], aria: 'Cần trục tháp có đối trọng' }); pn = CO.panel(ui);
    function tinh() {
      var D = (G * E + st.P * (st.b + E) - st.Q * (st.a - E)) / (2 * E);
      return { D: D, C: G + st.Q + st.P - D, mn: Math.max(0, (st.P * (st.b - E) - G * E) / (st.a + E)), mx: G * E / (st.a - E) };
    }
    function ve() {
      var v = tinh(), tt = v.C < -1e-9 ? 'LẬT về phía tải' : v.D < -1e-9 ? 'LẬT về phía đối trọng' : (v.C < 1e-9 || v.D < 1e-9) ? 'Sắp lật' : 'Ổn định';
      out('C', CO.s(v.C, 1) + ' kN'); out('D', CO.s(v.D, 1) + ' kN'); out('mn', CO.s(v.mn, 1) + ' kN'); out('mx', CO.s(v.mx, 1) + ' kN'); out('tt', tt);
      pn('$$N_D = \\frac{120 \\cdot 2 + ' + CO.n(st.P, 0) + ' \\cdot ' + CO.n(st.b + E, 1) + ' - ' + CO.n(st.Q, 0) + ' \\cdot ' + CO.n(st.a - E, 1) + '}{4}$$$$N_D = ' + CO.n(v.D, 1) + '\\text{ kN}$$$$N_C = ' + CO.n(G + st.Q + st.P, 0) + ' - ' + CO.p(v.D, 1) + ' = ' + CO.n(v.C, 1) + '\\text{ kN}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      var mau = { color: C.text, fill: C.muted, opacity: 0.25 };
      CO.draw(board, CO.shape.ground(-4, 4, -0.02, 0.45), { color: C.muted });
      CO.draw(board, CO.shape.rect([0, 0.3], 2 * E, 0.6), mau);
      CO.draw(board, CO.shape.rect([0, 3.6], 0.8, 6), mau);
      CO.draw(board, function () { return CO.shape.rect([(st.b - st.a) / 2, 6.9], st.a + st.b + 0.6, 0.55); }, mau);
      CO.draw(board, function () { return CO.shape.rect([-st.a, 6.1], 1.5, 1.05); }, mau);
      CO.draw(board, function () { return [[[st.b, 6.6], [st.b, 4.8]]]; }, { color: C.muted });
      var dai = function (F) { return 1.6 + Math.min(F, 120) / 60; };
      CO.force(board, function () { return [st.b, 4.8]; }, function () { return st.P > 0 ? [0, -dai(st.P)] : [0, 0]; }, C.blue, { label: function () { return 'P = ' + CO.s(st.P, 0); }, off: 0.6 });
      CO.force(board, function () { return [-st.a, 5.55]; }, function () { return st.Q > 0 ? [0, -dai(st.Q)] : [0, 0]; }, C.blue, { label: function () { return 'Q = ' + CO.s(st.Q, 0); }, off: 0.6 });
      CO.force(board, [0, 4.8], [0, -2.8], C.blue);
      CO.text(board, [3, 3.2], 'G = 120', C.blue);
      [[-E, 'C'], [E, 'D']].forEach(function (d) {
        CO.force(board, [d[0], -0.5], function () { var v = tinh()[d[1]]; return v > 0.01 ? [0, 1.5 + Math.min(v, 200) / 100] : [0, 0]; }, C.orange, { into: true });
        CO.text(board, [d[0] * 2.6, -4.4], function () { return 'N_' + d[1] + ' = ' + CO.s(tinh()[d[1]], 1); }, C.orange);
        CO.text(board, [d[0] * 1.45, 0.9], d[1], C.text);
      });
      CO.text(board, function () { return [-st.a / 2, 8]; }, function () { return 'a = ' + CO.s(st.a, 1) + ' m'; }, C.muted);
      CO.text(board, function () { return [st.b / 2, 8]; }, function () { return 'b = ' + CO.s(st.b, 1) + ' m'; }, C.muted);
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
