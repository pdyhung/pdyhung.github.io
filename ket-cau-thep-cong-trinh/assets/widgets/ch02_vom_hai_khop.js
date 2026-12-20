(function () {
  'use strict';
  /* Vòm thép parabol y = 4f x(L − x)/L²: hai khớp gối cố định, hai khớp có thanh căng, hoặc ba khớp.
     Hai khớp: giả thiết I = Ic/cosφ → H = H0/(1 + κ), H0 = ∫M0·y dx / ∫y² dx, κ = 15 Ic/(8 f²)·(1/Ac + 1/At).
     M = M0 − H y vẽ dọc trục vòm về phía thớ căng; so sánh với M0 của dầm đơn giản cùng nhịp (cùng tỷ lệ). */
  GeoWidget.register('ch02_vom_hai_khop', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L2 = GeoWidget.ch02;
    var D = { kind: cfg.kind || 'tie', L: cfg.L || 48, f: cfg.f || 8, load: cfg.load || 'full', q: cfg.q != null ? cfg.q : 20, P: cfg.P || 200, a: cfg.a != null ? cfg.a : 12,
      At: cfg.At || 50, Ic: cfg.Ic || 200000, Ac: cfg.Ac || 200, diag: cfg.diag || 'M' };
    var st = JSON.parse(JSON.stringify(D));
    var sK = ui.select({ label: 'Sơ đồ vòm', value: st.kind, options: [['tie', 'Hai khớp, có thanh căng (gối cố định + gối di động)'], ['two', 'Hai khớp, hai gối cố định (mố cứng)'], ['three', 'Ba khớp (khớp ở đỉnh)']], onChange: function (v) { st.kind = v; redraw(); } });
    var sLd = ui.select({ label: 'Tải trọng', value: st.load, options: [['full', 'Tải đều q trên toàn nhịp'], ['half', 'Tải đều q trên nửa nhịp trái'], ['P', 'Lực tập trung P']], onChange: function (v) { st.load = v; redraw(); } });
    var sDg = ui.select({ label: 'Hiển thị', value: st.diag, options: [['M', 'Mômen M (vòm) và M₀ (dầm cùng nhịp)'], ['N', 'Lực dọc N'], ['none', 'Chỉ sơ đồ']], onChange: function (v) { st.diag = v; redraw(); } });
    var sL = ui.slider({ label: 'Nhịp L', min: 20, max: 100, step: 2, value: st.L, unit: 'm', onInput: function (v) { st.L = v; st.f = Math.min(st.f, v / 2); st.a = Math.min(st.a, v); sf.set(st.f); sa.set(st.a); redraw(); } });
    var sf = ui.slider({ label: 'Mũi tên vòm f', min: 2, max: 40, step: 0.5, value: st.f, decimals: 1, unit: 'm', onInput: function (v) { st.f = Math.min(v, st.L / 2); redraw(); } });
    var sq = ui.slider({ label: 'Tải đều q (theo phương ngang)', min: 0, max: 40, step: 1, value: st.q, unit: 'kN/m', onInput: function (v) { st.q = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực P (khi chọn lực tập trung)', min: 0, max: 400, step: 10, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sa = ui.slider({ label: 'Vị trí lực P (tính từ A)', min: 0, max: 100, step: 1, value: st.a, unit: 'm', onInput: function (v) { st.a = Math.min(v, st.L); redraw(); } });
    var sAt = ui.slider({ label: 'Diện tích thanh căng A_t', min: 10, max: 200, step: 5, value: st.At, unit: 'cm²', onInput: function (v) { st.At = v; redraw(); } });
    var sIc = ui.slider({ label: 'Mômen quán tính vòm I_c (tại đỉnh)', min: 20000, max: 1000000, step: 10000, value: st.Ic, unit: 'cm⁴', onInput: function (v) { st.Ic = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sK.value = st.kind; sLd.value = st.load; sDg.value = st.diag; sL.set(st.L); sf.set(st.f); sq.set(st.q); sP.set(st.P); sa.set(st.a); sAt.set(st.At); sIc.set(st.Ic); redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'Tỷ số f/L'], ['H', 'Lực xô ngang H'], ['H0', 'H khi gối cứng, bỏ qua biến dạng dọc (H₀) ; κ'], ['M', '|M| lớn nhất trong vòm'], ['M0', 'M₀ lớn nhất của dầm đơn giản'], ['N', 'Lực dọc tại chân A ; B'], ['s', 'Ứng suất thanh căng σ = H/A_t']]);
    var g = null, xs = [];
    function solve() {
      g = L2.arch({ L: st.L, f: st.f, kind: st.kind === 'three' ? 'three' : 'two', Ic: st.Ic * 1e-8, Ac: st.Ac * 1e-4, At: st.kind === 'tie' ? st.At * 1e-4 : 0,
        load: { type: st.load, q: st.q, P: st.P, a: st.a } });
      xs = []; var n = 240;
      for (var i = 0; i <= n; i++) xs.push(st.L * i / n);
      if (st.load === 'P' && st.a > 0 && st.a < st.L) { xs.push(st.a - 1e-6, st.a + 1e-6); xs.sort(function (a, b) { return a - b; }); }
      g.Mabs = 0; g.M0max = 0;
      xs.forEach(function (x) { g.Mabs = Math.max(g.Mabs, Math.abs(g.M(x))); g.M0max = Math.max(g.M0max, Math.abs(g.M0(x))); });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-6, 20, 54, -30], axis: false, grid: false, ratio: 0.8, maxH: 540,
      hint: 'Biểu đồ M vẽ về phía thớ căng · Dưới: dầm đơn giản cùng nhịp, cùng tải, cùng tỷ lệ · N âm là nén', aria: 'Vòm thép parabol, lực xô và biểu đồ nội lực' });
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), u = L / 40, yb = -Math.max(0.3 * L, st.f * 0.9);
      var key = st.diag, fn = key === 'M' ? g.M : key === 'N' ? g.N : null, big = 0;
      if (fn) xs.forEach(function (x) { big = Math.max(big, Math.abs(fn(x))); });
      if (key === 'M') big = Math.max(big, g.M0max);
      var sc = (key === 'M' ? 0.18 : 0.1) * L / (big || 1);
      var col = key === 'M' ? C.blue : C.purple, fill = key === 'M' ? C.fillBlue : C.fillPurple;
      if (fn) {
        var sgn = key === 'M' ? -1 : 1, cx = [], cy = [];
        xs.forEach(function (x) { var t = Math.hypot(1, g.yp(x)), v = fn(x) * sc * sgn; cx.push(x - g.yp(x) / t * v); cy.push(g.y(x) + v / t); });
        var poly = xs.map(function (x) { return [x, g.y(x)]; });
        for (var k = xs.length - 1; k >= 0; k--) poly.push([cx[k], cy[k]]);
        board.create('polygon', poly, { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [cx, cy], { strokeColor: col, strokeWidth: 2, fixed: true, highlight: false });
        var imx = 0, imn = 0;
        xs.forEach(function (x, k) { if (fn(x) > fn(xs[imx])) imx = k; if (fn(x) < fn(xs[imn])) imn = k; });
        [imx, imn].forEach(function (k, qq) {
          var v = fn(xs[k]); if (Math.abs(v) < big * 0.03 || (qq === 1 && k === imx)) return;
          var x = xs[k], t = Math.hypot(1, g.yp(x)), off = v * sc * sgn + (v * sgn >= 0 ? 1 : -1) * u * 1.4;
          Mh.text([x - g.yp(x) / t * off, g.y(x) + off / t], GeoWidget.fmt(v, Math.abs(v) >= 100 ? 0 : 1), { color: col, size: 12 });
        });
      }
      board.create('curve', [xs.slice(), xs.map(g.y)], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      Mh.pin([0, 0], u);
      if (st.kind === 'tie') {
        Mh.roller([L, 0], u);
        Mh.line([0, 0], [L, 0], { color: C.green, width: 2.5 });
        Mh.text([L / 2, -u * 1.3], 'thanh căng: kéo H = ' + GeoWidget.fmt(g.H, 1) + ' kN', { color: C.green, size: 12 });
      } else {
        Mh.pin([L, 0], u);
        Mh.force([-u * 4.4, -u * 0.4], [-u * 1.1, -u * 0.4], 'H', { color: C.green, width: 2.5, labelAt: [-u * 3, u * 0.7], fontSize: 13 });
        Mh.force([L + u * 4.4, -u * 0.4], [L + u * 1.1, -u * 0.4], 'H', { color: C.green, width: 2.5, labelAt: [L + u * 3, u * 0.7], fontSize: 13 });
      }
      if (st.kind === 'three') Mh.dot([L / 2, st.f], { size: 4, fill: C.bg });
      Mh.text([-u * 1.8, u * 1.3], 'A', { size: 14 }); Mh.text([L + u * 1.8, u * 1.3], 'B', { size: 14 }); Mh.text([L / 2, st.f + u * 1.5], 'C', { size: 14 });
      var ytop = st.f + u * 3.4;
      if (st.load !== 'P' && st.q > 0) L2.loadRow(board, C, 0, st.load === 'half' ? L / 2 : L, ytop, u * 2, 'q = ' + st.q + ' kN/m', { gap: u * 1.6 });
      if (st.load === 'P' && st.P > 0) Mh.force([st.a, g.y(st.a) + u * 4.6], [st.a, g.y(st.a) + u * 0.4], 'P = ' + st.P, { labelAt: [st.a + u * 3, g.y(st.a) + u * 4.1], fontSize: 13 });
      if (key === 'M') {
        Mh.line([0, yb], [L, yb], { color: C.text, width: 3 });
        Mh.pin([0, yb], u * 0.8); Mh.roller([L, yb], u * 0.8);
        var by = xs.map(function (x) { return yb - g.M0(x) * sc; });
        board.create('polygon', [[0, yb]].concat(xs.map(function (x, k) { return [x, by[k]]; })).concat([[L, yb]]), { fixed: true, highlight: false, fillColor: C.fillOrange, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [xs.slice(), by], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
        Mh.text([L / 2, yb + u * 1.4], 'dầm đơn giản cùng nhịp: M₀ (cùng tỷ lệ)', { color: C.orange, size: 12 });
        var k0 = 0; xs.forEach(function (x, k) { if (Math.abs(g.M0(x)) > Math.abs(g.M0(xs[k0]))) k0 = k; });
        Mh.text([xs[k0], by[k0] - u * 1.4], GeoWidget.fmt(g.M0(xs[k0]), 0), { color: C.orange, size: 12 });
      }
    }
    var lastBB = '';
    function redraw() {
      solve();
      var f = function (x) { return GeoWidget.fmt(x, Math.abs(x) >= 100 ? 1 : 2); };
      out('r', '1/' + GeoWidget.fmt(st.L / st.f, 2));
      out('H', f(g.H) + ' kN');
      out('H0', st.kind === 'three' ? '— (ba khớp: H = M₀(C)/f, không phụ thuộc độ cứng)' : f(g.H0) + ' kN ; κ = ' + GeoWidget.fmt(g.kappa, 4));
      out('M', f(g.Mabs) + ' kN·m'); out('M0', f(g.M0max) + ' kN·m');
      out('N', f(g.N(0)) + ' ; ' + f(g.N(st.L)) + ' kN');
      out('s', st.kind === 'tie' ? f(g.H * 10 / st.At) + ' MPa' : '— (không có thanh căng)');
      if (B) {
        var L = st.L, u = L / 40, bot = st.diag === 'M' ? -Math.max(0.3 * L, st.f * 0.9) - 0.27 * L : -0.14 * L;
        var bb = [-0.15 * L, st.f + u * 7.5, 1.15 * L, bot];
        bb = GeoWidget.ch02.fit(ui, bb, 0.8, 540); var s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, H: g.H, H0: g.H0, kappa: g.kappa, Mabs: g.Mabs }; };
  });
})();
