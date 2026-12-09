/* ch06_lhopital — f/g và f'/g' cùng dẫn tới một giới hạn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var EX = {
    e1: { name: 'sin x / x, x → 0', a: 0, f: Math.sin, g: function (x) { return x; }, f1: Math.cos, g1: function () { return 1; }, f2: function (x) { return -Math.sin(x); }, g2: function () { return 0; }, L: 1, bbox: [-6, 3, 6, -3] },
    e2: { name: '(1 − cos x) / x², x → 0', a: 0, f: function (x) { return 1 - Math.cos(x); }, g: function (x) { return x * x; }, f1: Math.sin, g1: function (x) { return 2 * x; }, f2: Math.cos, g2: function () { return 2; }, L: 0.5, bbox: [-6, 3, 6, -1.5] },
    e3: { name: '(x³ − 8) / (x² − 4), x → 2', a: 2, f: function (x) { return x * x * x - 8; }, g: function (x) { return x * x - 4; }, f1: function (x) { return 3 * x * x; }, g1: function (x) { return 2 * x; }, f2: function (x) { return 6 * x; }, g2: function () { return 2; }, L: 3, bbox: [-1, 14, 5, -10] },
    e4: { name: '(eˣ − 1 − x) / x², x → 0', a: 0, f: function (x) { return Math.exp(x) - 1 - x; }, g: function (x) { return x * x; }, f1: function (x) { return Math.exp(x) - 1; }, g1: function (x) { return 2 * x; }, f2: Math.exp, g2: function () { return 2; }, L: 0.5, bbox: [-4, 5, 3, -2] }
  };
  GeoWidget.register('ch06_lhopital', function (ui, el) {
    var D = { ex: 'e1', h: 1 };
    var st = { ex: D.ex, h: D.h };
    var sel = ui.select({ label: 'Giới hạn dạng 0/0', value: st.ex, options: Object.keys(EX).map(function (k) { return [k, EX[k].name]; }), onChange: function (v) { st.ex = v; view(); } });
    var s1 = ui.slider({ label: 'Độ lệch h = x − a', min: -1.5, max: 1.5, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = v === 0 ? 0.001 : v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'h : 10', function () { st.h = st.h / 10; if (Math.abs(st.h) < 1e-4) st.h = 1e-4; s1.set(st.h); place(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.ex = D.ex; st.h = D.h; sel.value = st.ex; s1.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['x', 'x'], ['f', 'f(x) (xanh dương)'], ['g', 'g(x) (cam)'], ['r', 'f(x)/g(x)'], ['r1', "f′(x)/g′(x)"], ['r2', "f″(x)/g″(x)"], ['L', 'Giới hạn L']]);
    var B = GeoWidget.board2d(ui, { bbox: EX.e1.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị f, g và thương f/g' });
    var Q;
    function ex() { return EX[st.ex]; }
    function place() { if (Q) Q.moveTo([ex().a + st.h, 0]); if (B && B.board) B.board.update(); }
    function sd(n, d) { return isFinite(n) ? F(n, d) : 'không xác định'; }
    function refresh() {
      var o = ex(), x = o.a + st.h, g = o.g(x), g1 = o.g1(x), g2 = o.g2(x);
      out('x', F(x, 4)); out('f', F(o.f(x), 6)); out('g', F(g, 6));
      out('r', Math.abs(g) > 1e-12 ? sd(o.f(x) / g, 5) : 'không xác định'); out('r1', Math.abs(g1) > 1e-12 ? sd(o.f1(x) / g1, 5) : 'không xác định'); out('r2', Math.abs(g2) > 1e-12 ? sd(o.f2(x) / g2, 5) : 'không xác định');
      out('L', F(o.L, 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(ex().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = ex();
      var R = function (x) { var g = o.g(x); return Math.abs(g) < 1e-9 ? NaN : o.f(x) / g; };
      board.create('functiongraph', [o.f, -20, 20], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false });
      board.create('functiongraph', [o.g, -20, 20], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      board.create('functiongraph', [R, -20, 20], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      board.create('point', [o.a, o.L], { name: '', size: 4, strokeWidth: 2, strokeColor: C.green, fillColor: C.bg, fixed: true, withLabel: false });
      board.create('line', [[0, o.L], [1, o.L]], { strokeColor: C.yellow, dash: 2, strokeWidth: 1.5, highlight: false, fixed: true });
      board.create('point', [function () { return o.a + st.h; }, function () { var v = R(o.a + st.h); return isFinite(v) ? v : NaN; }], { name: '', size: 4, color: C.green, fixed: true, withLabel: false });
      Q = board.create('glider', [o.a + st.h, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.text, label: { offset: [4, -18] } });
      Q.on('drag', function () { var h = clamp(Q.X() - o.a, -1.5, 1.5); st.h = Math.abs(h) < 0.001 ? 0.001 : Math.round(h * 1000) / 1000; s1.set(st.h); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
