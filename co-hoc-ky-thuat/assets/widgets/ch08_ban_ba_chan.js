/* ch08_ban_ba_chan.js — Bàn ba chân A(0;0), B(0;1,2), C(0,9;0,9) m, nặng W tại (0,45;0,6), tải P tại (x;y). Giải ΣFz, ΣMx, ΣMy. Hình phóng 3 lần; lực 0,016 đơn vị cho 1 N. */
(function () {
  'use strict';
  var XANH = 0x3b82f6, CAM = 0xe8703a, DO = 0xe04545, XAM = 0x8899aa, VANG = 0xc99a1b, KS = 3, KF = 0.016, H = 0.7, MAX = 1.9;
  var L = [[0, 0], [0, 1.2], [0.9, 0.9]], G = [0.45, 0.6];
  GeoWidget.register('ch08_ban_ba_chan', function (ui, el) {
    var dau = { x: 0.3, y: 0.9, P: 90, W: 60 }, st = Object.assign({}, dau), sl = {};
    function truot(k, label, a, b, buoc, dv, dec) { sl[k] = ui.slider({ label: label, min: a, max: b, step: buoc, value: st[k], decimals: dec, unit: dv, onInput: function (v) { st[k] = v; ve(); } }); }
    truot('x', 'Vị trí tải x', -0.1, 1, 0.01, 'm', 2); truot('y', 'Vị trí tải y', -0.1, 1.3, 0.01, 'm', 2); truot('P', 'Tải P', 0, 200, 1, 'N', 0); truot('W', 'Trọng lượng bàn W', 0, 200, 1, 'N', 0);
    var row = ui.row();
    function dat(o) { Object.assign(st, o); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); ve(); }
    ui.button(row, 'Đặt tải lên chân C', function () { dat({ x: 0.9, y: 0.9 }); }, 'chip'); ui.button(row, 'Đặt tải ngoài tam giác', function () { dat({ x: 0.9, y: 0.3 }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['A', 'Chân A: N_A'], ['B', 'Chân B: N_B'], ['C', 'Chân C: N_C'], ['S', 'Tổng phản lực'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Bàn ba chân chịu tải' }), P = CO.panel(ui);
    function tinh() { var C = (st.x * st.P + G[0] * st.W) / 0.9, B = (st.y * st.P + G[1] * st.W - 0.9 * C) / 1.2; return [st.P + st.W - B - C, B, C]; }
    var k3 = function (x, y, z) { return [KS * x, KS * y, KS * z]; }, dai = function (N) { return Math.min(MAX, Math.max(0.3, Math.abs(N) * KF)); };
    var lai = CO.group3(S, function (g) {
      var N = tinh(), a = k3(-0.15, -0.15, H), b = k3(1.05, -0.15, H), c = k3(1.05, 1.35, H), d = k3(-0.15, 1.35, H);
      CO.axes3(S, 4.4, g); CO.plate3(S, [a, b, c, d], VANG, g, 0.35);
      CO.plate3(S, L.map(function (p) { return k3(p[0], p[1], 0); }), CAM, g, 0.12);
      L.forEach(function (p, i) {
        var f = k3(p[0], p[1], 0), am = N[i] < -0.05; CO.rod3(S, f, k3(p[0], p[1], H), am ? DO : XAM, g, 0.07); g.add(S.label('ABC'[i], CO.p3(CO.add(f, [0.1, -0.3, 0.2])), 0.18));
        if (N[i] > 0.05) CO.arrow3(S, CO.sub(f, [0, 0, dai(N[i])]), f, CAM, g, { r: 0.045 });
        if (am) CO.arrow3(S, f, CO.sub(f, [0, 0, dai(N[i])]), DO, g, { r: 0.045 });
      });
      var q = k3(st.x, st.y, H), w = k3(G[0], G[1], H);
      if (st.P > 0) { CO.arrow3(S, CO.add(q, [0, 0, dai(st.P)]), q, XANH, g, { r: 0.05 }); g.add(S.label('P', CO.p3(CO.add(q, [0, 0, dai(st.P) + 0.2])), 0.2)); }
      if (st.W > 0) { CO.arrow3(S, CO.add(w, [0, 0, dai(st.W)]), w, XANH, g, { r: 0.035 }); g.add(S.label('W', CO.p3(CO.add(w, [0, 0, dai(st.W) + 0.2])), 0.18)); }
      g.add(S.line(CO.p3(q), CO.p3(k3(st.x, st.y, 0)), { dashed: true, color: XAM })); CO.dot3(S, k3(st.x, st.y, 0), XANH, g, 0.05);
    });
    function ve() {
      var N = tinh(), i = N[0] < -0.05 ? 0 : N[1] < -0.05 ? 1 : N[2] < -0.05 ? 2 : -1, p = function (x) { return CO.p(x, 2); };
      ['A', 'B', 'C'].forEach(function (c, j) { out(c, CO.s(N[j], 1) + ' N' + (N[j] < -0.05 ? ' (không thể)' : '')); }); out('S', CO.s(st.P + st.W, 0) + ' N');
      out('k', i < 0 ? '✔ Đứng vững' : '✘ Lật quanh cạnh ' + ['BC', 'AC', 'AB'][i] + ', chân ' + 'ABC'[i] + ' nhấc lên');
      P('$$\\sum M_y = 0:\\ 0{,}9N_C = ' + p(st.x) + '\\cdot ' + CO.n(st.P) + ' + 0{,}45\\cdot ' + CO.n(st.W) + '$$$$\\sum M_x = 0:\\ 1{,}2N_B + 0{,}9N_C = ' + p(st.y) + '\\cdot ' + CO.n(st.P) + ' + 0{,}6\\cdot ' + CO.n(st.W) + '$$$$N_C = ' + CO.n(N[2], 1) + ',\\ N_B = ' + CO.n(N[1], 1) + ',\\ N_A = ' + CO.n(N[0], 1) + '\\ \\text{(N)}$$');
      lai();
    }
    if (S) S.setView(4.2, 0, { reset: true, cell: 1, targetY: 0.7 });
    ve();
    el.__debug = function () { return st; };
  });
})();
