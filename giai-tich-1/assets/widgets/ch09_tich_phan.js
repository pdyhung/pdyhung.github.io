/* ch09_tich_phan — định nghĩa tích phân xác định: giới hạn của tổng Riemann, diện tích có dấu */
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

  GeoWidget.register('ch09_tich_phan', function (ui, el) {
    var st = { fn: 'cub', a: -2, b: 3, n: 5, type: 'R', playing: false };
    var f = function (x) { return FN[st.fn].f(x); };
    var exact = function () { return simpson(f, st.a, st.b); };
    var pos = function () { return simpson(function (x) { return Math.max(0, f(x)); }, st.a, st.b, 20000); };
    var neg = function () { return simpson(function (x) { return Math.max(0, -f(x)); }, st.a, st.b, 20000); };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].t]; }), onChange: function (x) { st.fn = x; st.a = FN[x].a; st.b = FN[x].b; sync(); view(); } });
    var ty = ui.select({ label: 'Loại tổng', value: st.type, options: TYPES, onChange: function (x) { st.type = x; refresh(); } });
    var grp = ui.group('Cận tích phân');
    var na = ui.number({ label: 'a', value: st.a, min: -6, max: 6, step: 0.1, onChange: function (x) { st.a = Math.min(x, st.b - 0.1); sync(); view(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -6, max: 6, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.1); sync(); view(); } }, grp);
    var sN = ui.slider({ label: 'Số hình n', min: 1, max: 300, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Cho n → ∞', function () { st.playing = true; st.t0 = performance.now(); });
    ui.button(row, '↺ Đặt lại', function () { st.fn = 'cub'; sel.value = 'cub'; st.type = 'R'; ty.value = 'R'; st.a = -2; st.b = 3; st.n = 5; st.playing = false; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['dx', 'Δx'], ['S', 'Tổng Riemann S_n'], ['I', 'Tích phân ∫ₐᵇ f(x) dx (giới hạn)'], ['d', 'S_n − tích phân'], ['P', 'Diện tích phần trên trục A₊'], ['N', 'Diện tích phần dưới trục A₋'], ['ck', 'A₊ − A₋']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 8, 4, -8], axis: true, grid: true, keepAspect: false, aria: 'Tích phân xác định là giới hạn của tổng Riemann' });
    function sync() { na.value = +st.a.toFixed(4); nb.value = +st.b.toFixed(4); sN.set(st.n); }
    function refresh() {
      var s = rsum(f, st.a, st.b, st.n, st.type), e = exact(), p = pos(), q = neg();
      out('dx', F((st.b - st.a) / st.n, 5)); out('S', F(s, 5)); out('I', F(e, 5)); out('d', F(s - e, 5));
      out('P', F(p, 5)); out('N', F(q, 5)); out('ck', F(p - q, 5));
      if (B && B.board) B.board.update();
    }
    function view() { var r = range(f, st.a, st.b); if (B) { if (B.board) B.board.setBoundingBox(box(st.a, st.b, r[0], r[1]), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      barsCurve(board, st, 1, { fillColor: C.fillGreen, fillOpacity: 1, strokeColor: C.green });
      barsCurve(board, st, -1, { fillColor: C.red, fillOpacity: 0.25, strokeColor: C.red });
      board.create('functiongraph', [f, function () { return st.a; }, function () { return st.b; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      var k = Math.min(1, (t - st.t0) / 6000); st.n = Math.max(1, Math.round(Math.exp(Math.log(300) * k))); sN.set(st.n); refresh();
      if (k >= 1) st.playing = false;
    });
    if (B) B.build(draw);
    sync(); view();
    el.__debug = function () { return { st: st, exact: exact(), pos: pos(), neg: neg(), S: rsum(f, st.a, st.b, st.n, st.type) }; };
  });
})();
