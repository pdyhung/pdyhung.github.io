(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var FN = {
    a: ['2x + 1', function (x) { return 2 * x + 1; }],
    b: ['x²', function (x) { return x * x; }],
    c: ['x³', function (x) { return x * x * x; }],
    d: ['|x − 1|', function (x) { return Math.abs(x - 1); }],
    e: ['(x − 2)² + 1', function (x) { return (x - 2) * (x - 2) + 1; }],
    g: ['x³ − 3x', function (x) { return x * x * x - 3 * x; }]
  };
  GeoWidget.register('ch08_kha_nghich', function (ui, el) {
    var D = { e: 'b', side: 'all', m: 0, c: 4 };
    var st = { e: D.e, side: D.side, m: D.m, c: D.c };
    ui.select({ label: 'Hàm số f', value: st.e, options: Object.keys(FN).map(function (k) { return [k, 'f(x) = ' + FN[k][0]]; }), onChange: function (v) { st.e = v; B.build(draw); } });
    ui.select({ label: 'Tập xác định', value: st.side, options: [['all', 'Mọi số thực'], ['ge', 'x ≥ m'], ['le', 'x ≤ m']], onChange: function (v) { st.side = v; B.build(draw); } });
    var sm = ui.number({ label: 'Giá trị m', value: st.m, min: -5, max: 5, step: 0.5, onChange: function (v) { st.m = v; B.build(draw); } });
    var sc = ui.slider({ label: 'Đường ngang y = c', min: -4, max: 8, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; B.build(draw); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'b'; st.side = 'all'; st.m = 0; st.c = 4; sc.set(4); var s = el.querySelectorAll('select'); s[0].value = 'b'; s[1].value = 'all'; el.querySelector('input[type=number]').value = 0; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['dom', 'Tập xác định'], ['n', 'Số nghiệm của f(x) = c'], ['roots', 'Các nghiệm x'], ['inv', 'Kết luận (kiểm tra đường ngang)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 9, 6, -5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và đường ngang y = c để kiểm tra tính khả nghịch' });
    var inD = function (x) { return st.side === 'all' || (st.side === 'ge' ? x >= st.m - 1e-12 : x <= st.m + 1e-12); };
    var F = function (x) { return FN[st.e][1](x); };
    function roots(c) {
      var r = [], prev = null, px = null;
      for (var i = -400; i <= 400; i++) {
        var x = i / 50;
        if (!inD(x)) { prev = null; continue; }
        var v = F(x) - c;
        if (Math.abs(v) < 1e-9) { r.push(x); } else if (prev !== null && prev * v < 0) {
          var lo = px, hi = x;
          for (var k = 0; k < 50; k++) { var mid = (lo + hi) / 2; if ((F(lo) - c) * (F(mid) - c) <= 0) hi = mid; else lo = mid; }
          r.push((lo + hi) / 2);
        }
        prev = v; px = x;
      }
      return r;
    }
    function injective() {
      var mn = Infinity, mx = -Infinity;
      for (var i = -400; i <= 400; i++) { var x = i / 50; if (inD(x)) { var v = F(x); mn = Math.min(mn, v); mx = Math.max(mx, v); } }
      if (!isFinite(mn)) return true;
      for (var j = 0; j < 60; j++) { var c = mn + (mx - mn) * (j + 0.37) / 60; if (roots(c).length > 1) return false; }
      return true;
    }
    function refresh() {
      var r = roots(st.c);
      out('dom', st.side === 'all' ? 'ℝ' : st.side === 'ge' ? '[' + f(st.m) + '; +∞)' : '(−∞; ' + f(st.m) + ']');
      out('n', String(r.length));
      out('roots', r.length ? r.map(function (x) { return f(x); }).join('; ') : 'không có');
      out('inv', injective() ? 'Mỗi đường ngang cắt không quá 1 lần: f khả nghịch trên tập này' : 'Có đường ngang cắt ≥ 2 lần: f không khả nghịch trên tập này');
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return inD(x) ? F(x) : NaN; }], { strokeColor: C.blue, strokeWidth: 3.5, highlight: false });
      board.create('line', [[0, st.c], [1, st.c]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      roots(st.c).forEach(function (x) { board.create('point', [x, st.c], { name: '', size: 5, color: C.red, fixed: true }); });
      if (st.side !== 'all') board.create('line', [[st.m, 0], [st.m, 1]], { strokeColor: C.muted, dash: 3, strokeWidth: 1, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
