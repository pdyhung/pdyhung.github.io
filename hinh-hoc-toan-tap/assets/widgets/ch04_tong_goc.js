(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var deg = function (r) { return r * 180 / Math.PI; };
  var D = { A: [0, 0], B: [6, 0], C: [2, 4] };
  var BB = [-3, 8, 10, -3];
  GeoWidget.register('ch04_tong_goc', function (ui, el) {
    var st = { A: D.A.slice(), B: D.B.slice(), C: D.C.slice(), ext: true };
    var P = {}, IN = {};
    var g = ui.group('Tọa độ ba đỉnh (nhập số)');
    ['A', 'B', 'C'].forEach(function (k) {
      [0, 1].forEach(function (i) {
        IN[k + i] = ui.number({ label: (i ? 'Tung độ ' : 'Hoành độ ') + k, value: st[k][i], min: -9, max: 9, step: 0.5, onChange: function (v) { st[k][i] = v; if (P[k]) P[k].moveTo(st[k]); refresh(); } }, g);
      });
    });
    var row = ui.row();
    ui.checkbox('Hiện góc ngoài tại B', true, function (v) { st.ext = v; B.build(draw); }, row);
    ui.button(row, '↺ Đặt lại', function () { st.A = D.A.slice(); st.B = D.B.slice(); st.C = D.C.slice(); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['A', 'Góc A'], ['B', 'Góc B'], ['C', 'Góc C'], ['sum', 'Tổng ba góc'], ['ext', 'Góc ngoài tại B'], ['ac', 'Góc A + góc C']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: true, aria: 'Tam giác ABC với ba góc và góc ngoài tại B' });
    function ang(V, U, W2) {
      var a = [U[0] - V[0], U[1] - V[1]], b = [W2[0] - V[0], W2[1] - V[1]];
      var n = Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1]);
      if (n < 1e-9) return NaN;
      return deg(Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / n))));
    }
    function angles() { return { A: ang(st.A, st.B, st.C), B: ang(st.B, st.A, st.C), C: ang(st.C, st.A, st.B) }; }
    function refresh() {
      var a = angles(), ok = !(isNaN(a.A) || isNaN(a.B) || isNaN(a.C));
      var cr = (st.B[0] - st.A[0]) * (st.C[1] - st.A[1]) - (st.B[1] - st.A[1]) * (st.C[0] - st.A[0]);
      ['A', 'B', 'C'].forEach(function (k) { IN[k + 0].value = st[k][0]; IN[k + 1].value = st[k][1]; });
      if (!ok || Math.abs(cr) < 1e-9) {
        ['A', 'B', 'C', 'sum', 'ext', 'ac'].forEach(function (k) { out(k, '—'); });
        out('sum', 'ba đỉnh thẳng hàng: không có tam giác');
      } else {
        out('A', f(a.A) + '°'); out('B', f(a.B) + '°'); out('C', f(a.C) + '°');
        out('sum', f(a.A + a.B + a.C) + '°');
        out('ext', f(180 - a.B) + '°');
        out('ac', f(a.A + a.C) + '°');
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ['A', 'B', 'C'].forEach(function (k) {
        P[k] = board.create('point', st[k], { name: k, size: 5, color: k === 'B' ? C.orange : C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[k].on('drag', function () { st[k] = [r1(P[k].X()), r1(P[k].Y())]; refresh(); });
      });
      board.create('polygon', [P.A, P.B, P.C], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']].forEach(function (t, i) {
        board.create('angle', [P[t[1]], P[t[0]], P[t[2]]], { radius: 0.9, name: function () { var a = angles(); return isNaN(a[t[0]]) ? '' : f(a[t[0]]) + '°'; }, fillColor: [C.fillBlue, C.fillGreen, C.fillPurple][i], strokeColor: C.text, fillOpacity: 0.6 });
      });
      if (st.ext) {
        var Dp = board.create('point', [function () { var dx = P.B.X() - P.A.X(), dy = P.B.Y() - P.A.Y(), n = Math.hypot(dx, dy) || 1; return P.B.X() + 2.5 * dx / n; }, function () { var dx = P.B.X() - P.A.X(), dy = P.B.Y() - P.A.Y(), n = Math.hypot(dx, dy) || 1; return P.B.Y() + 2.5 * dy / n; }], { name: 'D', size: 2, color: C.orange, fixed: true });
        board.create('segment', [P.B, Dp], { strokeColor: C.orange, dash: 2, strokeWidth: 2 });
        board.create('angle', [Dp, P.B, P.C], { radius: 1.4, name: function () { var a = angles(); return isNaN(a.B) ? '' : f(180 - a.B) + '°'; }, fillColor: C.fillOrange, strokeColor: C.orange, fillOpacity: 0.6 });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
