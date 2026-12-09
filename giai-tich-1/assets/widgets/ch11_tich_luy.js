/* ch11_tich_luy — tích lũy từ tốc độ biến thiên: Q(T) = Q(0) + ∫₀ᵀ r(t) dt */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }

  var CTX = {
    be: { t: 'Bể nước: r(t) = 3 + 2 sin(πt/6) (m³/giờ)', f: function (t) { return 3 + 2 * Math.sin(Math.PI * t / 6); }, q0: 10, T: 12, max: 24, unit: 'm³', ru: 'm³/giờ', tu: 'giờ', bbox: [-1.5, 6.2, 25, -1.2] },
    vk: { t: 'Vi khuẩn: r(t) = 50e^(0,2t) (con/giờ)', f: function (t) { return 50 * Math.exp(0.2 * t); }, q0: 200, T: 5, max: 10, unit: 'con', ru: 'con/giờ', tu: 'giờ', bbox: [-0.8, 400, 10.8, -40] },
    bc: { t: 'Bình chứa: r(t) = 4 − t (lít/phút), vào rồi ra', f: function (t) { return 4 - t; }, q0: 5, T: 6, max: 10, unit: 'lít', ru: 'lít/phút', tu: 'phút', bbox: [-0.8, 5, 10.8, -6.5] },
    dt: { t: 'Đô thị: dân số tăng r(t) = 0,3t + 2 (nghìn người/năm)', f: function (t) { return 0.3 * t + 2; }, q0: 120, T: 10, max: 20, unit: 'nghìn người', ru: 'nghìn người/năm', tu: 'năm', bbox: [-1.5, 9, 21, -1.2] }
  };
  GeoWidget.register('ch11_tich_luy', function (ui, el) {
    var st = { c: 'be', q0: 10, T: 12, playing: false };
    var cx = function () { return CTX[st.c]; };
    var r = function (t) { return cx().f(t); };
    function Q(T) { return st.q0 + simpson(r, 0, T); }
    var sel = ui.select({ label: 'Tình huống', value: st.c, options: Object.keys(CTX).map(function (k) { return [k, CTX[k].t]; }), onChange: function (x) { st.c = x; st.q0 = CTX[x].q0; st.T = CTX[x].T; sync(); view(); } });
    var grp = ui.group('Lượng ban đầu Q(0)');
    var nq = ui.number({ label: 'Q(0)', value: st.q0, min: 0, max: 10000, step: 1, onChange: function (x) { st.q0 = x; refresh(); } }, grp);
    var sT = ui.slider({ label: 'Thời điểm T (kéo điểm cam trên trục hoành)', min: 0, max: 24, step: 0.01, value: st.T, decimals: 2, onInput: function (x) { st.T = Math.min(cx().max, x); st.playing = false; if (P) P.moveTo([st.T, 0]); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Tích lũy từ 0', function () { st.playing = true; st.t0 = performance.now(); });
    ui.button(row, '↺ Đặt lại', function () { st.c = 'be'; sel.value = 'be'; st.q0 = 10; st.T = 12; st.playing = false; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['rT', 'Tốc độ r(T)'], ['I', 'Lượng thay đổi ∫₀ᵀ r(t) dt'], ['Q', 'Lượng tại T: Q(T) = Q(0) + ∫₀ᵀ r(t) dt'], ['ext', 'Q lớn nhất trên [0; T] (khi r đổi dấu)']]);
    var B = GeoWidget.board2d(ui, { bbox: CTX.be.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị tốc độ biến thiên và phần diện tích tích lũy' });
    var P;
    function sync() { nq.value = st.q0; sT.input.max = cx().max; sT.set(st.T); }
    function refresh() {
      var o = cx();
      out('rT', F(r(st.T), 3) + ' ' + o.ru); out('I', F(simpson(r, 0, st.T), 3) + ' ' + o.unit); out('Q', F(Q(st.T), 3) + ' ' + o.unit);
      var best = 0, bq = Q(0); roots(r, 0, st.T).forEach(function (x) { var q = Q(x); if (q > bq) { bq = q; best = x; } }); if (Q(st.T) > bq) { bq = Q(st.T); best = st.T; }
      out('ext', F(bq, 3) + ' ' + o.unit + ' tại t = ' + F(best, 2) + ' ' + o.tu);
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(cx().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = cx(), zero = function () { return 0; }, T = function () { return st.T; };
      region(board, function (t) { return Math.max(0, r(t)); }, zero, zero, T, { fillColor: C.fillGreen, fillOpacity: 1 });
      region(board, function (t) { return Math.min(0, r(t)); }, zero, zero, T, { fillColor: C.red, fillOpacity: 0.22 });
      board.create('functiongraph', [function (t) { return o.f(t); }, 0, o.max], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('segment', [[T, 0], [T, function () { return r(st.T); }]], { strokeColor: C.orange, dash: 2, strokeWidth: 2, fixed: true });
      board.create('text', [function () { return o.bbox[0] + (o.bbox[2] - o.bbox[0]) * 0.05; }, function () { return o.bbox[1] - (o.bbox[1] - o.bbox[3]) * 0.06; }, function () { return 'r(t) — đơn vị ' + o.ru + '; diện tích tô = lượng tích lũy (' + o.unit + ')'; }], { color: C.muted, fontSize: 12, fixed: true });
      P = board.create('glider', [st.T, 0, board.defaultAxes.x], { name: 'T', size: 5, color: C.orange, label: { offset: [-4, -16] } });
      P.on('drag', function () { st.T = Math.max(0, Math.min(o.max, Math.round(P.X() * 100) / 100)); sT.set(st.T); refresh(); });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      var k = Math.min(1, (t - st.t0) / 4000); st.T = cx().max * k; sT.set(st.T); if (P) P.moveTo([st.T, 0]); refresh();
      if (k >= 1) st.playing = false;
    });
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return { st: st, Q: Q(st.T) }; };
  });
})();
