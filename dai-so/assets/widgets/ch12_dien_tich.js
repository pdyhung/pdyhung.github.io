(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function mono(a, i, v) { v = v || 'x'; var m = Math.abs(a); return i === 0 ? String(m) : (m === 1 ? '' : String(m)) + v + (i > 1 ? sup(i) : ''); }
  function poly(c, v) { var s = ''; for (var i = c.length - 1; i >= 0; i--) { var a = c[i]; if (!a) continue; var b = mono(a, i, v); s += s ? (a < 0 ? ' − ' : ' + ') + b : (a < 0 ? '−' : '') + b; } return s || '0'; }
  function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function rect(board, x0, y0, x1, y1, col, label, C) {
    board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 1.5 }, fillColor: col, fillOpacity: 0.4, highlight: false, fixed: true });
    if (label) board.create('text', [(x0 + x1) / 2, (y0 + y1) / 2, label], { anchorX: 'middle', anchorY: 'middle', fixed: true, fontSize: 14, strokeColor: C.text });
  }

  GeoWidget.register('ch12_dien_tich', function (ui, el) {
    var st = { m: 2, a: 3, b: 2, x: 2 };
    var g = ui.group('Biểu thức m·x · (a·x + b)');
    var inp = {};
    [['m', 'm (hệ số của đơn thức)', 1, 6], ['a', 'a (hệ số của x)', 1, 5], ['b', 'b (hằng số)', 1, 6]].forEach(function (d) {
      inp[d[0]] = ui.number({ label: d[1], value: st[d[0]], min: d[2], max: d[3], step: 1, onChange: function (v) { st[d[0]] = Math.round(v); B.build(draw); } }, g);
    });
    var sx = ui.slider({ label: 'Độ dài x (đơn vị)', min: 1, max: 4, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m = 2; st.a = 3; st.b = 2; st.x = 2; sx.set(2); inp.m.value = 2; inp.a.value = 3; inp.b.value = 2; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['e', 'Biểu thức'], ['k', 'Khai triển'], ['d1', 'Ô 1 (m·a·x²)'], ['d2', 'Ô 2 (m·b·x)'], ['tot', 'Tổng hai ô'], ['big', 'Dài × rộng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 10, 12, -1], axis: false, grid: false, aria: 'Mô hình diện tích của tích đơn thức với nhị thức' });
    function refresh() {
      var m = st.m, a = st.a, b = st.b, x = st.x, H = m * x, W = a * x + b;
      out('e', m + 'x(' + a + 'x + ' + b + ')');
      out('k', (m * a) + 'x² + ' + (m * b) + 'x');
      out('d1', m * a + '·' + f(x) + '² = ' + f(m * a * x * x));
      out('d2', m * b + '·' + f(x) + ' = ' + f(m * b * x));
      out('tot', f(m * a * x * x + m * b * x));
      out('big', f(H) + ' × ' + f(W) + ' = ' + f(H * W));
    }
    function draw(board, C) {
      var H = st.m * st.x, W = st.a * st.x + st.b, ax = st.a * st.x, s = Math.max(W, H) * 1.15 + 1;
      board.setBoundingBox([-0.35 * s - 1, s, s * 1.2, -0.3 * s - 1.5], true);
      rect(board, 0, 0, ax, H, C.blue, st.m * st.a + 'x² = ' + f(st.m * st.a * st.x * st.x), C);
      rect(board, ax, 0, W, H, C.orange, st.m * st.b + 'x = ' + f(st.m * st.b * st.x), C);
      board.create('text', [ax / 2, -0.7, 'ax = ' + f(ax)], { anchorX: 'middle', fixed: true, fontSize: 13 });
      board.create('text', [(ax + W) / 2, -0.7, 'b = ' + st.b], { anchorX: 'middle', fixed: true, fontSize: 13 });
      board.create('text', [-0.2, H / 2, 'mx = ' + f(H)], { anchorX: 'right', anchorY: 'middle', fixed: true, fontSize: 13 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
