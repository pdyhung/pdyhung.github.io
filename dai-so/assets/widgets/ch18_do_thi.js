(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var PI = Math.PI;
  var FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan };
  GeoWidget.register('ch18_do_thi', function (ui, el) {
    var st = { fn: 'sin', k: 0.25, both: false };
    ui.select({ label: 'Hàm số', value: st.fn, options: [['sin', 'y = sin x'], ['cos', 'y = cos x'], ['tan', 'y = tan x']], onChange: function (v) { st.fn = v; B.build(draw); } });
    var sx = ui.slider({ label: 'x (bội của π)', min: -2, max: 2, step: 0.05, value: st.k, decimals: 2, unit: 'π', onInput: function (v) { st.k = v; refresh(); } });
    ui.checkbox('Vẽ thêm cả sin x và cos x để xem giao điểm', st.both, function (v) { st.both = v; B.build(draw); });
    var row = ui.row();
    [[0, '0'], [0.25, 'π/4'], [0.5, 'π/2'], [1, 'π'], [-0.25, '−π/4']].forEach(function (a) { ui.button(row, a[1], function () { st.k = a[0]; sx.set(a[0]); refresh(); }, 'chip'); });
    var out = ui.readout([['x', 'x (radian)'], ['v', 'Giá trị hàm tại x'], ['neg', 'Giá trị hàm tại −x (đối xứng)'], ['per', 'Giá trị tại x + chu kỳ (tuần hoàn)'], ['s', 'sin x'], ['c', 'cos x'], ['t', 'tan x'], ['info', 'Tập giá trị · chu kỳ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6.6, 2.6, 6.6, -2.6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số lượng giác' });
    function per() { return st.fn === 'tan' ? PI : 2 * PI; }
    function refresh() {
      var x = st.k * PI, g = FN[st.fn], und = function (v) { return Math.abs(v) > 1e7 ? 'không xác định' : f(v); };
      out('x', f(x, 4)); out('v', und(g(x))); out('neg', und(g(-x))); out('per', und(g(x + per())));
      out('s', f(Math.sin(x))); out('c', f(Math.cos(x))); out('t', und(Math.tan(x)));
      out('info', st.fn === 'tan' ? 'ℝ · π' : '[−1; 1] · 2π');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var g = FN[st.fn];
      var tanf = function (x) { var v = Math.tan(x); return Math.abs(v) > 40 ? NaN : v; };
      if (st.both) {
        board.create('functiongraph', [Math.sin], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('functiongraph', [Math.cos], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
        for (var n = -2; n <= 1; n++) { var x0 = PI / 4 + n * PI; board.create('point', [x0, Math.sin(x0)], { name: '', size: 4, fixed: true, color: C.green }); }
        board.create('text', [-6.3, 2.2, 'Giao điểm: x = π/4 + kπ'], { color: C.green, fixed: true });
      } else {
        board.create('functiongraph', [st.fn === 'tan' ? tanf : g], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        if (st.fn === 'tan') for (var m = -2; m <= 1; m++) board.create('line', [[PI / 2 + m * PI, -3], [PI / 2 + m * PI, 3]], { strokeColor: C.red, dash: 2, strokeWidth: 1, highlight: false });
      }
      var Q = board.create('point', [function () { return st.k * PI; }, function () { var v = g(st.k * PI); return Math.abs(v) > 40 ? NaN : v; }], { name: '', size: 6, color: C.purple, fixed: true });
      board.create('segment', [[function () { return st.k * PI; }, 0], Q], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
