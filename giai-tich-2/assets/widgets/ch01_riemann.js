/* ch01_riemann — tổng Riemann trái/phải/trung điểm/hình thang, thanh trượt n, sai số so với tích phân đúng. data-f = x2|sqrt|exp|cos|cub */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [A], Y = [0], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }

  var FN = {
    x2: { t: 'f(x) = x² + 1', f: function (x) { return x * x + 1; }, a: 0, b: 2 },
    sqrt: { t: 'f(x) = √x', f: function (x) { return Math.sqrt(Math.max(0, x)); }, a: 0, b: 4 },
    exp: { t: 'f(x) = eˣ', f: Math.exp, a: 0, b: 2 },
    cos: { t: 'f(x) = cos x', f: Math.cos, a: 0, b: Math.PI },
    cub: { t: 'f(x) = x³ − 3x (đổi dấu)', f: function (x) { return x * x * x - 3 * x; }, a: -1, b: 2.5 }
  };
  var TYPES = [['L', 'Tổng trái L'], ['R', 'Tổng phải R'], ['M', 'Tổng trung điểm M'], ['T', 'Tổng hình thang T']];
  function rsum(f, a, b, n, type) { var d = (b - a) / n, s = 0, i, x0; for (i = 0; i < n; i++) { x0 = a + i * d; s += type === 'L' ? f(x0) : type === 'R' ? f(x0 + d) : type === 'M' ? f(x0 + d / 2) : (f(x0) + f(x0 + d)) / 2; } return s * d; }
  function bbox(f, a, b) { var lo = 0, hi = 0, i, v; for (i = 0; i <= 200; i++) { v = f(a + (b - a) * i / 200); lo = Math.min(lo, v); hi = Math.max(hi, v); } if (hi - lo < 1e-9) hi = lo + 1; var px = (b - a) * 0.1, py = (hi - lo) * 0.15; return [a - px, hi + py, b + px, lo - py]; }
  function bars(board, st, f, sg, attrs) {
    var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 1, highlight: false, fixed: true }, attrs));
    c.updateDataArray = function () {
      var n = st.n, d = (st.b - st.a) / n, X = [], Y = [], i, x0, x1, h0, h1, hh;
      for (i = 0; i < n; i++) {
        x0 = st.a + i * d; x1 = x0 + d;
        if (st.type === 'T') { h0 = f(x0); h1 = f(x1); hh = (h0 + h1) / 2; if (hh * sg < 0) { h0 = 0; h1 = 0; } }
        else { hh = st.type === 'L' ? f(x0) : st.type === 'R' ? f(x1) : f(x0 + d / 2); if (hh * sg < 0) hh = 0; h0 = hh; h1 = hh; }
        X.push(x0, x0, x1, x1); Y.push(0, h0, h1, 0);
      }
      this.dataX = X; this.dataY = Y;
    };
    return c;
  }
  GeoWidget.register('ch01_riemann', function (ui, el) {
    var k0 = el.getAttribute('data-f'); if (!FN[k0]) k0 = 'x2';
    var st = { fn: k0, a: FN[k0].a, b: FN[k0].b, n: 4, type: 'L', playing: false };
    var f = function (x) { return FN[st.fn].f(x); };
    var exact = function () { return simpson(f, st.a, st.b, 2000); };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].t]; }), onChange: function (v) { st.fn = v; st.a = FN[v].a; st.b = FN[v].b; sync(); view(); } });
    var ty = ui.select({ label: 'Loại tổng', value: st.type, options: TYPES, onChange: function (v) { st.type = v; refresh(); } });
    var grp = ui.group('Đoạn [a; b] (hoặc kéo điểm cam)');
    var na = ui.number({ label: 'a', value: st.a, min: -6, max: 6, step: 0.1, onChange: function (v) { st.a = Math.min(v, st.b - 0.1); sync(); view(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -6, max: 6, step: 0.1, onChange: function (v) { st.b = Math.max(v, st.a + 0.1); sync(); view(); } }, grp);
    var sN = ui.slider({ label: 'Số hình n', min: 1, max: 100, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Tăng dần n', function () { st.n = 1; st.playing = true; st.t0 = performance.now(); });
    ui.button(row, '↺ Đặt lại', function () { st.fn = k0; sel.value = k0; st.type = 'L'; ty.value = 'L'; st.a = FN[k0].a; st.b = FN[k0].b; st.n = 4; st.playing = false; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['dx', 'Δx = (b − a)/n'], ['L', 'Tổng trái L'], ['R', 'Tổng phải R'], ['M', 'Tổng trung điểm M'], ['T', 'Tổng hình thang T'], ['E', 'Tích phân đúng ∫ₐᵇ f(x) dx'], ['err', 'Sai số của loại đang chọn']]);
    var B = GeoWidget.board2d(ui, { bbox: bbox(f, st.a, st.b), axis: true, grid: true, keepAspect: false, aria: 'Tổng Riemann dưới đồ thị hàm số' });
    var PA, PB;
    function sync() { na.value = +st.a.toFixed(3); nb.value = +st.b.toFixed(3); sN.set(st.n); }
    function refresh() {
      var s = {}, e = exact(), d;
      ['L', 'R', 'M', 'T'].forEach(function (t) { s[t] = rsum(f, st.a, st.b, st.n, t); out(t, F(s[t], 5)); });
      out('dx', F((st.b - st.a) / st.n, 5)); out('E', F(e, 5));
      d = s[st.type] - e; out('err', (d >= 0 ? '+' : '') + F(d, 5) + ' (' + F(100 * Math.abs(d) / Math.max(1e-12, Math.abs(e)), 3) + '%)');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bbox(f, st.a, st.b), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      bars(board, st, f, 1, { fillColor: C.fillGreen, fillOpacity: 1, strokeColor: C.green });
      bars(board, st, f, -1, { fillColor: C.red, fillOpacity: 0.25, strokeColor: C.red });
      board.create('functiongraph', [f, function () { return st.a - 5; }, function () { return st.b + 5; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = Math.min(Math.round(PA.X() * 10) / 10, st.b - 0.1); PA.moveTo([st.a, 0]); sync(); refresh(); });
      PB.on('drag', function () { st.b = Math.max(Math.round(PB.X() * 10) / 10, st.a + 0.1); PB.moveTo([st.b, 0]); sync(); refresh(); });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      var n = Math.min(64, 1 + Math.floor((t - st.t0) / 350));
      if (n !== st.n) { st.n = n; sN.set(n); refresh(); }
      if (n >= 64) st.playing = false;
    });
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, exact: exact(), L: rsum(f, st.a, st.b, st.n, 'L'), R: rsum(f, st.a, st.b, st.n, 'R'), M: rsum(f, st.a, st.b, st.n, 'M'), T: rsum(f, st.a, st.b, st.n, 'T') }; };
  });
})();
