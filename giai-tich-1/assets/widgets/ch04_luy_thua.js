/* ch04_luy_thua — đồ thị y = x^n, đạo hàm n·x^(n-1), tiếp tuyến tại điểm kéo được */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };

  GeoWidget.register('ch04_luy_thua', function (ui, el) {
    var D = { n: 2, x0: 1.5 };
    var st = { n: D.n, x0: D.x0 };
    var sn = ui.slider({ label: 'Số mũ n', min: -3, max: 5, step: 0.5, value: st.n, decimals: 1, onInput: function (v) { st.n = v; rebuild(); } });
    var sx = ui.slider({ label: 'Hoành độ x₀', min: 0.2, max: 3, step: 0.05, value: st.x0, decimals: 2, onInput: function (v) { st.x0 = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n = D.n; st.x0 = D.x0; sn.set(st.n); sx.set(st.x0); rebuild(); }, 'btn secondary');
    var out = ui.readout([['rule', 'Quy tắc'], ['f', 'f(x₀) = x₀ⁿ'], ['d', 'f′(x₀) = n·x₀ⁿ⁻¹'], ['num', 'Thương sai phân (h = 0,001)'], ['gap', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 9, 4.5, -5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = x mũ n, đạo hàm và tiếp tuyến' });
    var Q;
    function f(x) { return fin(Math.pow(x, st.n)); }
    function df(x) { return fin(st.n * Math.pow(x, st.n - 1)); }
    function place() { if (Q) Q.moveTo([st.x0, 0]); }
    function refresh() {
      var x = st.x0, h = 0.001, nm = (f(x + h) - f(x)) / h;
      out('rule', "(x^" + F(st.n, 1) + ")′ = " + F(st.n, 1) + "·x^" + F(st.n - 1, 1));
      out('f', F(f(x), 4)); out('d', F(st.n, 1) + ' × ' + F(Math.pow(x, st.n - 1), 4) + ' = ' + F(df(x), 4));
      out('num', F(nm, 4)); out('gap', F(Math.abs(nm - df(x)), 4));
      if (B && B.board) B.board.update();
    }
    function rebuild() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      board.create('functiongraph', [f, 0.001, 4.5], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [df, 0.001, 4.5], { strokeColor: C.green, strokeWidth: 2.5, dash: 2, highlight: false });
      Q = board.create('glider', [st.x0, 0, board.defaultAxes.x], { name: 'x₀', size: 5, color: C.orange, label: { offset: [6, -16] } });
      var P = board.create('point', [function () { return st.x0; }, function () { return f(st.x0); }], { name: '', size: 4, color: C.blue, fixed: true });
      var G = board.create('point', [function () { return st.x0; }, function () { return df(st.x0); }], { name: '', size: 4, color: C.green, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.blue, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('segment', [P, G], { strokeColor: C.green, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [[function () { return st.x0 - 1; }, function () { return f(st.x0) - df(st.x0); }], [function () { return st.x0 + 1; }, function () { return f(st.x0) + df(st.x0); }]], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
      Q.on('drag', function () { st.x0 = clamp(+Q.X().toFixed(2), 0.2, 3); sx.set(st.x0); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
