(function () {
  'use strict';
  /* Áp lực vật liệu rời lên thành phễu bunke (Rankine): pv = γh, ph = k·pv, k = tan²(45° − φ/2);
     thành nghiêng α so với phương ngang: pn = pv(cos²α + k sin²α), pt = pv(1 − k) sinα cosα.
     Bản giữa hai sườn cách a: M = 1,3·pn·a²/12 (dải 1 m liên tục), t = √(6M/(γc f)), γc f = 168 MPa. */
  GeoWidget.register('ch04_pheu_bunke', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D0 = L4.cfg(el, { al: 60, phi: 35, g: 16, h: 4, a: 0.8 });
    var st = JSON.parse(JSON.stringify(D0)), R = 168;
    var sa = ui.slider({ label: 'Góc nghiêng thành phễu α (so với phương ngang)', min: 40, max: 80, step: 1, value: st.al, unit: '°', onInput: function (v) { st.al = v; redraw(); } });
    var sp = ui.slider({ label: 'Góc ma sát trong φ', min: 20, max: 45, step: 1, value: st.phi, unit: '°', onInput: function (v) { st.phi = v; redraw(); } });
    var sg = ui.slider({ label: 'Trọng lượng riêng γ', min: 6, max: 25, step: 0.5, value: st.g, decimals: 1, unit: 'kN/m³', onInput: function (v) { st.g = v; redraw(); } });
    var sh = ui.slider({ label: 'Độ sâu điểm xét h', min: 0.5, max: 10, step: 0.1, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var sA = ui.slider({ label: 'Khoảng cách sườn a', min: 0.3, max: 1.5, step: 0.05, value: st.a, decimals: 2, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D0)); sa.set(st.al); sp.set(st.phi); sg.set(st.g); sh.set(st.h); sA.set(st.a); redraw(); }, 'btn secondary');
    var out = ui.readout([['k', 'k = tan²(45° − φ/2)'], ['v', 'p_v ; p_h'], ['n', 'p_n (pháp tuyến) ; p_t (dọc thành)'], ['M', 'M = 1,3·p_n·a²/12 (dải 1 m)'], ['t', 'Chiều dày bản t ≥ √(6M/(γc f))']]);
    var g = {};
    function solve() {
      var a = st.al * Math.PI / 180;
      g.k = Math.pow(Math.tan((45 - st.phi / 2) * Math.PI / 180), 2);
      g.pv = st.g * st.h; g.ph = g.k * g.pv;
      g.pn = g.pv * (Math.cos(a) * Math.cos(a) + g.k * Math.sin(a) * Math.sin(a));
      g.pt = g.pv * (1 - g.k) * Math.sin(a) * Math.cos(a);
      g.M = 1.3 * g.pn * st.a * st.a / 12;
      g.t = Math.sqrt(6 * g.M * 1000 / R);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-7.2, 4.8, 7.2, -4.8], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Trái: mặt cắt bunke và áp lực tại điểm K trên thành phễu · Phải: dải bản giữa các sườn chịu p_n', aria: 'Áp lực vật liệu rời lên thành phễu bunke' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), a = st.al * Math.PI / 180, cx = -3.4, yTop = 4.0, yV = 1.6, w0 = 0.45, i;
      var run = Math.min(2.6, 5.4 / Math.tan(a)), wT = run + w0, yO = yV - run * Math.tan(a);
      // vật liệu
      M.poly([[cx - wT, yTop - 0.3], [cx + wT, yTop - 0.3], [cx + wT, yV], [cx + w0, yO], [cx - w0, yO], [cx - wT, yV]], { fill: C.fillOrange, color: C.fillOrange, width: 0 });
      M.line([cx - wT, yTop + 0.2], [cx - wT, yV], { color: C.text, width: 3 }); M.line([cx + wT, yTop + 0.2], [cx + wT, yV], { color: C.text, width: 3 });
      M.line([cx - wT, yV], [cx - w0, yO], { color: C.text, width: 3 }); M.line([cx + wT, yV], [cx + w0, yO], { color: C.text, width: 3 });
      M.line([cx - w0, yO], [cx - w0, yO - 0.4], { color: C.text, width: 3 }); M.line([cx + w0, yO], [cx + w0, yO - 0.4], { color: C.text, width: 3 });
      M.text([cx, yTop - 0.05], 'mặt vật liệu', { color: C.muted, size: 11 });
      // điểm K giữa thành phễu phải
      var K = [cx + w0 + run * 0.5, yO + run * 0.5 * Math.tan(a)];
      M.line([K[0], K[1]], [K[0], yTop - 0.3], { color: C.muted, width: 1, dash: 2 });
      M.text([K[0] + 0.15, yTop - 1.0], 'h', { color: C.muted, size: 13, ax: 'left' });
      var nrm = [Math.sin(a), -Math.cos(a)], tng = [-Math.cos(a), -Math.sin(a)];   // pháp tuyến ra ngoài thành; tiếp tuyến xuôi dốc
      var sc = 1.6 / Math.max(g.pv, 1e-9);
      L4.arrow(board, C, [K[0], K[1] + g.pv * sc], K, { color: C.red, width: 2.5, size: 4 });
      M.text([K[0] - 0.25, K[1] + g.pv * sc + 0.2], 'p_v', { color: C.red, size: 13, ax: 'right' });
      L4.arrow(board, C, [K[0] - g.ph * sc, K[1]], K, { color: C.purple, width: 2.5, size: 4 });
      M.text([K[0] - g.ph * sc - 0.15, K[1] + 0.25], 'p_h', { color: C.purple, size: 13, ax: 'right' });
      var Pn = [K[0] + nrm[0] * g.pn * sc, K[1] + nrm[1] * g.pn * sc];
      L4.arrow(board, C, K, Pn, { color: C.blue, width: 3, size: 4 });
      M.text([Pn[0] + 0.15, Pn[1] - 0.2], 'p_n', { color: C.blue, size: 13, ax: 'left' });
      var Pt = [K[0] + tng[0] * g.pt * sc, K[1] + tng[1] * g.pt * sc];
      L4.arrow(board, C, K, Pt, { color: C.green, width: 3, size: 4 });
      M.text([Pt[0] - 0.15, Pt[1] - 0.2], 'p_t', { color: C.green, size: 13, ax: 'right' });
      M.dot(K, { size: 4, color: C.text });
      M.text([K[0] + 0.3, K[1] + 0.25], 'K', { size: 14, ax: 'left' });
      var ax_ = [], ay_ = [], ra = 0.8, P0 = [cx + wT, yV];
      for (i = 0; i <= 20; i++) { var tt = Math.PI + (a) * i / 20; ax_.push(P0[0] + ra * Math.cos(tt)); ay_.push(P0[1] + ra * Math.sin(tt)); }
      M.line(P0, [P0[0] - 1.2, P0[1]], { color: C.muted, width: 1, dash: 2 });
      board.create('curve', [ax_, ay_], { strokeColor: C.green, strokeWidth: 1.8, fixed: true, highlight: false });
      M.text([P0[0] - ra - 0.25, P0[1] - 0.35], 'α', { color: C.green, size: 14 });
      // dải bản giữa các sườn
      var x0 = 1.2, x1 = 6.6, yb = 0.4, n = 3, sp_ = (x1 - x0) / n;
      M.line([x0, yb], [x1, yb], { color: C.text, width: 3 });
      for (i = 0; i <= n; i++) { var xs = x0 + i * sp_; M.poly([[xs, yb], [xs - 0.2, yb - 0.4], [xs + 0.2, yb - 0.4]], { fill: C.bg, color: C.text, width: 1.2 }); }
      for (i = 0; i <= 12; i++) { var xq = x0 + (x1 - x0) * i / 12; L4.arrow(board, C, [xq, yb + 0.9], [xq, yb + 0.06], { color: C.blue, width: 1.3, size: 3 }); }
      M.line([x0, yb + 0.9], [x1, yb + 0.9], { color: C.blue, width: 1.3 });
      M.text([(x0 + x1) / 2, yb + 1.25], 'p_n = ' + f(g.pn, 2) + ' kPa (dải rộng 1 m)', { color: C.blue, size: 12 });
      M.dim([x0 + sp_, yb - 0.4], [x0 + 2 * sp_, yb - 0.4], 'a = ' + f(st.a, 2) + ' m', [0, -0.35], { size: 12, ty: -0.28 });
      M.text([x0 - 0.1, yb + 2.0], 'bản thành phễu giữa các sườn', { size: 13, ax: 'left' });
      // biểu đồ M dạng sóng (căng thớ trên ở gối)
      var ym = -2.3, km = 0.9 / Math.max(g.M, 1e-9), xsN = [], ysN = [];
      for (i = 0; i <= 120; i++) { var u = i / 120 * n, s = u - Math.floor(u); if (i === 120) s = 1; var m = g.M * (6 * s * s - 6 * s + 1); xsN.push(x0 + u * sp_); ysN.push(ym - km * (-m) * 1); }
      M.line([x0, ym], [x1, ym], { color: C.text, width: 1 });
      board.create('curve', [xsN, ysN], { strokeColor: C.orange, strokeWidth: 2.2, fixed: true, highlight: false });
      M.text([x0 + sp_, ym + km * g.M + 0.3], '−' + f(g.M, 2), { color: C.orange, size: 12 });
      M.text([x0 + 1.5 * sp_, ym - km * g.M / 2 - 0.3], '+' + f(g.M / 2, 2), { color: C.orange, size: 12 });
      M.text([x1 + 0.1, ym], 'M', { color: C.muted, size: 12, ax: 'left' });
      M.text([x0, -3.9], 'gối: p_n·a²/12 ; giữa nhịp: p_n·a²/24 (kN·m/m, đã nhân 1,3)', { color: C.muted, size: 11, ax: 'left' });
    }
    function redraw() {
      solve();
      out('k', f(g.k, 4));
      out('v', f(g.pv, 2) + ' ; ' + f(g.ph, 2) + ' kPa');
      out('n', f(g.pn, 2) + ' ; ' + f(g.pt, 2) + ' kPa');
      out('M', f(g.M, 3) + ' kN·m/m');
      out('t', f(g.t, 2) + ' mm (chưa kể mài mòn)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
