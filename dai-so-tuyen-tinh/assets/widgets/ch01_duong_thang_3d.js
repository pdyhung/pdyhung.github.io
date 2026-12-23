/* ch01_duong_thang_3d.js — Hai đường thẳng p₁ + t·v₁ và p₂ + s·v₂ trong R³: cắt nhau, song song, trùng nhau hay chéo nhau. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function triple(v) { return '(' + v.map(f).join('; ') + ')'; }
  var PRE = {   // các cột: p₁, v₁, p₂, v₂
    cat: [[1, 1, 2, 1], [0, 2, 5, -1], [2, -1, -1, 1]],
    cheo: [[1, 1, 2, 1], [0, 2, 5, -1], [2, -1, 0, 1]],
    song: [[1, 1, -1, 2], [0, 1, 1, 2], [2, -1, 0, -2]],
    trung: [[1, 1, 3, -2], [0, 1, 2, -2], [2, -1, 0, 2]]
  };
  /* Giải p₁ + t·v₁ = p₂ + s·v₂ bằng số hữu tỉ chính xác */
  function relation(M) {
    var c = LA.cols(M), p1 = c[0], v1 = c[1], p2 = c[2], v2 = c[3];
    if (v1.every(LA.isZero) || v2.every(LA.isZero)) return { type: 'bad', text: 'vectơ chỉ phương phải khác 0' };
    var A = LA.fromCols([v1, LA.vscale(-1, v2)]), sol = LA.solve(A, LA.vsub(p2, p1)), par = LA.rank(A) === 1;
    if (sol.type === 'infinite') return { type: 'trung', text: 'trùng nhau' };
    if (sol.type === 'none') return par ? { type: 'song', text: 'song song' } : { type: 'cheo', text: 'chéo nhau (không cắt, không song song)' };
    var ts = LA.num(sol.x);
    return { type: 'cat', text: 'cắt nhau', t: ts[0], s: ts[1], at: LA.num(LA.vadd(p1, LA.vscale(sol.x[0], v1))) };
  }

  GeoWidget.register('ch01_duong_thang_3d', function (ui, el) {
    var st = { M: LA.mat(PRE.cat), t: 0, s: 0 };
    var sel = ui.select({ label: 'Ví dụ mẫu', value: 'cat', options: [['cat', 'Cắt nhau'], ['cheo', 'Chéo nhau'], ['song', 'Song song'], ['trung', 'Trùng nhau'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.M = LA.mat(PRE[k]); mi.set(st.M); rebuild(); } } });
    var mi = LA.matrixInput(ui, { label: 'Các cột lần lượt là $\\vec p_1,\\ \\vec v_1,\\ \\vec p_2,\\ \\vec v_2$', value: PRE.cat, bar: 2, onChange: function (M) { st.M = M; sel.value = 'tu'; rebuild(); } });
    var slT = ui.slider({ label: 'Tham số t (điểm X trên đường 1)', min: -4, max: 4, step: 0.05, value: 0, decimals: 2, onInput: function (v) { st.t = v; rebuild(); } });
    var slS = ui.slider({ label: 'Tham số s (điểm Y trên đường 2)', min: -4, max: 4, step: 0.05, value: 0, decimals: 2, onInput: function (v) { st.s = v; rebuild(); } });
    ui.button(ui.row(), 'Đưa X, Y tới giao điểm', function () { var q = relation(st.M); if (q.type !== 'cat' || Math.abs(q.t) > 4 || Math.abs(q.s) > 4) return; st.t = q.t; st.s = q.s; slT.set(q.t); slS.set(q.s); rebuild(); }, 'btn secondary');
    var out = ui.readout([['r', 'Vị trí tương đối'], ['i', 'Giao điểm'], ['x', 'X = p₁ + t·v₁'], ['y', 'Y = p₂ + s·v₂'], ['d', 'Khoảng cách XY']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Hai đường thẳng trong không gian' }), g = null;

    function at(p, v, t) { return p.map(function (x, i) { return x + t * v[i]; }); }
    function rebuild() {
      var c = LA.num(LA.cols(st.M)), p1 = c[0], v1 = c[1], p2 = c[2], v2 = c[3], q = relation(st.M);
      var X = at(p1, v1, st.t), Y = at(p2, v2, st.s);
      out('r', q.text); out('i', q.type === 'cat' ? triple(q.at) + ' (t = ' + f(q.t) + ', s = ' + f(q.s) + ')' : q.type === 'trung' ? 'vô số điểm chung' : 'không có');
      out('x', triple(X)); out('y', triple(Y)); out('d', f(Math.hypot(X[0] - Y[0], X[1] - Y[1], X[2] - Y[2])));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5, g);
      function rod(p, v, color, r) {   // đường thẳng: thanh trụ mảnh dài 2L quanh p
        var n = Math.hypot(v[0], v[1], v[2]); if (!n) return; var L = 9 / n;
        var a = new S.T.Vector3().fromArray(LA.p3(at(p, v, -L))), b = new S.T.Vector3().fromArray(LA.p3(at(p, v, L))), d = b.clone().sub(a);
        var m = new S.T.Mesh(new S.T.CylinderGeometry(r, r, d.length(), 10), S.mat(color, 0.55));
        m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new S.T.Vector3(0, 1, 0), d.normalize()); g.add(m);
      }
      rod(p1, v1, 0x1f6feb, 0.05); rod(p2, v2, 0xe8590c, q.type === 'trung' ? 0.09 : 0.05);
      LA.arrow3(S, p1, at(p1, v1, 1), 0x1f6feb, g, 0.03); LA.arrow3(S, p2, at(p2, v2, 1), 0xe8590c, g, 0.03);
      g.add(S.dot(LA.p3(X), 0x1f6feb, 0.07)); g.add(S.dot(LA.p3(Y), 0xe8590c, 0.07));
      var up = function (v) { return LA.p3([v[0], v[1], v[2] + 0.55]); }, near = Math.hypot(X[0] - Y[0], X[1] - Y[1], X[2] - Y[2]) < 0.01;
      if (near) g.add(S.label('X(t) ≡ Y(s)', up(X), 0.18)); else { g.add(S.label('X(t)', up(X), 0.18)); g.add(S.label('Y(s)', up(Y), 0.18)); }
      if (q.type === 'cat') g.add(S.dot(LA.p3(q.at), 0x1a7f37, 0.09));
    }
    if (S) { S.setView(6.5, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
