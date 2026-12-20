(function () {
  'use strict';
  /* Widget ch10_bo_tri: kiểm tra cấu tạo cốt dọc của tiết diện chữ nhật theo TCVN 5574:2018 và ACI 318-19.
     TCVN: lớp bảo vệ cốt dọc ≥ 20 mm và ≥ d; khoảng hở ≥ 50 mm; khoảng cách tim ≤ 400 mm; μ mỗi phía ≥ μmin(λ) (0,1% → 0,25%).
     ACI : 1% ≤ ρg ≤ 8% (10.6.1.1); ≥ 4 thanh (10.7.3.1); khoảng hở ≥ max(40; 1,5db; 4/3 cốt liệu) (25.2.3); lớp bảo vệ tới đai ≥ 40 mm.
     Cấu hình: {"b":400,"h":600,"nb":3,"nh":4,"d":22,"c":30,"dt":8,"agg":20,"l0":2.52} */
  GeoWidget.register('ch10_bo_tri', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 400, h: cfg.h || 600, nb: cfg.nb || 3, nh: cfg.nh || 4, d: cfg.d || 22, c: cfg.c || 30, dt: cfg.dt || 8, agg: cfg.agg || 20, l0: cfg.l0 || 2.52 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.b = ui.slider({ label: 'Cạnh b', min: 200, max: 1000, step: 25, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h', min: 200, max: 1200, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.nb = ui.slider({ label: 'Số thanh trên cạnh b (kể cả góc)', min: 2, max: 10, step: 1, value: st.nb, onInput: function (v) { st.nb = v; redraw(); } });
    W.nh = ui.slider({ label: 'Số thanh trên cạnh h (kể cả góc)', min: 2, max: 12, step: 1, value: st.nh, onInput: function (v) { st.nh = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.d), options: [12, 14, 16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    W.c = ui.slider({ label: 'Lớp bê tông bảo vệ tới mặt ngoài cốt đai', min: 15, max: 60, step: 1, value: st.c, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    W.dt = ui.select({ label: 'Đường kính cốt đai', value: String(st.dt), options: [6, 8, 10, 12, 14].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.dt = +v; redraw(); } });
    W.agg = ui.slider({ label: 'Cỡ hạt cốt liệu lớn nhất', min: 10, max: 40, step: 1, value: st.agg, unit: 'mm', onInput: function (v) { st.agg = v; redraw(); } });
    W.l0 = ui.slider({ label: 'Chiều dài tính toán l0 (để tính λ)', min: 1, max: 12, step: 0.01, decimals: 2, value: st.l0, unit: 'm', onInput: function (v) { st.l0 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['sec', 'Cốt dọc ; As ; μt = As/(b·h)'], ['sp', 'Khoảng hở theo cạnh b ; cạnh h (mm)'], ['t1', 'TCVN: lớp bảo vệ cốt dọc ; khoảng hở ≥ 50 ; tim ≤ 400'],
      ['t2', 'TCVN: λ lớn nhất ; μmin mỗi phía ; μ phía b ; μ phía h'], ['a1', 'ACI: ρg trong 1–8% ; số thanh ≥ 4'], ['a2', 'ACI: khoảng hở tối thiểu ; lớp bảo vệ tới đai ≥ 40']]);
    var g = {};
    function solve() {
      var b = st.b, h = st.h, a = st.c + st.dt + st.d / 2;
      g.a = a; g.sec = L.rect({ b: b, h: h, a: a, nb: st.nb, nh: st.nh, d: st.d });
      g.sb = (b - 2 * a) / (st.nb - 1); g.sh = (h - 2 * a) / (st.nh - 1);
      g.cb = g.sb - st.d; g.ch = g.sh - st.d;
      g.cov = st.c + st.dt;
      var Ab = L.barArea(st.d);
      g.lam = st.l0 * 1000 / (0.289 * Math.min(b, h));
      g.mumin = L.tcvn.muMin(g.lam);
      g.muB = st.nb * Ab / (b * (h - a)) * 100;  // lớp thép trên cạnh b (chịu uốn quanh trục x)
      g.muH = st.nh * Ab / (h * (b - a)) * 100;
      g.rho = g.sec.As / (b * h);
      g.amin = Math.max(40, 1.5 * st.d, 4 / 3 * st.agg);
      g.okT = [g.cov >= 20 && g.cov >= st.d, Math.min(g.cb, g.ch) >= 50, Math.max(g.sb, g.sh) <= 400, g.muB >= g.mumin && g.muH >= g.mumin];
      g.okA = [g.rho >= 0.01 && g.rho <= 0.08, g.sec.bars.length >= 4, Math.min(g.cb, g.ch) >= g.amin, st.c >= 40];
    }
    var B = GeoWidget.board2d(ui, { bbox: [-700, 700, 700, -700], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 480,
      hint: 'Tiết diện với cốt đai (nét cam) và cốt dọc; nhãn đỏ là khoảng hở chưa đạt TCVN hoặc ACI',
      aria: 'Tiết diện cột chữ nhật với bố trí cốt dọc và cốt đai' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), b = st.b, h = st.h, M = Math.max(b, h) * 0.62;
      board.setBoundingBox([-M * 1.15, M * 1.05, M * 1.15, -M * 1.05], true);
      Mh.poly([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2]], { fill: C.bg, color: C.text, width: 2 });
      var o = st.c + st.dt / 2;
      Mh.poly([[-b / 2 + o, -h / 2 + o], [b / 2 - o, -h / 2 + o], [b / 2 - o, h / 2 - o], [-b / 2 + o, h / 2 - o]], { fill: 'none', opacity: 0, color: C.orange, width: Math.max(1.5, st.dt / 4) });
      g.sec.bars.forEach(function (r) { board.create('circle', [[r.x, r.y], r.d / 2], { fixed: true, highlight: false, strokeColor: C.blue, fillColor: C.blue, fillOpacity: 0.85, strokeWidth: 1 }); });
      Mh.dim([-b / 2, -h / 2], [b / 2, -h / 2], 'b = ' + b, [0, -M * 0.12], { ty: -M * 0.06, size: 12 });
      Mh.dim([b / 2, -h / 2], [b / 2, h / 2], 'h = ' + h, [M * 0.12, 0], { tx: M * 0.1, ty: 0, size: 12 });
      var badB = g.cb < 50 || g.cb < g.amin, badH = g.ch < 50 || g.ch < g.amin;
      var y0 = h / 2 - g.a;
      if (st.nb > 1) Mh.text([-b / 2 + g.a + g.sb / 2, y0 + M * 0.09], F(g.cb, 0), { size: 12, color: badB ? C.red : C.green });
      var x0 = -b / 2 + g.a;
      if (st.nh > 1) Mh.text([x0 - M * 0.08, h / 2 - g.a - g.sh / 2], F(g.ch, 0), { size: 12, color: badH ? C.red : C.green, ax: 'right' });
    }
    function tick(v) { return v ? '✓' : '✗'; }
    function redraw() {
      solve();
      out('sec', L.barsText(g.sec) + ' ; ' + F(g.sec.As, 0) + ' mm² ; ' + F(g.rho * 100, 2) + '%');
      out('sp', F(g.cb, 0) + ' ; ' + F(g.ch, 0));
      out('t1', F(g.cov, 0) + ' mm ' + tick(g.okT[0]) + ' ; ' + tick(g.okT[1]) + ' ; ' + F(Math.max(g.sb, g.sh), 0) + ' mm ' + tick(g.okT[2]));
      out('t2', F(g.lam, 1) + ' ; ' + F(g.mumin, 3) + '% ; ' + F(g.muB, 2) + '% ; ' + F(g.muH, 2) + '% ' + tick(g.okT[3]));
      out('a1', F(g.rho * 100, 2) + '% ' + tick(g.okA[0]) + ' ; ' + g.sec.bars.length + ' ' + tick(g.okA[1]));
      out('a2', F(g.amin, 0) + ' mm ' + tick(g.okA[2]) + ' ; ' + st.c + ' mm ' + tick(g.okA[3]));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { cb: g.cb, ch: g.ch, rho: g.rho, mumin: g.mumin, okT: g.okT, okA: g.okA }; };
    redraw();
  });
})();
