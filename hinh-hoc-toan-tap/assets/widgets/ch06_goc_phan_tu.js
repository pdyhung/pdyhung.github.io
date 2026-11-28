(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 2) / 2; };
  GeoWidget.register('ch06_goc_phan_tu', function (ui, el) {
    var D = { x: 3, y: 4 };
    var st = { x: D.x, y: D.y };
    var P = null;
    var g = ui.group('Nhập tọa độ điểm M (x; y)');
    var inX = ui.number({ label: 'Hoành độ x', value: st.x, min: 0, max: 9, step: 0.5, onChange: function (v) { st.x = Math.max(0, Math.min(9, v)); sync(); } }, g);
    var inY = ui.number({ label: 'Tung độ y', value: st.y, min: 0, max: 7, step: 0.5, onChange: function (v) { st.y = Math.max(0, Math.min(7, v)); sync(); } }, g);
    var row = ui.row();
    ui.button(row, 'Trên trục Ox', function () { st.y = 0; sync(); }, 'chip');
    ui.button(row, 'Trên trục Oy', function () { st.x = 0; sync(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st.x = D.x; st.y = D.y; sync(); }, 'btn secondary');
    var out = ui.readout([['pt', 'Điểm M'], ['dx', 'Cách trục tung Oy (= hoành độ)'], ['dy', 'Cách trục hoành Ox (= tung độ)'], ['pos', 'Vị trí']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 8, 10, -3], axis: true, grid: true, aria: 'Điểm M trong góc phần tư thứ nhất' });
    function sync() { if (P) P.moveTo([st.x, st.y]); refresh(); }
    function refresh() {
      inX.value = st.x; inY.value = st.y;
      out('pt', 'M(' + f(st.x) + '; ' + f(st.y) + ')');
      out('dx', f(st.x));
      out('dy', f(st.y));
      out('pos', st.x === 0 && st.y === 0 ? 'gốc tọa độ O' : st.y === 0 ? 'trên trục hoành Ox' : st.x === 0 ? 'trên trục tung Oy' : 'trong góc phần tư thứ nhất');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      P = board.create('point', [st.x, st.y], { name: 'M', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      var hx = board.create('point', [function () { return P.X(); }, 0], { size: 2, name: '', color: C.blue, fixed: true });
      var hy = board.create('point', [0, function () { return P.Y(); }], { size: 2, name: '', color: C.green, fixed: true });
      board.create('segment', [P, hx], { strokeColor: C.blue, dash: 2, strokeWidth: 2 });
      board.create('segment', [P, hy], { strokeColor: C.green, dash: 2, strokeWidth: 2 });
      P.on('drag', function () {
        var x = Math.max(0, Math.min(9, r1(P.X()))), y = Math.max(0, Math.min(7, r1(P.Y())));
        st.x = x; st.y = y;
        if (P.X() !== x || P.Y() !== y) P.moveTo([x, y]);
        refresh();
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
