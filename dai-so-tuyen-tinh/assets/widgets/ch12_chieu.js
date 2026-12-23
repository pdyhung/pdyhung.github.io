/* ch12_chieu.js — Chiếu x lên mặt phẳng V có cơ sở trực chuẩn {u1, u2} trong R³: proj = (x·u1)u1 + (x·u2)u2, P = QQᵀ. */
(function () {
  'use strict';
  var f = function (x) { if (Math.abs(x) < 0.005) x = 0; return String(+x.toFixed(2)).replace('.', ',').replace(/^-/, '−'); };
  function t3(v) { return '(' + v.map(f).join('; ') + ')'; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function comb(a, p, b, q) { return [a * p[0] + b * q[0], a * p[1] + b * q[1], a * p[2] + b * q[2]]; }
  var h = Math.SQRT1_2;
  var SETS = [
    { u: [[2 / 3, 2 / 3, 1 / 3], [-2 / 3, 1 / 3, 2 / 3]], name: 'u₁ = ⅓(2; 2; 1), u₂ = ⅓(−2; 1; 2)' },
    { u: [[1, 0, 0], [0, 0.6, 0.8]], name: 'u₁ = (1; 0; 0), u₂ = (0; 0,6; 0,8)' },
    { u: [[h, h, 0], [0, 0, 1]], name: 'u₁ = (1; 1; 0)/√2, u₂ = (0; 0; 1)' }
  ];

  GeoWidget.register('ch12_chieu', function (ui, el) {
    var st = { set: 0, x: [1, 0, 4], refl: false };
    var sel = ui.select({ label: 'Cơ sở trực chuẩn của V', value: '0', options: SETS.map(function (s, i) { return [String(i), s.name]; }), onChange: function (v) { st.set = +v; rebuild(); } });
    var g0 = ui.group('Vectơ x (tím)');
    var ix = ['x', 'y', 'z'].map(function (n, i) { return ui.number({ label: n, value: st.x[i], min: -4, max: 4, step: 0.5, onChange: function (v) { st.x[i] = v; rebuild(); } }, g0); });
    var cb = ui.checkbox('Hiện ảnh đối xứng của x qua V', st.refl, function (b) { st.refl = b; rebuild(); });
    ui.button(ui.row(), '↺ Đặt lại', function () {
      st.set = 0; st.x = [1, 0, 4]; st.refl = false; sel.value = '0'; if (cb && 'checked' in cb) cb.checked = false;
      ix.forEach(function (e, i) { e.value = st.x[i]; e.classList.remove('invalid'); }); rebuild();
    }, 'btn secondary');
    var out = ui.readout([['c', 'Hệ số x·u₁ ; x·u₂'], ['p', 'Hình chiếu p (xanh lá)'], ['e', 'Phần dư x − p (đỏ)'], ['z', '(x − p)·u₁ ; (x − p)·u₂'], ['r', 'Ảnh đối xứng 2p − x']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Mặt phẳng V, vectơ x và hình chiếu của x lên V' }), g = null;
    var P = LA.panel(ui);

    function rebuild() {
      var u = SETS[st.set].u, x = st.x;
      var c1 = dot(x, u[0]), c2 = dot(x, u[1]), p = comb(c1, u[0], c2, u[1]);
      var e = [x[0] - p[0], x[1] - p[1], x[2] - p[2]], r = [p[0] - e[0], p[1] - e[1], p[2] - e[2]];
      out('c', f(c1) + ' ; ' + f(c2)); out('p', t3(p)); out('e', t3(e)); out('z', f(dot(e, u[0])) + ' ; ' + f(dot(e, u[1]))); out('r', st.refl ? t3(r) : '—');
      var M = [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { var v = u[0][i] * u[0][j] + u[1][i] * u[1][j]; if (st.refl) v = 2 * v - (i === j ? 1 : 0); return Math.round(v * 1e9) / 1e9; }); });
      P((st.refl ? '<p>Ma trận đối xứng qua $V$:</p>$$2QQ^T - I_3 = ' : '<p>Ma trận chiếu lên $V$:</p>$$P = QQ^T = ') + LA.texM(M) + '$$');
      if (!S) return;
      if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4.6, g);
      LA.plane3(S, [0, 0, 0], u[0], u[1], 3.6, 0x3b82f6, 0.24, g);
      var O = [0, 0, 0];
      LA.arrow3(S, O, u[0], 0x1f6feb, g, 0.035); LA.arrow3(S, O, u[1], 0xe8590c, g, 0.035);
      LA.arrow3(S, O, x, 0x8250df, g, 0.028);
      LA.arrow3(S, O, p, 0x1a7f37, g, 0.028);
      LA.arrow3(S, p, x, 0xcf222e, g, 0.02);
      var a = comb(c1, u[0], 0, u[1]), b = comb(0, u[0], c2, u[1]);
      [[a, p], [b, p]].forEach(function (s) { g.add(S.line(LA.p3(s[0]), LA.p3(s[1]), { dashed: true, color: 0x8899aa })); });
      function lab(t, v, k) { g.add(S.label(t, LA.p3([v[0] * k, v[1] * k, v[2] * k]), 0.22)); }
      lab('u₁', u[0], 1.7); lab('u₂', u[1], 1.7);
      g.add(S.label('x', LA.p3([x[0], x[1], x[2] + 0.4]), 0.24));
      g.add(S.label('p', LA.p3([p[0], p[1], p[2] - 0.4]), 0.24));
      if (st.refl) {
        LA.arrow3(S, O, r, 0xd4a017, g, 0.025);
        g.add(S.line(LA.p3(x), LA.p3(r), { dashed: true, color: 0xcf222e }));
        g.add(S.label('x′', LA.p3([r[0], r[1], r[2] - 0.4]), 0.24));
      }
    }
    if (S) { S.setView(4.4, -3.5, { reset: true, cell: 1 }); S.onTheme(rebuild);
      var dist = S.camera.position.distanceTo(S.controls.target);
      S.camera.position.set(0.12, 0.55, 1).setLength(dist).add(S.controls.target); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
