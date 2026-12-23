/* ch03_hop.js — Hình hộp dựng trên a, b, c; thể tích = |a · (b × c)|. */
(function () {
  'use strict';
  var f = function (x) { if (!isFinite(x)) return '—'; var s = String(+x.toFixed(2)); if (s === '-0') s = '0'; return s.replace('.', ',').replace(/^-/, '−'); };   // GeoWidget.fmt chỉ có khi trang nạp board2d
  function t3(v) { return '(' + v.map(f).join('; ') + ')'; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  /* ba ô nhập cho một vectơ */
  function triple(ui, title, obj, key, min, max, done) {
    var g = ui.group(title);
    return ['x', 'y', 'z'].map(function (n, i) { return ui.number({ label: n, value: obj[key][i], min: min, max: max, step: 0.5, onChange: function (v) { obj[key][i] = v; done(); } }, g); });
  }
  function sync(inp, v) { inp.forEach(function (e, i) { e.value = v[i]; e.classList.remove('invalid'); }); }
  function mesh(S, g, quads, color, op) {
    var T = S.T, pos = [];
    quads.forEach(function (q) { var p = q.map(LA.p3); pos = pos.concat(p[0], p[1], p[2], p[0], p[2], p[3]); });
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
    g.add(new T.Mesh(geo, S.mat(color, op)));
  }
  function add(p, q, k) { k = k == null ? 1 : k; return [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]; }

  GeoWidget.register('ch03_hop', function (ui, el) {
    var st = { a: [1, 1, 3], b: [3, 0, 0], c: [1, 3, 0] };
    var iA = triple(ui, 'Vectơ a', st, 'a', -4, 4, rebuild), iB = triple(ui, 'Vectơ b', st, 'b', -4, 4, rebuild), iC = triple(ui, 'Vectơ c', st, 'c', -4, 4, rebuild);
    var row = ui.row('Bộ mẫu');
    [['Hộp xiên', [1, 1, 3], [3, 0, 0], [1, 3, 0]], ['Hộp chữ nhật', [0, 0, 3], [3, 0, 0], [0, 2, 0]], ['Đồng phẳng', [4, 3, 0], [3, 0, 0], [1, 3, 0]]].forEach(function (s) {
      ui.button(row, s[0], function () { st.a = s[1].slice(); st.b = s[2].slice(); st.c = s[3].slice(); sync(iA, st.a); sync(iB, st.b); sync(iC, st.c); rebuild(); }, 'chip');
    });
    var out = ui.readout([['n', 'b × c'], ['t', 'a · (b × c)'], ['S', 'Diện tích đáy ‖b × c‖'], ['h', 'Chiều cao'], ['V', 'Thể tích']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Hình hộp dựng trên ba vectơ' }), g = null;
    function rebuild() {
      var a = st.a, b = st.b, c = st.c, n = crs(b, c), t = dot(a, n), A = len(n);
      out('n', t3(n)); out('t', f(t)); out('S', f(A)); out('h', A ? f(Math.abs(t) / A) : 'đáy suy biến'); out('V', f(Math.abs(t)) + (t === 0 ? ' (ba vectơ đồng phẳng)' : ''));
      if (!S) return;
      if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g);
      var O = [0, 0, 0], bc = add(b, c), P = [O, b, bc, c], Q = P.map(function (p) { return add(p, a); });
      LA.axes3(S, 5, g);
      mesh(S, g, [P], 0x1a7f37, 0.4);
      mesh(S, g, [Q, [P[0], P[1], Q[1], Q[0]], [P[1], P[2], Q[2], Q[1]], [P[2], P[3], Q[3], Q[2]], [P[3], P[0], Q[0], Q[3]]], 0x3b82f6, 0.13);
      [0, 1, 2, 3].forEach(function (i) { var j = (i + 1) % 4; [[P[i], P[j]], [Q[i], Q[j]], [P[i], Q[i]]].forEach(function (e) { g.add(S.line(LA.p3(e[0]), LA.p3(e[1]), { color: 0x8899aa })); }); });
      [[a, 0x8250df, 'a'], [b, 0x1f6feb, 'b'], [c, 0xe8590c, 'c']].forEach(function (v) {
        LA.arrow3(S, O, v[0], v[1], g, 0.028); var l = len(v[0]); if (l) g.add(S.label(v[2], LA.p3(add(v[0], v[0], 0.45 / l)), 0.24));
      });
    }
    if (S) { S.setView(5, -2, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
