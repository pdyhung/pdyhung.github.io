/* ch10_ham_tich_luy — hàm tích lũy F(x) = ∫ₐˣ f(t) dt: diện tích có dấu, F' = f, hành vi của F. data-f = lin|sin|cub|abs|exp */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (prev * v < 0) { var lo = x0, hi = x; for (var k = 0; k < 50; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }
  var FS = {
    lin: { t: 'f(t) = t − 1', f: function (t) { return t - 1; }, a: 0, x: 3, xr: [-1, 5] },
    sin: { t: 'f(t) = sin t', f: function (t) { return Math.sin(t); }, a: 0, x: 2, xr: [-0.5, 7] },
    cub: { t: 'f(t) = 0,5(t − 1)(t − 3)', f: function (t) { return 0.5 * (t - 1) * (t - 3); }, a: 0, x: 2, xr: [-1, 5] },
    abs: { t: 'f(t) = |t| − 1', f: function (t) { return Math.abs(t) - 1; }, a: -2, x: 1, xr: [-3, 3] },
    exp: { t: 'f(t) = e^(t/2) − 2', f: function (t) { return Math.exp(t / 2) - 2; }, a: 0, x: 2, xr: [-2, 4] }
  };
  function bboxOf(k) {
    var o = FS[k], lo = o.xr[0], hi = o.xr[1], mn = 0, mx = 0, i, t, v, q;
    for (i = 0; i <= 200; i++) { t = lo + (hi - lo) * i / 200; v = o.f(t); q = simpson(o.f, o.a, t, 60); mn = Math.min(mn, v, q); mx = Math.max(mx, v, q); }
    var px = (hi - lo) * 0.1, py = (mx - mn) * 0.14 + 0.2;
    return [lo - px, mx + py, hi + px, mn - py];
  }
  GeoWidget.register('ch10_ham_tich_luy', function (ui, el) {
    var key = el.getAttribute('data-f'); if (!FS[key]) key = 'lin';
    var st = { k: key, a: FS[key].a, x: FS[key].x, playing: false };
    var cur = function () { return FS[st.k]; };
    var f = function (t) { return cur().f(t); };
    var Fa = function (x) { return simpson(f, st.a, x); };
    var sel = ui.select({ label: 'Hàm f', value: st.k, options: Object.keys(FS).map(function (k) { return [k, FS[k].t]; }), onChange: function (v) { st.k = v; st.a = cur().a; st.x = cur().x; st.playing = false; sync(); view(); } });
    var grp = ui.group('Cận dưới a');
    var na = ui.number({ label: 'a', value: st.a, min: -10, max: 10, step: 0.1, onChange: function (v) { st.a = v; if (PA) PA.moveTo([v, 0]); refresh(); } }, grp);
    var sx = ui.slider({ label: 'Cận trên x (kéo điểm cam trên trục hoành)', min: -3, max: 7, step: 0.01, value: st.x, decimals: 2, onInput: function (v) { st.x = v; st.playing = false; if (PX) PX.moveTo([v, 0]); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Quét x từ a', function () { st.playing = true; st.t0 = performance.now(); st.from = st.a; });
    ui.button(row, '↺ Đặt lại', function () { st.k = key; sel.value = key; st.a = cur().a; st.x = cur().x; st.playing = false; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['F', 'F(x) = ∫ₐˣ f(t) dt'], ['f', 'f(x)'], ['d', "F'(x) (tính số, đạo hàm F)"], ['tr', 'Chiều biến thiên của F tại x'], ['cc', 'Đồ thị F tại x (theo dấu của f′)'], ['z', 'Nghiệm của f giữa a và x (F đổi chiều)']]);
    var B = GeoWidget.board2d(ui, { bbox: bboxOf(st.k), axis: true, grid: true, keepAspect: false, aria: 'Đồ thị f, diện tích có dấu từ a đến x và đồ thị hàm tích lũy F' });
    var PA, PX;
    function sync() { na.value = st.a; sx.set(st.x); }
    function refresh() {
      var h = 1e-4, d = (Fa(st.x + h) - Fa(st.x - h)) / (2 * h), s = (f(st.x + 1e-3) - f(st.x - 1e-3)) / 2e-3;
      out('F', F(Fa(st.x), 4)); out('f', F(f(st.x), 4)); out('d', F(d, 4));
      var fx = f(st.x); out('tr', Math.abs(fx) < 1e-3 ? 'đứng yên (f = 0)' : fx > 0 ? 'tăng (f > 0)' : 'giảm (f < 0)');
      out('cc', Math.abs(s) < 1e-3 ? 'điểm uốn có thể (f′ ≈ 0)' : s > 0 ? 'lõm lên (f′ > 0)' : 'lõm xuống (f′ < 0)');
      var rs = roots(f, Math.min(st.a, st.x), Math.max(st.a, st.x)); out('z', rs.length ? rs.map(function (r) { return F(r, 2); }).join('; ') : 'không có');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bboxOf(st.k), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var zero = function () { return 0; }, A = function () { return st.a; }, X = function () { return st.x; }, lo = cur().xr[0], hi = cur().xr[1];
      region(board, function (t) { return Math.max(0, f(t)); }, zero, A, X, { fillColor: C.green, fillOpacity: 0.3 });
      region(board, function (t) { return Math.min(0, f(t)); }, zero, A, X, { fillColor: C.red, fillOpacity: 0.28 });
      board.create('functiongraph', [function (t) { return f(t); }, lo, hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [function (t) { return Fa(t); }, lo, hi], { strokeColor: C.purple, strokeWidth: 1.5, dash: 2, highlight: false });
      var c = board.create('curve', [[], []], { strokeColor: C.purple, strokeWidth: 3.5, highlight: false, fixed: true });
      c.updateDataArray = function () { var n = 80, X1 = [], Y1 = [], i, t; for (i = 0; i <= n; i++) { t = st.a + (st.x - st.a) * i / n; X1.push(t); Y1.push(Fa(t)); } this.dataX = X1; this.dataY = Y1; };
      board.create('segment', [[X, 0], [X, function () { return Fa(st.x); }]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true });
      board.create('point', [function () { return st.x; }, function () { return Fa(st.x); }], { name: 'F(x)', size: 4, color: C.purple, fixed: true, label: { offset: [6, 8] } });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.02; }, function () { return board.getBoundingBox()[1] - (board.getBoundingBox()[1] - board.getBoundingBox()[3]) * 0.05; }, function () { return 'xanh: f · tím: F(x) · tô xanh lá/đỏ: diện tích dương/âm'; }], { color: C.muted, fontSize: 12, fixed: true });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PX = board.create('glider', [st.x, 0, board.defaultAxes.x], { name: 'x', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = Math.round(PA.X() * 100) / 100; na.value = st.a; refresh(); });
      PX.on('drag', function () { st.x = Math.round(PX.X() * 100) / 100; sx.set(st.x); refresh(); });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      var hi = cur().xr[1], k = Math.min(1, (t - st.t0) / 4000); st.x = st.from + (hi - st.from) * k; sx.set(st.x); if (PX) PX.moveTo([st.x, 0]); refresh();
      if (k >= 1) st.playing = false;
    });
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, F: Fa(st.x) }; };
  });
})();
