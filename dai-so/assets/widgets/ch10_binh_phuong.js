(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var sg = function (v, d) { return (v < 0 ? ' − ' : ' + ') + f(Math.abs(v), d); };
  function poly(a, b, c) {
    var s = (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x²';
    if (b !== 0) s += (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : f(Math.abs(b))) + 'x';
    if (c !== 0) s += sg(c);
    return s;
  }

  GeoWidget.register('ch10_binh_phuong', function (ui, el) {
    var st = { b: 6, c: 16, x: 2 };
    var sb = ui.slider({ label: 'Hệ số b (phương trình x² + bx = c)', min: 0, max: 8, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var sc = ui.slider({ label: 'Vế phải c', min: 0, max: 40, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Cạnh x của hình vuông nhỏ', min: 0, max: 8, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.b = 6; st.c = 16; st.x = 2; sb.set(6); sc.set(16); sx.set(2); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['s1', 'Hình vuông x × x'], ['s2', 'Hai dải, mỗi dải (b/2) × x'], ['s3', 'Ô góc cần bù (b/2)²'], ['big', 'Hình vuông lớn (x + b/2)²'], ['tong', 'x² + bx tại x đang chọn'], ['nghiem', 'Nghiệm dương của x² + bx = c'], ['viet', 'Biến đổi']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 12.5, 12.5, -0.5], axis: false, grid: true, keepAspect: true, aria: 'Hình vuông cạnh x cùng hai dải chữ nhật và ô góc để hoàn thành bình phương' });
    function xs() { return -st.b / 2 + Math.sqrt(st.c + st.b * st.b / 4); }
    function refresh() {
      var h = st.b / 2, x = st.x;
      out('s1', f(x) + '² = ' + f(x * x));
      out('s2', f(h) + ' × ' + f(x) + ' = ' + f(h * x) + ' (hai dải: ' + f(2 * h * x) + ')');
      out('s3', f(h) + '² = ' + f(h * h));
      out('big', '(' + f(x + h) + ')² = ' + f((x + h) * (x + h)));
      out('tong', f(x * x + st.b * x) + (Math.abs(x * x + st.b * x - st.c) < 1e-9 ? ' = c: đúng nghiệm' : ' (c = ' + st.c + ')'));
      out('nghiem', 'x = ' + f(xs(), 3));
      out('viet', 'x² + ' + st.b + 'x + ' + f(h * h) + ' = ' + st.c + ' + ' + f(h * h) + ' → (x + ' + f(h) + ')² = ' + f(st.c + h * h));
    }
    function draw(board, C) {
      var x = st.x, h = st.b / 2;
      function rect(x0, y0, w, hh, fill, txt) {
        if (w <= 0 || hh <= 0) return;
        board.create('polygon', [[x0, y0], [x0 + w, y0], [x0 + w, y0 + hh], [x0, y0 + hh]], { fillColor: fill, fillOpacity: 0.55, borders: { strokeColor: C.text, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('text', [x0 + w / 2 - 0.9, y0 + hh / 2 - 0.3, txt], { color: C.text, fixed: true, fontSize: 12 });
      }
      rect(0, 0, x, x, C.fillBlue, 'x² = ' + f(x * x));
      rect(x, 0, h, x, C.fillOrange, f(h * x));
      rect(0, x, x, h, C.fillOrange, f(h * x));
      rect(x, x, h, h, C.fillGreen, f(h * h));
      var S = Math.sqrt(st.c + h * h);
      board.create('polygon', [[0, 0], [S, 0], [S, S], [0, S]], { fillColor: 'none', fillOpacity: 0, borders: { strokeColor: C.purple, strokeWidth: 2, dash: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('text', [0.2, S + 0.6, 'Hình vuông cạnh x* + b/2 = ' + f(S, 2) + ' (diện tích c + (b/2)²)'], { color: C.purple, fixed: true, fontSize: 12 });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
