/* ch03_b6.js — Trục 3D: T, L, D, vật liệu → J, τ, φ (XO.tru3). */
(function () {
  'use strict';
  GeoWidget.register('ch03_b6', function (ui, el) {
    var dau = { T: 1.2, L: 2000, D: 50, G: 80 }, st = Object.assign({}, dau), sl = {}, sel;
    sel = ui.select({ label: 'Vật liệu (G, GPa)', value: '80', options: [['80', 'Thép, G = 80'], ['39', 'Đồng thau, G = 39'], ['27', 'Nhôm, G = 27']], onChange: function (v) { st.G = +v; ve(); } });
    [['T', 'Mômen xoắn T', -3, 3, 0.05, 2, 'kN·m'], ['L', 'Chiều dài L', 200, 4000, 50, 0, 'mm'], ['D', 'Đường kính D', 20, 120, 1, 0, 'mm']].forEach(function (q) {
      sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[5], unit: q[6], onInput: function (v) { st[q[0]] = v; ve(); } });
    });
    var row = ui.row('Bài mẫu');
    function dat(o) { Object.assign(st, o); sel.value = String(st.G); for (var k in sl) sl[k].set(st[k]); ve(); }
    ui.button(row, 'Ví dụ 1', function () { dat({ T: 1.2, L: 2000, D: 50, G: 80 }); }, 'chip');
    ui.button(row, 'D gấp đôi', function () { dat({ D: Math.min(120, st.D * 2) }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['J', 'J'], ['t', '|τ| max'], ['r', 'φ (rad)'], ['d', 'φ (độ)'], ['dp', "φ' (độ/m)"], ['k', 'k_t = GJ/L']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Trục tròn bị xoắn theo mômen', cam: [3.4, 2.6, 7] });
    var tinh = function () { var J = XO.J(st.D), T = st.T * 1e6, G = st.G * 1000; return { J: J, tau: Math.abs(T) * st.D / 2 / J, phi: XO.phi(T, st.L, G, J), k: G * J / st.L }; };
    var lai = CO.group3(S, function (g) {
      var v = tinh(), L = 2.4 + st.L / 1600, R = 0.35 + st.D / 140;
      var hien = Math.max(-150, Math.min(150, XO.deg(v.phi) * 8));
      var f = function (y) { return hien * (y + L / 2) / L; };
      XO.tru3(S, g, { L: L, R: R, f: f, color: 0x8899aa, op: 0.45, sinh: 12, vong: 8 });
      var y0 = -L / 2, a = R * 1.4;
      CO.plate3(S, [[-a, y0 - 0.02, -a], [a, y0 - 0.02, -a], [a, y0 - 0.02, a], [-a, y0 - 0.02, a]], 0x667788, g, 0.55);
      if (st.T) { var s = st.T > 0 ? 1 : -1, l = 0.4 + 0.3 * Math.abs(st.T), p0 = [0, L / 2 + (s > 0 ? 0.05 : 0.05 + l), 0], p1 = [0, L / 2 + (s > 0 ? 0.05 + l : 0.05), 0]; CO.arrow3(S, p0, p1, 0x9166e0, g, { two: true }); g.add(S.label('T', CO.p3([0, L / 2 + l + 0.35, 0]), 0.28)); }
      var P = function (ang) { var b = ang * Math.PI / 180; return [R * Math.cos(b), L / 2 + 0.02, R * Math.sin(b)]; };
      CO.rod3(S, [0, L / 2 + 0.02, 0], P(0), 0x8899aa, g, 0.014);
      CO.rod3(S, [0, L / 2 + 0.02, 0], P(-hien), 0x2f9e5f, g, 0.024);
    });
    var fm = function (x, d) { return CO.s(x, d); };
    function ve() {
      var v = tinh();
      out('J', fm(v.J / 1e6, 4) + ' ×10⁶ mm⁴');
      out('t', fm(v.tau, 1) + ' MPa');
      out('r', fm(v.phi, 4) + ' rad');
      out('d', fm(XO.deg(v.phi), 2) + '° (hình vẽ phóng đại 8 lần)');
      out('dp', fm(XO.deg(v.phi) / (st.L / 1000), 3) + ' °/m');
      out('k', fm(v.k / 1e6, 2) + ' kN·m/rad');
      lai();
    }
    if (S) S.setView(3.2, -1.8, { reset: true, cell: 1 });
    ve();
    el.__debug = function () { return st; };
  });
})();
