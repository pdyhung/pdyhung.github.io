/* ch02_doi_bien — đổi biến u = u(x): hai tích phân (theo x và theo u) bằng nhau */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function region(board, top, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 140, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } X.push(Bb); Y.push(0); X.push(A); Y.push(0); this.dataX = X; this.dataY = Y; }; return c; }
  var OP = {
    A: { t: '∫ x·e^(x²) dx,  u = x²', u: function (x) { return x * x; }, g: function (x) { return x * Math.exp(x * x); }, h: function (u) { return Math.exp(u) / 2; }, P: function (u) { return Math.exp(u) / 2; }, xr: [0, 1.5], a: 0, b: 1 },
    B: { t: '∫ x²/(x³+2) dx,  u = x³ + 2', u: function (x) { return x * x * x + 2; }, g: function (x) { return x * x / (x * x * x + 2); }, h: function (u) { return 1 / (3 * u); }, P: function (u) { return Math.log(u) / 3; }, xr: [0, 3], a: 0, b: 2 },
    C: { t: '∫ sin x·cos²x dx,  u = cos x', u: function (x) { return Math.cos(x); }, g: function (x) { return Math.sin(x) * Math.cos(x) * Math.cos(x); }, h: function (u) { return -u * u; }, P: function (u) { return -u * u * u / 3; }, xr: [0, 3], a: 0, b: 1.2 },
    D: { t: '∫ (ln x)/x dx,  u = ln x', u: function (x) { return Math.log(x); }, g: function (x) { return Math.log(x) / x; }, h: function (u) { return u; }, P: function (u) { return u * u / 2; }, xr: [1, 6], a: 1, b: 4 }
  };
  GeoWidget.register('ch02_doi_bien', function (ui, el) {
    var st = { k: 'A', a: 0, b: 1, uview: false };
    var cur = function () { return OP[st.k]; }, g = function (x) { return cur().g(x); }, h = function (u) { return cur().h(u); };
    function ur() { var o = cur(), mn = Infinity, mx = -Infinity, i, v; for (i = 0; i <= 100; i++) { v = o.u(o.xr[0] + (o.xr[1] - o.xr[0]) * i / 100); mn = Math.min(mn, v); mx = Math.max(mx, v); } return [mn, mx]; }
    function bbox() {
      var o = cur(), lo, hi, f, mn = 0, mx = 0, i, v;
      if (st.uview) { var r = ur(); lo = r[0]; hi = r[1]; f = h; } else { lo = o.xr[0]; hi = o.xr[1]; f = g; }
      for (i = 0; i <= 100; i++) { v = f(lo + (hi - lo) * i / 100); mn = Math.min(mn, v); mx = Math.max(mx, v); }
      var px = (hi - lo) * 0.1 + 0.1, py = (mx - mn) * 0.18 + 0.2; return [lo - px, mx + py, hi + px, mn - py];
    }
    var sel = ui.select({ label: 'Tích phân', value: st.k, options: Object.keys(OP).map(function (k) { return [k, OP[k].t]; }), onChange: function (v) { st.k = v; st.a = cur().a; st.b = cur().b; na.value = st.a; nb.value = st.b; lim(); view(); } });
    var grp = ui.group('Cận tích phân (nhập số hoặc kéo điểm a, b trên trục)');
    var oa = { label: 'Cận a', value: st.a, min: 0, max: 1.5, step: 0.05, onChange: function (v) { st.a = v; if (PA && !st.uview) PA.moveTo([v, 0]); refresh(); } };
    var ob = { label: 'Cận b', value: st.b, min: 0, max: 1.5, step: 0.05, onChange: function (v) { st.b = v; if (PB && !st.uview) PB.moveTo([v, 0]); refresh(); } };
    var na = ui.number(oa, grp), nb = ui.number(ob, grp);
    function lim() { var o = cur(); oa.min = ob.min = o.xr[0]; oa.max = ob.max = o.xr[1]; na.min = nb.min = o.xr[0]; na.max = nb.max = o.xr[1]; }
    ui.checkbox('Xem theo biến u (miền [u(a); u(b)])', st.uview, function (v) { st.uview = v; view(); });
    var out = ui.readout([['ab', 'u(a) ; u(b)'], ['I1', 'Theo x: ∫ₐᵇ g(x) dx'], ['I2', 'Theo u: ∫ h(u) du từ u(a) đến u(b)'], ['D', 'Chênh lệch giữa hai tích phân'], ['E', 'H(u(b)) − H(u(a)), H là nguyên hàm của h']]);
    var B = GeoWidget.board2d(ui, { bbox: bbox(), axis: true, grid: true, keepAspect: false, aria: 'Đồ thị theo x hoặc theo u, hai diện tích có dấu bằng nhau' });
    var PA, PB;
    function refresh() {
      var o = cur(), ua = o.u(st.a), ub = o.u(st.b), i1 = simpson(g, st.a, st.b), i2 = simpson(h, ua, ub);
      out('ab', F(ua, 4) + ' ; ' + F(ub, 4)); out('I1', F(i1, 5)); out('I2', F(i2, 5)); out('D', F(Math.abs(i1 - i2), 6)); out('E', F(o.P(ub) - o.P(ua), 5));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bbox(), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = cur();
      if (!st.uview) {
        region(board, g, function () { return st.a; }, function () { return st.b; }, { fillColor: C.green, fillOpacity: 0.3 });
        board.create('functiongraph', [g, o.xr[0], o.xr[1]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('text', [function () { return board.getBoundingBox()[0] + 0.1; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.06; }, 'theo x: đồ thị g(x), tô xanh lá = ∫ₐᵇ g(x) dx'], { color: C.muted, fontSize: 12, fixed: true });
        PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
        PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
        PA.on('drag', function () { st.a = clamp(Math.round(PA.X() * 100) / 100, o.xr[0], o.xr[1]); na.value = st.a; refresh(); });
        PB.on('drag', function () { st.b = clamp(Math.round(PB.X() * 100) / 100, o.xr[0], o.xr[1]); nb.value = st.b; refresh(); });
      } else {
        var r = ur();
        region(board, h, function () { return o.u(st.a); }, function () { return o.u(st.b); }, { fillColor: C.green, fillOpacity: 0.3 });
        board.create('functiongraph', [h, r[0], r[1]], { strokeColor: C.orange, strokeWidth: 3, highlight: false });
        board.create('text', [function () { return board.getBoundingBox()[0] + 0.1; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.06; }, 'theo u: đồ thị h(u), tô xanh lá = ∫ h(u) du từ u(a) đến u(b)'], { color: C.muted, fontSize: 12, fixed: true });
        board.create('point', [function () { return o.u(st.a); }, 0], { name: 'u(a)', size: 4, color: C.green, fixed: true, label: { offset: [-4, -16] } });
        board.create('point', [function () { return o.u(st.b); }, 0], { name: 'u(b)', size: 4, color: C.orange, fixed: true, label: { offset: [-4, -16] } });
      }
      refresh();
    }
    st.a = cur().a; st.b = cur().b; na.value = st.a; nb.value = st.b; lim();
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
