(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  var NM = ['A', 'B', 'C', 'D'];
  GeoWidget.register('ch03_phan_loai_tu_giac', function (ui, el) {
    var D = [[0, 0], [4, 0], [5, 3], [1, 3]];
    var st = { V: D.map(function (q) { return q.slice(); }) };
    var P = [], inp = [];
    var g1 = ui.group('Tọa độ A, B (nhập số)'), g2 = ui.group('Tọa độ C, D (nhập số)');
    NM.forEach(function (k, i) {
      inp[i] = [0, 1].map(function (j) {
        return ui.number({ label: (j ? 'y' : 'x') + ' của ' + k, value: st.V[i][j], min: -9, max: 9, onChange: function (v) { st.V[i][j] = v; if (P[i]) P[i].moveTo(st.V[i]); refresh(); } }, i < 2 ? g1 : g2);
      });
    });
    var PRE = [['Bình hành', D], ['Chữ nhật', [[0, 0], [4, 0], [4, 3], [0, 3]]], ['Thoi', [[0, 0], [5, 0], [8, 4], [3, 4]]], ['Vuông', [[0, 0], [3, 0], [3, 3], [0, 3]]], ['Thang cân', [[0, 0], [6, 0], [5, 3], [1, 3]]], ['Thang vuông', [[0, 0], [5, 0], [3, 3], [0, 3]]], ['Diều', [[0, -2], [3, 1], [0, 5], [-3, 1]]], ['Lõm', [[0, 0], [5, 0], [2, 1], [0, 4]]]];
    var row = ui.row();
    PRE.forEach(function (a) { ui.button(row, a[0], function () { st.V = a[1].map(function (q) { return q.slice(); }); B.build(draw); }, 'chip'); });
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.V = D.map(function (q) { return q.slice(); }); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['canh', 'Bốn cạnh AB, BC, CD, DA'], ['goc', 'Bốn góc A, B, C, D'], ['ss', 'Cặp cạnh đối song song'], ['loai', 'Tên gọi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 9, 9, -3], axis: true, grid: true, aria: 'Tứ giác ABCD có bốn đỉnh kéo được' });
    function sub(p, q) { return [p[0] - q[0], p[1] - q[1]]; }
    function cr(u, v) { return u[0] * v[1] - u[1] * v[0]; }
    function dt(u, v) { return u[0] * v[0] + u[1] * v[1]; }
    function segX(a, b, c, d) { var d1 = cr(sub(b, a), sub(c, a)), d2 = cr(sub(b, a), sub(d, a)), d3 = cr(sub(d, c), sub(a, c)), d4 = cr(sub(d, c), sub(b, c)); return d1 * d2 < 0 && d3 * d4 < 0; }
    function info() {
      var V = st.V, e = [], i;
      for (i = 0; i < 4; i++) e.push(sub(V[(i + 1) % 4], V[i]));
      var L2 = e.map(function (u) { return dt(u, u); }), L = L2.map(Math.sqrt);
      var eq = function (x, y) { return Math.abs(x - y) < 1e-6; };
      var cs = e.map(function (u, i) { return cr(u, e[(i + 1) % 4]); });
      var angs = [];
      for (i = 0; i < 4; i++) { var a = sub(V[(i + 3) % 4], V[i]), b = sub(V[(i + 1) % 4], V[i]); angs.push(Math.acos(Math.max(-1, Math.min(1, dt(a, b) / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1])))) ) * 180 / Math.PI); }
      var res = { L: L, angs: angs, loai: '', ss: '' };
      if (cs.some(function (c) { return Math.abs(c) < 1e-9; })) { res.loai = 'suy biến (có ba đỉnh thẳng hàng hoặc trùng nhau)'; return res; }
      if (segX(V[0], V[1], V[2], V[3]) || segX(V[1], V[2], V[3], V[0])) { res.loai = 'không phải tứ giác (hai cạnh cắt nhau)'; return res; }
      var convex = cs.every(function (c) { return c > 0; }) || cs.every(function (c) { return c < 0; });
      if (!convex) { res.loai = 'tứ giác lõm'; var ss0 = []; res.ss = 'không xét'; return res; }
      var p1 = Math.abs(cr(e[0], e[2])) < 1e-9, p2 = Math.abs(cr(e[1], e[3])) < 1e-9;
      res.ss = p1 && p2 ? 'AB ∥ CD và BC ∥ DA' : p1 ? 'AB ∥ CD' : p2 ? 'BC ∥ DA' : 'không có';
      var right = Math.abs(dt(e[0], e[1])) < 1e-9;
      if (p1 && p2) res.loai = right && eq(L2[0], L2[1]) ? 'hình vuông' : right ? 'hình chữ nhật' : eq(L2[0], L2[1]) ? 'hình thoi' : 'hình bình hành';
      else if (p1 || p2) {
        var legs = p1 ? [1, 3] : [0, 2], par = p1 ? [0, 2] : [1, 3];
        var rt = [0, 1, 2, 3].some(function (i) { return Math.abs(dt(e[i], e[(i + 1) % 4])) < 1e-9; });
        res.loai = eq(L2[legs[0]], L2[legs[1]]) ? 'hình thang cân' : rt ? 'hình thang vuông' : 'hình thang';
      } else if ((eq(L2[0], L2[1]) && eq(L2[2], L2[3])) || (eq(L2[1], L2[2]) && eq(L2[3], L2[0]))) res.loai = 'hình diều';
      else res.loai = 'tứ giác lồi thường';
      return res;
    }
    function refresh() {
      var s = info();
      st.V.forEach(function (q, i) { inp[i][0].value = q[0]; inp[i][1].value = q[1]; });
      out('canh', s.L.map(f).join(', '));
      out('goc', s.angs.map(function (a) { return f(a) + '°'; }).join(', '));
      out('ss', s.ss || '–'); out('loai', s.loai);
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      NM.forEach(function (k, i) {
        P[i] = board.create('point', st.V[i], { name: k, size: 5, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[i].on('drag', function () { st.V[i] = [r2(P[i].X()), r2(P[i].Y())]; refresh(); });
      });
      board.create('polygon', P, { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
