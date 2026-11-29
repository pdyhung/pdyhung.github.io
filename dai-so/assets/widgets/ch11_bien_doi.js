(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var sg = function (x) { return (x < 0 ? '− ' : '+ ') + f(Math.abs(x)); };
  GeoWidget.register('ch11_bien_doi', function (ui, el) {
    var D = { a: 1, h: 2, k: -3 }, st = { a: 1, h: 2, k: -3 }, S = {};
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('a', 'a (co giãn, phản xạ)', -4, 4, 0.25, 2); mk('h', 'h (tịnh tiến ngang)', -6, 6, 0.5, 1); mk('k', 'k (tịnh tiến dọc)', -8, 8, 0.5, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Hàm số (dạng đỉnh)'], ['v', 'Đỉnh'], ['sh', 'Tịnh tiến so với y = x²'], ['sc', 'Co giãn / phản xạ'], ['ax', 'Trục đối xứng'], ['std', 'Dạng chuẩn'], ['pt1', 'Điểm (1; 1) của y = x² biến thành']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 10, 8, -10], axis: true, grid: true, keepAspect: false, aria: 'Parabol y = a(x − h)² + k so với y = x²' });
    function F(x) { return st.a * (x - st.h) * (x - st.h) + st.k; }
    function refresh() {
      var a = st.a, h = st.h, k = st.k;
      out('pt', 'y = ' + f(a) + '(x ' + (h > 0 ? '− ' : '+ ') + f(Math.abs(h)) + ')² ' + sg(k));
      out('v', '(' + f(h) + '; ' + f(k) + ')');
      out('sh', (h >= 0 ? 'sang phải ' : 'sang trái ') + f(Math.abs(h)) + ', ' + (k >= 0 ? 'lên ' : 'xuống ') + f(Math.abs(k)));
      if (Math.abs(a) < 1e-9) { out('sc', 'a = 0: suy biến thành đường thẳng'); out('std', 'y = ' + f(k)); out('pt1', '–'); }
      else {
        out('sc', (a < 0 ? 'lật qua trục hoành; ' : '') + (Math.abs(a) > 1 ? 'hẹp hơn (|a| > 1)' : Math.abs(a) < 1 ? 'rộng hơn (|a| < 1)' : 'cùng độ rộng (|a| = 1)'));
        out('std', 'y = ' + f(a) + 'x² ' + sg(-2 * a * h) + 'x ' + sg(a * h * h + k));
        out('pt1', '(' + f(1 + h) + '; ' + f(a + k) + ')');
      }
      out('ax', 'x = ' + f(h));
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return x * x; }], { strokeColor: C.muted, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [F], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('point', [0, 0], { name: '', size: 4, color: C.muted, fixed: true });
      board.create('line', [[st.h, 0], [st.h, 1]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [st.h, st.k], { name: '', size: 6, color: C.red, fixed: true });
      board.create('text', [st.h + 0.3, st.k + (st.a >= 0 ? -1 : 0.8), 'Đỉnh (' + f(st.h) + '; ' + f(st.k) + ')'], { color: C.text, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
