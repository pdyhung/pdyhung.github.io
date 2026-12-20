(function () {
  'use strict';
  /* Widget ch09_tiet_dien_L: dựng tiết diện chữ L, chữ T hoặc vách ngắn chữ nhật từ vài kích thước, tự rải cốt dọc theo chu vi,
     tính đặc trưng hình học (trọng tâm, Ix, Iy, Ixy, trục chính) và vẽ đường đồng mức Mx–My tại lực dọc N
     (tương thích biến dạng, TCVN 5574:2018 hoặc ACI 318-19 thiết kế). Có điểm (Mx ; My) để kiểm tra.
     Cấu hình JSON (tuỳ chọn): {"shape":"L"|"T"|"W","A":600,"B":600,"t":250,"a":45,"d":20,"s":200,"code":"tcvn","N":2000,"Mx":150,"My":150} */
  GeoWidget.register('ch09_tiet_dien_L', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { shape: cfg.shape || 'L', A: cfg.A || 600, B: cfg.B || 600, t: cfg.t || 250, a: cfg.a || 45, d: cfg.d || 20, s: cfg.s || 200,
      code: cfg.code || 'tcvn', Bc: cfg.Bc || 'B25', thep: cfg.thep || 'CB400-V', fc: cfg.fc || 28,
      N: cfg.N != null ? cfg.N : 2000, Mx: cfg.Mx != null ? cfg.Mx : 150, My: cfg.My != null ? cfg.My : 150 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.shape = ui.select({ label: 'Hình dạng tiết diện', value: st.shape, options: [['L', 'Chữ L (cột góc)'], ['T', 'Chữ T (cột biên)'], ['W', 'Vách ngắn chữ nhật']], onChange: function (v) { st.shape = v; redraw(); } });
    W.A = ui.slider({ label: 'Cạnh A (ngang, theo x)', min: 300, max: 1500, step: 25, value: st.A, unit: 'mm', onInput: function (v) { st.A = v; redraw(); } });
    W.B = ui.slider({ label: 'Cạnh B (đứng, theo y; vách: không dùng)', min: 300, max: 1500, step: 25, value: st.B, unit: 'mm', onInput: function (v) { st.B = v; redraw(); } });
    W.t = ui.slider({ label: 'Bề dày nhánh t', min: 150, max: 400, step: 10, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.d), options: [12, 14, 16, 18, 20, 22, 25, 28].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    W.s = ui.slider({ label: 'Khoảng cách thanh lớn nhất khi rải', min: 100, max: 400, step: 10, value: st.s, unit: 'mm', onInput: function (v) { st.s = v; redraw(); } });
    W.code = ui.select({ label: 'Tiêu chuẩn', value: st.code, options: [['tcvn', 'TCVN 5574:2018 (B25, CB400-V)'], ['aci', 'ACI 318-19 thiết kế (f\'c 28, fy 420)']], onChange: function (v) { st.code = v; redraw(); } });
    W.N = ui.slider({ label: 'Lực dọc N (nén +)', min: 0, max: 8000, step: 50, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.Mx = ui.slider({ label: 'Mômen Mx (nén thớ y+ khi dương)', min: -800, max: 800, step: 5, value: st.Mx, unit: 'kN·m', onInput: function (v) { st.Mx = v; redraw(); } });
    W.My = ui.slider({ label: 'Mômen My (nén thớ x+ khi dương)', min: -800, max: 800, step: 5, value: st.My, unit: 'kN·m', onInput: function (v) { st.My = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k], v = st[k]; if (w.set) w.set(v); else w.value = String(v); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['g', 'Diện tích Ag ; cốt dọc As ; μ'], ['c', 'Trọng tâm (đo từ mép trái, mép dưới)'], ['I', 'Ix ; Iy ; Ixy (×10⁹ mm⁴)'],
      ['p', 'Trục chính: góc với trục x ; I₁ ; I₂ (×10⁹ mm⁴)'], ['mx', 'Khả năng Mx⁺ ; Mx⁻ tại N (My = 0)'], ['my', 'Khả năng My⁺ ; My⁻ tại N (Mx = 0)'], ['k', 'Điểm (Mx ; My): hệ số sử dụng']]);

    function edgeBars(off, d, smax) {
      var bars = [];
      for (var i = 0; i < off.length; i++) {
        var P = off[i], Q = off[(i + 1) % off.length], len = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = Math.max(1, Math.ceil(len / smax - 1e-9));
        for (var k = 0; k < n; k++) bars.push([P[0] + (Q[0] - P[0]) * k / n, P[1] + (Q[1] - P[1]) * k / n, d]);
      }
      return bars;
    }
    function geom() {
      var A = st.A, B = st.B, t = Math.min(st.t, A - 60, st.shape === 'W' ? 1e9 : B - 60), a = st.a, poly, off;
      if (st.shape === 'L') {
        poly = [[0, 0], [A, 0], [A, t], [t, t], [t, B], [0, B]];
        off = [[a, a], [A - a, a], [A - a, t - a], [t - a, t - a], [t - a, B - a], [a, B - a]];
      } else if (st.shape === 'T') {
        var h1 = B - t, x0 = (A - t) / 2;  // bản cánh rộng A ở trên, sườn rộng t, tổng chiều cao B
        poly = [[x0, 0], [x0 + t, 0], [x0 + t, h1], [A, h1], [A, B], [0, B], [0, h1], [x0, h1]];
        off = [[x0 + a, a], [x0 + t - a, a], [x0 + t - a, h1 + a], [A - a, h1 + a], [A - a, B - a], [a, B - a], [a, h1 + a], [x0 + a, h1 + a]];
      } else {
        poly = [[0, 0], [A, 0], [A, t], [0, t]];
        off = [[a, a], [A - a, a], [A - a, t - a], [a, t - a]];
      }
      // trọng tâm đo từ góc trái dưới (trước khi L.poly dời gốc)
      var c = L.areaCen(poly);
      var sec = L.poly(poly, edgeBars(off, st.d, st.s));
      sec.cx0 = c.x; sec.cy0 = c.y;
      // Ixy quanh trọng tâm
      var p = sec.poly, I = 0;
      for (var i = 0; i < p.length; i++) { var u = p[i], v = p[(i + 1) % p.length], cr = u[0] * v[1] - v[0] * u[1]; I += (u[0] * v[1] + 2 * u[0] * u[1] + 2 * v[0] * v[1] + v[0] * u[1]) * cr; }
      sec.Ixy = I / 24;
      var avg = (sec.Ix + sec.Iy) / 2, R = Math.hypot((sec.Ix - sec.Iy) / 2, sec.Ixy);
      sec.I1 = avg + R; sec.I2 = avg - R;
      sec.ang = 0.5 * Math.atan2(-2 * sec.Ixy, sec.Ix - sec.Iy) * 180 / Math.PI; // góc của trục có I lớn nhất so với trục x
      return sec;
    }
    function rayCap(ct, ux, uy) {
      var best = null;
      for (var i = 0; i < ct.length; i++) {
        var P = ct[i], Q = ct[(i + 1) % ct.length], ex = Q.Mx - P.Mx, ey = Q.My - P.My, den = ux * ey - uy * ex;
        if (Math.abs(den) < 1e-12) continue;
        var tt = (P.Mx * ey - P.My * ex) / den, s = (P.Mx * uy - P.My * ux) / den;
        if (tt > 0 && s >= -1e-9 && s <= 1 + 1e-9 && (best == null || tt < best)) best = tt;
      }
      return best;
    }
    var g = {};
    function solve() {
      g.sec = geom();
      g.mat = st.code === 'aci' ? L.aciMat(st.fc, 420) : L.tcvnMat(st.Bc, st.thep);
      var des = st.code === 'aci';
      g.Nmax = des ? 0.65 * L.PnMax(g.sec, g.mat) : L.N0(g.sec, g.mat);
      g.ct = L.contour(g.sec, g.mat, st.N, { design: des, nTh: 72 });
      g.cap = {};
      if (g.ct.length > 2) {
        g.cap.xp = rayCap(g.ct, 1, 0); g.cap.xm = rayCap(g.ct, -1, 0); g.cap.yp = rayCap(g.ct, 0, 1); g.cap.ym = rayCap(g.ct, 0, -1);
        var Mm = Math.hypot(st.Mx, st.My);
        g.k = Mm < 1e-9 ? 0 : Mm / rayCap(g.ct, st.Mx / Mm, st.My / Mm);
      } else g.k = st.N / g.Nmax;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1.3, 1.35, 4.05, -1.35], axis: false, grid: false, keepAspect: true, ratio: 0.55, maxH: 460,
      hint: 'Trái: tiết diện, trọng tâm, trục chính (tím) · Phải: đường đồng mức Mx–My tại N (kN·m), điểm xanh lá: đạt, đỏ: không đạt',
      aria: 'Tiết diện chữ L hoặc chữ T với cốt thép và đường đồng mức khả năng chịu mômen hai phương' });
    function nice(span) { var p = Math.pow(10, Math.floor(Math.log10(span / 4))), r = span / 4 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = g.sec;
      // ---- tiết diện (bên trái), tỉ lệ đều ----
      var xs = s.poly.map(function (q) { return q[0]; }), ys = s.poly.map(function (q) { return q[1]; });
      var xm = (Math.max.apply(null, xs) + Math.min.apply(null, xs)) / 2, ym = (Math.max.apply(null, ys) + Math.min.apply(null, ys)) / 2;
      var ext = Math.max(Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, ys) - Math.min.apply(null, ys));
      var k = 2.0 / ext, T = function (p) { return [(p[0] - xm) * k, (p[1] - ym) * k - 0.08]; };
      Mh.poly(s.poly.map(T), { fill: C.bg, color: C.text, width: 2 });
      s.bars.forEach(function (r) { var q = T([r.x, r.y]); board.create('circle', [q, Math.max(r.d / 2 * k, 0.018)], { fixed: true, highlight: false, strokeColor: C.blue, fillColor: C.blue, fillOpacity: 0.85, strokeWidth: 1 }); });
      var O = T([0, 0]);
      Mh.line([O[0] - 1.05, O[1]], [O[0] + 1.05, O[1]], { color: C.muted, width: 1, dash: 2 });
      Mh.line([O[0], O[1] - 1.05], [O[0], O[1] + 1.05], { color: C.muted, width: 1, dash: 2 });
      Mh.text([O[0] + 1.08, O[1]], 'x', { size: 13, color: C.muted, ax: 'left' });
      Mh.text([O[0], O[1] + 1.1], 'y', { size: 13, color: C.muted });
      if (Math.abs(s.Ixy) > 1e-3 * s.I1) {
        var r1 = s.ang * Math.PI / 180, c1 = [Math.cos(r1), Math.sin(r1)], c2 = [-Math.sin(r1), Math.cos(r1)];
        Mh.line([O[0] - c1[0] * 0.95, O[1] - c1[1] * 0.95], [O[0] + c1[0] * 0.95, O[1] + c1[1] * 0.95], { color: C.purple, width: 2 });
        Mh.line([O[0] - c2[0] * 0.7, O[1] - c2[1] * 0.7], [O[0] + c2[0] * 0.7, O[1] + c2[1] * 0.7], { color: C.purple, width: 2 });
        Mh.text([O[0] + c1[0] * 1.02, O[1] + c1[1] * 1.02], '1', { size: 13, color: C.purple, ax: 'left' });
        Mh.text([O[0] + c2[0] * 0.78, O[1] + c2[1] * 0.78], '2', { size: 13, color: C.purple, ax: 'left' });
      }
      Mh.dot(O, { color: C.red, size: 3 });
      Mh.text([0, -1.28], (st.shape === 'W' ? st.A + ' × ' + st.t : st.A + ' × ' + st.B + ', t = ' + st.t) + ' mm ; ' + L.barsText(s), { size: 12, color: C.muted });
      // ---- đường đồng mức (bên phải) ----
      var cx = 2.7, R0 = 1.18, Mmax = 10;
      g.ct.forEach(function (p) { Mmax = Math.max(Mmax, Math.abs(p.Mx), Math.abs(p.My)); });
      Mmax = Math.max(Mmax, Math.abs(st.Mx), Math.abs(st.My)) * 1.05;
      var km = R0 / Mmax, P = function (mx, my) { return [cx + mx * km, my * km]; }, step = nice(2 * Mmax), j;
      for (j = Math.ceil(-Mmax / step) * step; j <= Mmax + 1e-9; j += step) {
        Mh.line(P(j, -Mmax), P(j, Mmax), { color: C.border, width: 1 });
        Mh.line(P(-Mmax, j), P(Mmax, j), { color: C.border, width: 1 });
        if (Math.abs(j) > 1e-9) { Mh.text([P(j, 0)[0], -0.06], F(j, 0), { size: 10, color: C.muted, ay: 'top' }); Mh.text([cx - 0.03, P(0, j)[1]], F(j, 0), { size: 10, color: C.muted, ax: 'right' }); }
      }
      Mh.line(P(-Mmax, 0), P(Mmax, 0), { color: C.muted, width: 1.5 }); Mh.line(P(0, -Mmax), P(0, Mmax), { color: C.muted, width: 1.5 });
      Mh.text([cx + R0 + 0.02, 0.07], 'Mx', { size: 12, color: C.muted, ax: 'right', ay: 'bottom' });
      Mh.text([cx + 0.05, R0 + 0.06], 'My', { size: 12, color: C.muted, ax: 'left' });
      if (g.ct.length > 2) {
        var col = st.code === 'aci' ? C.orange : C.blue, fill = st.code === 'aci' ? C.fillOrange : C.fillBlue;
        board.create('polygon', g.ct.map(function (p) { return P(p.Mx, p.My); }), { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        var xx = g.ct.map(function (p) { return P(p.Mx, p.My)[0]; }), yy = g.ct.map(function (p) { return P(p.Mx, p.My)[1]; });
        xx.push(xx[0]); yy.push(yy[0]);
        board.create('curve', [xx, yy], { strokeColor: col, strokeWidth: 3, fixed: true, highlight: false });
      } else Mh.text([cx, 0.3], 'N vượt sức chịu nén lớn nhất', { size: 13, color: C.red });
      var ok = g.k <= 1;
      Mh.dot(P(st.Mx, st.My), { color: ok ? C.green : C.red, size: 5 });
      Mh.text([cx, -1.28], 'N = ' + F(st.N, 0) + ' kN', { size: 12, color: C.muted });
    }
    function redraw() {
      solve();
      var s = g.sec, c = g.cap, f = function (v) { return v == null ? '—' : F(v, 1); };
      out('g', F(s.Ag, 0) + ' mm² ; ' + F(s.As, 0) + ' mm² (' + s.bars.length + 'Φ' + st.d + ') ; ' + F(s.mu * 100, 2) + '%');
      out('c', F(s.cx0, 1) + ' mm ; ' + F(s.cy0, 1) + ' mm');
      out('I', F(s.Ix / 1e9, 3) + ' ; ' + F(s.Iy / 1e9, 3) + ' ; ' + F(s.Ixy / 1e9, 3));
      out('p', F(s.ang, 1) + '° ; ' + F(s.I1 / 1e9, 3) + ' ; ' + F(s.I2 / 1e9, 3));
      out('mx', f(c.xp) + ' ; ' + f(c.xm) + ' kN·m');
      out('my', f(c.yp) + ' ; ' + f(c.ym) + ' kN·m');
      out('k', 'k = ' + F(g.k, 3) + (g.k <= 1 ? ' ✓ đạt' : ' ✗ không đạt'));
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { Ag: g.sec.Ag, As: g.sec.As, n: g.sec.bars.length, Ixy: g.sec.Ixy, ang: g.sec.ang, cap: g.cap, k: g.k }; };
    redraw();
  });
})();
