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

  GeoWidget.register('ch10_cong_thuc', function (ui, el) {
    var st = { a: 1, b: -2, c: -3 };
    function mk(key, label, min, max, step, nz) { var s = ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: step < 1 ? 1 : 0, onInput: function (v) { if (nz && v === 0) { v = step; s.set(v); } st[key] = v; B.build(draw); } }); return s; }
    var sa = mk('a', 'Hệ số a (a ≠ 0)', -4, 4, 0.5, true), sb = mk('b', 'Hệ số b', -10, 10, 1), sc = mk('c', 'Hệ số c', -10, 10, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.b = -2; st.c = -3; sa.set(1); sb.set(-2); sc.set(-3); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['pt', 'Phương trình'], ['delta', 'Biệt thức Δ = b² − 4ac'], ['sn', 'Số nghiệm'], ['ct', 'Công thức'], ['nghiem', 'Nghiệm'], ['dinh', 'Đỉnh parabol']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 14, 9, -14], axis: true, grid: true, keepAspect: false, aria: 'Parabol y = ax² + bx + c và giao điểm với trục hoành ứng với nghiệm tính bằng công thức' });
    function roots() { var d = st.b * st.b - 4 * st.a * st.c; if (d < 0) return []; if (d === 0) return [-st.b / (2 * st.a)]; var r = Math.sqrt(d); return [(-st.b - r) / (2 * st.a), (-st.b + r) / (2 * st.a)].sort(function (u, v) { return u - v; }); }
    function refresh() {
      var a = st.a, b = st.b, c = st.c, d = b * b - 4 * a * c, r = roots();
      out('pt', poly(a, b, c) + ' = 0');
      out('delta', f(b) + '² − 4·' + (a < 0 ? '(' + f(a) + ')' : f(a)) + '·' + (c < 0 ? '(' + f(c) + ')' : f(c)) + ' = ' + f(d));
      out('sn', d > 0 ? '2 nghiệm phân biệt (Δ > 0)' : d === 0 ? '1 nghiệm kép (Δ = 0)' : 'vô nghiệm (Δ < 0)');
      out('ct', d < 0 ? 'không có √Δ thực' : 'x = (' + f(-b) + ' ± √' + f(d) + ') / ' + f(2 * a));
      out('nghiem', r.length ? r.map(function (x) { return f(x, 3); }).join(' ; ') : 'không có');
      out('dinh', '(' + f(-b / (2 * a)) + '; ' + f(-d / (4 * a)) + ')');
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return st.a * x * x + st.b * x + st.c; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var xv = -st.b / (2 * st.a);
      board.create('line', [[xv, 0], [xv, 1]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      board.create('point', [xv, st.a * xv * xv + st.b * xv + st.c], { name: '', size: 5, color: C.green, fixed: true, highlight: false });
      roots().forEach(function (x) {
        board.create('point', [x, 0], { name: '', size: 6, color: C.orange, fixed: true, highlight: false });
        board.create('text', [x + 0.3, 1, 'x = ' + f(x, 2)], { color: C.text, fixed: true });
      });
      refresh();
    }
    B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
