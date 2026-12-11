/* ch01_tich_phan_ham — ∫ₐᵇ f = F(b) − F(a) cho các hàm thường gặp, so với tính số. */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [A], Y = [0], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }

  var FS = {
    x2: { t: 'f(x) = x²', Ft: 'x³/3', f: function (x) { return x * x; }, P: function (x) { return x * x * x / 3; }, a: 0, b: 2, pos: false, bb: [-3, 6, 3, -2] },
    sqrt: { t: 'f(x) = √x', Ft: '(2/3)x^(3/2)', f: Math.sqrt, P: function (x) { return 2 / 3 * Math.pow(x, 1.5); }, a: 1, b: 4, pos: true, nn: true, bb: [-0.5, 3, 6, -0.6] },
    inv: { t: 'f(x) = 1/x', Ft: 'ln x', f: function (x) { return 1 / x; }, P: Math.log, a: 1, b: Math.E, pos: true, bb: [-0.5, 3, 6, -0.6] },
    exp: { t: 'f(x) = eˣ', Ft: 'eˣ', f: Math.exp, P: Math.exp, a: 0, b: 1, pos: false, bb: [-3, 8, 3, -1] },
    sin: { t: 'f(x) = sin x', Ft: '−cos x', f: Math.sin, P: function (x) { return -Math.cos(x); }, a: 0, b: Math.PI, pos: false, bb: [-1, 1.6, 7, -1.6] },
    cos: { t: 'f(x) = cos x', Ft: 'sin x', f: Math.cos, P: Math.sin, a: 0, b: Math.PI / 2, pos: false, bb: [-1, 1.6, 7, -1.6] },
    atan: { t: 'f(x) = 1/(1 + x²)', Ft: 'arctan x', f: function (x) { return 1 / (1 + x * x); }, P: Math.atan, a: 0, b: 1, pos: false, bb: [-4, 1.5, 4, -0.5] }
  };
  GeoWidget.register('ch01_tich_phan_ham', function (ui, el) {
    var st = { k: 'sin', a: 0, b: Math.PI };
    var cur = function () { return FS[st.k]; };
    var f = function (x) { return cur().f(x); };
    function fix(v) { var lo = cur().pos ? 0.05 : -10; return Math.max(lo, v); }
    var sel = ui.select({ label: 'Hàm f', value: st.k, options: Object.keys(FS).map(function (k) { return [k, FS[k].t]; }), onChange: function (v) { st.k = v; st.a = cur().a; st.b = cur().b; sync(); if (B && B.board) B.board.setBoundingBox(cur().bb, false); B.build(draw); } });
    var grp = ui.group('Cận a, b (hoặc kéo điểm cam)');
    var na = ui.number({ label: 'a', value: st.a, min: -10, max: 10, step: 0.1, onChange: function (v) { st.a = fix(v); mv(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -10, max: 10, step: 0.1, onChange: function (v) { st.b = fix(v); mv(); } }, grp);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = cur().a; st.b = cur().b; sync(); mv(); }, 'btn secondary');
    var out = ui.readout([['F', 'Một nguyên hàm F(x)'], ['Fb', 'F(b)'], ['Fa', 'F(a)'], ['d', 'F(b) − F(a)'], ['s', 'Tính số (Simpson)']]);
    var B = GeoWidget.board2d(ui, { bbox: cur().bb, axis: true, grid: true, keepAspect: false, aria: 'Tích phân xác định của hàm thường gặp' });
    var PA, PB;
    function sync() { na.value = +st.a.toFixed(3); nb.value = +st.b.toFixed(3); }
    function mv() { sync(); if (PA) PA.moveTo([st.a, 0]); if (PB) PB.moveTo([st.b, 0]); refresh(); }
    function refresh() {
      var P = cur().P;
      out('F', cur().Ft); out('Fb', F(P(st.b))); out('Fa', F(P(st.a))); out('d', F(P(st.b) - P(st.a))); out('s', F(simpson(f, st.a, st.b, 800)));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var lo = cur().pos ? 0.02 : cur().bb[0], hi = cur().bb[2];
      region(board, function (x) { return Math.max(0, f(x)); }, function () { return st.a; }, function () { return st.b; }, { fillColor: C.green, fillOpacity: 0.32 });
      region(board, function (x) { return Math.min(0, f(x)); }, function () { return st.a; }, function () { return st.b; }, { fillColor: C.red, fillOpacity: 0.3 });
      board.create('functiongraph', [f, lo, hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = fix(Math.round(PA.X() * 100) / 100); PA.moveTo([st.a, 0]); sync(); refresh(); });
      PB.on('drag', function () { st.b = fix(Math.round(PB.X() * 100) / 100); PB.moveTo([st.b, 0]); sync(); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, exact: cur().P(st.b) - cur().P(st.a), num: simpson(f, st.a, st.b, 800) }; };
  });
})();
