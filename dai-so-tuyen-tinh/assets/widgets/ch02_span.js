/* ch02_span.js — Không gian sinh bởi 1, 2, 3 vectơ trong R³: điểm, đường thẳng, mặt phẳng hay toàn không gian. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function triple(v) { return '(' + v.map(f).join('; ') + ')'; }
  var PRE = {   // các cột là v₁, v₂, v₃
    mp: [[2, 0, 2], [0, 2, 2], [0, 0, 0]],
    kg: [[2, 0, 0], [0, 2, 0], [0, 0, 2]],
    dt: [[1, 2, -1], [1, 2, -1], [1, 2, -1]],
    cheo: [[2, 0, 1], [1, 2, 0], [0, 1, 2]]
  };
  var SHAPE = ['chỉ điểm O', 'một đường thẳng qua O', 'một mặt phẳng qua O', 'toàn bộ R³'];

  GeoWidget.register('ch02_span', function (ui, el) {
    var st = { M: LA.mat(PRE.mp), n: 2, c: [1, 1, 1] };
    var sel = ui.select({ label: 'Ví dụ mẫu', value: 'mp', options: [['mp', 'v₃ nằm trong mặt phẳng của v₁, v₂'], ['kg', 'Ba vectơ trên ba trục'], ['dt', 'Ba vectơ cùng phương'], ['cheo', 'Ba vectơ chéo'], ['tu', 'Tự nhập']], onChange: function (k) { if (PRE[k]) { st.M = LA.mat(PRE[k]); mi.set(st.M); rebuild(); } } });
    ui.select({ label: 'Số vectơ đem sinh', value: '2', options: [['1', 'Chỉ v₁'], ['2', 'v₁, v₂'], ['3', 'v₁, v₂, v₃']], onChange: function (k) { st.n = +k; rebuild(); } });
    var mi = LA.matrixInput(ui, { label: 'Các cột là $\\vec v_1,\\ \\vec v_2,\\ \\vec v_3$', value: PRE.mp, onChange: function (M) { st.M = M; sel.value = 'tu'; rebuild(); } });
    var sl = [0, 1, 2].map(function (i) { return ui.slider({ label: 'Hệ số c' + '₁₂₃'[i], min: -2, max: 2, step: 0.1, value: 1, decimals: 1, onInput: function (v) { st.c[i] = v; rebuild(); } }); });
    var out = ui.readout([['d', 'Số chiều của span'], ['s', 'Hình dạng'], ['p', 'Điểm tổ hợp (xanh lá)']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Không gian sinh của các vectơ trong không gian' }), g = null;
    var COL = [0x1f6feb, 0xe8590c, 0x8250df];

    function rebuild() {
      var vs = LA.cols(st.M).slice(0, st.n), W = LA.gsOrtho(vs), d = W.length;
      sl.forEach(function (s, i) { s.input.closest('.ctl').style.display = i < st.n ? '' : 'none'; });
      var p = [0, 0, 0];
      vs.forEach(function (v, i) { LA.num(v).forEach(function (x, j) { p[j] += st.c[i] * x; }); });
      out('d', String(d)); out('s', SHAPE[d]); out('p', triple(p));
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5, g);
      if (d === 1) {
        var u = LA.unit(W[0]);
        var a = new S.T.Vector3().fromArray(LA.p3(u.map(function (x) { return -6 * x; }))), b = new S.T.Vector3().fromArray(LA.p3(u.map(function (x) { return 6 * x; }))), dir = b.clone().sub(a);
        var m = new S.T.Mesh(new S.T.CylinderGeometry(0.045, 0.045, dir.length(), 10), S.mat(0xbf8700, 0.6));
        m.position.copy(a).addScaledVector(dir, 0.5); m.quaternion.setFromUnitVectors(new S.T.Vector3(0, 1, 0), dir.normalize()); g.add(m);
      } else if (d === 2) LA.plane3(S, [0, 0, 0], W[0], W[1], 4.5, 0xbf8700, 0.35, g);
      else if (d === 3) {
        var box = new S.T.BoxGeometry(9, 9, 9);
        g.add(new S.T.Mesh(box, S.mat(0xbf8700, 0.1)));
        g.add(new S.T.LineSegments(new S.T.EdgesGeometry(box), new S.T.LineBasicMaterial({ color: 0xbf8700 })));
      }
      var names = ['v₁', 'v₂', 'v₃'], used = [];
      vs.forEach(function (v, i) {
        var q = LA.num(v); LA.arrow3(S, [0, 0, 0], q, COL[i], g, 0.04);
        var key = q.join(), k = used.filter(function (x) { return x === key; }).length; used.push(key);
        g.add(S.label(names[i], LA.p3([q[0], q[1], q[2] + 0.45 + 0.6 * k]), 0.2));
      });
      LA.arrow3(S, [0, 0, 0], p, 0x1a7f37, g, 0.025); g.add(S.dot(LA.p3(p), 0x1a7f37, 0.12));
    }
    if (S) { S.setView(6.5, -5, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
