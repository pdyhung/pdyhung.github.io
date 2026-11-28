(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch01_thang_hang', function (ui, el) {
    var D = { A: [0, 0], B: [2, 4], C: [3, 6] };
    var st = { A: D.A.slice(), B: D.B.slice(), C: D.C.slice(), line: true };
    var P = {};
    var g = ui.group('Tọa độ điểm C (nhập số)');
    var inX = ui.number({ label: 'Hoành độ C', value: st.C[0], min: -6, max: 6, onChange: function (v) { st.C[0] = v; if (P.C) P.C.moveTo(st.C); refresh(); } }, g);
    var inY = ui.number({ label: 'Tung độ C', value: st.C[1], min: -6, max: 6, onChange: function (v) { st.C[1] = v; if (P.C) P.C.moveTo(st.C); refresh(); } }, g);
    var row = ui.row();
    ui.checkbox('Hiện đường thẳng AB', true, function (v) { st.line = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, 'Đặt C lên đường AB', function () {
      st.C = [r1(st.A[0] + 1.5 * (st.B[0] - st.A[0])), r1(st.A[1] + 1.5 * (st.B[1] - st.A[1]))];
      if (Math.abs(st.C[0]) > 6.5 || Math.abs(st.C[1]) > 6.5) st.C = [r1((st.A[0] + st.B[0]) / 2), r1((st.A[1] + st.B[1]) / 2)];
      B.build(draw);
    }, 'chip');
    ui.button(row2, '↺ Đặt lại', function () { st.A = D.A.slice(); st.B = D.B.slice(); st.C = D.C.slice(); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['A', 'A'], ['B', 'B'], ['C', 'C'], ['S', 'Diện tích tam giác ABC'], ['k', 'A, B, C thẳng hàng?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Ba điểm A, B, C và đường thẳng AB' });
    function area() { return Math.abs((st.B[0] - st.A[0]) * (st.C[1] - st.A[1]) - (st.B[1] - st.A[1]) * (st.C[0] - st.A[0])) / 2; }
    function refresh() {
      ['A', 'B', 'C'].forEach(function (k) { out(k, '(' + f(st[k][0]) + '; ' + f(st[k][1]) + ')'); });
      inX.value = st.C[0]; inY.value = st.C[1];
      var s = area();
      out('S', f(s));
      out('k', s < 1e-9 ? 'CÓ: C nằm trên đường thẳng AB' : 'KHÔNG: A, B, C tạo thành tam giác');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      ['A', 'B', 'C'].forEach(function (k) {
        P[k] = board.create('point', st[k], { name: k, size: 5, color: k === 'C' ? C.orange : C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
        P[k].on('drag', function () { st[k] = [r1(P[k].X()), r1(P[k].Y())]; refresh(); });
      });
      if (st.line) board.create('line', [P.A, P.B], { strokeColor: C.blue, strokeWidth: 2, dash: 2 });
      board.create('polygon', [P.A, P.B, P.C], { fillColor: C.fillOrange, fillOpacity: 1, borders: { strokeColor: C.orange, strokeWidth: 1.5 }, vertices: { visible: false } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
