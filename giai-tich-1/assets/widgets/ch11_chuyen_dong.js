/* ch11_chuyen_dong — vận tốc v(t): độ dịch chuyển (diện tích có dấu) và quãng đường (diện tích của |v|) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }

  var FN = {
    q: { t: 'v(t) = t² − 4t + 3', f: function (t) { return t * t - 4 * t + 3; }, a: 0, b: 4, bbox: [-0.6, 8.5, 6, -2.5] },
    l: { t: 'v(t) = 6 − 2t', f: function (t) { return 6 - 2 * t; }, a: 0, b: 5, bbox: [-0.6, 7, 6.5, -5.5] },
    s: { t: 'v(t) = 2 sin t', f: function (t) { return 2 * Math.sin(t); }, a: 0, b: 5, bbox: [-0.6, 3, 7.5, -3] },
    c: { t: 'v(t) = t² − 6t + 8', f: function (t) { return t * t - 6 * t + 8; }, a: 1, b: 5, bbox: [-0.6, 9, 6.5, -2.5] }
  };
  GeoWidget.register('ch11_chuyen_dong', function (ui, el) {
    var st = { fn: 'q', a: 0, b: 4, s0: 0, T: 4, playing: false };
    var fn = function () { return FN[st.fn]; };
    var v = function (t) { return fn().f(t); };
    function pos(T) { return st.s0 + simpson(v, st.a, T); }
    ui.select({ label: 'Vận tốc (m/s)', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].t]; }), onChange: function (x) { st.fn = x; st.a = FN[x].a; st.b = FN[x].b; st.T = st.b; syncInputs(); view(); } });
    var grp = ui.group('Khoảng thời gian (giây) và vị trí ban đầu (m)');
    var na = ui.number({ label: 't₁', value: st.a, min: 0, max: 7, step: 0.1, onChange: function (x) { setAB(x, st.b); } }, grp);
    var nb = ui.number({ label: 't₂', value: st.b, min: 0, max: 7, step: 0.1, onChange: function (x) { setAB(st.a, x); } }, grp);
    var ns = ui.number({ label: 's(t₁)', value: st.s0, min: -50, max: 50, step: 1, onChange: function (x) { st.s0 = x; refresh(); } }, grp);
    var sT = ui.slider({ label: 'Thời điểm T đang xét', min: 0, max: 7, step: 0.01, value: st.T, decimals: 2, unit: 's', onInput: function (x) { st.T = Math.max(st.a, Math.min(st.b, x)); st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Cho vật chạy', function () { st.playing = true; st.t0 = performance.now(); });
    ui.button(row, '↺ Đặt lại', function () { st.fn = 'q'; st.a = 0; st.b = 4; st.s0 = 0; st.T = 4; st.playing = false; syncInputs(); view(); }, 'btn secondary');
    var out = ui.readout([['disp', 'Độ dịch chuyển ∫ v(t) dt trên [t₁; T]'], ['dist', 'Quãng đường ∫ |v(t)| dt trên [t₁; T]'], ['sT', 'Vị trí s(T) = s(t₁) + độ dịch chuyển'], ['vT', 'Vận tốc v(T)'], ['dir', 'Thời điểm đổi chiều trong [t₁; t₂]']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.q.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị vận tốc theo thời gian, diện tích có dấu' });
    var PA, PB;
    function syncInputs() { na.value = st.a; nb.value = st.b; ns.value = st.s0; sT.set(st.T); }
    function setAB(a, b) { a = Math.max(0, Math.round(a * 100) / 100); b = Math.round(b * 100) / 100; if (b <= a + 0.05) b = a + 0.05; st.a = a; st.b = b; st.T = Math.max(a, Math.min(b, st.T)); if (st.T === a) st.T = b; na.value = a; nb.value = b; sT.set(st.T); if (PA) { PA.moveTo([a, 0]); PB.moveTo([b, 0]); } refresh(); }
    function refresh() {
      out('disp', F(simpson(v, st.a, st.T), 4) + ' m');
      out('dist', F(simpson(function (t) { return Math.abs(v(t)); }, st.a, st.T, 1200), 4) + ' m');
      out('sT', F(pos(st.T), 4) + ' m'); out('vT', F(v(st.T), 3) + ' m/s');
      var r = roots(v, st.a, st.b).filter(function (x) { return x > st.a + 1e-9 && x < st.b - 1e-9; });
      out('dir', r.length ? r.map(function (x) { return 't = ' + F(x, 3); }).join(' ; ') : 'không đổi chiều');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = fn(), zero = function () { return 0; }, A = function () { return st.a; }, T = function () { return st.T; };
      region(board, function (t) { return Math.max(0, v(t)); }, zero, A, T, { fillColor: C.fillGreen, fillOpacity: 1 });
      region(board, function (t) { return Math.min(0, v(t)); }, zero, A, T, { fillColor: C.red, fillOpacity: 0.22 });
      board.create('functiongraph', [function (t) { return o.f(t); }, 0, o.bbox[2]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('segment', [[T, 0], [T, function () { return v(st.T); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true });
      board.create('point', [T, function () { return v(st.T); }], { name: 'T', size: 4, color: C.orange, fixed: true, showInfobox: false });
      board.create('text', [function () { return o.bbox[0] + 0.4; }, function () { return o.bbox[1] - 0.5; }, function () { return 'xanh lá: v > 0 (tiến) · đỏ: v < 0 (lùi)'; }], { color: C.muted, fontSize: 12, fixed: true });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 't₁', size: 5, color: C.purple, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 't₂', size: 5, color: C.purple, label: { offset: [-4, -16] } });
      PA.on('drag', function () { setAB(PA.X(), st.b); });
      PB.on('drag', function () { setAB(st.a, PB.X()); });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      var k = Math.min(1, (t - st.t0) / 4000); st.T = st.a + (st.b - st.a) * k; sT.set(st.T); refresh();
      if (k >= 1) st.playing = false;
    });
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, disp: simpson(v, st.a, st.T), dist: simpson(function (t) { return Math.abs(v(t)); }, st.a, st.T, 1200) }; };
  });
})();
