(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function term(c, v, first) { if (Math.abs(c) < 1e-12) return ''; var s = c < 0 ? '−' : (first ? '' : '+'); var a = Math.abs(c); return (first ? s : ' ' + s + ' ') + (Math.abs(a - 1) < 1e-12 ? '' : f(a)) + v; }
  function eq(a, b, c) { var s = term(a, 'x', true) + term(b, 'y', !a); if (!s) s = '0'; return s + ' = ' + f(c); }

  GeoWidget.register('ch05_pt_do_thi', function (ui, el) {
    var D = { m1: 2, k1: 40, m2: 5, k2: 10, t: 6 };
    var st = { m1: D.m1, k1: D.k1, m2: D.m2, k2: D.k2, t: D.t };
    var S = {};
    function mk(key, label, mn, mx, stp, dec, redraw) { S[key] = ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; if (redraw) B.build(draw); else refresh(); } }); }
    mk('m1', 'm₁ (f(x) = m₁x + k₁)', -6, 6, 0.5, 1, 1); mk('k1', 'k₁', -20, 60, 1, 0, 1);
    mk('m2', 'm₂ (g(x) = m₂x + k₂)', -6, 6, 0.5, 1, 1); mk('k2', 'k₂', -20, 60, 1, 0, 1);
    mk('t', 'x đang xét', -2, 20, 0.5, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; S[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['f', 'f(x) tại x đang xét'], ['g', 'g(x) tại x đang xét'], ['d', 'f(x) − g(x)'], ['eq', 'Phương trình f(x) = g(x)'], ['x', 'Nghiệm = hoành độ giao điểm'], ['P', 'Giao điểm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 110, 22, -20], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hai hàm số bậc nhất' });
    function F(x) { return st.m1 * x + st.k1; } function G(x) { return st.m2 * x + st.k2; }
    function refresh() {
      out('f', f(F(st.t))); out('g', f(G(st.t))); out('d', f(F(st.t) - G(st.t)));
      out('eq', f(st.m1) + 'x + ' + f(st.k1) + ' = ' + f(st.m2) + 'x + ' + f(st.k2));
      var dm = st.m1 - st.m2;
      if (Math.abs(dm) < 1e-12) { out('x', Math.abs(st.k1 - st.k2) < 1e-12 ? 'mọi x (hai đường trùng nhau)' : 'vô nghiệm (hai đường song song)'); out('P', '–'); }
      else { var x = (st.k2 - st.k1) / dm; out('x', 'x = ' + f(x)); out('P', '(' + f(x) + '; ' + f(F(x)) + ')'); }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [F, -3, 22], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [G, -3, 22], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('point', [function () { return st.t; }, function () { return F(st.t); }], { name: '', size: 4, color: C.blue, fixed: true });
      board.create('point', [function () { return st.t; }, function () { return G(st.t); }], { name: '', size: 4, color: C.orange, fixed: true });
      board.create('segment', [[function () { return st.t; }, function () { return F(st.t); }], [function () { return st.t; }, function () { return G(st.t); }]], { strokeColor: C.purple, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      var dm = st.m1 - st.m2;
      if (Math.abs(dm) > 1e-12) { var x = (st.k2 - st.k1) / dm, y = F(x); board.create('point', [x, y], { name: '', size: 6, color: C.green, fixed: true }); board.create('text', [x + 0.5, y + 6, '(' + f(x) + '; ' + f(y) + ')'], { color: C.text, fixed: true }); }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
