(function () {
  'use strict';
  /* Widget ch10_cot_dai: cốt đai cột chữ nhật.
     TCVN 5574:2018: dsw ≥ max(0,25·dmax; 6 mm); s ≤ 15d và ≤ 500 mm; khi μ cốt dọc > 3%: s ≤ 10d và ≤ 300 mm (d: cốt dọc chịu nén nhỏ nhất).
     ACI 318-19: đai Φ10 cho cốt dọc ≤ Φ32, Φ13 cho thanh lớn hơn (25.7.2.2); s ≤ min(16db; 48dtie; cạnh nhỏ) (25.7.2.1);
     thanh góc và thanh xen kẽ được giữ bởi góc đai ≤ 135°, không thanh nào cách thanh được giữ quá 150 mm khoảng hở (25.7.2.3).
     Widget tìm các thanh cần giữ (thuật toán tham lam theo từng cạnh) và vẽ đai móc (crosstie).
     Cấu hình: {"b":500,"h":500,"nb":4,"nh":4,"d":25,"c":40} */
  GeoWidget.register('ch10_cot_dai', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 500, h: cfg.h || 500, nb: cfg.nb || 4, nh: cfg.nh || 4, d: cfg.d || 25, c: cfg.c || 40 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.b = ui.slider({ label: 'Cạnh b', min: 250, max: 1200, step: 25, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h', min: 250, max: 1200, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.nb = ui.slider({ label: 'Số thanh trên cạnh b (kể cả góc)', min: 2, max: 10, step: 1, value: st.nb, onInput: function (v) { st.nb = v; redraw(); } });
    W.nh = ui.slider({ label: 'Số thanh trên cạnh h (kể cả góc)', min: 2, max: 10, step: 1, value: st.nh, onInput: function (v) { st.nh = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.d), options: [14, 16, 18, 20, 22, 25, 28, 32, 36].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    W.c = ui.slider({ label: 'Lớp bảo vệ tới mặt ngoài đai', min: 20, max: 60, step: 1, value: st.c, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['mu', 'Cốt dọc ; μt'], ['t', 'TCVN: dsw tối thiểu ; s lớn nhất'], ['a', 'ACI: đai ; s lớn nhất = min(16db; 48dtie; cạnh nhỏ)'],
      ['cl', 'ACI: khoảng hở giữa hai thanh cạnh nhau (cạnh b ; cạnh h)'], ['x', 'ACI: số đai móc thêm (theo phương b ; phương h)']]);
    var g = {};
    // thanh nào trên một cạnh n thanh cần được giữ (true), góc luôn giữ; khoảng hở giữa hai thanh liền kề = clr
    function support(n, clr, db) {
      var S = [], i;
      for (i = 0; i < n; i++) S.push(i === 0 || i === n - 1);
      for (i = 1; i < n - 1; i++) {
        if (!S[i - 1]) { S[i] = true; continue; }      // không để hai thanh liền nhau cùng không được giữ
        if (clr > 150) S[i] = true;                     // xa hơn 150 mm khoảng hở tới thanh được giữ
      }
      // thanh cuối trước góc phải: đã kề góc nên luôn đạt
      return S;
    }
    function solve() {
      var b = st.b, h = st.h, d = st.d;
      g.dt = d <= 32 ? 10 : 13;
      g.a = st.c + g.dt + d / 2;
      g.sec = L.rect({ b: b, h: h, a: g.a, nb: st.nb, nh: st.nh, d: d });
      g.mu = g.sec.As / (b * h) * 100;
      g.dswT = Math.max(0.25 * d, 6);
      g.sT = g.mu > 3 ? Math.min(10 * d, 300) : Math.min(15 * d, 500);
      g.sA = L.aci.tieSpacing(d, g.dt, Math.min(b, h));
      g.sb = (b - 2 * g.a) / (st.nb - 1); g.sh = (h - 2 * g.a) / (st.nh - 1);
      g.Sb = support(st.nb, g.sb - d); g.Sh = support(st.nh, g.sh - d);
      g.xb = g.Sb.filter(function (v, i) { return v && i > 0 && i < st.nb - 1; }).length;  // đai móc chạy theo phương h, giữ thanh trên cạnh b
      g.xh = g.Sh.filter(function (v, i) { return v && i > 0 && i < st.nh - 1; }).length;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-700, 700, 700, -700], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 480,
      hint: 'Cam: đai bao và đai móc (crosstie) theo ACI · Thanh xanh: được góc đai giữ · Thanh xám: không cần giữ (cách thanh được giữ ≤ 150 mm khoảng hở)',
      aria: 'Bố trí cốt đai và đai móc của cột chữ nhật theo quy tắc 150 mm của ACI' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), b = st.b, h = st.h, M = Math.max(b, h) * 0.62, o = st.c + g.dt / 2, w = Math.max(1.5, g.dt / 4);
      board.setBoundingBox([-M * 1.15, M * 1.05, M * 1.15, -M * 1.05], true);
      Mh.poly([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2]], { fill: C.bg, color: C.text, width: 2 });
      Mh.poly([[-b / 2 + o, -h / 2 + o], [b / 2 - o, -h / 2 + o], [b / 2 - o, h / 2 - o], [-b / 2 + o, h / 2 - o]], { fill: 'none', opacity: 0, color: C.orange, width: w });
      var xb = -b / 2 + g.a, yb = -h / 2 + g.a, i, hk = Math.min(b, h) * 0.06;
      // đai móc theo phương h (giữ thanh trung gian trên hai cạnh b)
      for (i = 1; i < st.nb - 1; i++) if (g.Sb[i]) {
        var x = xb + i * g.sb, y1 = -h / 2 + o, y2 = h / 2 - o;
        Mh.line([x, y1], [x, y2], { color: C.orange, width: w });
        Mh.line([x, y2], [x + hk * 0.7, y2 - hk * 0.7], { color: C.orange, width: w });      // móc 135°
        Mh.line([x, y1 + w * 2], [x - hk, y1 + w * 2], { color: C.orange, width: w });      // móc 90° (đầu kia, xen kẽ)
      }
      for (i = 1; i < st.nh - 1; i++) if (g.Sh[i]) {
        var yy = yb + i * g.sh, x1 = -b / 2 + o, x2 = b / 2 - o;
        Mh.line([x1, yy], [x2, yy], { color: C.orange, width: w });
        Mh.line([x2, yy], [x2 - hk * 0.7, yy + hk * 0.7], { color: C.orange, width: w });
        Mh.line([x1 + w * 2, yy], [x1 + w * 2, yy - hk], { color: C.orange, width: w });
      }
      g.sec.bars.forEach(function (r) {
        var ib = Math.round((r.x - xb) / (g.sb || 1)), ih = Math.round((r.y - yb) / (g.sh || 1)), onB = Math.abs(Math.abs(r.y) - (h / 2 - g.a)) < 1, onH = Math.abs(Math.abs(r.x) - (b / 2 - g.a)) < 1;
        var sup = (onB && g.Sb[ib]) || (onH && g.Sh[ih]);
        var col = sup ? C.blue : C.muted;
        board.create('circle', [[r.x, r.y], r.d / 2], { fixed: true, highlight: false, strokeColor: col, fillColor: col, fillOpacity: 0.85, strokeWidth: 1 });
      });
      Mh.dim([-b / 2, -h / 2], [b / 2, -h / 2], 'b = ' + b, [0, -M * 0.12], { ty: -M * 0.06, size: 12 });
      Mh.dim([b / 2, -h / 2], [b / 2, h / 2], 'h = ' + h, [M * 0.12, 0], { tx: M * 0.1, ty: 0, size: 12 });
      Mh.text([0, h / 2 + M * 0.12], 'Khoảng hở thanh cạnh b: ' + F(g.sb - st.d, 0) + ' mm ; cạnh h: ' + F(g.sh - st.d, 0) + ' mm', { size: 12, color: C.muted });
    }
    function redraw() {
      solve();
      out('mu', L.barsText(g.sec) + ' ; ' + F(g.mu, 2) + '%');
      var std = [6, 8, 10, 12, 14, 16].filter(function (v) { return v >= g.dswT - 1e-9; })[0];
      out('t', 'Φ' + std + ' trở lên (≥ ' + F(g.dswT, 2) + ' mm) ; ' + F(g.sT, 0) + ' mm' + (g.mu > 3 ? ' (μ > 3%: 10d và 300)' : ' (15d và 500)'));
      out('a', 'Φ' + g.dt + ' ; ' + F(g.sA, 0) + ' mm');
      out('cl', F(g.sb - st.d, 0) + ' mm ; ' + F(g.sh - st.d, 0) + ' mm');
      out('x', g.xb + ' ; ' + g.xh + ((g.xb + g.xh) ? '' : ' (đai bao là đủ)'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { dswT: g.dswT, sT: g.sT, sA: g.sA, xb: g.xb, xh: g.xh, Sb: g.Sb, Sh: g.Sh, clb: g.sb - st.d }; };
    redraw();
  });
})();
