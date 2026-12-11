/* ch02_luong_giac — ∫ sin^m x · cos^n x dx: chọn chiến lược theo tính chẵn lẻ của m, n */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function gam2(z2) { if (z2 % 2 === 0) return fact(z2 / 2 - 1); var k = (z2 - 1) / 2; return fact(2 * k) / (Math.pow(4, k) * fact(k)) * Math.sqrt(Math.PI); }
  GeoWidget.register('ch02_luong_giac', function (ui, el) {
    var st = { m: 2, n: 3, t: 1.2 };
    var f = function (x) { return Math.pow(Math.sin(x), st.m) * Math.pow(Math.cos(x), st.n); };
    var sm = ui.slider({ label: 'Số mũ m của sin', min: 0, max: 6, step: 1, value: st.m, decimals: 0, onInput: function (v) { st.m = v; refresh(); } });
    var sn = ui.slider({ label: 'Số mũ n của cos', min: 0, max: 6, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = v; refresh(); } });
    var stt = ui.slider({ label: 'Cận trên t (rad)', min: 0, max: 3.1416, step: 0.01, value: st.t, decimals: 2, onInput: function (v) { st.t = v; if (PT) PT.moveTo([v, 0]); refresh(); } });
    var out = ui.readout([['rule', 'Chiến lược'], ['I', 'Tích phân số ∫₀ᵗ sinᵐx·cosⁿx dx'], ['W', 'Số đo ∫₀^(π/2) (số)'], ['Wf', 'Công thức Gamma ∫₀^(π/2)'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.4, 1.3, 3.6, -1.3], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị sin^m x cos^n x trên [0; π] và phần diện tích từ 0 đến t' });
    var PT;
    function refresh() {
      var rule;
      if (st.m % 2 === 1) rule = 'm lẻ: tách một sin x, đặt u = cos x';
      else if (st.n % 2 === 1) rule = 'n lẻ: tách một cos x, đặt u = sin x';
      else if (st.m === 0 && st.n === 0) rule = 'hàm hằng 1';
      else rule = 'm, n đều chẵn: hạ bậc bằng công thức nhân đôi';
      out('rule', rule); out('I', F(simpson(f, 0, st.t), 5));
      var w = simpson(f, 0, Math.PI / 2), wf = gam2(st.m + 1) * gam2(st.n + 1) / (2 * gam2(st.m + st.n + 2));
      out('W', F(w, 5)); out('Wf', F(wf, 5)); out('d', F(Math.abs(w - wf), 6));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('functiongraph', [f, 0, Math.PI], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      region(board, f, function () { return 0; }, function () { return st.t; }, { fillColor: C.green, fillOpacity: 0.3 });
      PT = board.create('glider', [st.t, 0, board.defaultAxes.x], { name: 't', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PT.on('drag', function () { st.t = clamp(Math.round(PT.X() * 100) / 100, 0, 3.14); stt.set(st.t); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
