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

  GeoWidget.register('ch12_hang_dang_thuc', function (ui, el) {
    var st = { mode: 'sum', a: 4, b: 2 };
    var MODES = { sum: '(a + b)² = a² + 2ab + b²', dif: '(a − b)² = a² − 2ab + b²', dsq: 'a² − b² = (a − b)(a + b)' };
    ui.select({ label: 'Hằng đẳng thức', value: st.mode, options: Object.keys(MODES).map(function (k) { return [k, MODES[k]]; }), onChange: function (v) { st.mode = v; fix(); B.build(draw); } });
    var sa = ui.slider({ label: 'Độ dài a', min: 1, max: 8, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; fix(); B.build(draw); } });
    var sb = ui.slider({ label: 'Độ dài b', min: 0.5, max: 8, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; fix(); B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.mode = 'sum'; st.a = 4; st.b = 2; sa.set(4); sb.set(2); el.querySelector('select').value = 'sum'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['l', 'Vế trái'], ['r', 'Vế phải (các phần)'], ['eq', 'So sánh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 18, 22, -2], axis: false, grid: false, aria: 'Mô hình diện tích của các hằng đẳng thức' });
    function fix() { if (st.mode !== 'sum' && st.b > st.a) { st.b = st.a; sb.set(st.b); } }
    function refresh() {
      var a = st.a, b = st.b, l, r, parts;
      if (st.mode === 'sum') { l = (a + b) * (a + b); parts = [a * a, 2 * a * b, b * b]; r = parts[0] + parts[1] + parts[2]; out('l', '(' + f(a) + ' + ' + f(b) + ')² = ' + f(l)); out('r', 'a² + 2ab + b² = ' + f(parts[0]) + ' + ' + f(parts[1]) + ' + ' + f(parts[2]) + ' = ' + f(r)); }
      else if (st.mode === 'dif') { l = (a - b) * (a - b); parts = [a * a, -2 * a * b, b * b]; r = parts[0] + parts[1] + parts[2]; out('l', '(' + f(a) + ' − ' + f(b) + ')² = ' + f(l)); out('r', 'a² − 2ab + b² = ' + f(parts[0]) + ' − ' + f(-parts[1]) + ' + ' + f(parts[2]) + ' = ' + f(r)); }
      else { l = a * a - b * b; r = (a - b) * (a + b); out('l', f(a) + '² − ' + f(b) + '² = ' + f(l)); out('r', '(a − b)(a + b) = ' + f(a - b) + ' × ' + f(a + b) + ' = ' + f(r)); }
      out('eq', Math.abs(l - r) < 1e-9 ? 'Hai vế bằng nhau ✔' : 'Hai vế khác nhau');
    }
    function draw(board, C) {
      var a = st.a, b = st.b;
      if (st.mode === 'sum') {
        var s = a + b; board.setBoundingBox([-1.5, s + 2, s * 1.9 + 2, -0.3 * s - 2.5], true);
        rect(board, 0, 0, a, a, C.blue, 'a²', C); rect(board, a, 0, s, a, C.orange, 'ab', C);
        rect(board, 0, a, a, s, C.orange, 'ab', C); rect(board, a, a, s, s, C.green, 'b²', C);
        board.create('text', [s / 2, -0.9, 'a + b = ' + f(s)], { anchorX: 'middle', fixed: true });
      } else if (st.mode === 'dif') {
        var d = a - b; board.setBoundingBox([-1.5, a + 2, a * 1.9 + 2, -0.3 * a - 2.5], true);
        rect(board, 0, 0, d, d, C.blue, '(a−b)²', C); rect(board, d, 0, a, d, C.orange, 'b(a−b)', C);
        rect(board, 0, d, d, a, C.orange, 'b(a−b)', C); rect(board, d, d, a, a, C.green, 'b²', C);
        board.create('text', [a / 2, -0.9, 'cạnh a = ' + f(a) + ', phần xanh dương cạnh a − b = ' + f(d)], { anchorX: 'middle', fixed: true, fontSize: 12 });
      } else {
        var w = a - b, ox = a + 1.5; board.setBoundingBox([-1.5, a + 2, ox + a + b + 1.5, -0.3 * a - 2.5], true);
        rect(board, 0, 0, w, a, C.blue, 'A', C); rect(board, w, 0, a, w, C.orange, 'B', C);
        rect(board, ox, 0, ox + a, w, C.blue, 'A', C); rect(board, ox + a, 0, ox + a + b, w, C.orange, 'B', C);
        board.create('text', [ox + (a + b) / 2, w + 0.5, 'dài a + b = ' + f(a + b) + ', rộng a − b = ' + f(w)], { anchorX: 'middle', fixed: true, fontSize: 12 });
        board.create('text', [a / 2, a + 0.6, 'hình vuông a×a bỏ góc b×b'], { anchorX: 'middle', fixed: true, fontSize: 12 });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
