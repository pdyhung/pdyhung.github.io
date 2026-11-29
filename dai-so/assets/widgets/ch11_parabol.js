(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch11_parabol', function (ui, el) {
    var D = { a: 1, b: -4, c: 3 }, st = { a: 1, b: -4, c: 3 }, S = {};
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('a', 'a (hệ số của x²)', -4, 4, 0.25, 2); mk('b', 'b (hệ số của x)', -10, 10, 0.5, 1); mk('c', 'c (hằng số)', -10, 10, 0.5, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Hàm số'], ['dir', 'Hướng mở'], ['v', 'Đỉnh (x = −b/2a)'], ['ax', 'Trục đối xứng'], ['ext', 'Giá trị lớn nhất / nhỏ nhất'], ['yi', 'Giao với trục Oy'], ['xi', 'Giao với trục Ox'], ['dv', 'Dạng đỉnh'], ['tb', 'Bảng x → y quanh đỉnh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 12, 8, -12], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị parabol y = ax² + bx + c với đỉnh, trục đối xứng và giao điểm' });
    function F(x) { return st.a * x * x + st.b * x + st.c; }
    function sg(x, first) { return (x < 0 ? '−' : (first ? '' : '+')) + ' ' + f(Math.abs(x)); }
    function refresh() {
      var a = st.a, b = st.b, c = st.c;
      out('pt', 'y = ' + f(a) + 'x² ' + sg(b) + 'x ' + sg(c));
      if (Math.abs(a) < 1e-9) { ['dir', 'v', 'ax', 'ext', 'xi', 'dv', 'tb'].forEach(function (k) { out(k, 'a = 0: không phải hàm bậc hai'); }); out('yi', '(0; ' + f(c) + ')'); return; }
      var xv = -b / (2 * a), yv = F(xv), d = b * b - 4 * a * c;
      out('dir', a > 0 ? 'mở lên (a > 0)' : 'mở xuống (a < 0)');
      out('v', '(' + f(xv) + '; ' + f(yv) + ')'); out('ax', 'x = ' + f(xv));
      out('ext', (a > 0 ? 'nhỏ nhất = ' : 'lớn nhất = ') + f(yv) + ' tại x = ' + f(xv));
      out('yi', '(0; ' + f(c) + ')');
      out('xi', d < -1e-9 ? 'không có (Δ = ' + f(d) + ' < 0)' : Math.abs(d) < 1e-9 ? 'một điểm (' + f(xv) + '; 0), Δ = 0' : '(' + f((-b - Math.sqrt(d)) / (2 * a)) + '; 0) và (' + f((-b + Math.sqrt(d)) / (2 * a)) + '; 0), Δ = ' + f(d));
      out('dv', 'y = ' + f(a) + '(x ' + (xv > 0 ? '− ' : '+ ') + f(Math.abs(xv)) + ')² ' + sg(yv));
      out('tb', [-2, -1, 0, 1, 2].map(function (k) { return f(xv + k, 1) + '→' + f(F(xv + k)); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [F], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (Math.abs(st.a) > 1e-9) {
        var xv = -st.b / (2 * st.a), yv = F(xv), d = st.b * st.b - 4 * st.a * st.c;
        board.create('line', [[xv, 0], [xv, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [xv, yv], { name: '', size: 6, color: C.red, fixed: true });
        board.create('text', [xv + 0.3, yv + (st.a > 0 ? -1 : 0.8), 'Đỉnh (' + f(xv) + '; ' + f(yv) + ')'], { color: C.text, fixed: true });
        if (d >= 0) [(-st.b - Math.sqrt(d)) / (2 * st.a), (-st.b + Math.sqrt(d)) / (2 * st.a)].forEach(function (x) { board.create('point', [x, 0], { name: '', size: 4, color: C.green, fixed: true }); });
      }
      board.create('point', [0, st.c], { name: '', size: 4, color: C.orange, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
