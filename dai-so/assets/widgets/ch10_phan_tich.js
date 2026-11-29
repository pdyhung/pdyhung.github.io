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

  GeoWidget.register('ch10_phan_tich', function (ui, el) {
    var st = { p: 2, q: 1, r: 1, s: -3 };
    function mk(key, label, min, max) { return ui.slider({ label: label, min: min, max: max, step: 1, value: st[key], decimals: 0, onInput: function (v) { if (key === 'p' || key === 'r') { if (v === 0) { v = 1; } } st[key] = v; B.build(draw); } }); }
    var sp = mk('p', 'p (hệ số của x ở nhân tử 1)', -4, 4), sq = mk('q', 'q (hằng số ở nhân tử 1)', -8, 8), sr = mk('r', 'r (hệ số của x ở nhân tử 2)', -4, 4), ss = mk('s', 's (hằng số ở nhân tử 2)', -8, 8);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.p = 2; st.q = 1; st.r = 1; st.s = -3; sp.set(2); sq.set(1); sr.set(1); ss.set(-3); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['tich', 'Dạng tích'], ['kt', 'Dạng khai triển'], ['abc', 'Hệ số a, b, c'], ['ac', 'Tích a·c'], ['hai', 'Hai số ps và qr'], ['no', 'Nghiệm (cho mỗi nhân tử bằng 0)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 14, 9, -14], axis: true, grid: true, keepAspect: false, aria: 'Parabol y = (px + q)(rx + s) và các giao điểm với trục hoành' });
    function lin(p, q) { return '(' + (p === 1 ? '' : p === -1 ? '−' : p) + 'x' + (q === 0 ? '' : (q < 0 ? ' − ' : ' + ') + Math.abs(q)) + ')'; }
    function coef() { return { a: st.p * st.r, b: st.p * st.s + st.q * st.r, c: st.q * st.s }; }
    function refresh() {
      var k = coef(), x1 = -st.q / st.p, x2 = -st.s / st.r;
      out('tich', lin(st.p, st.q) + lin(st.r, st.s));
      out('kt', poly(k.a, k.b, k.c) + ' = 0 (vế trái)');
      out('abc', 'a = ' + k.a + ', b = ' + k.b + ', c = ' + k.c);
      out('ac', k.a + ' · ' + (k.c < 0 ? '(' + k.c + ')' : k.c) + ' = ' + k.a * k.c);
      out('hai', st.p * st.s + ' và ' + st.q * st.r + ' (tích ' + (st.p * st.s) * (st.q * st.r) + ', tổng ' + k.b + ')');
      out('no', 'x = ' + f(x1) + (x1 === x2 ? ' (nghiệm kép)' : ' hoặc x = ' + f(x2)));
    }
    function draw(board, C) {
      var k = coef();
      board.create('functiongraph', [function (x) { return k.a * x * x + k.b * x + k.c; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      [-st.q / st.p, -st.s / st.r].forEach(function (x) {
        board.create('point', [x, 0], { name: '', size: 6, color: C.orange, fixed: true, highlight: false });
        board.create('text', [x + 0.3, 1, 'x = ' + f(x)], { color: C.text, fixed: true });
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
