/* ch04_do_dai_cung — độ dài cung: đường gấp khúc n đoạn nội tiếp đường cong tiến tới L = ∫ √(1 + f'(x)²) dx. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs, swap) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 160, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } if (swap) { this.dataX = Y; this.dataY = X; } else { this.dataX = X; this.dataY = Y; } }; return c; }

  var SETS = {
    c1: { t: 'y = (2/3)x^(3/2), 0 ≤ x ≤ 3', f: function (x) { return 2 / 3 * Math.pow(Math.max(0, x), 1.5); }, df: function (x) { return Math.sqrt(Math.max(0, x)); }, a: 0, b: 3, lo: 0, bbox: [-0.6, 4, 4, -0.8] },
    c2: { t: 'y = x²/2, 0 ≤ x ≤ 2', f: function (x) { return x * x / 2; }, df: function (x) { return x; }, a: 0, b: 2, lo: -3, bbox: [-0.8, 2.8, 3, -0.6] },
    c3: { t: 'y = sin x, 0 ≤ x ≤ π', f: Math.sin, df: Math.cos, a: 0, b: PI, lo: -9, bbox: [-0.5, 1.8, 3.6, -0.8] },
    c4: { t: 'y = x³/6 + 1/(2x), 1 ≤ x ≤ 2', f: function (x) { return x * x * x / 6 + 1 / (2 * x); }, df: function (x) { return x * x / 2 - 1 / (2 * x * x); }, a: 1, b: 2, lo: 0.2, bbox: [0.4, 2.2, 2.5, 0.2] },
    c5: { t: 'y = x², −1 ≤ x ≤ 2', f: function (x) { return x * x; }, df: function (x) { return 2 * x; }, a: -1, b: 2, lo: -9, bbox: [-1.8, 4.6, 2.8, -0.6] }
  };
  GeoWidget.register('ch04_do_dai_cung', function (ui, el) {
    var st = { k: 'c1', a: 0, b: 3, n: 3 };
    var cur = function () { return SETS[st.k]; };
    var f = function (x) { return cur().f(x); };
    var ds = function (x) { var d = cur().df(x); return Math.sqrt(1 + d * d); };
    function L() { return simpson(ds, st.a, st.b, 1000); }
    function Ln() { var h = (st.b - st.a) / st.n, s = 0; for (var i = 0; i < st.n; i++) { var x0 = st.a + i * h, x1 = x0 + h; s += Math.hypot(h, f(x1) - f(x0)); } return s; }
    var sel = ui.select({ label: 'Đường cong', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].t]; }), onChange: function (x) { st.k = x; st.a = SETS[x].a; st.b = SETS[x].b; sync(); if (B.board) B.board.setBoundingBox(SETS[x].bbox, false); B.build(draw); } });
    var grp = ui.group('Cận (nhập số)');
    var na = ui.number({ label: 'a', value: st.a, min: -10, max: 10, step: 0.1, onChange: function (x) { st.a = Math.max(cur().lo, Math.min(x, st.b - 0.05)); sync(); upd(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -10, max: 10, step: 0.1, onChange: function (x) { st.b = Math.max(x, st.a + 0.05); sync(); upd(); } }, grp);
    var sN = ui.slider({ label: 'Số đoạn gấp khúc n', min: 1, max: 64, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = x; upd(); } });
    var row = ui.row();
    ui.button(row, 'n × 2', function () { st.n = Math.min(64, st.n * 2); sN.set(st.n); upd(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.k = 'c1'; sel.value = 'c1'; st.a = 0; st.b = 3; st.n = 3; sN.set(3); sync(); if (B.board) B.board.setBoundingBox(SETS.c1.bbox, false); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['dx', 'Δx = (b − a)/n'], ['Ln', 'Đường gấp khúc Lₙ = Σ√(Δx² + Δy²)'], ['L', 'Độ dài cung L = ∫√(1 + f′²) dx'], ['err', 'Sai số L − Lₙ'], ['ch', 'Dây cung AB (n = 1)']]);
    var B = GeoWidget.board2d(ui, { bbox: SETS.c1.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đường cong và đường gấp khúc nội tiếp n đoạn' });
    var gA = null, gB = null;
    function sync() { na.value = +st.a.toFixed(3); nb.value = +st.b.toFixed(3); }
    function refresh() {
      var h = (st.b - st.a) / st.n, l = L(), ln = Ln();
      out('dx', F(h, 4)); out('Ln', F(ln, 4) + ' (n = ' + st.n + ')'); out('L', F(l, 4)); out('err', F(l - ln, 4));
      out('ch', F(Math.hypot(st.b - st.a, f(st.b) - f(st.a)), 4));
    }
    function upd() { if (B && B.board) { if (gA) gA.moveTo([st.a, 0]); if (gB) gB.moveTo([st.b, 0]); B.board.update(); } refresh(); }
    function draw(board, C) {
      var o = cur();
      board.create('functiongraph', [f, o.lo, 12], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      board.create('curve', [function (t) { return t; }, f, function () { return st.a; }, function () { return st.b; }], { strokeColor: C.blue, strokeWidth: 4, highlight: false, fixed: true });
      var poly = board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false, fixed: true });
      poly.updateDataArray = function () { var h = (st.b - st.a) / st.n, X = [], Y = []; for (var i = 0; i <= st.n; i++) { var x = st.a + i * h; X.push(x); Y.push(f(x)); } this.dataX = X; this.dataY = Y; };
      var dots = board.create('curve', [[], []], { strokeWidth: 0, highlight: false, fixed: true, curveType: 'plot' });
      dots.updateDataArray = function () { this.dataX = []; this.dataY = []; };
      for (var i = 0; i <= 64; i++) (function (i) {
        board.create('point', [function () { return st.a + i * (st.b - st.a) / st.n; }, function () { return f(st.a + i * (st.b - st.a) / st.n); }], { name: '', size: 2, color: C.orange, fixed: true, highlight: false, visible: function () { return i <= st.n && st.n <= 32; } });
      })(i);
      var xa = board.defaultAxes.x;
      gA = board.create('glider', [st.a, 0, xa], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -18] } });
      gB = board.create('glider', [st.b, 0, xa], { name: 'b', size: 5, color: C.green, label: { offset: [-4, -18] } });
      gA.on('drag', function () { st.a = Math.max(o.lo, Math.min(gA.X(), st.b - 0.05)); sync(); board.update(); refresh(); });
      gB.on('drag', function () { st.b = Math.max(gB.X(), st.a + 0.05); sync(); board.update(); refresh(); });
      gA.on('up', upd); gB.on('up', upd);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, L: L(), Ln: Ln() }; };
  });
})();
