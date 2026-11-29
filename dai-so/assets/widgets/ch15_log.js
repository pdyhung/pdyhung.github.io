(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_log', function (ui, el) {
    var D = { b: 2, y: 8 }, st = { b: 2, y: 8 };
    var g = ui.group('log_b y = x  ⇔  b^x = y');
    var nb = ui.number({ label: 'Cơ số b (b > 0, b ≠ 1)', value: st.b, min: 1.1, max: 20, step: 0.5, onChange: function (v) { st.b = v; B.build(draw); } }, g);
    var ny = ui.number({ label: 'Số y (y > 0)', value: st.y, min: 0.01, max: 1000, step: 1, onChange: function (v) { st.y = v; B.build(draw); } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.b = D.b; st.y = D.y; nb.value = D.b; ny.value = D.y; B.build(draw); }, 'btn secondary');
    ui.button(row, 'b = e', function () { st.b = Math.E; nb.value = Math.E; B.build(draw); }, 'chip');
    ui.button(row, 'b = 10', function () { st.b = 10; nb.value = 10; B.build(draw); }, 'chip');
    var out = ui.readout([['dang', 'Dạng lô-ga-rit'], ['mu', 'Dạng mũ'], ['x', 'x = log_b y'], ['chk', 'Kiểm tra b^x'], ['ln', 'Nhờ ln: ln y / ln b'], ['tab', 'Bảng x → b^x']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 12, 6, -2], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = b^x; điểm P có tung độ y, hoành độ là log_b y' });
    function lg() { return Math.log(st.y) / Math.log(st.b); }
    function refresh() {
      var x = lg();
      out('dang', 'log_' + f(st.b, 3) + ' ' + f(st.y, 3) + ' = ' + f(x, 4)); out('mu', f(st.b, 3) + '^' + f(x, 4) + ' = ' + f(st.y, 3));
      out('x', f(x, 4)); out('chk', f(Math.pow(st.b, x), 4)); out('ln', f(Math.log(st.y), 4) + ' / ' + f(Math.log(st.b), 4) + ' = ' + f(x, 4));
      out('tab', [-2, -1, 0, 1, 2, 3].map(function (k) { return k + '→' + f(Math.pow(st.b, k), 2); }).join('; '));
    }
    function draw(board, C) {
      var top = Math.max(12, st.y * 1.3), xr = Math.max(6, lg() + 2);
      board.setBoundingBox([-3, top, xr, -top * 0.12], false);
      board.create('functiongraph', [function (x) { return Math.pow(st.b, x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('segment', [[0, st.y], [function () { return lg(); }, st.y]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('segment', [[function () { return lg(); }, st.y], [function () { return lg(); }, 0]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [function () { return lg(); }, function () { return st.y; }], { name: '', size: 6, color: C.orange, fixed: true });
      board.create('point', [function () { return lg(); }, 0], { name: '', size: 5, color: C.red, fixed: true });
      board.create('text', [function () { return lg() + 0.15; }, function () { return top * 0.04; }, function () { return 'x = ' + f(lg(), 3); }], { color: C.red, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
