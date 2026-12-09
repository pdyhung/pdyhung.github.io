/* ch06_tuyen_tinh_hoa — xấp xỉ tuyến tính L(x) = f(a) + f'(a)(x − a), phóng to quanh a */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var FN = {
    can: { name: 'f(x) = √x tại a = 4', a: 4, f: Math.sqrt, d: function (x) { return 1 / (2 * Math.sqrt(x)); } },
    sin: { name: 'f(x) = sin x tại a = 0', a: 0, f: Math.sin, d: Math.cos },
    mu: { name: 'f(x) = eˣ tại a = 0', a: 0, f: Math.exp, d: Math.exp },
    nd: { name: 'f(x) = 1/x tại a = 3', a: 3, f: function (x) { return 1 / x; }, d: function (x) { return -1 / (x * x); } }
  };
  GeoWidget.register('ch06_tuyen_tinh_hoa', function (ui, el) {
    var D = { fn: 'can', h: 1, w: 3 };
    var st = { fn: D.fn, h: D.h, w: D.w };
    var sel = ui.select({ label: 'Hàm số và điểm a', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; view(); } });
    var s1 = ui.slider({ label: 'Độ lệch h = x − a', min: -2, max: 2, step: 0.01, value: st.h, decimals: 2, onInput: function (v) { st.h = v; place(); refresh(); } });
    var s2 = ui.slider({ label: 'Cửa sổ phóng to (nửa rộng)', min: 0.05, max: 3, step: 0.01, value: st.w, decimals: 2, onInput: function (v) { st.w = v; zoom(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'Phóng to ×2', function () { st.w = Math.max(0.05, +(st.w / 2).toFixed(3)); s2.set(st.w); zoom(); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.h = D.h; st.w = D.w; sel.value = st.fn; s1.set(st.h); s2.set(st.w); view(); }, 'btn secondary');
    var out = ui.readout([['x', 'x = a + h'], ['fx', 'Giá trị thật f(x)'], ['lx', 'Xấp xỉ L(x) = f(a) + f′(a)(x − a)'], ['er', 'Sai số tuyệt đối |f(x) − L(x)|'], ['rel', 'Sai số tương đối'], ['d', 'f′(a)']]);
    var B = GeoWidget.board2d(ui, { bbox: [1, 3, 7, 1], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và tiếp tuyến, phóng to quanh a' });
    var P;
    function fn() { return FN[st.fn]; }
    function L(x) { var o = fn(); return o.f(o.a) + o.d(o.a) * (x - o.a); }
    function place() { var o = fn(); if (P) P.moveTo([o.a + st.h, o.f(o.a + st.h)]); if (B && B.board) B.board.update(); }
    function zoom() { if (!(B && B.board)) return; var o = fn(), fa = o.f(o.a); B.board.setBoundingBox([o.a - st.w, fa + 0.625 * st.w, o.a + st.w, fa - 0.625 * st.w], false); }
    function refresh() {
      var o = fn(), x = o.a + st.h, fx = o.f(x), lx = L(x), er = Math.abs(fx - lx);
      out('x', F(x, 4)); out('fx', F(fx, 6)); out('lx', F(lx, 6)); out('er', F(er, 6)); out('rel', Math.abs(fx) > 1e-12 ? F(100 * er / Math.abs(fx), 4) + ' %' : '–'); out('d', F(o.d(o.a), 5));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { B.build(draw); zoom(); } refresh(); }
    function draw(board, C) {
      var o = fn(), fa = o.f(o.a);
      var G = board.create('functiongraph', [o.f, -50, 50], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[o.a, fa], [o.a + 1, fa + o.d(o.a)]], { strokeColor: C.yellow, strokeWidth: 2, highlight: false });
      board.create('point', [o.a, fa], { name: 'a', size: 4, color: C.text, fixed: true, label: { offset: [-14, 10] } });
      var T = board.create('point', [function () { return o.a + st.h; }, function () { return L(o.a + st.h); }], { name: '', size: 4, color: C.green, fixed: true, withLabel: false });
      P = board.create('glider', [o.a + st.h, o.f(o.a + st.h), G], { name: 'P', size: 5, color: C.orange });
      board.create('segment', [P, T], { strokeColor: C.red, strokeWidth: 2, highlight: false });
      P.on('drag', function () { st.h = clamp(Math.round((P.X() - o.a) * 100) / 100, -2, 2); s1.set(st.h); refresh(); });
      refresh();
    }
    if (B) { B.build(draw); zoom(); }
    refresh();
    el.__debug = function () { return st; };
  });
})();
