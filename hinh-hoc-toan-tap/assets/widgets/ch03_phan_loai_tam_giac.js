(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  GeoWidget.register('ch03_phan_loai_tam_giac', function (ui, el) {
    var D = { A: [0, 0], B: [4, 0], C: [0, 3] };
    var st = { A: D.A.slice(), B: D.B.slice(), C: D.C.slice() };
    var P = {}, inp = {};
    var g = ui.group('Tọa độ ba đỉnh (nhập số)');
    ['A', 'B', 'C'].forEach(function (k) {
      inp[k] = [0, 1].map(function (j) {
        return ui.number({ label: (j ? 'Tung độ ' : 'Hoành độ ') + k, value: st[k][j], min: -9, max: 9, onChange: function (v) { st[k][j] = v; if (P[k]) P[k].moveTo(st[k]); refresh(); } }, g);
      });
    });
    var row = ui.row();
    [['Vuông 3-4-5', [[0, 0], [4, 0], [0, 3]]], ['Đều (xấp xỉ)', [[0, 0], [4, 0], [2, 3.46]]], ['Cân', [[0, 0], [4, 0], [2, 5]]], ['Tù', [[0, 0], [6, 0], [-2, 2]]]].forEach(function (a) {
      ui.button(row, a[0], function () { st.A = a[1][0].slice(); st.B = a[1][1].slice(); st.C = a[1][2].slice(); B.build(draw); }, 'chip');
    });
    ui.button(row, '↺ Đặt lại', function () { st.A = D.A.slice(); st.B = D.B.slice(); st.C = D.C.slice(); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['a', 'Ba cạnh a = BC, b = CA, c = AB'], ['g', 'Ba góc A, B, C'], ['tc', 'Theo cạnh'], ['tg', 'Theo góc']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 8, 8, -4], axis: true, grid: true, aria: 'Tam giác ABC có ba đỉnh kéo được' });
    function len(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function ang(p, q, r) { var a = [q[0] - p[0], q[1] - p[1]], b = [r[0] - p[0], r[1] - p[1]]; return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]))))) * 180 / Math.PI; }
    function info() {
      var A = st.A, Bq = st.B, Cq = st.C;
      var cross = (Bq[0] - A[0]) * (Cq[1] - A[1]) - (Bq[1] - A[1]) * (Cq[0] - A[0]);
      var a = len(Bq, Cq), b = len(Cq, A), c = len(A, Bq);
      var eq = function (x, y) { return Math.abs(x * x - y * y) < 1e-6 * Math.max(1, x * x); };
      var ang3 = [ang(A, Bq, Cq), ang(Bq, Cq, A), ang(Cq, A, Bq)];
      var e = (eq(a, b) ? 1 : 0) + (eq(b, c) ? 1 : 0) + (eq(a, c) ? 1 : 0);
      var tc = e === 3 ? 'tam giác đều' : e >= 1 ? 'tam giác cân' : 'tam giác thường (ba cạnh khác nhau)';
      var mx = Math.max.apply(null, ang3), tg = Math.abs(mx - 90) < 1e-6 ? 'tam giác vuông' : mx > 90 ? 'tam giác tù (có góc tù)' : 'tam giác nhọn';
      return { cross: cross, a: a, b: b, c: c, ang: ang3, tc: tc, tg: tg };
    }
    function refresh() {
      var s = info();
      ['A', 'B', 'C'].forEach(function (k) { inp[k][0].value = st[k][0]; inp[k][1].value = st[k][1]; });
      if (Math.abs(s.cross) < 1e-9) { out('a', 'a = ' + f(s.a) + ', b = ' + f(s.b) + ', c = ' + f(s.c)); out('g', '–'); out('tc', 'ba điểm thẳng hàng: không có tam giác'); out('tg', '–'); }
      else {
        out('a', 'a = ' + f(s.a) + ', b = ' + f(s.b) + ', c = ' + f(s.c));
        out('g', f(s.ang[0]) + '°, ' + f(s.ang[1]) + '°, ' + f(s.ang[2]) + '°');
        out('tc', s.tc); out('tg', s.tg);
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ['A', 'B', 'C'].forEach(function (k) {
        P[k] = board.create('point', st[k], { name: k, size: 5, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[k].on('drag', function () { st[k] = [r2(P[k].X()), r2(P[k].Y())]; refresh(); });
      });
      board.create('polygon', [P.A, P.B, P.C], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
