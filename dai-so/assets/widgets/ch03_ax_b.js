(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q); p /= g; q /= g; return q === 1 ? f(p) : f(p) + '/' + f(q); }
  GeoWidget.register('ch03_ax_b', function (ui, el) {
    var D = { mode: 'ab', a: 2, b: -1, x: 2 };
    var st = { mode: D.mode, a: D.a, b: D.b, x: D.x };
    var sel = ui.select({ label: 'Loại đường thẳng', value: st.mode, options: [['ab', 'y = ax + b (đường xiên)'], ['ngang', 'y = k (nằm ngang)'], ['dung', 'x = h (thẳng đứng)']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var sa = ui.slider({ label: 'a (hệ số góc)', min: -5, max: 5, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; B.build(draw); } });
    var sb = ui.slider({ label: 'b (tung độ gốc; k hoặc h ở hai loại sau)', min: -8, max: 8, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Giá trị x để tính y', min: -5, max: 5, step: 1, value: st.x, decimals: 0, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.mode = D.mode; st.a = D.a; st.b = D.b; st.x = D.x; sa.set(D.a); sb.set(D.b); sx.set(D.x); var s = el.querySelector('select'); if (s) s.value = D.mode; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['m', 'Hệ số góc'], ['oy', 'Giao với trục Oy'], ['ox', 'Giao với trục Ox'], ['y', 'Giá trị tại x đã chọn'], ['tab', 'Bảng giá trị (x → y)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Đồ thị đường thẳng' });
    function sg(v, s) { return v === 0 ? '' : (v > 0 ? ' + ' : ' − ') + f(Math.abs(v)); }
    function refresh() {
      var a = st.a, b = st.b, x = st.x;
      if (st.mode === 'ab') {
        out('pt', 'y = ' + (a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '−x' : f(a) + 'x') + (a === 0 ? f(b) : sg(b)));
        out('m', f(a) + (a > 0 ? ' (hàm đồng biến)' : a < 0 ? ' (hàm nghịch biến)' : ' (hàm hằng)'));
        out('oy', '(0; ' + f(b) + ')');
        out('ox', a === 0 ? (b === 0 ? 'trùng trục Ox' : 'không có') : '(' + f(-b / a) + '; 0)');
        out('y', 'y = ' + f(a * x + b));
        out('tab', [-2, -1, 0, 1, 2].map(function (t) { return t + '→' + f(a * t + b); }).join('  '));
      } else if (st.mode === 'ngang') {
        out('pt', 'y = ' + f(b)); out('m', '0 (đường nằm ngang)'); out('oy', '(0; ' + f(b) + ')');
        out('ox', b === 0 ? 'trùng trục Ox' : 'không có'); out('y', 'y = ' + f(b) + ' với mọi x');
        out('tab', [-2, -1, 0, 1, 2].map(function (t) { return t + '→' + f(b); }).join('  '));
      } else {
        out('pt', 'x = ' + f(b)); out('m', 'không xác định (đường thẳng đứng)'); out('oy', b === 0 ? 'trùng trục Oy' : 'không có');
        out('ox', '(' + f(b) + '; 0)'); out('y', 'không phải hàm số của x'); out('tab', 'x luôn bằng ' + f(b) + ', y tùy ý');
      }
    }
    function draw(board, C) {
      var a = st.a, b = st.b, x = st.x;
      if (st.mode === 'ab') {
        board.create('functiongraph', [function (t) { return a * t + b; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('point', [0, b], { name: '', size: 5, color: C.purple, fixed: true });
        board.create('text', [0.3, b + 0.5, '(0; ' + f(b) + ')'], { color: C.purple, fixed: true });
        if (a) board.create('point', [-b / a, 0], { name: '', size: 4, color: C.green, fixed: true });
        board.create('polygon', [[0, b], [1, b], [1, b + a]], { fillColor: C.fillOrange, fillOpacity: 0.5, borders: { strokeColor: C.orange, strokeWidth: 2 }, vertices: { visible: false }, highlight: false });
        board.create('text', [0.2, b - 0.8, 'chạy 1'], { color: C.orange, fixed: true });
        board.create('text', [1.2, b + a / 2, 'lên ' + f(a)], { color: C.orange, fixed: true });
        board.create('point', [x, a * x + b], { name: '', size: 5, color: C.red, fixed: true });
        board.create('text', [x + 0.3, a * x + b + 0.5, '(' + x + '; ' + f(a * x + b) + ')'], { color: C.red, fixed: true });
      } else if (st.mode === 'ngang') {
        board.create('line', [[0, b], [1, b]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('point', [0, b], { name: '', size: 5, color: C.purple, fixed: true });
        board.create('text', [0.3, b + 0.5, 'y = ' + f(b)], { color: C.purple, fixed: true });
      } else {
        board.create('line', [[b, 0], [b, 1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('point', [b, 0], { name: '', size: 5, color: C.green, fixed: true });
        board.create('text', [b + 0.3, 0.6, 'x = ' + f(b)], { color: C.green, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
