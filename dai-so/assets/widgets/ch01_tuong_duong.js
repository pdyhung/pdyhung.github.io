(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var PR = {
    p1: ['2(x + 3)', '2x + 6', function (x) { return 2 * (x + 3); }, function (x) { return 2 * x + 6; }],
    p2: ['2(x + 3)', '2x + 3', function (x) { return 2 * (x + 3); }, function (x) { return 2 * x + 3; }],
    p3: ['3x + 2x', '5x', function (x) { return 3 * x + 2 * x; }, function (x) { return 5 * x; }],
    p4: ['(x + 2)²', 'x² + 4', function (x) { return (x + 2) * (x + 2); }, function (x) { return x * x + 4; }],
    p5: ['4x − (x − 1)', '3x + 1', function (x) { return 4 * x - (x - 1); }, function (x) { return 3 * x + 1; }]
  };
  function equiv(k) { var p = PR[k]; for (var x = -5; x <= 5; x += 0.37) if (Math.abs(p[2](x) - p[3](x)) > 1e-9) return false; return true; }
  GeoWidget.register('ch01_tuong_duong', function (ui, el) {
    var st = { k: 'p1', x: 1 };
    ui.select({ label: 'Cặp biểu thức', value: st.k, options: Object.keys(PR).map(function (k) { return [k, 'A = ' + PR[k][0] + '  ;  B = ' + PR[k][1]]; }), onChange: function (v) { st.k = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Giá trị của x', min: -4, max: 4, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; refresh(); } });
    var out = ui.readout([['A', 'A(x)'], ['B', 'B(x)'], ['d', 'A − B'], ['kl', 'Kết luận (thử mọi x)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 20, 5, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hai biểu thức' });
    function refresh() {
      var p = PR[st.k], a = p[2](st.x), b = p[3](st.x);
      out('A', f(a)); out('B', f(b)); out('d', f(a - b));
      out('kl', equiv(st.k) ? 'Tương đương: hai đồ thị trùng nhau' : 'Không tương đương: có x làm A ≠ B');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var p = PR[st.k];
      board.create('functiongraph', [p[2]], { strokeColor: C.blue, strokeWidth: 5, highlight: false });
      board.create('functiongraph', [p[3]], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, highlight: false });
      board.create('point', [function () { return st.x; }, function () { return p[2](st.x); }], { name: 'A', size: 4, color: C.blue, fixed: true });
      board.create('point', [function () { return st.x; }, function () { return p[3](st.x); }], { name: 'B', size: 3, color: C.orange, fixed: true, label: { offset: [10, -10] } });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
