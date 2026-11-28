(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  GeoWidget.register('ch09_khoang_cach', function (ui, el) {
    var D = { ax: 1, ay: 2, bx: 5, by: 5 };
    var st = { ax: D.ax, ay: D.ay, bx: D.bx, by: D.by };
    var g1 = ui.group('Điểm A (x; y)'), g2 = ui.group('Điểm B (x; y)');
    var nums = {};
    var mk = function (k, label, g) { nums[k] = ui.number({ label: label, value: st[k], min: -9, max: 9, step: 0.5, onChange: function (v) { st[k] = v; pushPoints(); refresh(); } }, g); };
    mk('ax', 'x của A', g1); mk('ay', 'y của A', g1); mk('bx', 'x của B', g2); mk('by', 'y của B', g2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; }); pushPoints(); refresh(); }, 'btn secondary');
    var out = ui.readout([['dx', 'Hiệu hoành độ Δx = x_B − x_A'], ['dy', 'Hiệu tung độ Δy = y_B − y_A'], ['sq', 'Δx² + Δy²'], ['d', 'Khoảng cách AB = √(Δx² + Δy²)'], ['mid', 'Trung điểm M']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Hai điểm A, B trên mặt phẳng tọa độ và khoảng cách AB' });
    var pA, pB;
    function pushPoints() { if (pA) { pA.moveTo([st.ax, st.ay]); pB.moveTo([st.bx, st.by]); } }
    function refresh() {
      var dx = st.bx - st.ax, dy = st.by - st.ay;
      out('dx', f(dx)); out('dy', f(dy)); out('sq', f(dx * dx + dy * dy)); out('d', f(Math.hypot(dx, dy)));
      out('mid', '(' + f((st.ax + st.bx) / 2) + '; ' + f((st.ay + st.by) / 2) + ')');
      Object.keys(nums).forEach(function (k) { if (document.activeElement !== nums[k]) nums[k].value = st[k]; });
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      pA = board.create('point', [st.ax, st.ay], { name: 'A', size: 5, color: C.blue, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      pB = board.create('point', [st.bx, st.by], { name: 'B', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      var H = board.create('point', [function () { return st.bx; }, function () { return st.ay; }], { name: 'H', size: 2, color: C.green, fixed: true });
      board.create('segment', [pA, H], { strokeColor: C.green, dash: 2, strokeWidth: 2 });
      board.create('segment', [H, pB], { strokeColor: C.green, dash: 2, strokeWidth: 2 });
      board.create('segment', [pA, pB], { strokeColor: C.red, strokeWidth: 3 });
      pA.on('drag', function () { st.ax = r1(pA.X()); st.ay = r1(pA.Y()); refresh(); });
      pB.on('drag', function () { st.bx = r1(pB.X()); st.by = r1(pB.Y()); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
