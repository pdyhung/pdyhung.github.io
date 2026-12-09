/* ch10_tinh_chat — tính chất của tích phân xác định: cộng, hằng số, đổi cận, chia đoạn, so sánh, đối xứng */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 300; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }
  var f = function (x) { return 0.2 * x * x + 0.5; }, g = function (x) { return 1.5 + Math.sin(x); };
  GeoWidget.register('ch10_tinh_chat', function (ui, el) {
    var st = { a: -1, b: 3, c: 1, k: 2 };
    var grp = ui.group('Hệ số k (trong ∫ k·f)');
    var nk = ui.number({ label: 'k', value: st.k, min: -5, max: 5, step: 0.5, onChange: function (v) { st.k = v; refresh(); } }, grp);
    var sa = ui.slider({ label: 'Cận a', min: -4, max: 5, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = v; if (PA) PA.moveTo([v, 0]); refresh(); } });
    var sb = ui.slider({ label: 'Cận b', min: -4, max: 5, step: 0.01, value: st.b, decimals: 2, onInput: function (v) { st.b = v; if (PB) PB.moveTo([v, 0]); refresh(); } });
    var sc = ui.slider({ label: 'Điểm chia c', min: -4, max: 5, step: 0.01, value: st.c, decimals: 2, onInput: function (v) { st.c = v; if (PC) PC.moveTo([v, 0]); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = -1; st.b = 3; st.c = 1; st.k = 2; nk.value = 2; sa.set(-1); sb.set(3); sc.set(1); if (PA) { PA.moveTo([-1, 0]); PB.moveTo([3, 0]); PC.moveTo([1, 0]); } refresh(); }, 'btn secondary');
    var out = ui.readout([['i1', '∫ₐᵇ f(x) dx'], ['i2', '∫ₐᵇ g(x) dx'], ['i3', '∫ₐᵇ (f + g) dx'], ['s3', '∫ₐᵇ f + ∫ₐᵇ g'], ['i4', '∫ₐᵇ k·f dx'], ['s4', 'k · ∫ₐᵇ f'], ['i5', '∫ₐᶜ f + ∫꜀ᵇ f'], ['i6', '∫ᵇₐ f dx (đổi cận)'], ['mm', 'Chặn m(b−a) ≤ ∫ₐᵇ f ≤ M(b−a)'], ['ev', '∫₋ᵦᵦ x² dx (hàm chẵn) | ∫₋ᵦᵦ x³ dx (hàm lẻ), với β = |b|']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4.8, 6.5, 5.8, -1.5], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị f và g, diện tích có dấu từ a đến b' });
    var PA, PB, PC;
    function I(h, a, b) { return simpson(h, a, b); }
    function refresh() {
      var a = st.a, b = st.b, c = st.c, k = st.k, fg = function (x) { return f(x) + g(x); }, kf = function (x) { return k * f(x); };
      out('i1', F(I(f, a, b), 4)); out('i2', F(I(g, a, b), 4)); out('i3', F(I(fg, a, b), 4)); out('s3', F(I(f, a, b) + I(g, a, b), 4));
      out('i4', F(I(kf, a, b), 4)); out('s4', F(k * I(f, a, b), 4)); out('i5', F(I(f, a, c) + I(f, c, b), 4)); out('i6', F(I(f, b, a), 4));
      var lo = Math.min(a, b), hi = Math.max(a, b), m = Infinity, M = -Infinity, i, v;
      for (i = 0; i <= 200; i++) { v = f(lo + (hi - lo) * i / 200); m = Math.min(m, v); M = Math.max(M, v); }
      out('mm', F(m * (b - a), 3) + ' ≤ ' + F(I(f, a, b), 3) + ' ≤ ' + F(M * (b - a), 3) );
      var be = Math.abs(b); out('ev', F(I(function (x) { return x * x; }, -be, be), 4) + ' | ' + F(I(function (x) { return x * x * x; }, -be, be), 4));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var zero = function () { return 0; }, A = function () { return st.a; }, Bb = function () { return st.b; };
      region(board, f, zero, A, Bb, { fillColor: C.green, fillOpacity: 0.28 });
      board.create('functiongraph', [f, -4.5, 5.5], { strokeColor: C.blue, strokeWidth: 3, highlight: false, name: 'f', withLabel: false });
      board.create('functiongraph', [g, -4.5, 5.5], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (x) { return f(x) + g(x); }, -4.5, 5.5], { strokeColor: C.purple, strokeWidth: 2, dash: 3, highlight: false });
      board.create('segment', [[function () { return st.c; }, 0], [function () { return st.c; }, function () { return f(st.c); }]], { strokeColor: C.red, dash: 2, strokeWidth: 2, fixed: true });
      board.create('text', [-4.6, 6.1, 'xanh dương: f · cam: g · tím nét đứt: f + g · tô xanh lá: ∫ₐᵇ f'], { color: C.muted, fontSize: 12, fixed: true });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PC = board.create('glider', [st.c, 0, board.defaultAxes.x], { name: 'c', size: 5, color: C.red, label: { offset: [-4, 12] } });
      PA.on('drag', function () { st.a = Math.round(PA.X() * 100) / 100; sa.set(st.a); refresh(); });
      PB.on('drag', function () { st.b = Math.round(PB.X() * 100) / 100; sb.set(st.b); refresh(); });
      PC.on('drag', function () { st.c = Math.round(PC.X() * 100) / 100; sc.set(st.c); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
