/* ch03_co_huong.js — Tích có hướng a × b, hình bình hành dựng trên a và b. */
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

  GeoWidget.register('ch03_co_huong', function (ui, el) {
    var st = { a: [3, 0, 0], b: [1, 2, 0], swap: false };
    var iA = triple(ui, 'Vectơ a', st, 'a', -4, 4, rebuild), iB = triple(ui, 'Vectơ b', st, 'b', -4, 4, rebuild);
    ui.checkbox('Đổi thứ tự: vẽ b × a', st.swap, function (v) { st.swap = v; rebuild(); });
    var row = ui.row('Cặp mẫu');
    [['Trong Oxy', [3, 0, 0], [1, 2, 0]], ['Nghiêng', [2, 1, 0], [0, 2, 2]], ['Cùng phương', [2, 1, 1], [-4, -2, -2]]].forEach(function (s) {
      ui.button(row, s[0], function () { st.a = s[1].slice(); st.b = s[2].slice(); sync(iA, st.a); sync(iB, st.b); rebuild(); }, 'chip');
    });
    var out = ui.readout([['c', 'Tích đang vẽ'], ['n', 'Độ dài (= diện tích hình bình hành)'], ['th', 'Góc giữa a và b'], ['s', '‖a‖‖b‖ sin θ'], ['o', 'Tích đó · a; tích đó · b']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Hai vectơ, hình bình hành và tích có hướng' }), g = null;
    function rebuild() {
      var a = st.a, b = st.b, c = st.swap ? crs(b, a) : crs(a, b), na = len(a), nb = len(b);
      var th = na && nb ? Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (na * nb)))) : NaN;
      out('c', (st.swap ? 'b × a = ' : 'a × b = ') + t3(c)); out('n', f(len(c)));
      out('th', isNaN(th) ? 'không xác định' : f(th * 180 / Math.PI) + '°'); out('s', isNaN(th) ? '0' : f(na * nb * Math.sin(th))); out('o', f(dot(c, a)) + ' ; ' + f(dot(c, b)));
      if (!S) return;
      if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g);
      var O = [0, 0, 0], L = len(c), R = Math.max(4, na + 0.5, nb + 0.5);
      LA.axes3(S, 4.5, g);
      if (L > 1e-9) mesh(S, g, [[O, a, add(a, b), b]], 0x1a7f37, 0.3);
      g.add(S.line(LA.p3(a), LA.p3(add(a, b)), { dashed: true, color: 0x8899aa })); g.add(S.line(LA.p3(b), LA.p3(add(a, b)), { dashed: true, color: 0x8899aa }));
      LA.arrow3(S, O, a, 0x1f6feb, g, 0.028); LA.arrow3(S, O, b, 0xe8590c, g, 0.028);
      /* mũi tên quá dài được vẽ co lại (ghi rõ trên nhãn), số đo vẫn là giá trị thật */
      var k = L > 3.5 ? 3.5 / L : 1, tip = [c[0] * k, c[1] * k, c[2] * k];
      if (L > 1e-9) { LA.arrow3(S, O, tip, 0x8250df, g, 0.032); g.add(S.label((st.swap ? 'b × a' : 'a × b') + (k < 1 ? ' (vẽ thu nhỏ)' : ''), LA.p3(add(tip, [0, 0, tip[2] >= 0 ? 0.55 : -0.55])), 0.24)); }
      if (na) g.add(S.label('a', LA.p3(add(a, a, 0.4 / na)), 0.24));
      if (nb) g.add(S.label('b', LA.p3(add(b, b, 0.4 / nb)), 0.24));
    }
    if (S) { S.setView(4.6, -4, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
