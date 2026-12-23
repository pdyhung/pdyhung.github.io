/* ch01_cong_tru.js — Cộng, trừ hai vectơ và nhân một vectơ với một số. Kéo ngọn a, b hoặc gõ số. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  function pair(v) { return '(' + f(v[0]) + '; ' + f(v[1]) + ')'; }
  var T = function (v) { return LA.texV(v, 2); };

  GeoWidget.register('ch01_cong_tru', function (ui, el) {
    var st = { a: [4, 1], b: [1, 3], c: 2, mode: el.getAttribute('data-mode') || 'sum' };
    var mode = ui.select({ label: 'Phép toán', value: st.mode, options: [['sum', 'Cộng: a + b'], ['diff', 'Trừ: a − b'], ['scale', 'Nhân với một số: c·a']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var ga = ui.group('Vectơ a (xanh dương)'), gb = ui.group('Vectơ b (cam)'), inp = [];
    function num(key, i, parent) {
      inp.push([key, i, ui.number({ label: 'Thành phần ' + (i + 1), value: st[key][i], min: -8, max: 8, step: 0.1, onChange: function (v) { st[key][i] = v; B.build(draw); } }, parent)]);
    }
    num('a', 0, ga); num('a', 1, ga); num('b', 0, gb); num('b', 1, gb);
    var sc = ui.slider({ label: 'Số c', min: -3, max: 3, step: 0.1, value: st.c, decimals: 1, onInput: function (v) { st.c = v; if (B) B.board.update(); refresh(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st.a = [4, 1]; st.b = [1, 3]; st.c = 2; sc.set(2); B.resetView(); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['a', 'Vectơ a'], ['b', 'Vectơ b'], ['k', 'Kết quả (xanh lá)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6.5, 8, -5.5], axis: true, grid: true, aria: 'Hai vectơ a, b và vectơ kết quả' });
    var P = LA.panel(ui);

    function result() {
      var a = st.a, b = st.b;
      return st.mode === 'sum' ? [a[0] + b[0], a[1] + b[1]] : st.mode === 'diff' ? [a[0] - b[0], a[1] - b[1]] : [st.c * a[0], st.c * a[1]];
    }
    function refresh() {
      inp.forEach(function (q) { if (document.activeElement !== q[2]) { q[2].value = st[q[0]][q[1]]; q[2].classList.remove('invalid'); } });
      gb.style.display = st.mode === 'scale' ? 'none' : '';
      sc.input.closest('.ctl').style.display = st.mode === 'scale' ? '' : 'none';
      var k = result();
      out('a', pair(st.a)); out('b', st.mode === 'scale' ? '—' : pair(st.b)); out('k', pair(k));
      if (st.mode === 'sum') P('$$\\vec a + \\vec b = ' + T(st.a) + ' + ' + T(st.b) + ' = ' + T(k) + '$$');
      else if (st.mode === 'diff') P('$$\\vec a - \\vec b = ' + T(st.a) + ' - ' + T(st.b) + ' = ' + T(k) + '$$');
      else P('$$c\\vec a = ' + (st.c < 0 ? '(' + LA.texN(st.c, 1) + ')' : LA.texN(st.c, 1)) + T(st.a) + ' = ' + T(k) + '$$');
    }
    function draw(board, C) {
      function hid(fn) { return board.create('point', [function () { return fn()[0]; }, function () { return fn()[1]; }], { visible: false, withLabel: false }); }
      function lbl(fn, s, color, dx, dy) { board.create('text', [function () { return fn()[0] + dx; }, function () { return fn()[1] + dy; }, s], { color: color, fixed: true, anchorX: 'middle' }); }
      function drag(key, color) {
        var p = board.create('point', st[key].slice(), { name: '', size: 5, color: color, withLabel: false });
        p.on('drag', function () { st[key] = [r1(p.X()), r1(p.Y())]; p.setPosition(JXG.COORDS_BY_USER, st[key]); board.update(); refresh(); });
        return p;
      }
      function mid(u) { return function () { return [0.62 * u()[0], 0.62 * u()[1]]; }; }
      var O = hid(function () { return [0, 0]; }), fa = function () { return st.a; }, fb = function () { return st.b; };
      if (st.mode === 'scale') {
        var line = board.create('line', [O, hid(function () { return st.a[0] || st.a[1] ? st.a : [1e-6, 0]; })], { strokeColor: C.muted, strokeWidth: 1, dash: 2, fixed: true, highlight: false });
        line.setAttribute({ visible: !!(st.a[0] || st.a[1]) });
        LA.arrow(board, O, hid(result), C.green, { strokeWidth: 7, strokeOpacity: 0.55 });
        LA.arrow(board, O, drag('a', C.blue), C.blue);
        lbl(fa, 'a', C.blue, -0.3, 0.45); lbl(result, 'c·a', C.green, 0.5, -0.45);
      } else {
        var A = drag('a', C.blue), Q = drag('b', C.orange), R = hid(result);
        LA.arrow(board, O, A, C.blue); LA.arrow(board, O, Q, C.orange);
        lbl(mid(fa), 'a', C.blue, 0.2, -0.38); lbl(mid(fb), 'b', C.orange, -0.38, 0.2);
        LA.arrow(board, O, R, C.green, { strokeWidth: 4 });
        if (st.mode === 'sum') {
          board.create('polygon', [O, A, R, Q], { fillColor: C.fillGreen, borders: { visible: false }, vertices: { visible: false }, highlight: false, fixed: true, withLabel: false });
          LA.arrow(board, A, R, C.orange, { dash: 2, strokeWidth: 2 }); LA.arrow(board, Q, R, C.blue, { dash: 2, strokeWidth: 2 });
          lbl(result, 'a + b', C.green, 0.3, 0.45);
        } else {
          LA.arrow(board, Q, A, C.green, { dash: 2 });
          lbl(result, 'a − b', C.green, 0.3, st.a[1] < st.b[1] ? -0.5 : 0.5);
        }
      }
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
