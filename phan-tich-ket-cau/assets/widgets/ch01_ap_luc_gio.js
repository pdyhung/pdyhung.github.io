/* ch01 bài 2: áp lực gió lên mặt đón gió của một nhà cao tầng — áp lực tăng theo độ cao, hợp lực và mômen lật ở chân.
   q0 = ½ρV² = 0,613·V² (N/m²). Hệ số độ cao k(z) = (z/10)^0,3 (không nhỏ hơn giá trị tại z = 5 m) và hệ số khí động c là SỐ MINH HỌA,
   không phải hệ số của một tiêu chuẩn cụ thể. */
(function () {
  'use strict';
  GeoWidget.register('ch01_ap_luc_gio', function (ui, el) {
    var fmt = GeoWidget.fmt;
    var D = { V: 30, H: 30, B: 20, c: 1.4, hs: 3 };
    var st = Object.assign({}, D), ctl = {};
    ctl.V = ui.slider({ label: 'Vận tốc gió V', min: 15, max: 50, step: 1, value: st.V, unit: 'm/s', onInput: function (v) { st.V = v; redraw(); } });
    ctl.H = ui.slider({ label: 'Chiều cao nhà H', min: 9, max: 60, step: 3, value: st.H, unit: 'm', onInput: function (v) { st.H = v; redraw(); } });
    ctl.B = ui.slider({ label: 'Bề rộng mặt đón gió B', min: 6, max: 40, step: 1, value: st.B, unit: 'm', onInput: function (v) { st.B = v; redraw(); } });
    ctl.c = ui.slider({ label: 'Hệ số khí động tổng c (đón gió + hút gió)', min: 0.8, max: 2, step: 0.1, value: st.c, decimals: 1, onInput: function (v) { st.c = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['q0', 'Áp lực động q₀ = 0,613·V²'], ['qt', 'Áp lực ở đỉnh q(H)'], ['F', 'Tổng lực gió F'], ['z', 'Độ cao điểm đặt hợp lực'], ['M', 'Mômen lật ở chân'], ['fl', 'Lực gió tập trung ở sàn mái (tầng cao 3 m)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-20, 34, 20, -4], axis: false, grid: false, ratio: 0.8, maxH: 480,
      hint: 'Gió thổi từ trái · Biểu đồ áp lực q(z) vẽ bên trái mặt đón gió · Mũi tên đỏ đậm: hợp lực F', aria: 'Biểu đồ áp lực gió theo chiều cao nhà và hợp lực' });
    function k(z) { return Math.pow(Math.max(z, 5) / 10, 0.3); }
    function calc() {
      var q0 = 0.613 * st.V * st.V / 1000, n = 600, h = st.H / n, I = 0, Iz = 0;
      for (var i = 0; i < n; i++) { var z = (i + 0.5) * h, q = q0 * k(z) * st.c; I += q * h; Iz += q * z * h; }
      var F = I * st.B, zb = Iz / I;
      var top = q0 * k(st.H) * st.c, fl = q0 * st.c * k(st.H) * st.B * st.hs / 2;
      return { q0: q0, top: top, F: F, zb: zb, M: F * zb, fl: fl };
    }
    var cur = null;
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), H = st.H, W = 0.42 * H, qmax = cur.top, s = 0.42 * H / qmax, n = 30, pts = [[0, 0]];
      M.poly([[0, 0], [W, 0], [W, H], [0, H]], { fill: C.fillBlue, color: C.text, width: 2 });
      for (var f = st.hs; f < H - 1e-6; f += st.hs) M.line([0, f], [W, f], { color: C.border, width: 1 });
      M.hatch([-0.62 * H, 0], [W + 0.15 * H, 0], [0, -1], 0.03 * H, 16);
      for (var i = 0; i <= n; i++) { var z = H * i / n; pts.push([-cur.q0 * k(z) * st.c * s, z]); }
      pts.push([0, H]);
      M.poly(pts, { fill: C.fillOrange, color: C.orange, width: 1.5 });
      for (i = 1; i <= 8; i++) { var zz = H * (i - 0.5) / 8, x = -cur.q0 * k(zz) * st.c * s; M.force([x, zz], [-0.01 * H, zz], null, { color: C.orange, width: 1.5 }); }
      M.force([-0.58 * H, cur.zb], [-0.02 * H, cur.zb], 'F = ' + fmt(cur.F, 0) + ' kN', { color: C.red, width: 3.5, labelAt: [-0.45 * H, cur.zb + 0.05 * H] });
      M.text([pts[n + 1][0] - 0.02 * H, H + 0.05 * H], fmt(cur.top, 2) + ' kN/m²', { color: C.orange, size: 12, ax: 'right' });
      M.dim([W, 0], [W, H], 'H = ' + fmt(H, 0) + ' m', [0.12 * H, 0], { tx: 0.09 * H, ty: 0 });
    }
    function redraw() {
      cur = calc();
      out('q0', fmt(cur.q0, 3) + ' kN/m²');
      out('qt', fmt(cur.top, 3) + ' kN/m² (đã nhân k(H) = ' + fmt(k(st.H), 2) + ' và c)');
      out('F', fmt(cur.F, 1) + ' kN');
      out('z', fmt(cur.zb, 2) + ' m (so với H/2 = ' + fmt(st.H / 2, 1) + ' m)');
      out('M', fmt(cur.M, 0) + ' kN·m');
      out('fl', fmt(cur.fl, 1) + ' kN');
      var H = st.H; GeoWidget.ch01.view(ui, B, [-0.68 * H, 1.15 * H, 0.68 * H, -0.12 * H], 0.8, 480, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: cur }; };
  });
})();
