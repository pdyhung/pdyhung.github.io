(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var r5 = function (x) { return Math.round(x * 2) / 2; };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  GeoWidget.register('ch05_hbh', function (ui, el) {
    var D0 = { A: [-4, -2], B: [2, -2], D: [-2, 2] };
    var st = { A: D0.A.slice(), B: D0.B.slice(), D: D0.D.slice(), diag: true };
    var P = {}, ins = {};
    var Cc = function (s) { return [s.B[0] + s.D[0] - s.A[0], s.B[1] + s.D[1] - s.A[1]]; };
    var ok = function (s) { var c = Cc(s); return Math.abs(c[0]) <= 9.5 && Math.abs(c[1]) <= 9.5; };
    var g = ui.group('Tọa độ ba đỉnh A, B, D (nhập số; C tự suy ra)');
    ['A', 'B', 'D'].forEach(function (k) {
      ins[k] = [0, 1].map(function (j) {
        return ui.number({ label: (j ? 'Tung độ ' : 'Hoành độ ') + k, value: st[k][j], min: -5, max: 5, onChange: function (v) {
          var old = st[k][j]; st[k][j] = v;
          if (!ok(st)) st[k][j] = old;
          if (P[k]) P[k].moveTo(st[k]);
          refresh();
        } }, g);
      });
    });
    var row = ui.row();
    ui.checkbox('Hiện hai đường chéo', true, function (v) { st.diag = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.A = D0.A.slice(); st.B = D0.B.slice(); st.D = D0.D.slice(); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['C', 'Đỉnh C'], ['ab', 'AB và CD'], ['ad', 'AD và BC'], ['gA', 'Góc A và góc C'], ['gB', 'Góc B và góc D'], ['sum', 'Góc A + góc B'], ['ac', 'Đường chéo AC'], ['bd', 'Đường chéo BD'], ['m1', 'Trung điểm AC'], ['m2', 'Trung điểm BD']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Hình bình hành ABCD và hai đường chéo' });
    function ang(p, q, r) {
      var u = [p[0] - q[0], p[1] - q[1]], v = [r[0] - q[0], r[1] - q[1]];
      return Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]) * 180 / Math.PI;
    }
    var pt = function (p) { return '(' + f(p[0]) + '; ' + f(p[1]) + ')'; };
    var d = function (p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); };
    function refresh() {
      var A = st.A, Bb = st.B, Dd = st.D, C = Cc(st);
      ['A', 'B', 'D'].forEach(function (k) { ins[k][0].value = st[k][0]; ins[k][1].value = st[k][1]; });
      out('C', pt(C));
      out('ab', f(d(A, Bb)) + ' và ' + f(d(Dd, C)));
      out('ad', f(d(A, Dd)) + ' và ' + f(d(Bb, C)));
      out('gA', f(ang(Bb, A, Dd)) + '° và ' + f(ang(Bb, C, Dd)) + '°');
      out('gB', f(ang(A, Bb, C)) + '° và ' + f(ang(C, Dd, A)) + '°');
      out('sum', f(ang(Bb, A, Dd) + ang(A, Bb, C)) + '°');
      out('ac', f(d(A, C)));
      out('bd', f(d(Bb, Dd)));
      out('m1', pt([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]));
      out('m2', pt([(Bb[0] + Dd[0]) / 2, (Bb[1] + Dd[1]) / 2]));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var mk = function (k, col) {
        P[k] = board.create('point', st[k], { name: k, size: 5, color: col, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[k].on('drag', function () {
          var nw = { A: st.A, B: st.B, D: st.D }; nw[k] = [r1(P[k].X()), r1(P[k].Y())];
          if (ok(nw)) { st[k] = nw[k]; } else { P[k].moveTo(st[k]); }
          refresh();
        });
      };
      mk('A', C.blue); mk('B', C.blue); mk('D', C.blue);
      P.C = board.create('point', [function () { return Cc(st)[0]; }, function () { return Cc(st)[1]; }], { name: 'C', size: 5, color: C.orange, fixed: true });
      board.create('polygon', [P.A, P.B, P.C, P.D], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2.5 }, vertices: { visible: false } });
      if (st.diag) {
        board.create('segment', [P.A, P.C], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
        board.create('segment', [P.B, P.D], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
        board.create('point', [function () { return (st.A[0] + Cc(st)[0]) / 2; }, function () { return (st.A[1] + Cc(st)[1]) / 2; }], { name: 'O', size: 3, color: C.green, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
