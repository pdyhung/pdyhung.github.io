/* ch04_bien_luan.js — Biện luận hệ theo hai tham số k, m: ba mặt phẳng cắt tại một điểm, chung một đường, hoặc không có điểm chung. */
(function () {
  'use strict';
  function fmtVN(x, d) { var k = Math.pow(10, d); var v = Math.round(x * k) / k || 0; return String(v).replace('.', ',').replace('-', '−'); }
  var f = function (x) { return fmtVN(x, 2); };
  GeoWidget.register('ch04_bien_luan', function (ui, el) {
    var st = { k: 4, m: 7 }, info;
    var sk = ui.slider({ label: 'Tham số k', min: -2, max: 6, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; rebuild(); } });
    var sm = ui.slider({ label: 'Tham số m', min: 0, max: 8, step: 0.5, value: st.m, decimals: 1, onInput: function (v) { st.m = v; rebuild(); } });
    var row = ui.row();
    function preset(k, m) { st.k = k; st.m = m; sk.set(k); sm.set(m); rebuild(); }
    ui.button(row, 'k = 2, m = 4', function () { preset(2, 4); }, 'btn chip');
    ui.button(row, 'k = 2, m = 6', function () { preset(2, 6); }, 'btn chip');
    ui.button(row, 'k = 4, m = 7', function () { preset(4, 7); }, 'btn chip');
    var out = ui.readout([['c', 'Dòng 3 sau khi khử'], ['n', 'Số nghiệm'], ['x', 'Nghiệm (x; y; z)']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Ba mặt phẳng phụ thuộc hai tham số k và m' }), g = null;
    var P = LA.panel(ui);
    function rebuild() {
      var M = LA.mat([[1, 1, 1, 3], [1, -1, 1, 1], [2, 0, st.k, st.m]]);
      var sol = LA.solve(M.map(function (r) { return r.slice(0, 3); }), M.map(function (r) { return r[3]; }));
      var a = st.k - 2, b = st.m - 4;
      out('c', '0x + 0y + (' + f(a) + ')z = ' + f(b));
      var n = sol.type === 'unique' ? 'đúng một nghiệm' : sol.type === 'none' ? 'vô nghiệm' : 'vô số nghiệm';
      out('n', n);
      var x = sol.type === 'unique' ? LA.num(sol.x) : null;
      out('x', x ? '(' + x.map(f).join('; ') + ')' : sol.type === 'infinite' ? '(2 − t; 1; t)' : 'không có');
      info = { k: st.k, m: st.m, type: sol.type, x: x };
      P('$$\\left\\{\\begin{aligned} x+y+z&=3\\\\ x-y+z&=1\\\\ 2x+(' + LA.texN(st.k) + ')z&=' + LA.texN(st.m) + ' \\end{aligned}\\right.$$' +
        '<p style="text-align:center">Lấy $d_3 - d_1 - d_2$: &nbsp; $(' + LA.texN(a) + ')\\,z = ' + LA.texN(b) + '$</p>');
      if (!S) return;
      if (g) S.dispose(g);
      g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 4.5, g);
      var center = [1, 1, 1];
      CH04.plane(S, M[0], center, 3.2, 0x1f6feb, 0.26, g);
      CH04.plane(S, M[1], center, 3.2, 0xe8590c, 0.26, g);
      CH04.plane(S, M[2], null, 3.6, 0x8250df, 0.34, g);
      /* giao tuyến của hai mặt phẳng đầu: (2 − t; 1; t) */
      var p = new S.T.Vector3().fromArray(LA.p3([4.5, 1, -2.5])), q = new S.T.Vector3().fromArray(LA.p3([-2, 1, 4]));
      var d = q.clone().sub(p), m = new S.T.Mesh(new S.T.CylinderGeometry(0.045, 0.045, d.length(), 10), S.mat(0x777777, 1));
      m.position.copy(p).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new S.T.Vector3(0, 1, 0), d.normalize()); g.add(m);
      if (x && Math.max(Math.abs(x[0]), Math.abs(x[1]), Math.abs(x[2])) < 8) g.add(S.dot(LA.p3(x), 0x1a7f37, 0.14));
    }
    if (S) { S.setView(7, 0, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return info; };
  });
})();
