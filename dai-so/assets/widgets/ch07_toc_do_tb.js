(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var E = {
    a: { t: 'f(x) = x²/2', f: function (x) { return x * x / 2; } },
    b: { t: 'f(x) = x³/8 − x', f: function (x) { return x * x * x / 8 - x; } },
    c: { t: 'f(x) = 2x + 1', f: function (x) { return 2 * x + 1; } },
    d: { t: 'f(x) = −x² + 4x', f: function (x) { return -x * x + 4 * x; } }
  };
  GeoWidget.register('ch07_toc_do_tb', function (ui, el) {
    var st = { e: 'a', x1: 1, x2: 3 };
    ui.select({ label: 'Hàm số', value: st.e, options: Object.keys(E).map(function (k) { return [k, E[k].t]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    var s1 = ui.slider({ label: 'Điểm A: x₁', min: -2, max: 5, step: 0.5, value: st.x1, decimals: 1, onInput: function (v) { st.x1 = v; B.build(draw); } });
    var s2 = ui.slider({ label: 'Điểm B: x₂', min: -2, max: 5, step: 0.5, value: st.x2, decimals: 1, onInput: function (v) { st.x2 = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.x1 = 1; st.x2 = 3; s1.set(1); s2.set(3); el.querySelector('select').value = 'a'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['A', 'Điểm A'], ['Bp', 'Điểm B'], ['dx', 'Δx = x₂ − x₁'], ['dy', 'Δy = f(x₂) − f(x₁)'], ['r', 'Tốc độ thay đổi TB = Δy/Δx']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 16, 6, -14], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và cát tuyến qua hai điểm A, B' });
    function refresh() {
      var g = E[st.e].f, y1 = g(st.x1), y2 = g(st.x2), dx = st.x2 - st.x1;
      out('A', '(' + f(st.x1) + '; ' + f(y1) + ')'); out('Bp', '(' + f(st.x2) + '; ' + f(y2) + ')');
      out('dx', f(dx)); out('dy', f(y2 - y1));
      out('r', Math.abs(dx) < 1e-9 ? 'không xác định (x₁ = x₂)' : f((y2 - y1) / dx));
    }
    function draw(board, C) {
      var g = E[st.e].f, y1 = g(st.x1), y2 = g(st.x2);
      board.create('functiongraph', [g], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (Math.abs(st.x2 - st.x1) > 1e-9) board.create('line', [[st.x1, y1], [st.x2, y2]], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [st.x1, y1], { name: '', size: 6, color: C.green, fixed: true });
      board.create('point', [st.x2, y2], { name: '', size: 6, color: C.red, fixed: true });
      board.create('text', [st.x1 + 0.2, y1 - 1.5, 'A'], { color: C.green, fixed: true });
      board.create('text', [st.x2 + 0.2, y2 - 1.5, 'B'], { color: C.red, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
