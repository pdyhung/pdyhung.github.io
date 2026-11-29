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

  GeoWidget.register('ch12_nhi_thuc', function (ui, el) {
    var st = { a: 3, b: 2, x: 4 };
    var g = ui.group('Tích (x + a)(x + b)');
    var ia = ui.number({ label: 'a', value: st.a, min: -6, max: 6, step: 1, onChange: function (v) { st.a = Math.round(v); B.build(draw); } }, g);
    var ib = ui.number({ label: 'b', value: st.b, min: -6, max: 6, step: 1, onChange: function (v) { st.b = Math.round(v); B.build(draw); } }, g);
    var sx = ui.slider({ label: 'Độ dài x', min: 1, max: 8, step: 0.5, value: st.x, decimals: 1, onInput: function (v) { st.x = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 3; st.b = 2; st.x = 4; sx.set(4); ia.value = 3; ib.value = 2; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['e', 'Tích'], ['k', 'Khai triển'], ['c', 'Bốn ô (có dấu)'], ['t', 'Tổng bốn ô'], ['v', '(x + a)(x + b)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 16, 16, -1], axis: false, grid: false, aria: 'Mô hình diện tích của tích hai nhị thức' });
    function refresh() {
      var a = st.a, b = st.b, x = st.x, s = a + b, p = a * b;
      var mid = s === 0 ? '' : (s < 0 ? ' − ' : ' + ') + (Math.abs(s) === 1 ? '' : Math.abs(s)) + 'x';
      out('e', '(x ' + (a < 0 ? '−' : '+') + ' ' + Math.abs(a) + ')(x ' + (b < 0 ? '−' : '+') + ' ' + Math.abs(b) + ')');
      out('k', 'x²' + mid + (p === 0 ? '' : (p < 0 ? ' − ' : ' + ') + Math.abs(p)));
      out('c', f(x * x) + ' ; ' + f(a * x) + ' ; ' + f(b * x) + ' ; ' + f(p));
      out('t', f(x * x + a * x + b * x + p));
      out('v', f((x + a) * (x + b)));
    }
    function draw(board, C) {
      var x = st.x, A = Math.abs(st.a), Bb = Math.abs(st.b), W = x + A, H = x + Bb, s = Math.max(W, H) + 3;
      board.setBoundingBox([-0.3 * s - 1, s, s * 1.15, -0.3 * s - 1.5], true);
      var ca = st.a < 0 ? C.red : C.orange, cb = st.b < 0 ? C.red : C.green, cp = (st.a * st.b < 0) ? C.red : C.purple;
      rect(board, 0, 0, x, x, C.blue, 'x²', C);
      rect(board, x, 0, W, x, ca, st.a + 'x', C);
      rect(board, 0, x, x, H, cb, st.b + 'x', C);
      rect(board, x, x, W, H, cp, String(st.a * st.b), C);
      board.create('text', [x / 2, -0.8, 'x'], { anchorX: 'middle', fixed: true });
      board.create('text', [x + A / 2, -0.8, 'a = ' + st.a], { anchorX: 'middle', fixed: true });
      board.create('text', [-0.4, x / 2, 'x'], { anchorX: 'right', anchorY: 'middle', fixed: true });
      board.create('text', [-0.4, x + Bb / 2, 'b = ' + st.b], { anchorX: 'right', anchorY: 'middle', fixed: true });
      board.create('text', [0, s - 0.5, 'ô đỏ: giá trị âm (hình vẽ dùng độ dài |a|, |b|)'], { fixed: true, fontSize: 12, strokeColor: C.muted });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
