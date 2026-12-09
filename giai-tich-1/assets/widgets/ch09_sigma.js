/* ch09_sigma — ký hiệu tổng Σ: khai triển, đếm số số hạng, công thức tổng */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  function simpson(f, a, b, n) { n = n || 2000; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function range(f, a, b) { var lo = 0, hi = 0, i, v; for (i = 0; i <= 200; i++) { v = f(a + (b - a) * i / 200); if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } } if (hi - lo < 1e-9) hi = lo + 1; return [lo, hi]; }
  function box(a, b, lo, hi) { var px = (b - a) * 0.08, py = (hi - lo) * 0.14; return [a - px, hi + py, b + px, lo - py]; }

  var TERMS = {
    i: { t: 'aᵢ = i', f: function (i) { return i; }, s: function (i) { return 'i'; }, closed: function (m, k) { return (k * (k + 1) - (m - 1) * m) / 2; }, cn: 'k(k+1)/2 − (m−1)m/2' },
    i2: { t: 'aᵢ = i²', f: function (i) { return i * i; }, s: function (i) { return i + '²'; }, closed: function (m, k) { var S = function (n) { return n * (n + 1) * (2 * n + 1) / 6; }; return S(k) - S(m - 1); }, cn: 'k(k+1)(2k+1)/6 − (m−1)m(2m−1)/6' },
    odd: { t: 'aᵢ = 2i − 1', f: function (i) { return 2 * i - 1; }, s: function (i) { return '(2·' + i + '−1)'; }, closed: function (m, k) { return k * k - (m - 1) * (m - 1) + 0; }, cn: 'k² − (m−1)²' },
    geo: { t: 'aᵢ = (1/2)ⁱ', f: function (i) { return Math.pow(0.5, i); }, s: function (i) { return '(1/2)^' + i; }, closed: function (m, k) { return (Math.pow(0.5, m) - Math.pow(0.5, k + 1)) / 0.5; }, cn: '((1/2)ᵐ − (1/2)ᵏ⁺¹)/(1 − 1/2)' },
    alt: { t: 'aᵢ = (−1)ⁱ', f: function (i) { return i % 2 ? -1 : 1; }, s: function (i) { return '(−1)^' + i; }, closed: function (m, k) { var c = k - m + 1; return (m % 2 ? -1 : 1) * (c % 2 ? 1 : 0); }, cn: 'bằng 0 nếu số số hạng chẵn' }
  };
  GeoWidget.register('ch09_sigma', function (ui, el) {
    var st = { t: 'i', m: 1, k: 5 };
    var tm = function () { return TERMS[st.t]; };
    function direct() { var s = 0, i; for (i = st.m; i <= st.k; i++) s += tm().f(i); return s; }
    var sel = ui.select({ label: 'Số hạng tổng quát', value: st.t, options: Object.keys(TERMS).map(function (k) { return [k, TERMS[k].t]; }), onChange: function (x) { st.t = x; view(); } });
    var grp = ui.group('Chỉ số từ i = m đến i = k');
    var nm = ui.number({ label: 'm (chỉ số dưới)', value: st.m, min: 0, max: 29, step: 1, onChange: function (x) { st.m = Math.max(0, Math.min(Math.round(x), st.k)); sync(); view(); } }, grp);
    var nk = ui.number({ label: 'k (chỉ số trên)', value: st.k, min: 0, max: 30, step: 1, onChange: function (x) { st.k = Math.max(st.m, Math.min(Math.round(x), 30)); sync(); view(); } }, grp);
    var sK = ui.slider({ label: 'Kéo k', min: 1, max: 30, step: 1, value: st.k, decimals: 0, onInput: function (x) { st.k = Math.max(st.m, Math.round(x)); sync(); view(); } });
    var out = ui.readout([['sym', 'Dạng Σ'], ['exp', 'Khai triển'], ['cnt', 'Số số hạng k − m + 1'], ['sum', 'Tổng (cộng trực tiếp)'], ['frm', 'Tổng (theo công thức)'], ['gau', 'Cặp đầu–cuối (Gauss)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 7, 7, -2], axis: true, grid: true, keepAspect: false, aria: 'Các số hạng của tổng' });
    function sync() { nm.value = st.m; nk.value = st.k; sK.set(st.k); }
    function expand() { var a = [], i; for (i = st.m; i <= st.k; i++) { if (st.k - st.m > 5 && i === st.m + 3) { a.push('…'); i = st.k - 1; continue; } a.push(F(tm().f(i), 4)); } return a.join(' + ').replace(/\+ -/g, '− '); }
    function refresh() {
      var t = tm(), c = st.k - st.m + 1;
      out('sym', 'Σ (i = ' + st.m + ' … ' + st.k + ') của ' + t.t.replace('aᵢ = ', ''));
      out('exp', expand());
      out('cnt', String(c));
      out('sum', F(direct(), 6));
      out('frm', F(t.closed(st.m, st.k), 6) + '  [' + t.cn + ']');
      out('gau', st.t === 'i' ? F(st.m + st.k, 4) + ' × ' + F(c / 2, 4) + ' = ' + F((st.m + st.k) * c / 2, 4) : '— (chỉ dùng cho aᵢ = i)');
      if (B && B.board) B.board.update();
    }
    function view() {
      var lo = 0, hi = 0.5, i, v;
      for (i = st.m; i <= st.k; i++) { v = tm().f(i); lo = Math.min(lo, v); hi = Math.max(hi, v); }
      var py = (hi - lo) * 0.18 + 0.2;
      if (B) { if (B.board) B.board.setBoundingBox([st.m - 1.5, hi + py, st.k + 1.5, lo - py], false); B.build(draw); } refresh();
    }
    function draw(board, C) {
      var cur = board.create('curve', [[], []], { strokeWidth: 1, highlight: false, fixed: true, fillColor: C.fillGreen, fillOpacity: 1, strokeColor: C.green });
      cur.updateDataArray = function () { var X = [], Y = [], i, v; for (i = st.m; i <= st.k; i++) { v = tm().f(i); X.push(i - 0.35, i - 0.35, i + 0.35, i + 0.35); Y.push(0, v, v, 0); } this.dataX = X; this.dataY = Y; };
      var k;
      for (k = 0; k < 31; k++) (function (j) {
        board.create('point', [function () { return j; }, function () { return j >= st.m && j <= st.k ? tm().f(j) : NaN; }], { size: 3, color: C.orange, fixed: true, withLabel: false, highlight: false });
      })(k);
      board.create('text', [function () { return st.m - 1.3; }, function () { return board.getBoundingBox()[1] * 0.96; }, 'cột = số hạng aᵢ tại i = m … k'], { color: C.muted, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    sync(); view();
    el.__debug = function () { return { st: st, direct: direct(), closed: tm().closed(st.m, st.k) }; };
  });
})();
