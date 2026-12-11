/* ch02_phan_thuc_don_gian — (αx + β)/((x − r₁)(x − r₂)) = A/(x − r₁) + B/(x − r₂) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  GeoWidget.register('ch02_phan_thuc_don_gian', function (ui, el) {
    var st = { al: 3, be: 1, r1: 1, r2: -2, x0: 3, a: 2, b: 5 };
    var AA = function () { return (st.al * st.r1 + st.be) / (st.r1 - st.r2); };
    var BB = function () { return (st.al * st.r2 + st.be) / (st.r2 - st.r1); };
    var f = function (x) { return (st.al * x + st.be) / ((x - st.r1) * (x - st.r2)); };
    var fa = function (x) { return AA() / (x - st.r1); }, fb = function (x) { return BB() / (x - st.r2); };
    var s1 = ui.slider({ label: 'Hệ số α (tử số αx + β)', min: -5, max: 5, step: 0.5, value: st.al, decimals: 1, onInput: function (v) { st.al = v; refresh(); } });
    var s2 = ui.slider({ label: 'Hệ số β', min: -6, max: 6, step: 0.5, value: st.be, decimals: 1, onInput: function (v) { st.be = v; refresh(); } });
    var s3 = ui.slider({ label: 'Nghiệm r₁ của mẫu', min: -4, max: 4, step: 0.5, value: st.r1, decimals: 1, onInput: function (v) { st.r1 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Nghiệm r₂ của mẫu', min: -4, max: 4, step: 0.5, value: st.r2, decimals: 1, onInput: function (v) { st.r2 = v; refresh(); } });
    var s5 = ui.slider({ label: 'Điểm thử x₀', min: -6, max: 6, step: 0.1, value: st.x0, decimals: 1, onInput: function (v) { st.x0 = v; if (PX) PX.moveTo([v, 0]); refresh(); } });
    var sa = ui.slider({ label: 'Cận a', min: -6, max: 8, step: 0.1, value: st.a, decimals: 1, onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'Cận b', min: -6, max: 8, step: 0.1, value: st.b, decimals: 1, onInput: function (v) { st.b = v; refresh(); } });
    var out = ui.readout([['AB', 'A ; B'], ['f', 'f(x₀)'], ['sum', 'A/(x₀ − r₁) + B/(x₀ − r₂)'], ['d0', 'Chênh lệch tại x₀'], ['num', 'Tích phân số ∫ₐᵇ f(x) dx'], ['ex', 'A·ln|…| + B·ln|…|'], ['d', 'Chênh lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 9, -7], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị phân thức và hai phân thức đơn giản thành phần' });
    var PX;
    function refresh() {
      if (Math.abs(st.r1 - st.r2) < 1e-9) { ['AB', 'f', 'sum', 'd0', 'num', 'ex', 'd'].forEach(function (k) { out(k, k === 'AB' ? 'cần r₁ ≠ r₂' : '—'); }); if (B && B.board) B.board.update(); return; }
      var A = AA(), Bv = BB(), x0 = st.x0, lo = Math.min(st.a, st.b), hi = Math.max(st.a, st.b);
      out('AB', F(A, 4) + ' ; ' + F(Bv, 4));
      if (Math.abs(x0 - st.r1) < 1e-6 || Math.abs(x0 - st.r2) < 1e-6) { out('f', 'x₀ trùng nghiệm mẫu'); out('sum', '—'); out('d0', '—'); }
      else { out('f', F(f(x0), 5)); out('sum', F(fa(x0) + fb(x0), 5)); out('d0', F(Math.abs(f(x0) - fa(x0) - fb(x0)), 7)); }
      var bad = (lo < st.r1 && st.r1 < hi) || (lo < st.r2 && st.r2 < hi);
      if (bad) { out('num', 'đoạn chứa nghiệm mẫu (không xác định)'); out('ex', '—'); out('d', '—'); }
      else {
        var num = simpson(f, st.a, st.b, 1200), ex = A * Math.log(Math.abs((st.b - st.r1) / (st.a - st.r1))) + Bv * Math.log(Math.abs((st.b - st.r2) / (st.a - st.r2)));
        out('num', F(num, 5)); out('ex', F(ex, 5)); out('d', F(Math.abs(num - ex), 6));
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      function pieces(fn, col, w, dash) {
        [[-7, function () { return Math.min(st.r1, st.r2) - 0.02; }], [function () { return Math.min(st.r1, st.r2) + 0.02; }, function () { return Math.max(st.r1, st.r2) - 0.02; }], [function () { return Math.max(st.r1, st.r2) + 0.02; }, 9]].forEach(function (rg) { board.create('functiongraph', [fn, rg[0], rg[1]], { strokeColor: col, strokeWidth: w, dash: dash || 0, highlight: false }); });
      }
      pieces(f, C.blue, 3); pieces(fa, C.orange, 1.8, 2); pieces(fb, C.green, 1.8, 2);
      PX = board.create('glider', [st.x0, 0, board.defaultAxes.x], { name: 'x₀', size: 5, color: C.purple, label: { offset: [-4, -16] } });
      board.create('point', [function () { return PX.X(); }, function () { return f(PX.X()); }], { name: '', size: 4, color: C.blue, fixed: true, showInfobox: false });
      PX.on('drag', function () { st.x0 = clamp(Math.round(PX.X() * 10) / 10, -6, 6); s5.set(st.x0); refresh(); });
      region(board, function (x) { return f(x); }, function () { return st.a; }, function () { return st.b; }, { fillColor: C.fillBlue || C.blue, fillOpacity: 0.2 });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
