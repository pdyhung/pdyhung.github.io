/* ch09_riemann — tổng Riemann trái/phải/trung điểm/hình thang và sai số */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  function simpson(f, a, b, n) { n = n || 2000; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function range(f, a, b) { var lo = 0, hi = 0, i, v; for (i = 0; i <= 200; i++) { v = f(a + (b - a) * i / 200); if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } } if (hi - lo < 1e-9) hi = lo + 1; return [lo, hi]; }
  function box(a, b, lo, hi) { var px = (b - a) * 0.08, py = (hi - lo) * 0.14; return [a - px, hi + py, b + px, lo - py]; }

  var FN = {
    x2: { t: 'f(x) = x²', f: function (x) { return x * x; }, a: 0, b: 2 },
    sin: { t: 'f(x) = sin x', f: Math.sin, a: 0, b: Math.PI },
    inv: { t: 'f(x) = 1/x', f: function (x) { return 1 / x; }, a: 1, b: 4 },
    sqrt: { t: 'f(x) = √x', f: function (x) { return Math.sqrt(Math.max(0, x)); }, a: 0, b: 4 },
    cub: { t: 'f(x) = x³ − 4x (đổi dấu)', f: function (x) { return x * x * x - 4 * x; }, a: -2, b: 3 }
  };
  var TYPES = [['L', 'Tổng trái (đầu mút trái)'], ['R', 'Tổng phải (đầu mút phải)'], ['M', 'Tổng trung điểm'], ['T', 'Tổng hình thang']];
  function rsum(f, a, b, n, type) { var d = (b - a) / n, s = 0, i, x0; for (i = 0; i < n; i++) { x0 = a + i * d; s += type === 'L' ? f(x0) : type === 'R' ? f(x0 + d) : type === 'M' ? f(x0 + d / 2) : (f(x0) + f(x0 + d)) / 2; } return s * d; }
  /* đường gấp khúc các hình chữ nhật/hình thang cùng dấu (sg = +1 hoặc -1) */
  function barsCurve(board, st, sg, attrs) {
    var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 1, highlight: false, fixed: true }, attrs));
    c.updateDataArray = function () {
      var f = FN[st.fn].f, n = st.n, d = (st.b - st.a) / n, X = [], Y = [], i, x0, x1, h0, h1, tr = st.type === 'T', hh;
      for (i = 0; i < n; i++) {
        x0 = st.a + i * d; x1 = x0 + d;
        if (tr) { h0 = f(x0); h1 = f(x1); hh = (h0 + h1) / 2; if (hh * sg < 0) { h0 = 0; h1 = 0; } }
        else { hh = st.type === 'L' ? f(x0) : st.type === 'R' ? f(x1) : f(x0 + d / 2); hh = hh * sg > 0 ? hh : 0; h0 = hh; h1 = hh; }
        X.push(x0, x0, x1, x1); Y.push(0, h0, h1, 0);
      }
      this.dataX = X; this.dataY = Y;
    };
    return c;
  }

  GeoWidget.register('ch09_riemann', function (ui, el) {
    var st = { fn: 'x2', a: 0, b: 2, n: 4, type: 'L' };
    var f = function (x) { return FN[st.fn].f(x); };
    var exact = function () { return simpson(f, st.a, st.b); };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].t]; }), onChange: function (x) { st.fn = x; st.a = FN[x].a; st.b = FN[x].b; sync(); view(); } });
    var ty = ui.select({ label: 'Loại tổng', value: st.type, options: TYPES, onChange: function (x) { st.type = x; refresh(); } });
    var grp = ui.group('Đoạn [a; b]');
    var na = ui.number({ label: 'a', value: st.a, min: -6, max: 6, step: 0.1, onChange: function (x) { st.a = Math.min(x, st.b - 0.1); sync(); view(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -6, max: 6, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.1); sync(); view(); } }, grp);
    var sN = ui.slider({ label: 'Số hình n', min: 1, max: 200, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); refresh(); } });
    var row = ui.row();
    ui.button(row, 'n × 2', function () { st.n = Math.min(200, st.n * 2); sN.set(st.n); refresh(); });
    ui.button(row, '↺ Đặt lại', function () { st.fn = 'x2'; sel.value = 'x2'; st.type = 'L'; ty.value = 'L'; st.a = 0; st.b = 2; st.n = 4; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['dx', 'Δx = (b − a)/n'], ['L', 'Tổng trái'], ['R', 'Tổng phải'], ['M', 'Tổng trung điểm'], ['T', 'Tổng hình thang'], ['E', 'Diện tích có dấu đúng ∫ f'], ['err', 'Sai số của loại đang chọn']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.3, 5, 2.3, -1], axis: true, grid: true, keepAspect: false, aria: 'Tổng Riemann dưới đồ thị hàm số' });
    var PA, PB;
    function sync() { na.value = +st.a.toFixed(4); nb.value = +st.b.toFixed(4); sN.set(st.n); }
    function refresh() {
      var s = {}, e = exact(), k;
      ['L', 'R', 'M', 'T'].forEach(function (t) { s[t] = rsum(f, st.a, st.b, st.n, t); out(t, F(s[t], 5)); });
      out('dx', F((st.b - st.a) / st.n, 5)); out('E', F(e, 5));
      k = s[st.type] - e; out('err', F(k, 5) + ' (' + F(100 * Math.abs(k) / Math.max(1e-12, Math.abs(e)), 3) + '%)');
      if (B && B.board) B.board.update();
    }
    function view() { var r = range(f, st.a, st.b); if (B) { if (B.board) B.board.setBoundingBox(box(st.a, st.b, r[0], r[1]), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      barsCurve(board, st, 1, { fillColor: C.fillGreen, fillOpacity: 1, strokeColor: C.green });
      barsCurve(board, st, -1, { fillColor: C.red, fillOpacity: 0.25, strokeColor: C.red });
      board.create('functiongraph', [f, function () { return st.a; }, function () { return st.b; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = Math.min(Math.round(PA.X() * 10) / 10, st.b - 0.1); PA.moveTo([st.a, 0]); sync(); refresh(); });
      PB.on('drag', function () { st.b = Math.max(Math.round(PB.X() * 10) / 10, st.a + 0.1); PB.moveTo([st.b, 0]); sync(); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    sync(); view();
    el.__debug = function () { return { st: st, exact: exact(), L: rsum(f, st.a, st.b, st.n, 'L'), R: rsum(f, st.a, st.b, st.n, 'R'), M: rsum(f, st.a, st.b, st.n, 'M'), T: rsum(f, st.a, st.b, st.n, 'T') }; };
  });
})();
