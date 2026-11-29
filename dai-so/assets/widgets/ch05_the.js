(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function term(c, v, first) { if (Math.abs(c) < 1e-12) return ''; var s = c < 0 ? '−' : (first ? '' : '+'); var a = Math.abs(c); return (first ? s : ' ' + s + ' ') + (Math.abs(a - 1) < 1e-12 ? '' : f(a)) + v; }
  function eq(a, b, c) { var s = term(a, 'x', true) + term(b, 'y', !a); if (!s) s = '0'; return s + ' = ' + f(c); }

  GeoWidget.register('ch05_the', function (ui, el) {
    var D = { p: 2, q: -5, a: -3, b: -4, c: -2 };
    var st = { p: D.p, q: D.q, a: D.a, b: D.b, c: D.c };
    var S = {};
    function mk(key, label, mn, mx, stp, dec) { S[key] = ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; B.build(draw); } }); }
    mk('p', 'p (hệ số góc trong y = px + q)', -4, 4, 0.5, 1); mk('q', 'q', -8, 8, 1, 0);
    mk('a', 'a (trong ax + by = c)', -6, 6, 1, 0); mk('b', 'b', -6, 6, 1, 0); mk('c', 'c', -20, 20, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['h', 'Hệ'], ['s1', 'Bước 1: thế y = px + q'], ['s2', 'Bước 2: gom hạng tử'], ['x', 'Bước 3: x'], ['y', 'Bước 4: y = px + q'], ['ck', 'Thử lại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 10, -10], axis: true, grid: true, aria: 'Hệ phương trình giải bằng phép thế' });
    function refresh() {
      var p = st.p, q = st.q, a = st.a, b = st.b, c = st.c, k = a + b * p, rhs = c - b * q;
      var sg = function (v) { return v < 0 ? '− ' + f(-v) : '+ ' + f(v); };
      out('h', 'y = ' + f(p) + 'x ' + sg(q) + ' ;  ' + eq(a, b, c));
      out('s1', f(a) + 'x + (' + f(b) + ')(' + f(p) + 'x ' + sg(q) + ') = ' + f(c));
      out('s2', '(' + f(k) + ')x = ' + f(rhs));
      if (Math.abs(k) < 1e-12) { out('x', Math.abs(rhs) < 1e-12 ? '0x = 0: vô số nghiệm' : '0x = ' + f(rhs) + ': vô nghiệm'); out('y', '–'); out('ck', '–'); }
      else { var x = rhs / k, y = p * x + q; out('x', 'x = ' + f(x)); out('y', 'y = ' + f(y)); out('ck', f(a * x + b * y) + ' = ' + f(c) + (Math.abs(a * x + b * y - c) < 1e-9 ? '  ✔' : '  ✘')); }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('line', [-st.q, st.p, -1], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      if (Math.abs(st.a) + Math.abs(st.b) > 0) board.create('line', [-st.c, st.a, st.b], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      var k = st.a + st.b * st.p;
      if (Math.abs(k) > 1e-12) { var x = (st.c - st.b * st.q) / k, y = st.p * x + st.q; board.create('point', [x, y], { name: '', size: 5, color: C.green, fixed: true }); board.create('text', [x + 0.4, y + 0.6, '(' + f(x) + '; ' + f(y) + ')'], { color: C.text, fixed: true }); }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
