(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch15_bien_doi', function (ui, el) {
    var D = { a: 1, b: 2, h: 0, k: 0 }, st = { a: 1, b: 2, h: 0, k: 0 }, S = {};
    function mk(key, l, mn, mx, stp, dec) { S[key] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; B.build(draw); } }); }
    mk('a', 'a: giãn / lật (a < 0 lật qua Ox)', -4, 4, 0.5, 1); mk('b', 'b: cơ số', 0.25, 4, 0.25, 2); mk('h', 'h: tịnh tiến ngang', -5, 5, 0.5, 1); mk('k', 'k: tịnh tiến dọc (tiệm cận y = k)', -6, 6, 0.5, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (q) { st[q] = D[q]; S[q].set(D[q]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['fm', 'Hàm số'], ['asy', 'Tiệm cận ngang'], ['yi', 'Giao với trục Oy'], ['xi', 'Giao với trục Ox'], ['mono', 'Chiều biến thiên'], ['rng', 'Tập giá trị'], ['tab', 'Bảng x → y']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 10, 8, -10], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị y = a·b^(x−h) + k và tiệm cận ngang y = k' });
    function F(x) { return st.a * Math.pow(st.b, x - st.h) + st.k; }
    function refresh() {
      var a = st.a, b = st.b, h = st.h, k = st.k;
      out('fm', 'y = ' + f(a, 1) + '·' + f(b) + '^(x ' + (h >= 0 ? '− ' : '+ ') + f(Math.abs(h), 1) + ') ' + (k >= 0 ? '+ ' : '− ') + f(Math.abs(k), 1));
      out('asy', 'y = ' + f(k, 1)); out('yi', '(0; ' + f(F(0), 3) + ')');
      var q = -k / a; out('xi', a !== 0 && q > 0 && b !== 1 ? '(' + f(h + Math.log(q) / Math.log(b), 3) + '; 0)' : 'không có');
      out('mono', a === 0 || b === 1 ? 'hàm hằng' : ((a > 0) === (b > 1) ? 'đồng biến (tăng)' : 'nghịch biến (giảm)'));
      out('rng', a > 0 ? 'y > ' + f(k, 1) : a < 0 ? 'y < ' + f(k, 1) : 'y = ' + f(k, 1));
      out('tab', [-2, -1, 0, 1, 2].map(function (x) { return x + '→' + f(F(x), 2); }).join('; '));
    }
    function draw(board, C) {
      board.create('functiongraph', [F], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.k], [1, st.k]], { strokeColor: C.orange, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('point', [0, function () { return F(0); }], { name: '', size: 5, color: C.green, fixed: true });
      board.create('point', [function () { return st.h; }, function () { return st.a + st.k; }], { name: '', size: 5, color: C.red, fixed: true });
      board.create('text', [-7.5, 9, 'điểm đỏ: ứng với x = h (giá trị a + k)'], { color: C.muted, fixed: true });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
