/* ch03_mat_phang.js — Mặt phẳng qua P₀ với vectơ pháp tuyến n; kiểm tra một điểm Q có thuộc mặt phẳng. */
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

  GeoWidget.register('ch03_mat_phang', function (ui, el) {
    var st = { n: [1, 2, 2], p: [1, 1, 1], q: [3, 0, 1] };
    var iN = triple(ui, 'Pháp tuyến n', st, 'n', -5, 5, rebuild), iP = triple(ui, 'Điểm P₀', st, 'p', -4, 4, rebuild), iQ = triple(ui, 'Điểm thử Q', st, 'q', -5, 5, rebuild);
    ui.button(ui.row(), 'Đưa Q vào mặt phẳng', function () {
      var nn = dot(st.n, st.n); if (!nn) return;
      var k = dot(st.n, add(st.q, st.p, -1)) / nn; st.q = add(st.q, st.n, -k).map(function (x) { return Math.round(x * 1000) / 1000; }); sync(iQ, st.q); rebuild();
    }, 'btn secondary');
    var out = ui.readout([['eq', 'Phương trình'], ['v', 'Vectơ Q − P₀'], ['d', 'n · (Q − P₀)'], ['k', 'Kết luận']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Mặt phẳng, vectơ pháp tuyến và điểm thử' }), g = null;
    function eq() {
      var s = '';
      ['x', 'y', 'z'].forEach(function (v, i) { var c = st.n[i]; if (!c) return; s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + (Math.abs(c) === 1 ? '' : f(Math.abs(c))) + v; });
      return s ? s + ' = ' + f(dot(st.n, st.p)) : 'n = 0: không xác định mặt phẳng';
    }
    function rebuild() {
      var v = add(st.q, st.p, -1), d = Math.round(dot(st.n, v) * 100) / 100;
      out('eq', eq()); out('v', t3(v)); out('d', f(d));
      out('k', !len(st.n) ? '—' : Math.abs(d) < 0.01 ? 'Q thuộc mặt phẳng' : d > 0 ? 'Q ở phía n chỉ tới' : 'Q ở phía ngược với n');
      if (!S) return;
      if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5, g);
      var nl = len(st.n);
      if (nl) {
        var seed = Math.abs(st.n[2]) > 0.9 * nl ? [1, 0, 0] : [0, 0, 1], u = crs(seed, st.n), w = crs(st.n, u);
        LA.plane3(S, st.p, u, w, 3.5, 0x3b82f6, 0.28, g);
        var tip = add(st.p, st.n, 2.2 / nl);
        LA.arrow3(S, st.p, tip, 0x8250df, g, 0.025); g.add(S.label('n', LA.p3(add(tip, [0, 0, 0.4])), 0.24));
      }
      LA.arrow3(S, st.p, st.q, 0x1a7f37, g, 0.018);
      g.add(S.dot(LA.p3(st.p), 0x1f6feb, 0.08)); g.add(S.dot(LA.p3(st.q), 0xe8590c, 0.09));
      g.add(S.label('P₀', LA.p3(add(st.p, [0, 0, -0.45])), 0.22)); g.add(S.label('Q', LA.p3(add(st.q, [0, 0, 0.45])), 0.22));
    }
    if (S) { S.setView(5, -4, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
