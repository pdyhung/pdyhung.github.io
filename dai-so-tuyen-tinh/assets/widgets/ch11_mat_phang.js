/* ch11_mat_phang.js — Tọa độ trong một mặt phẳng V của R³ (cơ sở gồm 2 vectơ → tọa độ chỉ có 2 số). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function tup(v) { return '(' + v.map(f).join('; ') + ')'; }
  var B1 = [[1, 0, 1], [0, 1, 1]], B2 = [[1, 1, 2], [1, -1, 0]], N = [-1, -1, 1];

  GeoWidget.register('ch11_mat_phang', function (ui, el) {
    var st = { c1: 2, c2: 1, d: 0, basis: 'B' }, sl = {};
    function slider(key, label, m, step) { sl[key] = ui.slider({ label: label, min: -m, max: m, step: step, value: st[key], decimals: 1, onInput: function (t) { st[key] = t; rebuild(); } }); }
    slider('c1', 'c₁ (theo v₁)', 3, 0.5); slider('c2', 'c₂ (theo v₂)', 3, 0.5); slider('d', 'Độ lệch khỏi V (theo pháp tuyến)', 1.5, 0.5);
    ui.select({ label: 'Lưới và đường đi theo cơ sở', value: st.basis, options: [['B', 'B = {v₁, v₂}'], ['E', 'B′ = {w₁, w₂}']], onChange: function (v) { st.basis = v; rebuild(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.c1 = 2; st.c2 = 1; st.d = 0; sl.c1.set(2); sl.c2.set(1); sl.d.set(0); rebuild(); }, 'btn secondary');
    var out = ui.readout([['x', 'x (tọa độ trong R³)'], ['in', 'x thuộc V?'], ['b', '[x] theo B = {(1;0;1), (0;1;1)}'], ['e', '[x] theo B′ = {(1;1;2), (1;−1;0)}']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Mặt phẳng V trong không gian ba chiều, lưới theo cơ sở và vectơ x' }), g = null;

    function comb(a, u, b, v) { return [0, 1, 2].map(function (i) { return a * u[i] + b * v[i]; }); }
    function rebuild() {
      var p = comb(st.c1, B1[0], st.c2, B1[1]), x = [0, 1, 2].map(function (i) { return p[i] + st.d * N[i]; });
      var e = [(st.c1 + st.c2) / 2, (st.c1 - st.c2) / 2], inV = st.d === 0;
      out('x', tup(x)); out('in', inV ? 'Có' : 'Không, x nằm ngoài mặt phẳng V');
      out('b', inV ? tup([st.c1, st.c2]) : 'không có'); out('e', inV ? tup(e) : 'không có');
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5, g);
      LA.plane3(S, [0, 0, 0], B1[0], B1[1], 4.2, 0x8250df, 0.14, g);
      var basis = st.basis === 'B' ? B1 : B2, co = st.basis === 'B' ? [st.c1, st.c2] : e, names = st.basis === 'B' ? ['v₁', 'v₂'] : ['w₁', 'w₂'];
      for (var k = -2; k <= 2; k++) {
        g.add(S.line(LA.p3(comb(k, basis[0], -2, basis[1])), LA.p3(comb(k, basis[0], 2, basis[1])), { color: 0x9a7fd1 }));
        g.add(S.line(LA.p3(comb(-2, basis[0], k, basis[1])), LA.p3(comb(2, basis[0], k, basis[1])), { color: 0x9a7fd1 }));
      }
      var O = [0, 0, 0], M = comb(co[0], basis[0], 0, basis[1]);
      [[basis[0], 0x1f6feb], [basis[1], 0xe8590c]].forEach(function (a, i) {
        LA.arrow3(S, O, a[0], a[1], g, 0.026); g.add(S.label(names[i], LA.p3(a[0].map(function (t) { return t * 1.25; })), 0.24));
      });
      LA.arrow3(S, O, M, 0x1f6feb, g, 0.016); LA.arrow3(S, M, p, 0xe8590c, g, 0.016);
      if (!inV) g.add(S.line(LA.p3(p), LA.p3(x), { dashed: true, color: 0xcf222e }));
      LA.arrow3(S, O, x, inV ? 0x2e9e5b : 0xcf222e, g, 0.024);
      if (x.some(Boolean)) g.add(S.label('vectơ x', LA.p3([x[0], x[1], x[2] + 0.55]), 0.26));
    }
    if (S) { S.setView(5, -2.5, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
