/* ch10_doi_bien — đổi biến u = u(x): ∫ₐᵇ f(u(x))·u'(x) dx = ∫_{u(a)}^{u(b)} f(u) du */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }
  var OP = {
    A: { t: '∫ 2x·cos(x²) dx,   u = x²', u: function (x) { return x * x; }, du: function (x) { return 2 * x; }, f: function (u) { return Math.cos(u); }, P: function (u) { return Math.sin(u); }, xr: [0, 2], a: 0, b: 1.5 },
    B: { t: '∫ 2x·√(x²+1) dx,   u = x² + 1', u: function (x) { return x * x + 1; }, du: function (x) { return 2 * x; }, f: function (u) { return Math.sqrt(u); }, P: function (u) { return 2 / 3 * Math.pow(u, 1.5); }, xr: [0, 2], a: 0, b: 2 },
    C: { t: '∫ sin²x·cos x dx,   u = sin x', u: function (x) { return Math.sin(x); }, du: function (x) { return Math.cos(x); }, f: function (u) { return u * u; }, P: function (u) { return u * u * u / 3; }, xr: [0, 3.1], a: 0, b: 1.5 },
    D: { t: '∫ 2·√(2x+1) dx,   u = 2x + 1', u: function (x) { return 2 * x + 1; }, du: function () { return 2; }, f: function (u) { return Math.sqrt(u); }, P: function (u) { return 2 / 3 * Math.pow(u, 1.5); }, xr: [0, 4], a: 0, b: 4 }
  };
  GeoWidget.register('ch10_doi_bien', function (ui, el) {
    var st = { k: 'A', a: 0, b: 1.5, uview: false };
    var cur = function () { return OP[st.k]; }, g = function (x) { return cur().f(cur().u(x)) * cur().du(x); }, fu = function (u) { return cur().f(u); };
    function ur() { var o = cur(), mn = Infinity, mx = -Infinity, i, v; for (i = 0; i <= 100; i++) { v = o.u(o.xr[0] + (o.xr[1] - o.xr[0]) * i / 100); mn = Math.min(mn, v); mx = Math.max(mx, v); } return [mn, mx]; }
    function bbox() {
      var o = cur(), lo, hi, h, mn = 0, mx = 0, i, v;
      if (st.uview) { var r = ur(); lo = r[0]; hi = r[1]; h = fu; } else { lo = o.xr[0]; hi = o.xr[1]; h = g; }
      for (i = 0; i <= 100; i++) { v = h(lo + (hi - lo) * i / 100); mn = Math.min(mn, v); mx = Math.max(mx, v); }
      var px = (hi - lo) * 0.1 + 0.1, py = (mx - mn) * 0.15 + 0.2; return [lo - px, mx + py, hi + px, mn - py];
    }
    var sel = ui.select({ label: 'Tích phân', value: st.k, options: Object.keys(OP).map(function (k) { return [k, OP[k].t]; }), onChange: function (v) { st.k = v; st.a = cur().a; st.b = cur().b; sync(); view(); } });
    var sa = ui.slider({ label: 'Cận a', min: 0, max: 4, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = v; if (PA && !st.uview) PA.moveTo([v, 0]); view(); } });
    var sb = ui.slider({ label: 'Cận b', min: 0, max: 4, step: 0.01, value: st.b, decimals: 2, onInput: function (v) { st.b = v; if (PB && !st.uview) PB.moveTo([v, 0]); view(); } });
    ui.checkbox('Xem theo biến u (miền [u(a); u(b)])', st.uview, function (v) { st.uview = v; view(); });
    var out = ui.readout([['ab', 'u(a) ; u(b)'], ['I1', '∫ₐᵇ f(u(x))·u′(x) dx (theo x)'], ['I2', '∫ f(u) du từ u(a) đến u(b) (theo u)'], ['D', 'Chênh lệch giữa hai tích phân'], ['E', 'Φ(u(b)) − Φ(u(a)) với Φ là nguyên hàm của f']]);
    var B = GeoWidget.board2d(ui, { bbox: bbox(), axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm theo x hoặc theo u, diện tích hai tích phân bằng nhau' });
    var PA, PB;
    function sync() { var o = cur(); sa.input.min = sb.input.min = o.xr[0]; sa.input.max = sb.input.max = o.xr[1]; sa.set(st.a); sb.set(st.b); }
    function refresh() {
      var o = cur(), ua = o.u(st.a), ub = o.u(st.b), i1 = simpson(g, st.a, st.b), i2 = simpson(fu, ua, ub);
      out('ab', F(ua, 4) + ' ; ' + F(ub, 4)); out('I1', F(i1, 5)); out('I2', F(i2, 5)); out('D', F(Math.abs(i1 - i2), 6)); out('E', F(o.P(ub) - o.P(ua), 5));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bbox(), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = cur(), zero = function () { return 0; };
      if (!st.uview) {
        region(board, function (x) { return g(x); }, zero, function () { return st.a; }, function () { return st.b; }, { fillColor: C.green, fillOpacity: 0.3 });
        board.create('functiongraph', [g, o.xr[0], o.xr[1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('text', [function () { return board.getBoundingBox()[0] + 0.1; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.06; }, 'theo x: đồ thị g(x) = f(u(x))·u′(x), tô xanh lá = ∫ₐᵇ g(x) dx'], { color: C.muted, fontSize: 12, fixed: true });
        PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
        PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
        PA.on('drag', function () { st.a = Math.max(o.xr[0], Math.min(o.xr[1], Math.round(PA.X() * 100) / 100)); sa.set(st.a); refresh(); });
        PB.on('drag', function () { st.b = Math.max(o.xr[0], Math.min(o.xr[1], Math.round(PB.X() * 100) / 100)); sb.set(st.b); refresh(); });
      } else {
        var r = ur();
        region(board, fu, zero, function () { return o.u(st.a); }, function () { return o.u(st.b); }, { fillColor: C.green, fillOpacity: 0.3 });
        board.create('functiongraph', [fu, r[0], r[1]], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
        board.create('text', [function () { return board.getBoundingBox()[0] + 0.1; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.06; }, 'theo u: đồ thị f(u), tô xanh lá = ∫ f(u) du từ u(a) đến u(b)'], { color: C.muted, fontSize: 12, fixed: true });
        board.create('point', [function () { return o.u(st.a); }, 0], { name: 'u(a)', size: 4, color: C.green, fixed: true, label: { offset: [-4, -16] } });
        board.create('point', [function () { return o.u(st.b); }, 0], { name: 'u(b)', size: 4, color: C.orange, fixed: true, label: { offset: [-4, -16] } });
      }
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return st; };
  });
})();
