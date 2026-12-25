/* ch07_quan.js — Dây quấn quanh trụ cố định: μ, góc ôm β (độ), vật W (N), lực tay P. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch07_quan', function (ui, el) {
    var dau = { W: 400, mu: 0.3, b: 180, P: 250 }, st = Object.assign({}, dau), sl = {}, B, pn;
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('W', 'Trọng lượng vật W', 100, 1000, 10, 'N', 0); truot('mu', 'Hệ số ma sát μ', 0.05, 0.6, 0.01, '', 2); truot('b', 'Góc ôm β', 45, 900, 5, '°', 0); truot('P', 'Lực tay P', 0, 2000, 1, 'N', 0);
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['b', 'Góc ôm β'], ['k', 'e^(μβ)'], ['mn', 'P nhỏ nhất (giữ)'], ['mx', 'P lớn nhất (kéo)'], ['tt', 'Trạng thái']]);
    B = GeoWidget.board2d(ui, { hint: 'Kéo thanh trượt hoặc gõ số · Cuộn để phóng to · Shift + kéo để dời', bbox: [-4.4, 2.3, 4.4, -4.4], aria: 'Dây quấn quanh trụ cố định' }); pn = CO.panel(ui);
    function tinh() { var k = Math.exp(st.mu * st.b * D); return { k: k, mn: st.W / k, mx: st.W * k }; }
    var a0 = function () { return 180 - st.b; };
    var R = function (th) { return 1 + 0.085 * (180 - th) / 360; };
    var pt = function (th) { return [R(th) * Math.cos(th * D), R(th) * Math.sin(th * D)]; };
    var u0 = function () { return [Math.sin(a0() * D), -Math.cos(a0() * D)]; };
    var dauP = function () { return CO.add(pt(a0()), CO.mul(1.3, u0())); };
    var dauW = [-1, -1.3];
    var dai = function (T) { return 0.35 + 1.15 * Math.min(1, T / Math.max(st.W, st.P, 1)); };
    function ve() {
      var r = tinh(), tt = st.P < r.mn - 0.5 ? 'Vật tụt xuống' : st.P > r.mx + 0.5 ? 'Vật bị kéo lên' : 'Vật đứng yên';
      out('b', CO.s(st.b * D, 2) + ' rad = ' + CO.s(st.b / 360, 2) + ' vòng'); out('k', CO.s(r.k, 2));
      out('mn', CO.s(r.mn, 1) + ' N'); out('mx', CO.s(r.mx, 1) + ' N'); out('tt', tt);
      pn('$$e^{\\mu\\beta} = e^{' + CO.n(st.mu, 2) + ' \\cdot ' + CO.n(st.b * D, 3) + '} = ' + CO.n(r.k, 2) + '$$$$' + CO.n(r.mn, 1) + ' \\le P \\le ' + CO.n(r.mx, 1) + '\\text{ N}$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CO.draw(board, CO.shape.circle([0, 0], 0.93), { color: C.text, fill: C.muted, opacity: 0.25 });
      CO.draw(board, [[[-0.14, -0.14], [0.14, 0.14]], [[-0.14, 0.14], [0.14, -0.14]]], { color: C.muted });
      CO.draw(board, function () {
        var p = [dauP()], i, n = Math.max(12, Math.ceil(st.b / 5));
        for (i = 0; i <= n; i++) p.push(pt(a0() + st.b * i / n));
        p.push(dauW); return [p];
      }, { color: C.orange, width: 3 });
      CO.force(board, dauW, function () { return [0, -dai(st.W)]; }, C.blue, { label: function () { return 'W = ' + CO.s(st.W, 0); }, off: 0.3 });
      CO.force(board, dauP, function () { var u = u0(), d = st.P > 0 ? dai(st.P) : 0; return [u[0] * d, u[1] * d]; }, C.green, { label: function () { return 'P = ' + CO.s(st.P, 0); }, off: 0.42 });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
