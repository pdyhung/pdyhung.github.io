/* ch04_tap_nghiem.js — Ba phương trình ba ẩn: ba mặt phẳng và tập nghiệm x = p + t·v₁ + s·v₂. */
(function () {
  'use strict';
  function fmtVN(x, d) { var k = Math.pow(10, d); var v = Math.round(x * k) / k || 0; return String(v).replace('.', ',').replace('-', '−'); }
  var PRE = {
    duong: [[1, 0, -1, 1], [0, 1, 1, 2], [1, 1, 0, 3]],
    diem: [[1, 0, 0, 1], [0, 1, 0, 2], [1, 1, 1, 4]],
    phang: [[1, 1, 1, 3], [2, 2, 2, 6], [-1, -1, -1, -3]]
  };
  var f = function (x) { return fmtVN(x, 2); };
  var COL = [0x1f6feb, 0xe8590c, 0x8250df];
  GeoWidget.register('ch04_tap_nghiem', function (ui, el) {
    var st = { M: LA.mat(PRE.duong), t: 0, s: 0 }, info;
    var sel = ui.select({ label: 'Ví dụ mẫu', value: 'duong', options: [['duong', 'Tập nghiệm là đường thẳng'], ['diem', 'Tập nghiệm là một điểm'], ['phang', 'Tập nghiệm là mặt phẳng'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.M = LA.mat(PRE[k]); mi.set(st.M); rebuild(); } } });
    var mi = LA.matrixInput(ui, { label: 'Ma trận mở rộng (ẩn x, y, z)', value: PRE.duong, bar: 3, onChange: function (M) { st.M = M; sel.value = 'tu'; rebuild(); } });
    ui.slider({ label: 'Tham số t', min: -3, max: 3, step: 0.1, value: 0, decimals: 1, onInput: function (v) { st.t = v; rebuild(); } });
    ui.slider({ label: 'Tham số s (khi có 2 biến tự do)', min: -3, max: 3, step: 0.1, value: 0, decimals: 1, onInput: function (v) { st.s = v; rebuild(); } });
    var out = ui.readout([['k', 'Tập nghiệm'], ['r', 'Số biến trụ / biến tự do'], ['x', 'Nghiệm đang xét X']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Ba mặt phẳng và tập nghiệm của hệ' }), g = null;
    var P = LA.panel(ui);
    function rebuild() {
      var A = st.M.map(function (r) { return r.slice(0, 3); }), sol = LA.solve(A, st.M.map(function (r) { return r[3]; }));
      var piv = sol.rref.pivots.filter(function (c) { return c < 3; }).length, p = null, X = null, B = [];
      if (sol.type !== 'none') {
        p = LA.num(sol.x); B = sol.basis.map(LA.num);
        var par = [st.t, st.s];
        X = p.map(function (x, i) { return B.reduce(function (acc, v, j) { return acc + (par[j] || 0) * v[i]; }, x); });
      }
      var kind = sol.type === 'none' ? 'rỗng (vô nghiệm)' : B.length === 0 ? 'một điểm' : B.length === 1 ? 'một đường thẳng' : B.length === 2 ? 'một mặt phẳng' : 'cả không gian';
      out('k', kind); out('r', piv + ' trụ, ' + (3 - piv) + ' tự do');
      out('x', X ? '(' + X.map(f).join('; ') + ')' : 'không có');
      info = { kind: kind, p: p, basis: B, X: X };
      var tex = '$$\\operatorname{rref} = ' + LA.texM(sol.rref.R, { bar: 3 }) + '$$';
      if (sol.type !== 'none') {
        tex += '$$\\begin{bmatrix} x\\\\y\\\\z \\end{bmatrix} = ' + LA.texV(sol.x) + sol.basis.map(function (v, j) { return ' + ' + (j ? 's' : 't') + LA.texV(v); }).slice(0, 2).join('') + (B.length === 3 ? ' + \\dots' : '') + '$$';
      } else tex += '<p style="text-align:center">Hệ có dòng mâu thuẫn $0 = c$, $c \\neq 0$.</p>';
      P(tex);
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4.5, g);
      st.M.forEach(function (row, i) { CH04.plane(S, row, p, 3.4, COL[i], 0.26, g); });
      if (B.length === 1) {
        var v = B[0], n = Math.hypot(v[0], v[1], v[2]), L = 4.5 / n;
        var a = new S.T.Vector3().fromArray(LA.p3(p.map(function (x, i) { return x - L * v[i]; })));
        var b = new S.T.Vector3().fromArray(LA.p3(p.map(function (x, i) { return x + L * v[i]; })));
        var d = b.clone().sub(a), m = new S.T.Mesh(new S.T.CylinderGeometry(0.06, 0.06, d.length(), 12), S.mat(0x1a7f37, 1));
        m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new S.T.Vector3(0, 1, 0), d.normalize()); g.add(m);
      }
      if (X) { g.add(S.dot(LA.p3(X), 0x1a7f37, 0.13)); g.add(S.label('X', LA.p3([X[0], X[1], X[2] + 0.55]), 0.24)); }
    }
    if (S) { S.setView(7, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return { t: st.t, s: st.s, kind: info.kind, p: info.p, basis: info.basis, X: info.X }; };
  });
})();
