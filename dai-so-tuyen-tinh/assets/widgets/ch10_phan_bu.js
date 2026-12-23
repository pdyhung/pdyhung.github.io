/* ch10_phan_bu.js — V = không gian dòng của A (2×3) và phần bù trực giao V⊥ = N(A) trong R³. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var tup = function (v) { return '(' + v.map(f).join('; ') + ')'; };
  var dot = function (a, b) { return a.reduce(function (s, x, i) { return s + x * b[i]; }, 0); };
  function rod(S, g, dir, color, L, r) {
    var n = Math.hypot(dir[0], dir[1], dir[2]); if (n < 1e-9) return;
    var T = S.T, a = new T.Vector3().fromArray(LA.p3(dir.map(function (x) { return -x * L / n; }))), b = a.clone().negate(), d = b.clone().sub(a);
    var m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 10), S.mat(color, 0.75));
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); g.add(m);
  }
  GeoWidget.register('ch10_phan_bu', function (ui, el) {
    var st = { A: LA.mat([[1, 2, 0], [0, 1, 1]]), x: [2, -1, 1] }, g = null;
    var PRE = { mp: [[1, 2, 0], [0, 1, 1]], dt: [[1, 1, 2], [2, 2, 4]], truc: [[1, 0, 0], [0, 1, 0]], khong: [[0, 0, 0], [0, 0, 0]] };
    var sel = ui.select({ label: 'Ví dụ mẫu', value: 'mp', options: [['mp', 'V là mặt phẳng'], ['dt', 'V là đường thẳng'], ['truc', 'V là mặt phẳng Oxy'], ['khong', 'V = {0}'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.A = LA.mat(PRE[k]); mi.set(st.A); draw(); } } });
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$: hai dòng sinh ra $V$', value: PRE.mp, onChange: function (M) { st.A = M; sel.value = 'tu'; draw(); } });
    var gx = ui.group('Vectơ cần xét x');
    [0, 1, 2].forEach(function (i) { ui.number({ label: 'x' + (i + 1), value: st.x[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.x[i] = v; draw(); } }, gx); });
    var out = ui.readout([['d', 'dim V và dim V⊥'], ['v', 'Cơ sở của V'], ['w', 'Cơ sở của V⊥ = N(A)'], ['ax', 'Ax (tích với từng dòng)'], ['in', 'Kết luận về x']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Không gian V và phần bù trực giao', cam: [5.2, 3.6, 4.2] });
    function show(B) { return B.length ? B.map(function (v) { return tup(LA.num(v)); }).join(', ') : 'không có (chỉ có vectơ 0)'; }
    function space(B, color) {
      if (B.length === 1) rod(S, g, LA.num(B[0]), color, 4, 0.05);
      if (B.length === 2) LA.plane3(S, [0, 0, 0], B[0], B[1], 3, color, 0.3, g);
    }
    function draw() {
      var V = LA.rowBasis(st.A), N = LA.nullBasis(st.A), ax = LA.num(LA.mv(st.A, st.x));
      var inPerp = ax.every(function (t) { return Math.abs(t) < 1e-9; });
      var inV = LA.rank(V.concat([LA.mat([st.x])[0]])) === V.length || st.x.every(function (t) { return t === 0; });
      out('d', V.length + ' và ' + N.length + ' (tổng ' + (V.length + N.length) + ')');
      out('v', show(V)); out('w', show(N)); out('ax', tup(ax));
      out('in', inPerp ? (inV ? 'x = 0 thuộc cả V và V⊥' : 'x ∈ V⊥') : (inV ? 'x ∈ V, không thuộc V⊥' : 'x không thuộc V, cũng không thuộc V⊥'));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4, g);
      space(V, 0x1f6feb); space(N, 0x2e9e5b);
      var rows = LA.num(st.A);
      rows.forEach(function (r, i) { LA.arrow3(S, [0, 0, 0], r, i ? 0xe8590c : 0x1f6feb, g, 0.035); });
      LA.arrow3(S, [0, 0, 0], st.x, 0x8250df, g, 0.035);
      g.add(S.label('vectơ x', LA.p3(st.x.map(function (t) { return t * 1.12; })), 0.24));
    }
    if (S) { S.setView(5, -3.2, { reset: true, cell: 1 }); S.onTheme(draw); }
    draw();
    el.__debug = function () { return st; };
  });
})();
