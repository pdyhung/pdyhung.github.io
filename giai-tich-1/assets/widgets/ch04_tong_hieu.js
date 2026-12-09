/* ch04_tong_hieu — f = ax³ + bx² + cx + d, f′ = 3ax² + 2bx + c: hằng số d không ảnh hưởng đạo hàm */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };

  GeoWidget.register('ch04_tong_hieu', function (ui, el) {
    var D = { a: 0.5, b: -0.5, c: -1, d: 1, x0: 1.5 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, x0: D.x0 };
    var S = {};
    ['a', 'b', 'c', 'd'].forEach(function (k) {
      S[k] = ui.slider({ label: 'Hệ số ' + k + (k === 'd' ? ' (hằng số)' : ''), min: -3, max: 3, step: 0.1, value: st[k], decimals: 1, onInput: function (v) { st[k] = v; refresh(); } });
    });
    var sx = ui.slider({ label: 'Hoành độ x₀', min: -3, max: 3, step: 0.05, value: st.x0, decimals: 2, onInput: function (v) { st.x0 = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; if (S[k]) S[k].set(st[k]); }); sx.set(st.x0); place(); refresh(); }, 'btn secondary');
    var out = ui.readout([['f', 'f(x₀)'], ['t1', '(ax³)′ = 3a·x₀²'], ['t2', '(bx²)′ = 2b·x₀'], ['t3', '(cx)′ = c'], ['t4', '(d)′ (hằng số)'], ['d', 'f′(x₀) = tổng bốn số hạng'], ['num', 'Thương sai phân (h = 0,001)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 8, 4, -8], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị đa thức bậc ba và đạo hàm của nó' });
    var Q;
    function f(x) { return st.a * x * x * x + st.b * x * x + st.c * x + st.d; }
    function df(x) { return 3 * st.a * x * x + 2 * st.b * x + st.c; }
    function place() { if (Q) Q.moveTo([st.x0, 0]); }
    function refresh() {
      var x = st.x0, h = 0.001;
      out('f', F(f(x), 4)); out('t1', F(3 * st.a * x * x, 4)); out('t2', F(2 * st.b * x, 4)); out('t3', F(st.c, 4)); out('t4', '0');
      out('d', F(df(x), 4)); out('num', F((f(x + h) - f(x)) / h, 4));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [f], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [df], { strokeColor: C.green, strokeWidth: 2.5, dash: 2, highlight: false });
      Q = board.create('glider', [st.x0, 0, board.defaultAxes.x], { name: 'x₀', size: 5, color: C.orange, label: { offset: [6, -16] } });
      var P = board.create('point', [function () { return st.x0; }, function () { return f(st.x0); }], { name: '', size: 4, color: C.blue, fixed: true });
      var G = board.create('point', [function () { return st.x0; }, function () { return df(st.x0); }], { name: '', size: 4, color: C.green, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.blue, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('segment', [P, G], { strokeColor: C.green, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [[function () { return st.x0 - 1; }, function () { return f(st.x0) - df(st.x0); }], [function () { return st.x0 + 1; }, function () { return f(st.x0) + df(st.x0); }]], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
      Q.on('drag', function () { st.x0 = clamp(+Q.X().toFixed(2), -3, 3); sx.set(st.x0); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
