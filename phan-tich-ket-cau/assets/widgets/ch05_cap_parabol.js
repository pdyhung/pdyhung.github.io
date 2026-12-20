(function () {
  'use strict';
  /* Dây cáp chịu tải phân bố đều theo phương ngang (cầu treo): đường parabol.
     H = wL²/(8f) với f là độ võng giữa nhịp đo từ dây cung; T lớn nhất ở gối cao hơn; chiều dài dây tính bằng tích phân số.
     Tuỳ chọn so sánh với dây xích (tải theo chiều dài dây) có cùng nhịp và độ võng. */
  GeoWidget.register('ch05_cap_parabol', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { L: cfg.L || 100, f: cfg.f || 10, w: cfg.w || 20, h: cfg.h || 0, cat: !!cfg.cat };
    var st = JSON.parse(JSON.stringify(D));
    var sL = ui.slider({ label: 'Nhịp L', min: 20, max: 200, step: 5, value: st.L, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var sf = ui.slider({ label: 'Độ võng giữa nhịp f (từ dây cung)', min: 1, max: 40, step: 0.5, value: st.f, decimals: 1, unit: 'm', onInput: function (v) { st.f = v; redraw(); } });
    var sw = ui.slider({ label: 'Tải phân bố w (theo phương ngang)', min: 1, max: 60, step: 1, value: st.w, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sh = ui.slider({ label: 'Gối B cao hơn gối A: Δh', min: 0, max: 30, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var cC = ui.checkbox('So sánh với dây xích cùng nhịp, cùng độ võng (khi Δh = 0)', st.cat, function (v) { st.cat = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sL.set(st.L); sf.set(st.f); sw.set(st.w); sh.set(st.h); cC.checked = st.cat; redraw(); }, 'btn secondary');
    var out = ui.readout([['H', 'Lực căng ngang H = wL²/(8f)'], ['V', 'Phản lực đứng V<sub>A</sub> ; V<sub>B</sub>'], ['T', 'Lực căng tại A ; tại B (lớn nhất)'], ['Tm', 'Lực căng nhỏ nhất (điểm thấp nhất)'], ['s', 'Chiều dài dây (tích phân) / công thức gần đúng']]);
    var g = {};
    function y(x) { return st.h * x / st.L - 4 * st.f * x * (st.L - x) / (st.L * st.L); }
    function yp(x) { return st.h / st.L - 4 * st.f * (st.L - 2 * x) / (st.L * st.L); }
    function solve() {
      var L = st.L, w = st.w;
      g.H = w * L * L / (8 * st.f);
      g.VA = w * L / 2 - g.H * st.h / L; g.VB = w * L / 2 + g.H * st.h / L;
      g.TA = Math.hypot(g.H, g.VA); g.TB = Math.hypot(g.H, g.VB);
      var x0 = L / 2 - st.h * L / (8 * st.f);                // điểm có tiếp tuyến nằm ngang
      g.x0 = x0; g.Tmin = x0 >= 0 && x0 <= L ? g.H : Math.min(g.TA, g.TB);
      var n = 400, s = 0;
      for (var i = 0; i < n; i++) { var a = L * i / n, b = L * (i + 1) / n, m = (a + b) / 2; s += (b - a) / 6 * (Math.sqrt(1 + yp(a) * yp(a)) + 4 * Math.sqrt(1 + yp(m) * yp(m)) + Math.sqrt(1 + yp(b) * yp(b))); }
      g.s = s; var r = st.f / L; g.sApprox = L * (1 + 8 / 3 * r * r - 32 / 5 * r * r * r * r);
      // dây xích: f = a(cosh(L/2a) − 1), giải a bằng chia đôi
      if (st.cat && st.h === 0) {
        var lo = 0.01 * L, hi = 1e4 * L;
        for (var k = 0; k < 200; k++) { var mid = Math.sqrt(lo * hi); if (mid * (Math.cosh(L / (2 * mid)) - 1) > st.f) lo = mid; else hi = mid; }
        g.a = Math.sqrt(lo * hi);
      } else g.a = null;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-15, 30, 115, -25], axis: false, grid: false, ratio: 0.5, maxH: 420,
      hint: 'Tỷ lệ đứng và ngang như nhau · Nét đứt xám: dây cung · Nét cam: dây xích cùng độ võng', aria: 'Dây cáp parabol chịu tải đều' });
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), u = L / 60, xs = [], ys = [], i;
      for (i = 0; i <= 120; i++) { var x = L * i / 120; xs.push(x); ys.push(y(x)); }
      // tải đều phía trên (dạng hàng mũi tên, truyền xuống qua dây treo)
      var top = Math.max(0, st.h) + 0.2 * L * 0.5 + u * 2;
      for (i = 0; i <= 12; i++) {
        var xi = L * i / 12;
        if (i > 0 && i < 12) Mh.line([xi, y(xi)], [xi, st.h * xi / L + u * 0.3], { color: C.muted, width: 1 });
        board.create('arrow', [[xi, top + u * 2.2], [xi, top]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.4, lastArrow: { type: 2, size: 3 } });
      }
      Mh.line([0, top + u * 2.2], [L, top + u * 2.2], { color: C.red, width: 1.4 });
      Mh.text([L / 2, top + u * 3.4], 'w = ' + st.w + ' kN/m (theo phương ngang)', { color: C.red, size: 13 });
      Mh.line([0, 0], [L, st.h], { color: C.muted, width: 1.2, dash: 2 });
      if (g.a) {
        var cx = [], cy = [];
        for (i = 0; i <= 120; i++) { var xx = L * i / 120; cx.push(xx); cy.push(g.a * (Math.cosh((xx - L / 2) / g.a) - Math.cosh(L / (2 * g.a)))); }
        board.create('curve', [cx, cy], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      }
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3.5, fixed: true, highlight: false });
      // trụ tháp
      [[0, 0], [L, st.h]].forEach(function (p, k) {
        var base = Math.min(-st.f - u * 3, -u * 6);
        Mh.poly([[p[0] - u * 0.6, base], [p[0] + u * 0.6, base], [p[0] + u * 0.6, p[1]], [p[0] - u * 0.6, p[1]]], { fill: C.bg, color: C.text, width: 1.5 });
        Mh.hatch([p[0] - u * 2, base], [p[0] + u * 2, base], [0, -1], u, 6);
        Mh.text([p[0] + (k ? 1 : -1) * u * 2.2, p[1] + u * 1.2], k ? 'B' : 'A', { size: 14 });
      });
      // độ võng f giữa nhịp
      Mh.line([L / 2, st.h / 2], [L / 2, y(L / 2)], { color: C.purple, width: 1.4, dash: 1 });
      Mh.text([L / 2 + u * 1.4, (st.h / 2 + y(L / 2)) / 2], 'f', { color: C.purple, size: 14 });
      if (g.x0 > 0 && g.x0 < L) { Mh.dot([g.x0, y(g.x0)], { size: 3, color: C.blue, fill: C.bg }); Mh.text([g.x0, y(g.x0) - u * 1.6], 'T = H', { color: C.blue, size: 12 }); }
      Mh.text([u * 3, -u * 1.4 + y(u * 3)], 'T<sub>A</sub>', { color: C.green, size: 12 });
      Mh.text([L - u * 3, st.h - u * 1.4 + (y(L - u * 3) - st.h)], 'T<sub>B</sub>', { color: C.green, size: 12 });
    }
    var lastBB = '';
    function redraw() {
      solve();
      var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 1 : d); };
      out('H', f(g.H) + ' kN'); out('V', f(g.VA) + ' ; ' + f(g.VB) + ' kN');
      out('T', f(g.TA) + ' ; ' + f(g.TB) + ' kN'); out('Tm', f(g.Tmin) + ' kN');
      out('s', f(g.s, 2) + ' m / ' + f(g.sApprox, 2) + ' m');
      if (B) {
        var L = st.L, u = L / 60, top = Math.max(0, st.h) + 0.1 * L + u * 6, bot = Math.min(-st.f - u * 3, -u * 6) - u * 3;
        var bb = [-0.12 * L, top, 1.12 * L, bot], s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
