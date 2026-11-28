(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var r5 = function (x) { return Math.round(x * 2) / 2; };
  var cl = function (x, a, b) { return Math.max(a, Math.min(b, x)); };

  var NM = ['A', 'B', 'C', 'D'];
  var cross = function (a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); };
  function segCross(p1, p2, p3, p4) {
    var d1 = cross(p3, p4, p1), d2 = cross(p3, p4, p2), d3 = cross(p1, p2, p3), d4 = cross(p1, p2, p4);
    return d1 * d2 < -1e-9 && d3 * d4 < -1e-9;
  }
  GeoWidget.register('ch05_tu_giac', function (ui, el) {
    var D0 = [[-4, -2], [3, -3], [4, 2], [-2, 3]];
    var st = { P: D0.map(function (a) { return a.slice(); }), diag: true };
    var P = [], ins = [];
    var g = ui.group('Tọa độ bốn đỉnh (nhập số)');
    NM.forEach(function (n, i) {
      ins.push([
        ui.number({ label: 'Hoành độ ' + n, value: st.P[i][0], min: -6, max: 6, onChange: function (v) { st.P[i][0] = v; if (P[i]) P[i].moveTo(st.P[i]); refresh(); } }, g),
        ui.number({ label: 'Tung độ ' + n, value: st.P[i][1], min: -6, max: 6, onChange: function (v) { st.P[i][1] = v; if (P[i]) P[i].moveTo(st.P[i]); refresh(); } }, g)]);
    });
    var row = ui.row();
    ui.checkbox('Hiện hai đường chéo', true, function (v) { st.diag = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, 'Tứ giác lồi', function () { st.P = D0.map(function (a) { return a.slice(); }); B.build(draw); }, 'chip');
    ui.button(row2, 'Tứ giác lõm', function () { st.P[3] = [0, -1]; B.build(draw); }, 'chip');
    ui.button(row2, '↺ Đặt lại', function () { st.P = D0.map(function (a) { return a.slice(); }); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['A', 'Góc A'], ['B', 'Góc B'], ['C', 'Góc C'], ['D', 'Góc D'], ['sum', 'Tổng bốn góc'], ['kind', 'Loại tứ giác'], ['len', 'Chu vi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Tứ giác ABCD với các góc và đường chéo' });
    function angles() {
      var p = st.P, s = 0, i;
      for (i = 0; i < 4; i++) { var a = p[i], b = p[(i + 1) % 4]; s += a[0] * b[1] - b[0] * a[1]; }
      var o = s >= 0 ? 1 : -1, res = [];
      for (i = 0; i < 4; i++) {
        var pr = p[(i + 3) % 4], cu = p[i], nx = p[(i + 1) % 4];
        var u = [pr[0] - cu[0], pr[1] - cu[1]], v = [nx[0] - cu[0], nx[1] - cu[1]];
        var cr = u[0] * v[1] - u[1] * v[0], dt = u[0] * v[0] + u[1] * v[1];
        var ang = Math.atan2(Math.abs(cr), dt) * 180 / Math.PI;
        var turn = (cu[0] - pr[0]) * (nx[1] - cu[1]) - (cu[1] - pr[1]) * (nx[0] - cu[0]);
        res.push(turn * o > 1e-9 ? ang : (Math.abs(turn) <= 1e-9 ? ang : 360 - ang));
      }
      return res;
    }
    function refresh() {
      var p = st.P, i;
      for (i = 0; i < 4; i++) { ins[i][0].value = p[i][0]; ins[i][1].value = p[i][1]; }
      var bad = segCross(p[0], p[1], p[2], p[3]) || segCross(p[1], p[2], p[3], p[0]);
      var per = 0;
      for (i = 0; i < 4; i++) per += Math.hypot(p[i][0] - p[(i + 1) % 4][0], p[i][1] - p[(i + 1) % 4][1]);
      out('len', f(per));
      if (bad) {
        NM.forEach(function (n) { out(n, '—'); });
        out('sum', '—'); out('kind', 'Không phải tứ giác (hai cạnh cắt nhau)');
      } else {
        var a = angles(), sum = 0, reflex = -1;
        a.forEach(function (x, k) { sum += x; if (x > 180 + 1e-6) reflex = k; out(NM[k], f(x) + '°'); });
        out('sum', f(sum) + '°');
        out('kind', reflex >= 0 ? 'Tứ giác lõm (góc ' + NM[reflex] + ' lớn hơn 180°)' : 'Tứ giác lồi');
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var bad = function () { var p = st.P; return segCross(p[0], p[1], p[2], p[3]) || segCross(p[1], p[2], p[3], p[0]); };
      NM.forEach(function (n, i) {
        P[i] = board.create('point', st.P[i], { name: n, size: 5, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[i].on('drag', function () { st.P[i] = [r1(P[i].X()), r1(P[i].Y())]; refresh(); });
      });
      board.create('polygon', P, { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2.5 }, vertices: { visible: false } });
      if (st.diag) {
        board.create('segment', [P[0], P[2]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
        board.create('segment', [P[1], P[3]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5 });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
