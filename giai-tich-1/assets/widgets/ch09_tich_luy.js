/* ch09_tich_luy — tích lũy từ tốc độ biến thiên: chia nhỏ thời gian, cộng từng phần */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 4 : d); };
  function simpson(f, a, b, n) { n = n || 2000; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function range(f, a, b) { var lo = 0, hi = 0, i, v; for (i = 0; i <= 200; i++) { v = f(a + (b - a) * i / 200); if (isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } } if (hi - lo < 1e-9) hi = lo + 1; return [lo, hi]; }
  function box(a, b, lo, hi) { var px = (b - a) * 0.08, py = (hi - lo) * 0.14; return [a - px, hi + py, b + px, lo - py]; }

  var CTX = {
    xe: { t: 'Xe chạy: v(t) = 4 + 6t − t² (km/giờ)', f: function (t) { return 4 + 6 * t - t * t; }, T: 6, ru: 'km/giờ', unit: 'km', tu: 'giờ', y: 14 },
    nuoc: { t: 'Nước chảy vào bể: r(t) = 3 + 2 sin(πt/6) (m³/giờ)', f: function (t) { return 3 + 2 * Math.sin(Math.PI * t / 6); }, T: 12, ru: 'm³/giờ', unit: 'm³', tu: 'giờ', y: 6 },
    mua: { t: 'Mưa: r(t) = 12t·e^(−t/2) (mm/giờ)', f: function (t) { return 12 * t * Math.exp(-t / 2); }, T: 8, ru: 'mm/giờ', unit: 'mm', tu: 'giờ', y: 11 }
  };
  GeoWidget.register('ch09_tich_luy', function (ui, el) {
    var st = { c: 'xe', n: 3, T: 6, playing: false };
    var cx = function () { return CTX[st.c]; };
    var r = function (t) { return cx().f(t); };
    function sums() { var n = st.n, d = st.T / n, L = 0, R = 0, i; for (i = 0; i < n; i++) { L += r(i * d); R += r((i + 1) * d); } return { d: d, L: L * d, R: R * d }; }
    function exact() { return simpson(r, 0, st.T); }
    var sel = ui.select({ label: 'Tình huống', value: st.c, options: Object.keys(CTX).map(function (k) { return [k, CTX[k].t]; }), onChange: function (x) { st.c = x; st.T = CTX[x].T; st.n = 3; sync(); view(); } });
    var grp = ui.group('Khoảng thời gian [0; T]');
    var nT = ui.number({ label: 'T', value: st.T, min: 0.5, max: 12, step: 0.5, onChange: function (x) { st.T = Math.max(0.5, Math.min(12, x)); nT.value = st.T; refresh(); } }, grp);
    var sN = ui.slider({ label: 'Số khoảng chia n', min: 1, max: 60, step: 1, value: st.n, decimals: 0, onInput: function (x) { st.n = Math.round(x); st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chia nhỏ dần', function () { st.playing = true; st.t0 = performance.now(); });
    ui.button(row, '↺ Đặt lại', function () { st.n = 3; st.playing = false; sync(); refresh(); }, 'btn secondary');
    var out = ui.readout([['d', 'Độ dài mỗi khoảng Δt'], ['L', 'Ước lượng (giá trị đầu mỗi khoảng)'], ['R', 'Ước lượng (giá trị cuối mỗi khoảng)'], ['E', 'Giá trị đúng (diện tích dưới đồ thị)'], ['err', 'Sai số của ước lượng đầu']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 14, 6.6, -1.5], axis: true, grid: true, keepAspect: false, aria: 'Chia nhỏ thời gian để ước lượng lượng tích lũy' });
    function sync() { nT.value = st.T; sN.set(st.n); }
    function refresh() {
      var o = cx(), s = sums(), e = exact();
      out('d', F(s.d, 4) + ' ' + o.tu); out('L', F(s.L, 3) + ' ' + o.unit); out('R', F(s.R, 3) + ' ' + o.unit); out('E', F(e, 3) + ' ' + o.unit);
      out('err', F(s.L - e, 3) + ' ' + o.unit + ' (' + F(100 * Math.abs(s.L - e) / e, 2) + '%)');
      if (B && B.board) B.board.update();
    }
    function view() { var o = cx(); if (B) { if (B.board) B.board.setBoundingBox([-o.T * 0.07, o.y * 1.12, o.T * 1.05, -o.y * 0.12], false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = cx();
      var cur = board.create('curve', [[], []], { strokeWidth: 1, highlight: false, fixed: true, fillColor: C.fillGreen, fillOpacity: 1, strokeColor: C.green });
      cur.updateDataArray = function () { var n = st.n, d = st.T / n, X = [], Y = [], i; for (i = 0; i < n; i++) { X.push(i * d, i * d, (i + 1) * d, (i + 1) * d); Y.push(0, r(i * d), r(i * d), 0); } this.dataX = X; this.dataY = Y; };
      board.create('functiongraph', [function (t) { return r(t); }, 0, function () { return st.T; }], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('text', [function () { return st.T * 0.02; }, o.y * 1.04, function () { return 'v(t) (' + o.ru + ') · cột xanh = tốc độ đầu khoảng × Δt'; }], { color: C.muted, fontSize: 12, fixed: true });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      var k = Math.min(1, (t - st.t0) / 5000); st.n = Math.max(1, Math.round(Math.exp(Math.log(60) * k))); sN.set(st.n); refresh();
      if (k >= 1) st.playing = false;
    });
    if (B) B.build(draw);
    sync(); view();
    el.__debug = function () { return { st: st, exact: exact(), sums: sums() }; };
  });
})();
