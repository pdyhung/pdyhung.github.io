/* ch03_khoang_cach.js — Khoảng cách từ điểm Q đến mặt phẳng Ax + By + Cz = D. */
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

  GeoWidget.register('ch03_khoang_cach', function (ui, el) {
    var st = { n: [1, 2, 2], D: 3, q: [3, 3, 3] };
    var iN = triple(ui, 'Hệ số A, B, C', st, 'n', -5, 5, rebuild);
    var iD = ui.number({ label: 'D', value: st.D, min: -20, max: 20, step: 0.5, onChange: function (v) { st.D = v; rebuild(); } });
    var iQ = triple(ui, 'Điểm Q', st, 'q', -4, 4, rebuild);
    ui.button(ui.row(), '↺ Đặt lại', function () { st.n = [1, 2, 2]; st.D = 3; st.q = [3, 3, 3]; sync(iN, st.n); sync(iQ, st.q); iD.value = 3; iD.classList.remove('invalid'); rebuild(); }, 'btn secondary');
    var out = ui.readout([['e', 'n · Q − D'], ['nn', '‖n‖'], ['d', 'Khoảng cách'], ['H', 'Chân đường vuông góc H']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Điểm, mặt phẳng và đoạn vuông góc' }), g = null;
    function rebuild() {
      var n = st.n, q = st.q, nn = len(n), e = dot(n, q) - st.D;
      out('e', f(e)); out('nn', f(nn));
      var H = nn ? add(q, n, -e / (nn * nn)) : null;
      out('d', nn ? f(Math.abs(e) / nn) : 'n = 0: không phải mặt phẳng'); out('H', H ? t3(H) : '—');
      if (!S) return;
      if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5, g);
      g.add(S.dot(LA.p3(q), 0xe8590c, 0.1)); g.add(S.label('Q', LA.p3(add(q, [0, 0, 0.45])), 0.24));
      if (!H) return;
      var seed = Math.abs(n[2]) > 0.9 * nn ? [1, 0, 0] : [0, 0, 1], u = crs(seed, n), w = crs(n, u);
      /* mảnh mặt phẳng đặt quanh H để chân đường vuông góc luôn nằm trên mảnh */
      LA.plane3(S, H, u, w, 3.2, 0x3b82f6, 0.28, g);
      LA.arrow3(S, H, q, 0x1a7f37, g, 0.022);
      g.add(S.dot(LA.p3(H), 0x1a7f37, 0.08)); g.add(S.label('H', LA.p3(add(H, [0, 0, -0.45])), 0.22));
      var o = add(H, u, 2 / len(u)); LA.arrow3(S, o, add(o, n, 1.6 / nn), 0x8250df, g, 0.022); g.add(S.label('n', LA.p3(add(o, n, 2.1 / nn)), 0.22));
    }
    if (S) { S.setView(5.2, -4, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
