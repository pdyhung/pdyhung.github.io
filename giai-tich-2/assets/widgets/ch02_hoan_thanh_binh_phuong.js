/* ch02_hoan_thanh_binh_phuong — ∫ dx/(x² + mx + n): hoàn thành bình phương rồi dùng arctan */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  GeoWidget.register('ch02_hoan_thanh_binh_phuong', function (ui, el) {
    var st = { m: 2, n: 5, a: -2, b: 3 };
    var kk = function () { return st.n - st.m * st.m / 4; };
    var f = function (x) { return 1 / (x * x + st.m * x + st.n); };
    var sm = ui.slider({ label: 'Hệ số m (x² + mx + n)', min: -6, max: 6, step: 0.5, value: st.m, decimals: 1, onInput: function (v) { st.m = v; refresh(); } });
    var sn = ui.slider({ label: 'Hằng số n', min: 0, max: 12, step: 0.5, value: st.n, decimals: 1, onInput: function (v) { st.n = v; refresh(); } });
    var sa = ui.slider({ label: 'Cận a', min: -6, max: 6, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; if (PA) PA.moveTo([v, 0]); refresh(); } });
    var sb = ui.slider({ label: 'Cận b', min: -6, max: 6, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; if (PB) PB.moveTo([v, 0]); refresh(); } });
    var out = ui.readout([['form', 'Dạng đầy đủ'], ['k', 'k = n − m²/4'], ['num', 'Tích phân số ∫ₐᵇ dx/(x² + mx + n)'], ['ex', 'Công thức arctan'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 1.6, 8, -0.4], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị 1/(x²+mx+n), đường x = −m/2 và vùng tích phân' });
    var PA, PB;
    function refresh() {
      var k = kk(), h = st.m / 2;
      out('form', '(x ' + (h < 0 ? '− ' : '+ ') + F(Math.abs(h), 2) + ')² ' + (k < 0 ? '− ' : '+ ') + F(Math.abs(k), 3));
      out('k', F(k, 4));
      if (k <= 1e-9) { out('num', 'k ≤ 0: mẫu có nghiệm, không dùng arctan'); out('ex', '—'); out('d', '—'); }
      else {
        var s = Math.sqrt(k), num = simpson(f, st.a, st.b), ex = (Math.atan((st.b + h) / s) - Math.atan((st.a + h) / s)) / s;
        out('num', F(num, 5)); out('ex', F(ex, 5)); out('d', F(Math.abs(num - ex), 6));
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [function (x) { return kk() > 1e-9 ? f(x) : NaN; }, -8, 8], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[function () { return -st.m / 2; }, 0], [function () { return -st.m / 2; }, 1]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      region(board, function (x) { return kk() > 1e-9 ? f(x) : 0; }, function () { return st.a; }, function () { return st.b; }, { fillColor: C.green, fillOpacity: 0.3 });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.purple, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = clamp(Math.round(PA.X() * 10) / 10, -6, 6); sa.set(st.a); refresh(); });
      PB.on('drag', function () { st.b = clamp(Math.round(PB.X() * 10) / 10, -6, 6); sb.set(st.b); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
