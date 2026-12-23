/* ch06_quay_3d.js — Quay quanh trục Ox trong R³: thành phần x giữ nguyên, (y; z) quay như trong R². */
(function () {
  'use strict';
  GeoWidget.register('ch06_quay_3d', function (ui, el) {
    var H = window.CH06, st = { th: 90, v: [2, 3, 1] };
    function rot(v, deg) { var r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [v[0], c * v[1] - s * v[2], s * v[1] + c * v[2]]; }
    ui.slider({ label: 'Góc quay θ quanh trục x', min: -180, max: 360, step: 1, value: st.th, decimals: 0, unit: '°', onInput: function (t) { st.th = t; rebuild(); } });
    ['x', 'y', 'z'].forEach(function (n, i) {
      ui.slider({ label: 'Thành phần ' + n + ' của v', min: -3, max: 3, step: 0.5, value: st.v[i], decimals: 1, onInput: function (t) { st.v[i] = t; rebuild(); } });
    });
    var out = ui.readout([['v', 'Vectơ v (tím)'], ['w', 'Ảnh Rot(v) (xanh lá)'], ['l', 'Độ dài |v| và |Rot(v)|']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Vectơ quay quanh trục x trong không gian, vẽ trên đường tròn vuông góc với trục x' }), g = null;
    var P = LA.panel(ui);
    function tri(v) { return '(' + v.map(function (t) { return H.f(t); }).join('; ') + ')'; }
    function rebuild() {
      var v = st.v, w = rot(v, st.th), r = st.th * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      out('v', tri(v)); out('w', tri(w)); out('l', H.f(Math.hypot(v[0], v[1], v[2])) + ' và ' + H.f(Math.hypot(w[0], w[1], w[2])));
      P('$$R_x = ' + H.tm([[1, 0, 0], [0, c, -s], [0, s, c]]) + ', \\qquad R_x\\vec v = ' + H.tv(w) + '$$');
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4.6, g);
      var prev = null, i, rad = Math.hypot(v[1], v[2]);
      if (rad > 1e-9) {
        for (i = 0; i <= 72; i++) { var q = rot(v, i * 5); if (prev) g.add(S.line(LA.p3(prev), LA.p3(q), { color: 0x8899aa, dashed: i % 2 === 0 })); prev = q; }
        var n = Math.max(2, Math.round(Math.abs(st.th) / 6)); prev = v;
        for (i = 1; i <= n; i++) { var a = rot(v, st.th * i / n); g.add(S.line(LA.p3(prev), LA.p3(a), { color: 0xe8590c })); prev = a; }
        g.add(S.line(LA.p3([v[0], 0, 0]), LA.p3(v), { color: 0x8b5cf6, dashed: true }));
        g.add(S.line(LA.p3([v[0], 0, 0]), LA.p3(w), { color: 0x2f9e44, dashed: true }));
      }
      if (v.some(Boolean)) {
        LA.arrow3(S, [0, 0, 0], v, 0x8b5cf6, g, 0.03); LA.arrow3(S, [0, 0, 0], w, 0x2f9e44, g, 0.03);
        g.add(S.label('v', LA.p3([v[0] * 1.15, v[1] * 1.15, v[2] * 1.15]), 0.26)); g.add(S.label('Rot(v)', LA.p3([w[0] * 1.15, w[1] * 1.15, w[2] * 1.15 + 0.3]), 0.26));
      }
    }
    if (S) { S.setView(5.2, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
