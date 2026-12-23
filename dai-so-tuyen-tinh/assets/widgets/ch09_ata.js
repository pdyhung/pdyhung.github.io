/* ch09_ata.js — A = [a1 a2] cỡ 3×2: det(AᵀA) bằng bình phương diện tích hình bình hành; bằng 0 khi hai cột phụ thuộc. */
(function () {
  'use strict';
  GeoWidget.register('ch09_ata', function (ui, el) {
    var START = [[3, 0, 1], [1, 3, 2]], st = { a: START[0].slice(), b: START[1].slice() }, inp = [];
    ['a', 'b'].forEach(function (k, c) {
      var g = ui.group('Cột a' + (c + 1) + ' của A');
      ['x', 'y', 'z'].forEach(function (n, i) {
        inp.push({ k: k, i: i, e: ui.number({ label: n, value: st[k][i], min: -5, max: 5, step: 0.5, onChange: function (v) { st[k][i] = v; rebuild(); } }, g) });
      });
    });
    var row = ui.row('Mẫu');
    [['độc lập', START[0], START[1]], ['vuông góc', [3, 0, 0], [0, 4, 0]], ['gần cùng phương', [2, 2, 1], [4, 4, 2.5]], ['phụ thuộc', [2, 1, 1], [4, 2, 2]]].forEach(function (m) {
      ui.button(row, m[0], function () { st.a = m[1].slice(); st.b = m[2].slice(); rebuild(); }, 'chip');
    });
    var out = ui.readout([['d', 'det(AᵀA)'], ['s', '(Diện tích)²'], ['r', 'rank A = rank AᵀA'], ['k', 'AᵀA khả nghịch?']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Hai vectơ cột trong không gian và hình bình hành dựng trên chúng' }), g = null;
    var P = LA.panel(ui);
    function rebuild() {
      inp.forEach(function (o) { if (document.activeElement !== o.e) o.e.value = st[o.k][o.i]; });
      var a = st.a, b = st.b, A = LA.T([a, b]), G = LA.mm(LA.T(A), A), det = LA.det(G), n = LA.cross(a, b), r = LA.rank(A);
      out('d', GeoWidget.fmt(LA.num(det), 4)); out('s', GeoWidget.fmt(LA.num(LA.dot(n, n)), 4)); out('r', String(r));
      out('k', LA.isZero(det) ? 'Không (det = 0)' : 'Có');
      P('$$A^TA = ' + LA.texM(LA.T(A)) + LA.texM(A) + ' = ' + LA.texM(G) + '$$');
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5, g);
      var O = [0, 0, 0], s = [a[0] + b[0], a[1] + b[1], a[2] + b[2]], pts = [];
      [O, a, s, O, s, b].forEach(function (p) { pts = pts.concat(LA.p3(p)); });
      var geo = new S.T.BufferGeometry();
      geo.setAttribute('position', new S.T.Float32BufferAttribute(pts, 3));
      g.add(new S.T.Mesh(geo, new S.T.MeshBasicMaterial({ color: 0x2f9e44, transparent: true, opacity: 0.3, side: S.T.DoubleSide, depthWrite: false })));
      g.add(S.line(LA.p3(a), LA.p3(s), { dashed: true, color: 0x8899aa }));
      g.add(S.line(LA.p3(b), LA.p3(s), { dashed: true, color: 0x8899aa }));
      [[a, 0x1f6feb, 'a1'], [b, 0xe8590c, 'a2']].forEach(function (v) {
        LA.arrow3(S, O, v[0], v[1], g, 0.022);
        if (v[0].some(Boolean)) g.add(S.label(v[2], LA.p3([v[0][0] * 1.12, v[0][1] * 1.12, v[0][2] * 1.12 + 0.3]), 0.24));
      });
    }
    if (S) { S.setView(5, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
