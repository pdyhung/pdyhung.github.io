(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 2) / 2; };
  GeoWidget.register('ch06_bon_goc', function (ui, el) {
    var D = { x: -4, y: 3 };
    var st = { x: D.x, y: D.y, ox: true, oy: true, o: false };
    var P = null;
    var g = ui.group('Nhập tọa độ điểm M (x; y)');
    var inX = ui.number({ label: 'Hoành độ x', value: st.x, min: -7, max: 7, step: 0.5, onChange: function (v) { st.x = Math.max(-7, Math.min(7, v)); sync(); } }, g);
    var inY = ui.number({ label: 'Tung độ y', value: st.y, min: -7, max: 7, step: 0.5, onChange: function (v) { st.y = Math.max(-7, Math.min(7, v)); sync(); } }, g);
    var row = ui.row('Hiện ảnh đối xứng');
    ui.checkbox('qua Ox', true, function (v) { st.ox = v; B.build(draw); }, row);
    ui.checkbox('qua Oy', true, function (v) { st.oy = v; B.build(draw); }, row);
    ui.checkbox('qua gốc O', false, function (v) { st.o = v; B.build(draw); }, row);
    var row2 = ui.row();
    ui.button(row2, '↺ Đặt lại', function () { st.x = D.x; st.y = D.y; sync(); }, 'btn secondary');
    var out = ui.readout([['pt', 'Điểm M'], ['q', 'Góc phần tư'], ['sx', 'Đối xứng qua Ox'], ['sy', 'Đối xứng qua Oy'], ['so', 'Đối xứng qua gốc O']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Điểm M và các điểm đối xứng qua trục, qua gốc tọa độ' });
    function pt(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }
    function quad(x, y) {
      if (x === 0 && y === 0) return 'gốc tọa độ O';
      if (y === 0) return 'trên trục hoành Ox';
      if (x === 0) return 'trên trục tung Oy';
      if (x > 0 && y > 0) return 'góc phần tư thứ nhất (I)';
      if (x < 0 && y > 0) return 'góc phần tư thứ hai (II)';
      if (x < 0 && y < 0) return 'góc phần tư thứ ba (III)';
      return 'góc phần tư thứ tư (IV)';
    }
    function sync() { if (P) P.moveTo([st.x, st.y]); refresh(); }
    function refresh() {
      inX.value = st.x; inY.value = st.y;
      out('pt', 'M' + pt(st.x, st.y));
      out('q', quad(st.x, st.y));
      out('sx', pt(st.x, -st.y));
      out('sy', pt(-st.x, st.y));
      out('so', pt(-st.x, -st.y));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      P = board.create('point', [st.x, st.y], { name: 'M', size: 5, color: C.orange, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
      P.on('drag', function () {
        var x = Math.max(-7, Math.min(7, r1(P.X()))), y = Math.max(-7, Math.min(7, r1(P.Y())));
        st.x = x; st.y = y;
        if (P.X() !== x || P.Y() !== y) P.moveTo([x, y]);
        refresh();
      });
      function img(on, fx, fy, name, col) {
        if (!on) return;
        var Q = board.create('point', [function () { return fx * P.X(); }, function () { return fy * P.Y(); }], { name: name, size: 4, color: col, fixed: true });
        board.create('segment', [P, Q], { strokeColor: col, dash: 2, strokeWidth: 1.5 });
      }
      img(st.ox, 1, -1, "M'", C.blue);
      img(st.oy, -1, 1, "M''", C.green);
      img(st.o, -1, -1, "M'''", C.purple);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
