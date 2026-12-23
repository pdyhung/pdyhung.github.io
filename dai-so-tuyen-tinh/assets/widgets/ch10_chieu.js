/* ch10_chieu.js — Hình chiếu của x lên V ⊂ R³ và so sánh khoảng cách tới điểm khác p trong V. */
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
  GeoWidget.register('ch10_chieu', function (ui, el) {
    var st = { B: LA.mat([[1, 0], [1, 1], [0, 1]]), x: [1, -1, 3], s: 1.5, t: 0.5 }, g = null;
    var mi = LA.matrixInput(ui, { label: 'Hai cột $\\vec v_1, \\vec v_2$ sinh ra $V$', value: [[1, 0], [1, 1], [0, 1]], onChange: function (M) { st.B = M; draw(); } });
    var gx = ui.group('Vectơ x');
    [0, 1, 2].forEach(function (i) { ui.number({ label: 'x' + (i + 1), value: st.x[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.x[i] = v; draw(); } }, gx); });
    var ss = ui.slider({ label: 'p = s·v₁ + t·v₂ : hệ số s', min: -3, max: 3, step: 0.01, value: st.s, decimals: 2, onInput: function (v) { st.s = v; draw(); } });
    var st2 = ui.slider({ label: 'hệ số t', min: -3, max: 3, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { st.t = v; draw(); } });
    ui.button(ui.row(), 'Đưa p về hình chiếu', function () {
      var c = coef(); if (!c) return; st.s = c[0]; st.t = c[1]; ss.set(c[0]); st2.set(c[1]); draw();
    }, 'btn secondary');
    var out = ui.readout([['pr', 'Hình chiếu proj x'], ['c', 'Hệ số (s; t) của hình chiếu'], ['p', 'Điểm p đang chọn'], ['d1', '‖x − proj x‖'], ['d2', '‖x − p‖']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Chiếu một vectơ lên mặt phẳng', cam: [2, 4, 6] });
    function coef() { return LA.rank(st.B) < 2 ? null : LA.num(LA.lsq(st.B, st.x)); }
    function draw() {
      var c = coef(), v = LA.num(LA.cols(st.B)), p = [0, 1, 2].map(function (i) { return st.s * v[0][i] + st.t * v[1][i]; });
      if (!c) { out('pr', 'Hãy nhập hai cột độc lập tuyến tính'); ['c', 'p', 'd1', 'd2'].forEach(function (k) { out(k, '—'); }); if (S && g) { S.dispose(g); g = null; } return; }
      var pr = [0, 1, 2].map(function (i) { return c[0] * v[0][i] + c[1] * v[1][i]; });
      var dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); };
      out('pr', tup(pr)); out('c', tup(c)); out('p', tup(p)); out('d1', f(dist(st.x, pr))); out('d2', f(dist(st.x, p)));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4, g);
      LA.plane3(S, [0, 0, 0], v[0], v[1], 3.4, 0x1f6feb, 0.25, g);
      LA.arrow3(S, [0, 0, 0], v[0], 0x1f6feb, g, 0.025); LA.arrow3(S, [0, 0, 0], v[1], 0xe8590c, g, 0.025);
      LA.arrow3(S, [0, 0, 0], st.x, 0x8250df, g, 0.04);
      LA.arrow3(S, [0, 0, 0], pr, 0x2e9e5b, g, 0.04);
      LA.arrow3(S, pr, st.x, 0xd1495b, g, 0.022);
      g.add(S.line(LA.p3(st.x), LA.p3(p), { dashed: true, color: 0xe8590c }));
      g.add(S.dot(LA.p3(p), 0xe8590c, 0.1));
      g.add(S.label('vectơ x', LA.p3([st.x[0], st.x[1], st.x[2] + 0.4]), 0.24));
      g.add(S.label('proj x', LA.p3([pr[0], pr[1], pr[2] - 0.45]), 0.2));
      g.add(S.label('p', LA.p3([p[0], p[1], p[2] + 0.4]), 0.22));
    }
    if (S) { S.setView(6, -3.2, { reset: true, cell: 1 }); S.onTheme(draw); }
    draw();
    el.__debug = function () { return st; };
  });
})();
