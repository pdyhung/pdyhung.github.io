(function () {
  'use strict';
  /* Dàn lưới hai lớp ô vuông, kê khớp bốn cạnh, tính gần đúng theo phương pháp dải giao nhau:
     độ võng giữa hai dải trung tâm bằng nhau → q_x = q·Ly⁴/(Lx⁴ + Ly⁴), q_y = q − q_x;
     mômen trên 1 m bề rộng M = q_i L_i²/8; lực thanh biên của một dải rộng a: N = M·a/h (biên trên nén, biên dưới kéo). */
  GeoWidget.register('ch02_luoi_hai_lop', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { Lx: cfg.Lx || 36, Ly: cfg.Ly || 48, q: cfg.q || 2, a: cfg.a || 3, h: cfg.h || 2.5 };
    var st = JSON.parse(JSON.stringify(D));
    var sx = ui.slider({ label: 'Cạnh ngắn L_x', min: 12, max: 90, step: 3, value: st.Lx, unit: 'm', onInput: function (v) { st.Lx = v; redraw(); } });
    var sy = ui.slider({ label: 'Cạnh dài L_y', min: 12, max: 120, step: 3, value: st.Ly, unit: 'm', onInput: function (v) { st.Ly = v; redraw(); } });
    var sq = ui.slider({ label: 'Tải tính toán q', min: 0.5, max: 5, step: 0.1, value: st.q, decimals: 1, unit: 'kN/m²', onInput: function (v) { st.q = v; redraw(); } });
    var sa = ui.slider({ label: 'Kích thước ô lưới a', min: 1.5, max: 6, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    var sh = ui.slider({ label: 'Chiều cao dàn lưới h', min: 1, max: 6, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sx.set(st.Lx); sy.set(st.Ly); sq.set(st.q); sa.set(st.a); sh.set(st.h); redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'Tỷ số L_y/L_x'], ['q', 'Phần tải theo phương x ; phương y'], ['M', 'Mômen giữa nhịp M_x ; M_y (trên 1 m)'], ['N', 'Lực thanh biên dải giữa N_x ; N_y'], ['b', 'So với dầm một phương (qL_x²/8)']]);
    var g = {};
    function solve() {
      var x4 = Math.pow(st.Lx, 4), y4 = Math.pow(st.Ly, 4);
      g.qx = st.q * y4 / (x4 + y4); g.qy = st.q - g.qx;
      g.Mx = g.qx * st.Lx * st.Lx / 8; g.My = g.qy * st.Ly * st.Ly / 8;
      g.Nx = g.Mx * st.a / st.h; g.Ny = g.My * st.a / st.h;
      g.M1 = st.q * st.Lx * st.Lx / 8;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-10, 60, 60, -10], axis: false, grid: false, ratio: 0.7, maxH: 460,
      hint: 'Mặt bằng dàn lưới (nét mảnh: lưới thanh) · Dải xanh: dải giữa phương x · Dải cam: dải giữa phương y · Độ dày nét tỉ lệ với phần tải', aria: 'Dàn lưới hai lớp kê bốn cạnh: phân phối tải theo hai phương' });
    function draw(board, C) {
      var Lx = st.Lx, Ly = st.Ly, Mh = GeoWidget.mech(board, C), u = Math.max(Lx, Ly) / 40, i;
      var nx = Math.max(1, Math.round(Lx / st.a)), ny = Math.max(1, Math.round(Ly / st.a));
      for (i = 0; i <= nx; i++) Mh.line([i * Lx / nx, 0], [i * Lx / nx, Ly], { color: C.muted, width: nx > 30 ? 0.6 : 1 });
      for (i = 0; i <= ny; i++) Mh.line([0, i * Ly / ny], [Lx, i * Ly / ny], { color: C.muted, width: ny > 30 ? 0.6 : 1 });
      var w = st.a / 2;
      Mh.poly([[0, Ly / 2 - w], [Lx, Ly / 2 - w], [Lx, Ly / 2 + w], [0, Ly / 2 + w]], { fill: C.fillBlue, color: C.blue, width: 1 + 4 * g.qx / st.q });
      Mh.poly([[Lx / 2 - w, 0], [Lx / 2 + w, 0], [Lx / 2 + w, Ly], [Lx / 2 - w, Ly]], { fill: C.fillOrange, color: C.orange, width: 1 + 4 * g.qy / st.q });
      // gối bốn cạnh
      Mh.hatch([0, -u * 0.4], [Lx, -u * 0.4], [0, -1], u * 0.8, Math.max(6, Math.round(Lx / (2 * u))));
      Mh.hatch([0, Ly + u * 0.4], [Lx, Ly + u * 0.4], [0, 1], u * 0.8, Math.max(6, Math.round(Lx / (2 * u))));
      Mh.hatch([-u * 0.4, 0], [-u * 0.4, Ly], [-1, 0], u * 0.8, Math.max(6, Math.round(Ly / (2 * u))));
      Mh.hatch([Lx + u * 0.4, 0], [Lx + u * 0.4, Ly], [1, 0], u * 0.8, Math.max(6, Math.round(Ly / (2 * u))));
      Mh.text([Lx * 0.22, Ly / 2 + w + u * 1.9], 'q_x = ' + GeoWidget.fmt(g.qx, 2), { color: C.blue, size: 13 });
      Mh.text([Lx / 2 + w + u * 0.8, Ly * 0.82], 'q_y = ' + GeoWidget.fmt(g.qy, 2), { color: C.orange, size: 13, ax: 'left' });
      Mh.dim([0, 0], [Lx, 0], 'L_x = ' + Lx + ' m', [0, -u * 3], { size: 12 });
      Mh.dim([0, 0], [0, Ly], 'L_y = ' + Ly + ' m', [-u * 3, 0], { size: 12, tx: -u * 3.4, ty: 0 });
    }
    var lastBB = '';
    function redraw() {
      solve();
      var f = function (x) { return GeoWidget.fmt(x, Math.abs(x) >= 100 ? 1 : 2); };
      out('r', GeoWidget.fmt(st.Ly / st.Lx, 2));
      out('q', f(g.qx) + ' ; ' + f(g.qy) + ' kN/m²');
      out('M', f(g.Mx) + ' ; ' + f(g.My) + ' kN·m/m');
      out('N', '±' + f(g.Nx) + ' ; ±' + f(g.Ny) + ' kN');
      out('b', 'M_x = ' + GeoWidget.fmt(100 * g.Mx / g.M1, 1) + ' % của ' + f(g.M1) + ' kN·m/m');
      if (B) {
        var m = Math.max(st.Lx, st.Ly), u = m / 40;
        var bb = [-u * 9, st.Ly + u * 3, st.Lx + u * 3, -u * 6];
        bb = GeoWidget.ch02.fit(ui, bb, 0.7, 460); var s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
