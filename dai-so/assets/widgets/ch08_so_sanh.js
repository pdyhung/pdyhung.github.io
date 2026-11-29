(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  function roots(a, h, k) {
    if (a === 0) return k === 0 ? 'mọi x' : 'không có';
    var q = -k / a;
    if (q < 0) return 'không có';
    if (q === 0) return 'x = ' + f(h);
    return 'x = ' + f(h - Math.sqrt(q)) + '; x = ' + f(h + Math.sqrt(q));
  }
  GeoWidget.register('ch08_so_sanh', function (ui, el) {
    var D = { a1: -1, h1: 2, k1: 4, a2: 0.5, h2: -1, k2: -2 };
    var st = {}; for (var k0 in D) st[k0] = D[k0];
    var mk = function (label, key, mn, mx, stp) { return ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: 1, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    var ss = [mk('a₁ (xanh)', 'a1', -3, 3, 0.5), mk('h₁ (xanh)', 'h1', -5, 5, 0.5), mk('k₁ (xanh)', 'k1', -6, 6, 0.5), mk('a₂ (cam)', 'a2', -3, 3, 0.5), mk('h₂ (cam)', 'h2', -5, 5, 0.5), mk('k₂ (cam)', 'k2', -6, 6, 0.5)];
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; ['a1', 'h1', 'k1', 'a2', 'h2', 'k2'].forEach(function (k, i) { ss[i].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['e1', 'f (xanh)'], ['e2', 'g (cam)'], ['z1', 'Giao Ox của f'], ['z2', 'Giao Ox của g'], ['m1', 'Đỉnh / cực trị của f'], ['m2', 'Đỉnh / cực trị của g'], ['cmp', 'So sánh'], ['cut', 'Giao điểm f và g']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 9, 9, -9], axis: true, grid: true, keepAspect: false, aria: 'So sánh đồ thị hai hàm bậc hai' });
    var F1 = function (x) { return st.a1 * (x - st.h1) * (x - st.h1) + st.k1; }, F2 = function (x) { return st.a2 * (x - st.h2) * (x - st.h2) + st.k2; };
    var ext = function (a, h, k) { return a === 0 ? 'hàm hằng ' + f(k) : '(' + f(h) + '; ' + f(k) + '): ' + (a > 0 ? 'giá trị nhỏ nhất ' : 'giá trị lớn nhất ') + f(k); };
    var ex2 = function (s, a) { return (a * s.h1 * s.h1 * 0); };
    function refresh() {
      out('e1', 'f(x) = ' + f(st.a1) + '(x ' + (st.h1 < 0 ? '+ ' : '− ') + f(Math.abs(st.h1)) + ')² ' + (st.k1 < 0 ? '− ' : '+ ') + f(Math.abs(st.k1)));
      out('e2', 'g(x) = ' + f(st.a2) + '(x ' + (st.h2 < 0 ? '+ ' : '− ') + f(Math.abs(st.h2)) + ')² ' + (st.k2 < 0 ? '− ' : '+ ') + f(Math.abs(st.k2)));
      out('z1', roots(st.a1, st.h1, st.k1)); out('z2', roots(st.a2, st.h2, st.k2));
      out('m1', ext(st.a1, st.h1, st.k1)); out('m2', ext(st.a2, st.h2, st.k2));
      var c = [];
      if (st.a1 !== 0 && st.a2 !== 0) c.push(st.a1 > 0 === st.a2 > 0 ? 'cùng chiều bề lõm' : 'ngược chiều bề lõm');
      c.push(st.k1 > st.k2 ? 'f có đỉnh cao hơn' : st.k1 < st.k2 ? 'g có đỉnh cao hơn' : 'hai đỉnh cùng độ cao');
      out('cmp', c.join('; '));
      var A = st.a1 - st.a2, Bq = -2 * st.a1 * st.h1 + 2 * st.a2 * st.h2, Cq = st.a1 * st.h1 * st.h1 + st.k1 - st.a2 * st.h2 * st.h2 - st.k2;
      var xs = [];
      if (Math.abs(A) < 1e-12) { if (Math.abs(Bq) > 1e-12) xs = [-Cq / Bq]; }
      else { var d = Bq * Bq - 4 * A * Cq; if (d === 0) xs = [-Bq / (2 * A)]; else if (d > 0) xs = [(-Bq - Math.sqrt(d)) / (2 * A), (-Bq + Math.sqrt(d)) / (2 * A)]; }
      out('cut', xs.length ? xs.map(function (x) { return '(' + f(x) + '; ' + f(F1(x)) + ')'; }).join('; ') : (Math.abs(A) < 1e-12 && Math.abs(Bq) < 1e-12 && Math.abs(Cq) < 1e-12 ? 'hai đồ thị trùng nhau' : 'không giao nhau'));
      st._xs = xs;
    }
    function draw(board, C) {
      board.create('functiongraph', [F1], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [F2], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('point', [st.h1, st.k1], { name: '', size: 4, color: C.blue, fixed: true });
      board.create('point', [st.h2, st.k2], { name: '', size: 4, color: C.orange, fixed: true });
      refresh();
      (st._xs || []).forEach(function (x) { board.create('point', [x, F1(x)], { name: '', size: 5, color: C.red, fixed: true }); });
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
