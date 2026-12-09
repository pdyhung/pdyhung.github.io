/* ch09_sigma_riemann — tổng Riemann viết bằng ký hiệu Σ: x_i = a + iΔx, so với công thức Σ */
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

  FN.x = { t: 'f(x) = x', f: function (x) { return x; }, a: 0, b: 3, p: 1 };
  FN.x2 = { t: 'f(x) = x²', f: function (x) { return x * x; }, a: 0, b: 2, p: 2 };
  FN.x3 = { t: 'f(x) = x³', f: function (x) { return x * x * x; }, a: 0, b: 2, p: 3 };
  FN.sin = { t: 'f(x) = sin x (không có công thức gọn)', f: Math.sin, a: 0, b: Math.PI };
  FN.inv = { t: 'f(x) = 1/x (không có công thức gọn)', f: function (x) { return 1 / x; }, a: 1, b: 4 };
  var KEYS = ['x', 'x2', 'x3', 'sin', 'inv'];
  function C2(n, k) { var r = 1, i; for (i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }
  /* Σ_{i=1}^n (a + iΔ)^p = Σ_k C(p,k) a^(p-k) Δ^k S_k(n), dùng S0=n, S1=n(n+1)/2, S2=n(n+1)(2n+1)/6, S3=S1² */
  function closedRight(p, a, b, n) {
    var d = (b - a) / n, S = [n, n * (n + 1) / 2, n * (n + 1) * (2 * n + 1) / 6, Math.pow(n * (n + 1) / 2, 2)], s = 0, k;
    for (k = 0; k <= p; k++) s += C2(p, k) * Math.pow(a, p - k) * Math.pow(d, k) * S[k];
    return s * d;
  }
  GeoWidget.register('ch09_sigma_riemann', function (ui, el) {
    var st = { fn: 'x2', a: 0, b: 2, n: 4, type: 'R' };
    var f = function (x) { return FN[st.fn].f(x); };
    var i0 = function () { return st.type === 'R' ? 1 : 0; };
    var xi = function (i) { return st.a + i * (st.b - st.a) / st.n; };
    function direct() { var s = 0, i; for (i = i0(); i < i0() + st.n; i++) s += f(xi(i)); return s * (st.b - st.a) / st.n; }
    function closed() {
      var p = FN[st.fn].p; if (!p) return NaN;
      var r = closedRight(p, st.a, st.b, st.n);
      return st.type === 'R' ? r : r - (f(st.b) - f(st.a)) * (st.b - st.a) / st.n;
    }
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: KEYS.map(function (k) { return [k, FN[k].t]; }), onChange: function (x) { st.fn = x; st.a = FN[x].a; st.b = FN[x].b; sync(); view(); } });
    var ty = ui.select({ label: 'Điểm mẫu x_i', value: st.type, options: [['R', 'Đầu mút phải: i = 1 … n'], ['L', 'Đầu mút trái: i = 0 … n−1']], onChange: function (x) { st.type = x; refresh(); } });
    var grp = ui.group('Đoạn [a; b]');
    var na = ui.number({ label: 'a', value: st.a, min: -6, max: 6, step: 0.1, onChange: function (x) { st.a = Math.min(x, st.b - 0.1); sync(); view(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -6, max: 6, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.1); sync(); view(); } }, grp);
    var sN = ui.slider({ label: 'Số hình n', min: 1, max: 100, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); refresh(); } });
    var out = ui.readout([['dx', 'Δx = (b − a)/n'], ['t1', 'Số hạng đầu: x, f(x), f(x)·Δx'], ['t2', 'Số hạng thứ hai'], ['tn', 'Số hạng cuối'], ['S', 'Σ f(xᵢ)·Δx (cộng từng số hạng)'], ['C', 'Tính bằng công thức Σi, Σi², Σi³'], ['E', 'Giá trị tích phân (giới hạn khi n → ∞)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.3, 5, 2.3, -1], axis: true, grid: true, keepAspect: false, aria: 'Tổng Riemann viết bằng ký hiệu sigma' });
    function sync() { na.value = +st.a.toFixed(4); nb.value = +st.b.toFixed(4); sN.set(st.n); }
    function term(i) { var x = xi(i); return 'x = ' + F(x, 4) + ';  f = ' + F(f(x), 4) + ';  f·Δx = ' + F(f(x) * (st.b - st.a) / st.n, 5); }
    function refresh() {
      var d = (st.b - st.a) / st.n, c = closed();
      out('dx', F(d, 5)); out('t1', 'i = ' + i0() + ':  ' + term(i0()));
      out('t2', st.n > 1 ? 'i = ' + (i0() + 1) + ':  ' + term(i0() + 1) : '(chỉ có một số hạng)');
      out('tn', 'i = ' + (i0() + st.n - 1) + ':  ' + term(i0() + st.n - 1));
      out('S', F(direct(), 6)); out('C', isNaN(c) ? '— (không có công thức gọn)' : F(c, 6)); out('E', F(simpson(f, st.a, st.b), 6));
      if (B && B.board) B.board.update();
    }
    function view() { var r = range(f, st.a, st.b); if (B) { if (B.board) B.board.setBoundingBox(box(st.a, st.b, r[0], r[1]), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var s = { get fn() { return st.fn; }, get a() { return st.a; }, get b() { return st.b; }, get n() { return st.n; }, get type() { return st.type; } };
      barsCurve(board, s, 1, { fillColor: C.fillGreen, fillOpacity: 1, strokeColor: C.green });
      barsCurve(board, s, -1, { fillColor: C.red, fillOpacity: 0.25, strokeColor: C.red });
      board.create('functiongraph', [f, function () { return st.a; }, function () { return st.b; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    sync(); view();
    el.__debug = function () { return { st: st, direct: direct(), closed: closed() }; };
  });
})();
