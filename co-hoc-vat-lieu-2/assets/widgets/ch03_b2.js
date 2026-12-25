/* ch03_b2.js — Trục 3D bị xoắn: φ, L, r, ρ → φ', γ, cung s (XO.tru3). */
(function () {
  'use strict';
  GeoWidget.register('ch03_b2', function (ui, el) {
    var dau = { L: 500, r: 30, phi: 45, k: 0.5 }, st = Object.assign({}, dau), sl = {};
    var def = [['L', 'Chiều dài L', 100, 1500, 10, 0, 'mm'], ['r', 'Bán kính ngoài r', 10, 60, 1, 0, 'mm'], ['phi', 'Góc xoắn φ', 0, 90, 0.5, 1, '°'], ['k', 'Vị trí ρ / r', 0, 1, 0.05, 2, '']];
    def.forEach(function (q) { sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[5], unit: q[6], onInput: function (v) { st[q[0]] = v; ve(); } }); });
    var row = ui.row('Bài mẫu');
    function dat(o) { Object.assign(st, o); for (var k in sl) sl[k].set(st[k]); ve(); }
    ui.button(row, 'Ví dụ 1', function () { dat({ L: 200, r: 20, phi: 12, k: 1 }); }, 'chip');
    ui.button(row, 'Vặn mạnh', function () { dat({ L: 300, r: 40, phi: 90, k: 0.5 }); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { dat(dau); }, 'btn secondary');
    var out = ui.readout([['dp', "Góc xoắn tỉ đối φ'"], ['gm', 'γ max (mặt ngoài)'], ['g', 'γ tại ρ'], ['s', 'Cung s ở đầu: mặt ngoài'], ['s2', 'Cung s ở đầu: tại ρ']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Trục tròn bị xoắn', cam: [3.4, 2.6, 7] });
    var lai = CO.group3(S, function (g) {
      var L = 2.6 + st.L / 500, R = 0.5 + st.r / 75, rho = R * st.k;
      var f = function (y) { return st.phi * (y + L / 2) / L; };
      XO.tru3(S, g, { L: L, R: R, f: f, color: 0x8899aa, op: 0.2, sinh: 12, vong: 8 });
      if (st.k > 0.001 && st.k < 0.999) XO.tru3(S, g, { L: L, R: rho, f: f, color: 0xe8703a, op: 0.45, sinh: 6, vong: 4 });
      /* ngàm trái, vectơ T bên phải */
      var y0 = -L / 2, a = R * 1.35;
      CO.plate3(S, [[-a, y0 - 0.02, -a], [a, y0 - 0.02, -a], [a, y0 - 0.02, a], [-a, y0 - 0.02, a]], 0x667788, g, 0.55);
      CO.arrow3(S, [0, L / 2, 0], [0, L / 2 + 1.1, 0], 0x9166e0, g, { two: true });
      g.add(S.label('T', CO.p3([0, L / 2 + 1.35, 0]), 0.26));
      /* bán kính trước và sau ở đầu phải */
      var P = function (rr, ang) { var b = ang * Math.PI / 180; return [rr * Math.cos(b), L / 2 + 0.02, rr * Math.sin(b)]; };
      CO.rod3(S, [0, L / 2 + 0.02, 0], P(R, 0), 0x8899aa, g, 0.014);
      CO.rod3(S, [0, L / 2 + 0.02, 0], P(R, -st.phi), 0x2f9e5f, g, 0.022);
      g.add(S.label('φ', CO.p3(P(R * 1.25, -st.phi / 2)), 0.24));
    });
    var fm = function (v, d) { return CO.s(v, d); };
    function ve() {
      var ph = XO.rad(st.phi), dp = ph / st.L, gm = st.r * dp, g = st.k * gm;
      out('dp', fm(dp * 1000, 3) + ' rad/m');
      out('gm', fm(gm * 1e6, 0) + ' μrad');
      out('g', fm(g * 1e6, 0) + ' μrad (ρ = ' + fm(st.k * st.r, 1) + ' mm)');
      out('s', fm(st.r * ph, 2) + ' mm');
      out('s2', fm(st.k * st.r * ph, 2) + ' mm');
      lai();
    }
    if (S) S.setView(3.1, -1.8, { reset: true, cell: 1 });
    ve();
    el.__debug = function () { return st; };
  });
})();
