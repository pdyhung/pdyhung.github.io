(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function term(c, v, first) { if (Math.abs(c) < 1e-12) return ''; var s = c < 0 ? '−' : (first ? '' : '+'); var a = Math.abs(c); return (first ? s : ' ' + s + ' ') + (Math.abs(a - 1) < 1e-12 ? '' : f(a)) + v; }
  function eq(a, b, c) { var s = term(a, 'x', true) + term(b, 'y', !a); if (!s) s = '0'; return s + ' = ' + f(c); }

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  GeoWidget.register('ch05_cong_dai_so', function (ui, el) {
    var D = { a1: 2, b1: 3, c1: 7, a2: 3, b2: -2, c2: 4 };
    var st = { a1: D.a1, b1: D.b1, c1: D.c1, a2: D.a2, b2: D.b2, c2: D.c2, v: 'x' };
    var S = {};
    function mk(key, label, mn, mx) { S[key] = ui.slider({ label: label, min: mn, max: mx, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; B.build(draw); } }); }
    mk('a1', 'a₁ (hệ số x, pt 1)', -9, 9); mk('b1', 'b₁ (hệ số y, pt 1)', -9, 9); mk('c1', 'c₁', -30, 30);
    mk('a2', 'a₂ (hệ số x, pt 2)', -9, 9); mk('b2', 'b₂ (hệ số y, pt 2)', -9, 9); mk('c2', 'c₂', -30, 30);
    ui.select({ label: 'Ẩn cần khử trước', value: 'x', options: [['x', 'Khử x'], ['y', 'Khử y']], onChange: function (v) { st.v = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['h', 'Hệ'], ['m', 'Nhân để hệ số bằng nhau'], ['t', 'Hai phương trình mới'], ['d', 'Trừ vế với vế'], ['o', 'Ẩn còn lại'], ['n', 'Ẩn kia'], ['ck', 'Thử lại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Hai đường thẳng của hệ' });
    function refresh() {
      var a1 = st.a1, b1 = st.b1, c1 = st.c1, a2 = st.a2, b2 = st.b2, c2 = st.c2, X = st.v === 'x';
      var u1 = X ? a1 : b1, u2 = X ? a2 : b2;      // hệ số của ẩn cần khử
      var g = gcd(u1, u2) || 1, k1 = u2 / g, k2 = u1 / g;
      if (u1 === 0 && u2 === 0) { k1 = 1; k2 = 1; }
      out('h', '(1) ' + eq(a1, b1, c1) + ' ;  (2) ' + eq(a2, b2, c2));
      out('m', '(1) × ' + f(k1) + ' ;  (2) × ' + f(k2));
      out('t', '(1\') ' + eq(a1 * k1, b1 * k1, c1 * k1) + ' ;  (2\') ' + eq(a2 * k2, b2 * k2, c2 * k2));
      var A = a1 * k1 - a2 * k2, Bc = b1 * k1 - b2 * k2, Cc = c1 * k1 - c2 * k2, rest = X ? Bc : A, nm = X ? 'y' : 'x';
      out('d', '(1\') − (2\'): ' + (X ? '(' + f(Bc) + ')y' : '(' + f(A) + ')x') + ' = ' + f(Cc));
      if (Math.abs(rest) < 1e-12) { out('o', Math.abs(Cc) < 1e-12 ? '0 = 0: vô số nghiệm' : '0 = ' + f(Cc) + ': vô nghiệm'); out('n', '–'); out('ck', '–'); }
      else {
        var v1 = Cc / rest, other, D2 = a1 * b2 - a2 * b1;
        out('o', nm + ' = ' + f(v1));
        var sx, sy;
        if (X) { sy = v1; sx = Math.abs(a1) > 0 ? (c1 - b1 * sy) / a1 : (Math.abs(a2) > 0 ? (c2 - b2 * sy) / a2 : NaN); }
        else { sx = v1; sy = Math.abs(b1) > 0 ? (c1 - a1 * sx) / b1 : (Math.abs(b2) > 0 ? (c2 - a2 * sx) / b2 : NaN); }
        if (isNaN(sx) || isNaN(sy)) { out('n', 'ẩn còn lại tùy ý'); out('ck', '–'); }
        else { out('n', (X ? 'x = ' : 'y = ') + f(X ? sx : sy)); var ok = Math.abs(a1 * sx + b1 * sy - c1) < 1e-9 && Math.abs(a2 * sx + b2 * sy - c2) < 1e-9; out('ck', '(' + f(sx) + '; ' + f(sy) + ')' + (ok ? '  ✔ thỏa cả hai' : '  ✘')); }
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      if (Math.abs(st.a1) + Math.abs(st.b1) > 0) board.create('line', [-st.c1, st.a1, st.b1], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      if (Math.abs(st.a2) + Math.abs(st.b2) > 0) board.create('line', [-st.c2, st.a2, st.b2], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      var D2 = st.a1 * st.b2 - st.a2 * st.b1;
      if (Math.abs(D2) > 1e-12) { var x = (st.c1 * st.b2 - st.c2 * st.b1) / D2, y = (st.a1 * st.c2 - st.a2 * st.c1) / D2; board.create('point', [x, y], { name: '', size: 5, color: C.green, fixed: true }); board.create('text', [x + 0.4, y + 0.6, '(' + f(x) + '; ' + f(y) + ')'], { color: C.text, fixed: true }); }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
