(function () {
  'use strict';
  /* Áp lực cầu trục lên vai cột: đường ảnh hưởng phản lực gối (cột giữa hai dầm cầu trục đơn giản nhịp B), kéo đoàn bánh xe để tìm Σy lớn nhất.
     D_max = γ n_c P^max Σy, D_min = γ n_c P^min Σy, T = γ n_c T1 Σy (γ = 1,1).
     cfg: {"Q":20,"L":24,"B":6,"two":true,"nc":0.85,"x0":-5.1} */
  GeoWidget.register('ch01_dmax', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L1 = GeoWidget.ch01;
    var D0 = { Q: String(cfg.Q || 20), L: cfg.L || 24, B: String(cfg.B || 6), two: cfg.two === false ? '1' : '2', nc: String(cfg.nc || 0.85), x0: cfg.x0 != null ? cfg.x0 : -5.1 };
    var st = JSON.parse(JSON.stringify(D0)), se = {}, gam = 1.1;
    function Sel(k, label, opts) { se[k] = ui.select({ label: label, value: st[k], options: opts, onChange: function (v) { st[k] = v; clamp(); redraw(); } }); }
    Sel('Q', 'Sức trục Q (bảng minh họa)', L1.CRANES.map(function (c) { return [String(c.Q), c.Q + ' t · K = ' + GeoWidget.fmt(c.K, 2) + ' m, B_k = ' + GeoWidget.fmt(c.Bk, 2) + ' m']; }));
    var sL = ui.slider({ label: 'Nhịp nhà L (L_k = L − 1,5 m)', min: 18, max: 36, step: 6, value: st.L, decimals: 0, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    Sel('B', 'Bước cột B (nhịp dầm cầu trục)', [['6', '6 m'], ['12', '12 m']]);
    Sel('two', 'Số cầu trục cùng chạy', [['1', 'Một cầu trục'], ['2', 'Hai cầu trục sát nhau']]);
    Sel('nc', 'Hệ số tổ hợp n_c', [['0.85', '0,85 (hai cầu trục chế độ nhẹ, trung bình)'], ['0.95', '0,95 (hai cầu trục chế độ nặng)'], ['1', '1,0 (một cầu trục)']]);
    var sX = ui.slider({ label: 'Vị trí bánh xe đầu tiên x₀ (cột ở x = 0)', min: -30, max: 12, step: 0.05, value: st.x0, decimals: 2, unit: 'm', onInput: function (v) { st.x0 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '★ Vị trí bất lợi', function () { st.x0 = L1.best(cr(), +st.B, st.two === '2').x0; sX.set(st.x0); redraw(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D0)); Object.keys(se).forEach(function (k) { se[k].value = st[k]; }); sL.set(st.L); sX.set(st.x0); redraw(); }, 'btn secondary');
    var out = ui.readout([['P', 'P^max / P^min tiêu chuẩn (một bánh)'], ['sy', 'Σy tại vị trí đang đặt'], ['best', 'Σy lớn nhất (vị trí bất lợi)'], ['Dmax', 'D_max = 1,1·n_c·P^max·Σy'], ['Dmin', 'D_min = 1,1·n_c·P^min·Σy'], ['T', 'T = 1,1·n_c·T₁·Σy (T₁ = 0,05(Q + G_xe)/2)']]);
    function cr() { return L1.crane(+st.Q); }
    function clamp() { var c = cr(), len = c.K + (st.two === '2' ? c.Bk : 0), B = +st.B; st.x0 = Math.max(-len - B - 1, Math.min(B + 1, st.x0)); sX.set(st.x0); }
    var r = {};
    function compute() {
      var c = cr(), B = +st.B, two = st.two === '2', nc = +st.nc;
      r.c = c; r.w = L1.wheel(c, st.L - 1.5); r.ws = L1.wheels(st.x0, c, two); r.sy = L1.sumY(st.x0, c, B, two); r.best = L1.best(c, B, two);
      var k = gam * nc;
      r.Dmax = k * r.w.Pmax * r.sy; r.Dmin = k * r.w.Pmin * r.sy; r.T = k * r.w.T1 * r.sy;
    }
    function box() { var B = +st.B, u = B / 6; return L1.fit(ui, [-B - 2.6 * u, 2.6 * u, B + 2.6 * u, -5.0 * u], 0.5, 440); }
    var B0 = GeoWidget.board2d(ui, { bbox: [-9, 3.2, 9, -4.6], axis: false, grid: false, ratio: 0.5, maxH: 440,
      hint: 'Kéo chấm đỏ (bánh xe đầu tiên) dọc ray · Dưới: ĐAH phản lực tại cột x = 0, tung độ y ghi tại từng bánh xe', aria: 'Dầm cầu trục, đoàn bánh xe và đường ảnh hưởng phản lực gối' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), B = +st.B, u = B / 6, two = st.two === '2', c = r.c, y0 = -4.5 * u, sc = 2.2 * u;
      var xl = -B - 2.4 * u, xr = B + 2.4 * u;
      // dầm cầu trục (các nhịp đơn giản) và cột
      for (var k = -2; k < 2; k++) { var a = k * B + 0.08, b = (k + 1) * B - 0.08; a = Math.max(a, xl); b = Math.min(b, xr); if (b > a) M.poly([[a, -0.35 * u], [b, -0.35 * u], [b, 0], [a, 0]], { fill: C.fillOrange, color: C.orange, width: 1.2 }); }
      [-B, 0, B].forEach(function (x) {
        M.poly([[x - 0.16 * u, -0.35 * u], [x + 0.16 * u, -0.35 * u], [x + 0.16 * u, -1.5 * u], [x - 0.16 * u, -1.5 * u]], { fill: x === 0 ? C.fillBlue : C.bg, color: C.text, width: 1.2 });
      });
      M.text([0.3 * u, -1.1 * u], 'cột đang xét', { color: C.blue, size: 12, ax: 'left' });
      M.text([-B + 0.3 * u, -1.1 * u], 'cột', { color: C.muted, size: 12, ax: 'left' }); M.text([B - 0.3 * u, -1.1 * u], 'cột', { color: C.muted, size: 12, ax: 'right' });
      // cầu trục: thân và bánh xe
      var groups = two ? [[0, 1], [2, 3]] : [[0, 1]];
      groups.forEach(function (g, gi) {
        var xa = r.ws[g[0]], xb = r.ws[g[1]], vis = function (x) { return Math.max(xl, Math.min(xr, x)); };
        var A = vis(xa - 0.5 * u), Bq = vis(xb + 0.5 * u);
        if (Bq - A > 0.05) {
          M.poly([[A, 1.25 * u], [Bq, 1.25 * u], [Bq, 1.75 * u], [A, 1.75 * u]], { fill: 'rgba(191,135,0,0.15)', color: C.yellow, width: 1.5 });
          M.text([(A + Bq) / 2, 2.1 * u], 'cầu trục ' + (gi + 1), { color: C.yellow, size: 12 });
        }
      });
      r.ws.forEach(function (x, i) {
        if (x < xl || x > xr) return;
        var y = L1.il(x, B);
        board.create('circle', [[x, 0.22 * u], 0.2 * u], { fixed: true, highlight: false, strokeColor: C.text, fillColor: C.bg, strokeWidth: 1.5 });
        M.force([x, 1.2 * u], [x, 0.48 * u], '', { color: C.red, width: 2 });
        M.line([x, -0.4 * u], [x, y0 + y * sc], { color: C.red, width: 1, dash: 2 });
        if (y > 1e-6) { M.dot([x, y0 + y * sc], { size: 3, color: C.red }); M.text([x + (i % 2 ? 0.35 : -0.35) * u, y0 + y * sc + 0.35 * u], GeoWidget.fmt(y, 3), { color: C.red, size: 12 }); }
      });
      // ĐAH
      board.create('polygon', [[-B, y0], [0, y0 + sc], [B, y0]], { fixed: true, highlight: false, fillColor: C.fillBlue, fillOpacity: 1, withLines: false, vertices: { visible: false } });
      M.line([xl, y0], [xr, y0], { color: C.muted, width: 1.5 });
      M.line([-B, y0], [0, y0 + sc], { color: C.blue, width: 2.5 }); M.line([0, y0 + sc], [B, y0], { color: C.blue, width: 2.5 });
      M.text([-0.3 * u, y0 + sc + 0.3 * u], '1', { color: C.blue, size: 13, ax: 'right' });
      M.text([xl + 0.1, y0 + 0.4 * u], 'ĐAH R (cột x = 0)', { color: C.blue, size: 12, ax: 'left' });
      // điểm kéo
      var p = board.create('point', [st.x0, 0.22 * u], { name: '', size: 6, strokeColor: C.red, fillColor: C.red, withLabel: false, showInfobox: false });
      p.on('drag', function () { st.x0 = Math.round(p.X() * 20) / 20; clamp(); compute(); readout(); p.moveTo([st.x0, 0.22 * u]); });
      p.on('up', function () { redraw(); });
    }
    var F = GeoWidget.fmt;
    function readout() {
      out('P', F(r.w.Pmax, 1) + ' / ' + F(r.w.Pmin, 1) + ' kN');
      out('sy', F(r.sy, 3)); out('best', F(r.best.sy, 3) + ' (x₀ = ' + F(r.best.x0, 2) + ' m)');
      out('Dmax', F(r.Dmax, 1) + ' kN'); out('Dmin', F(r.Dmin, 1) + ' kN'); out('T', F(r.T, 2) + ' kN');
    }
    function redraw() {
      compute(); readout();
      if (B0) { if (!B0.board) B0.bbox = box(); B0.build(draw); B0.board.setBoundingBox(box(), true); }
    }
    clamp(); redraw();
    el.__debug = function () { return { st: st, r: r }; };
  });
})();
