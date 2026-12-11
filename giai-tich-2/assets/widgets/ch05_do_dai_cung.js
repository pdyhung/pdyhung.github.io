/* ch05_do_dai_cung — độ dài cung đường tham số: đường gấp khúc n đoạn tiến tới L = ∫ √(x'² + y'²) dt. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 800, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-9) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-9) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-4) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-9) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function setRange(sl, lo, hi) { sl.input.min = lo; sl.input.max = hi; }

  var SETS = {
    cyc: { n: 'Cycloid: x = t − sin t, y = 1 − cos t', x: function (t) { return t - Math.sin(t); }, y: function (t) { return 1 - Math.cos(t); }, sp: function (t) { return 2 * Math.abs(Math.sin(t / 2)); }, t0: 0, t1: 4 * PI, a: 0, b: 2 * PI, bbox: [-1.5, 4, 14.5, -2] },
    par: { n: 'x = t², y = t³', x: function (t) { return t * t; }, y: function (t) { return t * t * t; }, sp: function (t) { return Math.abs(t) * Math.sqrt(4 + 9 * t * t); }, t0: 0, t1: 2, a: 0, b: 1.5, bbox: [-1, 9.5, 5.5, -1.5] },
    spi: { n: 'Xoắn ốc: x = t cos t, y = t sin t', x: function (t) { return t * Math.cos(t); }, y: function (t) { return t * Math.sin(t); }, sp: function (t) { return Math.sqrt(1 + t * t); }, t0: 0, t1: 4 * PI, a: 0, b: 2 * PI, bbox: [-13, 13, 13, -13] },
    ell: { n: 'Elip: x = 4cos t, y = 2sin t', x: function (t) { return 4 * Math.cos(t); }, y: function (t) { return 2 * Math.sin(t); }, sp: function (t) { return Math.sqrt(16 * Math.pow(Math.sin(t), 2) + 4 * Math.pow(Math.cos(t), 2)); }, t0: 0, t1: 2 * PI, a: 0, b: PI, bbox: [-6.5, 4.2, 6.5, -4.2] }
  };
  GeoWidget.register('ch05_do_dai_cung', function (ui, el) {
    var st = { k: 'cyc', a: 0, b: 2 * PI, n: 4 };
    var cur = function () { return SETS[st.k]; };
    var X = function (t) { return cur().x(t); }, Y = function (t) { return cur().y(t); };
    function L() { return simpson(cur().sp, st.a, st.b, 1500); }
    function Ln() { var h = (st.b - st.a) / st.n, s = 0, i, t0, t1; for (i = 0; i < st.n; i++) { t0 = st.a + i * h; t1 = t0 + h; s += Math.hypot(X(t1) - X(t0), Y(t1) - Y(t0)); } return s; }
    var sel = ui.select({ label: 'Đường tham số', value: st.k, options: Object.keys(SETS).map(function (k) { return [k, SETS[k].n]; }), onChange: function (v) { st.k = v; var o = SETS[v]; st.a = o.a; st.b = o.b; setRange(sB, o.t0, o.t1); sync(); B.bbox = o.bbox; if (B.board) B.board.setBoundingBox(o.bbox, true); B.build(draw); } });
    var grp = ui.group('Cận a của t (nhập số)');
    var na = ui.number({ label: 'a', value: st.a, min: 0, max: 13, step: 0.1, onChange: function (v) { st.a = Math.max(cur().t0, Math.min(v, st.b - 0.05)); sync(); upd(); } }, grp);
    var sB = ui.slider({ label: 'Cận b của t', min: 0, max: 4 * PI, step: 0.01, value: st.b, decimals: 2, onInput: function (v) { st.b = Math.max(st.a + 0.05, Math.min(cur().t1, v)); sync(); upd(); } });
    setRange(sB, 0, 4 * PI);
    var sN = ui.slider({ label: 'Số đoạn gấp khúc n', min: 1, max: 64, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); upd(); } });
    var row = ui.row();
    ui.button(row, 'n × 2', function () { st.n = Math.min(64, st.n * 2); sN.set(st.n); upd(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.k = 'cyc'; sel.value = 'cyc'; st.a = 0; st.b = 2 * PI; st.n = 4; setRange(sB, 0, 4 * PI); sync(); B.bbox = SETS.cyc.bbox; if (B.board) B.board.setBoundingBox(SETS.cyc.bbox, true); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['dt', 'Δt = (b − a)/n'], ['Ln', 'Đường gấp khúc Lₙ'], ['L', 'Độ dài cung L = ∫√(x′² + y′²) dt'], ['err', 'Sai số L − Lₙ'], ['v', 'Tốc độ √(x′² + y′²) tại t = b']]);
    var B = GeoWidget.board2d(ui, { bbox: cur().bbox, axis: true, grid: true, aria: 'Cung tham số và đường gấp khúc nội tiếp n đoạn' });
    var PB = null;
    function sync() { na.value = +st.a.toFixed(3); sB.set(st.b); sN.set(st.n); }
    function refresh() {
      var h = (st.b - st.a) / st.n, l = L(), ln = Ln();
      out('dt', F(h, 4)); out('Ln', F(ln, 4) + ' (n = ' + st.n + ')'); out('L', F(l, 4)); out('err', F(l - ln, 4)); out('v', F(cur().sp(st.b), 4));
    }
    function upd() { if (PB) PB.moveTo([X(st.b), Y(st.b)]); if (B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      var o = cur();
      board.create('curve', [X, Y, o.t0, o.t1], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      board.create('curve', [X, Y, function () { return st.a; }, function () { return st.b; }], { strokeColor: C.blue, strokeWidth: 4, highlight: false, fixed: true });
      var poly = board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false, fixed: true });
      poly.updateDataArray = function () { var h = (st.b - st.a) / st.n, XX = [], YY = [], i, t; for (i = 0; i <= st.n; i++) { t = st.a + i * h; XX.push(X(t)); YY.push(Y(t)); } this.dataX = XX; this.dataY = YY; };
      for (var i = 0; i <= 64; i++) (function (i) {
        board.create('point', [function () { return X(st.a + i * (st.b - st.a) / st.n); }, function () { return Y(st.a + i * (st.b - st.a) / st.n); }], { name: '', size: 2, color: C.orange, fixed: true, highlight: false, visible: function () { return i <= st.n && st.n <= 32; } });
      })(i);
      board.create('point', [X(st.a), Y(st.a)], { name: 'A', size: 4, color: C.green, fixed: true, highlight: false, label: { offset: [-12, -14] } });
      PB = board.create('point', [X(st.b), Y(st.b)], { name: 'B', size: 5, color: C.green, label: { offset: [8, 8] } });
      PB.on('drag', function () {
        var px = PB.X(), py = PB.Y(), best = st.a + 0.05, bd = Infinity, k, t, d;
        for (k = 0; k <= 800; k++) { t = o.t0 + (o.t1 - o.t0) * k / 800; if (t < st.a + 0.05) continue; d = Math.pow(X(t) - px, 2) + Math.pow(Y(t) - py, 2); if (d < bd) { bd = d; best = t; } }
        st.b = best; sync(); upd();
      });
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return { st: st, L: L(), Ln: Ln() }; };
  });
})();
