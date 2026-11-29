(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var PI = Math.PI;
  GeoWidget.register('ch18_giai_pt', function (ui, el) {
    var st = { fn: 'sin', m: 0.5 };
    ui.select({ label: 'Phương trình', value: st.fn, options: [['sin', 'sin x = m'], ['cos', 'cos x = m'], ['tan', 'tan x = m']], onChange: function (v) { st.fn = v; refresh(); } });
    var sm = ui.slider({ label: 'm', min: -3, max: 3, step: 0.05, value: st.m, decimals: 2, onInput: function (v) { st.m = v; refresh(); } });
    var row = ui.row();
    [[0, '0'], [0.5, '0,5'], [0.7071, '√2/2'], [1, '1'], [-1, '−1'], [1.5, '1,5']].forEach(function (a) { ui.button(row, a[1], function () { st.m = a[0]; sm.set(a[0]); refresh(); }, 'chip'); });
    var out = ui.readout([['arc', 'Giá trị chính (arcsin / arccos / arctan)'], ['deg', 'Giá trị chính (độ)'], ['n', 'Nghiệm trong [−2π; 2π]'], ['list', 'Các nghiệm (radian)'], ['gen', 'Nghiệm tổng quát']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 3.4, 7, -3.4], axis: true, grid: true, keepAspect: false, aria: 'Giải phương trình lượng giác bằng đồ thị' });
    function sols() {
      var m = st.m, a, base = [];
      if (st.fn === 'sin') { if (Math.abs(m) > 1) return { a: NaN, s: [] }; a = Math.asin(m); base = [[a, 2 * PI], [PI - a, 2 * PI]]; }
      else if (st.fn === 'cos') { if (Math.abs(m) > 1) return { a: NaN, s: [] }; a = Math.acos(m); base = [[a, 2 * PI], [-a, 2 * PI]]; }
      else { a = Math.atan(m); base = [[a, PI]]; }
      var s = [];
      base.forEach(function (b) { for (var k = -4; k <= 4; k++) { var x = b[0] + k * b[1]; if (x >= -2 * PI - 1e-9 && x <= 2 * PI + 1e-9 && s.every(function (y) { return Math.abs(y - x) > 1e-7; })) s.push(x); } });
      s.sort(function (p, q) { return p - q; });
      return { a: a, s: s };
    }
    function refresh() {
      var r = sols(), name = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' }[st.fn];
      out('arc', isNaN(r.a) ? 'không có (|m| > 1)' : name + '(' + f(st.m, 2) + ') = ' + f(r.a, 4));
      out('deg', isNaN(r.a) ? '—' : f(r.a * 180 / PI, 2) + '°');
      out('n', r.s.length + ' nghiệm'); out('list', r.s.length ? r.s.map(function (x) { return f(x, 3); }).join(' ; ') : 'vô nghiệm');
      out('gen', isNaN(r.a) ? 'vô nghiệm' : (st.fn === 'sin' ? 'x = α + k2π hoặc x = π − α + k2π' : (st.fn === 'cos' ? 'x = ±α + k2π' : 'x = α + kπ')) + ' với α = ' + f(r.a, 3));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var tanf = function (x) { var v = Math.tan(x); return Math.abs(v) > 40 ? NaN : v; };
      board.create('functiongraph', [function (x) { return st.fn === 'tan' ? tanf(x) : Math[st.fn](x); }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, function () { return st.m; }], [1, function () { return st.m; }]], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      for (var i = 0; i < 10; i++) (function (i) {
        board.create('point', [function () { var s = sols().s; return i < s.length ? s[i] : 0; }, function () { return st.m; }], { name: '', size: 5, color: C.red, fixed: true, visible: function () { return i < sols().s.length; } });
      })(i);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
