(function () {
  'use strict';
  /* Vòm ba khớp trục parabol y = 4f x(L − x)/L², hai gối cố định cùng cao độ, khớp đỉnh ở giữa nhịp.
     V_A, V_B như dầm đơn giản; lực đẩy H = M0(L/2)/f; M = M0 − H y; Q = Q0 cosφ − H sinφ; N = −(Q0 sinφ + H cosφ).
     Biểu đồ M vẽ về phía thớ căng; so sánh với biểu đồ M0 của dầm đơn giản cùng nhịp (vẽ bên dưới, cùng tỷ lệ). */
  GeoWidget.register('ch05_vom_ba_khop', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { L: cfg.L || 24, f: cfg.f || 6, load: cfg.load || 'half', w: cfg.w || 10, P: cfg.P || 60, xP: cfg.xP != null ? cfg.xP : 6, diag: cfg.diag || 'M' };
    var st = JSON.parse(JSON.stringify(D));
    var sLd = ui.select({ label: 'Tải trọng', value: st.load, options: [['full', 'Tải đều w trên toàn nhịp'], ['half', 'Tải đều w trên nửa nhịp trái'], ['P', 'Lực tập trung P']], onChange: function (v) { st.load = v; redraw(); } });
    var sDg = ui.select({ label: 'Hiển thị', value: st.diag, options: [['M', 'Mômen M (vòm) và M₀ (dầm)'], ['N', 'Lực dọc N'], ['V', 'Lực cắt V'], ['none', 'Chỉ sơ đồ']], onChange: function (v) { st.diag = v; redraw(); } });
    var sL = ui.slider({ label: 'Nhịp L', min: 10, max: 60, step: 1, value: st.L, unit: 'm', onInput: function (v) { st.L = v; st.xP = Math.min(st.xP, v); sxP.set(st.xP); redraw(); } });
    var sf = ui.slider({ label: 'Mũi tên vòm f', min: 1, max: 20, step: 0.5, value: st.f, decimals: 1, unit: 'm', onInput: function (v) { st.f = v; redraw(); } });
    var sw = ui.slider({ label: 'Tải đều w', min: 0, max: 40, step: 1, value: st.w, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sP = ui.slider({ label: 'Lực P (khi chọn lực tập trung)', min: 0, max: 200, step: 5, value: st.P, unit: 'kN', onInput: function (v) { st.P = v; redraw(); } });
    var sxP = ui.slider({ label: 'Vị trí lực P (tính từ A)', min: 0, max: 60, step: 0.5, value: st.xP, decimals: 1, unit: 'm', onInput: function (v) { st.xP = Math.min(v, st.L); redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sLd.value = st.load; sDg.value = st.diag; sL.set(st.L); sf.set(st.f); sw.set(st.w); sP.set(st.P); sxP.set(st.xP); redraw(); }, 'btn secondary');
    var out = ui.readout([['V', 'Phản lực đứng V<sub>A</sub> ; V<sub>B</sub>'], ['H', 'Lực đẩy ngang H = M₀(C)/f'], ['M', '|M| lớn nhất trong vòm'], ['M0', 'M₀ lớn nhất của dầm đơn giản'], ['N', 'Lực dọc tại chân vòm A ; B']]);
    var g = {};
    function yv(x) { return 4 * st.f * x * (st.L - x) / (st.L * st.L); }
    function yp(x) { return 4 * st.f * (st.L - 2 * x) / (st.L * st.L); }
    function wq(x) { return st.load === 'full' ? st.w : st.load === 'half' ? (x <= st.L / 2 ? st.w : 0) : 0; }
    function solve() {
      var L = st.L, w = st.w;
      if (st.load === 'full') { g.VA = g.VB = w * L / 2; }
      else if (st.load === 'half') { g.VA = w * L / 2 * (3 / 4); g.VB = w * L / 2 / 4; }
      else { g.VB = st.P * st.xP / L; g.VA = st.P - g.VB; }
      g.Q0 = function (x) {   // lực cắt dầm tại x (bên phải điểm x)
        if (st.load === 'P') return g.VA - (x > st.xP ? st.P : 0);
        return g.VA - w * Math.min(x, st.load === 'half' ? L / 2 : L);
      };
      g.M0 = function (x) {
        if (st.load === 'P') return g.VA * x - (x > st.xP ? st.P * (x - st.xP) : 0);
        var e = Math.min(x, st.load === 'half' ? L / 2 : L);
        return g.VA * x - w * e * (x - e / 2);
      };
      g.H = g.M0(L / 2) / st.f;
      g.M = function (x) { return g.M0(x) - g.H * yv(x); };
      g.phi = function (x) { return Math.atan(yp(x)); };
      g.Q = function (x) { var p = g.phi(x); return g.Q0(x) * Math.cos(p) - g.H * Math.sin(p); };
      g.N = function (x) { var p = g.phi(x); return -(g.Q0(x) * Math.sin(p) + g.H * Math.cos(p)); };
      var n = 240; g.xs = [];
      for (var i = 0; i <= n; i++) g.xs.push(L * i / n);
      if (st.load === 'P' && st.xP > 0 && st.xP < L) { g.xs.push(st.xP - 1e-6, st.xP + 1e-6); g.xs.sort(function (a, b) { return a - b; }); }
      g.Mabs = 0; g.M0max = 0;
      g.xs.forEach(function (x) { g.Mabs = Math.max(g.Mabs, Math.abs(g.M(x))); g.M0max = Math.max(g.M0max, Math.abs(g.M0(x))); });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-3, 12, 27, -12], axis: false, grid: false, ratio: 0.78, maxH: 540,
      hint: 'Biểu đồ M vẽ về phía thớ căng · Dưới: dầm đơn giản cùng nhịp, cùng tải, cùng tỷ lệ · N âm là nén', aria: 'Vòm ba khớp parabol và biểu đồ nội lực' });
    function draw(board, C) {
      var L = st.L, Mh = GeoWidget.mech(board, C), u = L / 40, yb = -0.3 * L;
      var key = st.diag, fn = key === 'M' ? g.M : key === 'N' ? g.N : key === 'V' ? g.Q : null;
      var big = 0;
      if (fn) g.xs.forEach(function (x) { big = Math.max(big, Math.abs(fn(x))); });
      if (key === 'M') big = Math.max(big, g.M0max);
      var sc = (key === 'M' ? 0.18 : 0.12) * L / (big || 1);
      var col = key === 'M' ? C.blue : key === 'V' ? C.orange : C.purple, fill = key === 'M' ? C.fillBlue : key === 'V' ? C.fillOrange : C.fillPurple;
      if (fn) {
        var sgn = key === 'M' ? -1 : 1, poly = [], cx = [], cy = [];
        g.xs.forEach(function (x) {
          var t = Math.hypot(1, yp(x)), nx = -yp(x) / t, ny = 1 / t, v = fn(x) * sc * sgn;
          cx.push(x + nx * v); cy.push(yv(x) + ny * v);
        });
        poly = g.xs.map(function (x) { return [x, yv(x)]; }).concat(g.xs.slice().reverse().map(function (x, k) { var j = g.xs.length - 1 - k; return [cx[j], cy[j]]; }));
        board.create('polygon', poly, { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [cx, cy], { strokeColor: col, strokeWidth: 2, fixed: true, highlight: false });
        // ghi giá trị cực trị
        var imx = 0, imn = 0;
        g.xs.forEach(function (x, k) { if (fn(x) > fn(g.xs[imx])) imx = k; if (fn(x) < fn(g.xs[imn])) imn = k; });
        [imx, imn].forEach(function (k, q) {
          var v = fn(g.xs[k]); if (Math.abs(v) < big * 0.03 || (q === 1 && k === imx)) return;
          var x = g.xs[k], t = Math.hypot(1, yp(x)), off = v * sc * sgn + (v * sgn >= 0 ? 1 : -1) * u * 1.3;
          Mh.text([x - yp(x) / t * off, yv(x) + off / t], GeoWidget.fmt(v, Math.abs(v) >= 100 ? 0 : 1), { color: col, size: 12 });
        });
      }
      // trục vòm
      board.create('curve', [g.xs.map(function (x) { return x; }), g.xs.map(yv)], { strokeColor: C.text, strokeWidth: 4, fixed: true, highlight: false });
      Mh.pin([0, 0], u); Mh.pin([L, 0], u);
      Mh.dot([L / 2, st.f], { size: 4, fill: C.bg });
      Mh.text([-u * 1.6, u * 1.2], 'A', { size: 14 }); Mh.text([L + u * 1.6, u * 1.2], 'B', { size: 14 }); Mh.text([L / 2, st.f + u * 1.4], 'C', { size: 14 });
      // tải
      var ytop = st.f + u * 3.2;
      if (st.load !== 'P' && st.w > 0) {
        var xe = st.load === 'half' ? L / 2 : L, n = Math.round(xe / (u * 1.6));
        for (var i = 0; i <= n; i++) { var x = xe * i / n; board.create('arrow', [[x, ytop + u * 2], [x, ytop]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.3, lastArrow: { type: 2, size: 3 } }); }
        Mh.line([0, ytop + u * 2], [xe, ytop + u * 2], { color: C.red, width: 1.3 });
        Mh.text([xe / 2, ytop + u * 2.9], 'w = ' + st.w + ' kN/m', { color: C.red, size: 13 });
      }
      if (st.load === 'P' && st.P > 0) Mh.force([st.xP, yv(st.xP) + u * 4.5], [st.xP, yv(st.xP) + u * 0.4], 'P = ' + st.P, { labelAt: [st.xP + u * 2.6, yv(st.xP) + u * 4], fontSize: 13 });
      // phản lực
      Mh.force([-u * 4.2, -u * 0.4], [-u * 1.1, -u * 0.4], 'H', { color: C.green, width: 2.5, labelAt: [-u * 3, u * 0.6], fontSize: 13 });
      Mh.force([L + u * 4.2, -u * 0.4], [L + u * 1.1, -u * 0.4], 'H', { color: C.green, width: 2.5, labelAt: [L + u * 3, u * 0.6], fontSize: 13 });
      // dầm so sánh
      if (key === 'M') {
        Mh.line([0, yb], [L, yb], { color: C.text, width: 3 });
        Mh.pin([0, yb], u * 0.8); Mh.roller([L, yb], u * 0.8);
        var bx = g.xs, by = g.xs.map(function (x) { return yb - g.M0(x) * sc; });
        board.create('polygon', [[0, yb]].concat(bx.map(function (x, k) { return [x, by[k]]; })).concat([[L, yb]]), { fixed: true, highlight: false, fillColor: C.fillOrange, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [bx, by], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
        Mh.text([L / 2, yb + u * 1.4], 'dầm đơn giản cùng nhịp: M₀ (cùng tỷ lệ)', { color: C.orange, size: 12 });
        var k0 = 0; bx.forEach(function (x, k) { if (Math.abs(g.M0(x)) > Math.abs(g.M0(bx[k0]))) k0 = k; });
        Mh.text([bx[k0], by[k0] - u * 1.3], GeoWidget.fmt(g.M0(bx[k0]), 0), { color: C.orange, size: 12 });
      }
    }
    var lastBB = '';
    function redraw() {
      solve();
      var f = function (x) { return GeoWidget.fmt(x, Math.abs(x) >= 100 ? 1 : 2); };
      out('V', f(g.VA) + ' ; ' + f(g.VB) + ' kN'); out('H', f(g.H) + ' kN');
      out('M', f(g.Mabs) + ' kN·m'); out('M0', f(g.M0max) + ' kN·m');
      out('N', f(g.N(0)) + ' ; ' + f(g.N(st.L)) + ' kN');
      if (B) {
        var L = st.L, u = L / 40, bot = st.diag === 'M' ? -0.58 * L : -0.18 * L;
        var bb = [-0.14 * L, st.f + u * 7, 1.14 * L, bot], s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, H: g.H, Mabs: g.Mabs }; };
  });
})();
