/* ch07_tap_nghiem.js — A cỡ 2×3: tập nghiệm của Ax = b là N(A) tịnh tiến theo một nghiệm riêng. */
(function () {
  'use strict';
  GeoWidget.register('ch07_tap_nghiem', function (ui, el) {
    var H = window.CH07, st = { A: [[1, 0, 1], [0, 1, 1]], b: [2, 3], t: 1 }, info = null;
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$ (2×3)', value: st.A, onChange: function (M) { st.A = LA.num(M); rebuild(); } });
    var g = ui.group('Vế phải b'), inb = [0, 1].map(function (i) { return ui.number({ label: 'Thành phần ' + (i + 1), value: st.b[i], min: -4, max: 4, step: 0.5, onChange: function (v) { st.b[i] = v; rebuild(); } }, g); });
    ui.slider({ label: 'Tham số t', min: -3, max: 3, step: 0.25, value: st.t, decimals: 2, onInput: function (v) { st.t = v; rebuild(); } });
    var row = ui.row('Mẫu');
    [['Đường thẳng', [[1, 0, 1], [0, 1, 1]], [2, 3]], ['Mặt phẳng', [[1, 1, 1], [2, 2, 2]], [2, 4]], ['Vô nghiệm', [[1, 1, 1], [2, 2, 2]], [2, 3]]].forEach(function (s) {
      ui.button(row, s[0], function () { st.A = s[1].map(function (r) { return r.slice(); }); st.b = s[2].slice(); mi.set(st.A); H.sync(inb[0], st.b[0]); H.sync(inb[1], st.b[1]); rebuild(); }, 'chip');
    });
    var out = ui.readout([['type', 'Tập nghiệm'], ['xp', 'Nghiệm riêng (xanh tím)'], ['x', 'Nghiệm x đang xét (cam)'], ['ax', 'Ax của nghiệm đó']]);
    var S = GeoWidget.scene3d(ui, { cam: [-1.2, 3.6, 6.4], aria: 'Không gian nghiệm N(A) và tập nghiệm của Ax = b' }), grp = null;
    var P = LA.panel(ui);
    function triple(v) { return '(' + v.map(function (x) { return H.f(x); }).join('; ') + ')'; }
    function rebuild() {
      var s = LA.solve(st.A, st.b), N = LA.nullBasis(st.A).map(function (v) { return LA.num(v); }), d = N.length;
      var xp = s.x ? LA.num(s.x) : null, x = xp && d ? xp.map(function (a, i) { return a + st.t * N[0][i]; }) : xp;
      var name = !xp ? 'rỗng (vô nghiệm)' : d === 1 ? 'một đường thẳng' : d === 2 ? 'một mặt phẳng' : 'cả không gian';
      out('type', name); out('xp', xp ? triple(xp) : 'không có'); out('x', x ? triple(x) : 'không có'); out('ax', x ? H.pair(H.mv(st.A, x)) : 'không có');
      info = { type: name, xp: xp, x: x };
      var basis = N.map(function (v, i) { return (i ? 's' : 't') + LA.texV(v, v.every(Number.isInteger) ? null : 2); }).join(' + ');
      P(xp ? '$$\\vec x = ' + LA.texV(s.x) + (d ? ' + ' + basis : '') + '$$' : '<p>Hệ vô nghiệm vì $\\vec b \\notin C(A)$; $N(A)$ (màu xám) vẫn tồn tại.</p>');
      if (!S) return;
      if (grp) S.dispose(grp);
      grp = new S.T.Group(); S.scene.add(grp);
      LA.axes3(S, 5, grp);
      var O = [0, 0, 0];
      function flat(p, color, op) {
        if (d === 1) {
          var u = LA.unit(N[0]), L = 6;
          grp.add(S.line(LA.p3(p.map(function (a, i) { return a - L * u[i]; })), LA.p3(p.map(function (a, i) { return a + L * u[i]; })), { color: color }));
          LA.arrow3(S, p.map(function (a, i) { return a - 4 * u[i]; }), p.map(function (a, i) { return a + 4 * u[i]; }), color, grp, 0.009);
        } else if (d === 2) LA.plane3(S, p, N[0], N[1], 3.6, color, op, grp);
      }
      flat(O, 0x6b7689, 0.32);
      grp.add(S.label('N(A)', LA.p3(d ? LA.unit(N[0]).map(function (a) { return 3.4 * a; }) : [0, 0, -0.5]), 0.24));
      if (xp) {
        flat(xp, 0x1a9e4b, 0.35);
        LA.arrow3(S, O, xp, 0x8250df, grp, 0.022);
        if (d) { LA.arrow3(S, O, x, 0xe8590c, grp, 0.022); grp.add(S.label('nghiệm', LA.p3([x[0], x[1], x[2] + 0.45]), 0.24)); }
        grp.add(S.label('xₚ', LA.p3([xp[0], xp[1], xp[2] - 0.45]), 0.22));
      }
    }
    if (S) { S.setView(5.5, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return Object.assign({}, st, info); };
  });
})();
