/* ch10_phan_tich.js — Phân tích x = v + w với v ∈ V, w ∈ V⊥ trong R³. */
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
  GeoWidget.register('ch10_phan_tich', function (ui, el) {
    var st = { B: LA.mat([[1, 0], [0, 1], [1, 1]]), x: [1, -2, 2] }, g = null;
    var PRE = { mp: [[1, 0], [0, 1], [1, 1]], dt: [[1, 2], [1, 2], [0, 0]] };
    var sel = ui.select({ label: 'Ví dụ mẫu', value: 'mp', options: [['mp', 'V là mặt phẳng'], ['dt', 'V là đường thẳng'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.B = LA.mat(PRE[k]); mi.set(st.B); draw(); } } });
    var mi = LA.matrixInput(ui, { label: 'Hai cột sinh ra $V$', value: PRE.mp, onChange: function (M) { st.B = M; sel.value = 'tu'; draw(); } });
    var gx = ui.group('Vectơ x');
    [0, 1, 2].forEach(function (i) { ui.number({ label: 'x' + (i + 1), value: st.x[i], min: -6, max: 6, step: 0.5, onChange: function (v) { st.x[i] = v; draw(); } }, gx); });
    var out = ui.readout([['d', 'dim V + dim V⊥'], ['v', 'v (phần trong V)'], ['w', 'w = x − v (phần trong V⊥)'], ['vw', 'v · w'], ['p', '‖x‖² = ‖v‖² + ‖w‖²']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Phân tích một vectơ thành hai phần vuông góc', cam: [3, 3.5, 5.5] });
    function draw() {
      var Wb = LA.gsOrtho(LA.cols(st.B)), x = LA.mat([st.x])[0], v = x.map(function () { return LA.fr(0); });
      Wb.forEach(function (u) { v = LA.vadd(v, LA.vscale(LA.div(LA.dot(x, u), LA.dot(u, u)), u)); });
      var w = LA.vsub(x, v), vn = LA.num(v), wn = LA.num(w);
      out('d', Wb.length + ' + ' + (3 - Wb.length) + ' = 3');
      out('v', tup(vn)); out('w', tup(wn)); out('vw', f(LA.num(LA.dot(v, w))));
      out('p', f(LA.num(LA.dot(x, x))) + ' = ' + f(LA.num(LA.dot(v, v))) + ' + ' + f(LA.num(LA.dot(w, w))));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4, g);
      if (Wb.length === 2) LA.plane3(S, [0, 0, 0], Wb[0], Wb[1], 3.2, 0x1f6feb, 0.28, g);
      if (Wb.length === 1) rod(S, g, LA.num(Wb[0]), 0x1f6feb, 4.5, 0.05);
      LA.arrow3(S, [0, 0, 0], st.x, 0x8250df, g, 0.04);
      LA.arrow3(S, [0, 0, 0], vn, 0x1f6feb, g, 0.04);
      LA.arrow3(S, [0, 0, 0], wn, 0x2e9e5b, g, 0.04);
      LA.arrow3(S, vn, st.x, 0x2e9e5b, g, 0.018);
      g.add(S.label('vectơ x', LA.p3(st.x.map(function (t, i) { return t + (i === 2 ? 0.4 : 0); })), 0.24));
      if (Math.hypot(vn[0], vn[1], vn[2]) > 0.3) g.add(S.label('v', LA.p3([vn[0], vn[1], vn[2] - 0.4]), 0.24));
      if (Math.hypot(wn[0], wn[1], wn[2]) > 0.3) g.add(S.label('w', LA.p3([wn[0] * 1.15, wn[1] * 1.15, wn[2] * 1.15]), 0.24));
    }
    if (S) { S.setView(6, -3.2, { reset: true, cell: 1 }); S.onTheme(draw); }
    draw();
    el.__debug = function () { return st; };
  });
})();
