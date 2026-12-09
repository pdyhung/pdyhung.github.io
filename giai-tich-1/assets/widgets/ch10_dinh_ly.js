/* ch10_dinh_ly — định lý cơ bản: tổng Riemann S_n tiến tới F(b) − F(a) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var FS = {
    sq: { t: 'f(x) = x²   (F = x³/3)', f: function (x) { return x * x; }, P: function (x) { return x * x * x / 3; }, a: 0, b: 3, xr: [-1, 4] },
    cos: { t: 'f(x) = cos x   (F = sin x)', f: function (x) { return Math.cos(x); }, P: function (x) { return Math.sin(x); }, a: 0, b: 2, xr: [-1, 4] },
    ex: { t: 'f(x) = eˣ   (F = eˣ)', f: function (x) { return Math.exp(x); }, P: function (x) { return Math.exp(x); }, a: 0, b: 1.5, xr: [-1, 2.5] },
    cub: { t: 'f(x) = x³ − 3x   (F = x⁴/4 − 3x²/2)', f: function (x) { return x * x * x - 3 * x; }, P: function (x) { return x * x * x * x / 4 - 1.5 * x * x; }, a: -1, b: 2, xr: [-2.5, 3] }
  };
  function bboxOf(k) {
    var o = FS[k], mn = 0, mx = 0, i, v; for (i = 0; i <= 100; i++) { v = o.f(o.xr[0] + (o.xr[1] - o.xr[0]) * i / 100); mn = Math.min(mn, v); mx = Math.max(mx, v); }
    var py = (mx - mn) * 0.15 + 0.3; return [o.xr[0] - 0.4, mx + py, o.xr[1] + 0.4, mn - py];
  }
  GeoWidget.register('ch10_dinh_ly', function (ui, el) {
    var st = { k: 'sq', a: 0, b: 3, n: 4, side: 'l' };
    var cur = function () { return FS[st.k]; }, f = function (x) { return cur().f(x); };
    function riemann() { var n = Math.round(st.n), h = (st.b - st.a) / n, s = 0, i, off = st.side === 'l' ? 0 : st.side === 'm' ? 0.5 : 1; for (i = 0; i < n; i++) s += f(st.a + (i + off) * h); return s * h; }
    var sel = ui.select({ label: 'Hàm f', value: st.k, options: Object.keys(FS).map(function (k) { return [k, FS[k].t]; }), onChange: function (v) { st.k = v; st.a = cur().a; st.b = cur().b; sync(); view(); } });
    var sd = ui.select({ label: 'Điểm lấy mẫu', value: st.side, options: [['l', 'Đầu mút trái'], ['m', 'Trung điểm'], ['r', 'Đầu mút phải']], onChange: function (v) { st.side = v; refresh(); } });
    var sa = ui.slider({ label: 'Cận a', min: -3, max: 3, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = v; if (PA) PA.moveTo([v, 0]); refresh(); } });
    var sb = ui.slider({ label: 'Cận b', min: -3, max: 4, step: 0.01, value: st.b, decimals: 2, onInput: function (v) { st.b = v; if (PB) PB.moveTo([v, 0]); refresh(); } });
    var sn = ui.slider({ label: 'Số hình chữ nhật n', min: 1, max: 200, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); refresh(); } });
    var row = ui.row();
    ui.button(row, 'n × 2', function () { st.n = Math.min(200, st.n * 2); sn.set(st.n); refresh(); }, 'chip');
    ui.button(row, 'n : 2', function () { st.n = Math.max(1, Math.round(st.n / 2)); sn.set(st.n); refresh(); }, 'chip');
    var out = ui.readout([['S', 'Tổng Riemann Sₙ'], ['E', 'F(b) − F(a) (định lý cơ bản)'], ['D', 'Sai lệch |Sₙ − (F(b) − F(a))|'], ['Fa', 'F(a) ; F(b)']]);
    var B = GeoWidget.board2d(ui, { bbox: bboxOf('sq'), axis: true, grid: true, keepAspect: false, aria: 'Đồ thị f với các hình chữ nhật của tổng Riemann' });
    var PA, PB;
    function sync() { sa.set(st.a); sb.set(st.b); }
    function refresh() {
      var P = cur().P, e = P(st.b) - P(st.a), s = riemann();
      out('S', F(s, 5)); out('E', F(e, 5)); out('D', F(Math.abs(s - e), 5)); out('Fa', F(P(st.a), 4) + ' ; ' + F(P(st.b), 4));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bboxOf(st.k), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var lo = cur().xr[0], hi = cur().xr[1];
      var bars = board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 1, fillColor: C.fillOrange, fillOpacity: 1, highlight: false, fixed: true });
      bars.updateDataArray = function () {
        var n = Math.round(st.n), h = (st.b - st.a) / n, X = [], Y = [], i, off = st.side === 'l' ? 0 : st.side === 'm' ? 0.5 : 1, y;
        for (i = 0; i < n; i++) { y = f(st.a + (i + off) * h); X.push(st.a + i * h, st.a + i * h, st.a + (i + 1) * h, st.a + (i + 1) * h); Y.push(0, y, y, 0); }
        this.dataX = X; this.dataY = Y;
      };
      board.create('functiongraph', [f, lo, hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      PA.on('drag', function () { st.a = Math.round(PA.X() * 100) / 100; sa.set(st.a); refresh(); });
      PB.on('drag', function () { st.b = Math.round(PB.X() * 100) / 100; sb.set(st.b); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, S: riemann() }; };
  });
})();
