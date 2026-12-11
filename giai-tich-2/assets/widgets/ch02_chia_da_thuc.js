/* ch02_chia_da_thuc — f(x) = (x² + px + q)/(x − r) = x + (p + r) + R/(x − r) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  GeoWidget.register('ch02_chia_da_thuc', function (ui, el) {
    var st = { p: 1, q: 1, r: 2, a: 3, b: 6 };
    var f = function (x) { return (x * x + st.p * x + st.q) / (x - st.r); };
    var quo = function (x) { return x + st.p + st.r; };
    var rem = function () { return st.q + st.r * (st.p + st.r); };
    var sp = ui.slider({ label: 'Hệ số p', min: -5, max: 5, step: 0.5, value: st.p, decimals: 1, onInput: function (v) { st.p = v; refresh(); } });
    var sq = ui.slider({ label: 'Hệ số q', min: -6, max: 6, step: 0.5, value: st.q, decimals: 1, onInput: function (v) { st.q = v; refresh(); } });
    var sr = ui.slider({ label: 'Nghiệm mẫu r', min: -3, max: 3, step: 0.5, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var sa = ui.slider({ label: 'Cận a', min: -6, max: 8, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; if (PA) PA.moveTo([v, 0]); refresh(); } });
    var sb = ui.slider({ label: 'Cận b', min: -6, max: 8, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; if (PB) PB.moveTo([v, 0]); refresh(); } });
    var out = ui.readout([['div', 'Phép chia'], ['quo', 'Thương'], ['rem', 'Dư R'], ['num', 'Tích phân số ∫ₐᵇ f(x) dx'], ['ex', 'Công thức (thương + R·ln)'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 12, 9, -12], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị phân thức, tiệm cận xiên và vùng tích phân' });
    var PA, PB;
    function refresh() {
      var k = st.p + st.r, R = rem(), lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b);
      out('div', '(x² ' + (st.p < 0 ? '− ' : '+ ') + F(Math.abs(st.p), 1) + 'x ' + (st.q < 0 ? '− ' : '+ ') + F(Math.abs(st.q), 1) + ') : (x ' + (st.r < 0 ? '+ ' : '− ') + F(Math.abs(st.r), 1) + ')');
      out('quo', 'x ' + (k < 0 ? '− ' : '+ ') + F(Math.abs(k), 1)); out('rem', F(R, 3));
      if (lo < st.r && st.r < hi) { out('num', 'không có: đoạn chứa x = r (hàm không xác định)'); out('ex', '—'); out('d', '—'); }
      else {
        var A = st.a, Bb = st.b, num = simpson(f, A, Bb), ex = (Bb * Bb - A * A) / 2 + k * (Bb - A) + R * Math.log(Math.abs((Bb - st.r) / (A - st.r)));
        out('num', F(num, 5)); out('ex', F(ex, 5)); out('d', F(Math.abs(num - ex), 6));
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [f, -7, function () { return st.r - 0.02; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [f, function () { return st.r + 0.02; }, 9], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [quo, -7, 9], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false });
      board.create('line', [[function () { return st.r; }, 0], [function () { return st.r; }, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      region(board, function (x) { return (x - st.r) * (st.a - st.r) < 0 || (x - st.r) * (st.b - st.r) < 0 ? 0 : f(x); }, function () { return st.a; }, function () { return st.b; }, { fillColor: C.green, fillOpacity: 0.28 });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.purple, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = clamp(Math.round(PA.X() * 10) / 10, -6, 8); sa.set(st.a); refresh(); });
      PB.on('drag', function () { st.b = clamp(Math.round(PB.X() * 10) / 10, -6, 8); sb.set(st.b); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
