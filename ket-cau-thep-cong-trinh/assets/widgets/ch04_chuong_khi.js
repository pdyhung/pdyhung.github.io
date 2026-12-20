(function () {
  'use strict';
  /* Bể chứa khí ống lồng (1–3 đốt, đốt 1 là chuông có mái) nổi trong bể nước.
     Đốt i đường kính D_i = D + 0,8(i − 1), hành trình h. Khi đã nâng tới đốt k: p_k = (G1 + Gđt + G2 + … + Gk)/A_k.
     Lượng khí (phần trăm dung tích thay đổi) → vị trí các đốt. Mực nước trong chuông thấp hơn ngoài Δh = p/γw (vẽ phóng đại). */
  GeoWidget.register('ch04_chuong_khi', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D0 = L4.cfg(el, { n: 2, D: 20, h: 8, G1: 600, G2: 350, G3: 300, Gb: 0, V: 40 });
    var st = JSON.parse(JSON.stringify(D0));
    var sn = ui.select({ label: 'Số đốt', value: String(st.n), options: [['1', '1 đốt (chuông nổi)'], ['2', '2 đốt (ống lồng)'], ['3', '3 đốt (ống lồng)']], onChange: function (v) { st.n = +v; redraw(); } });
    var sV = ui.slider({ label: 'Lượng khí (phần trăm dung tích thay đổi)', min: 0, max: 100, step: 1, value: st.V, unit: '%', onInput: function (v) { st.V = v; redraw(); } });
    var sD = ui.slider({ label: 'Đường kính chuông D', min: 8, max: 40, step: 0.5, value: st.D, decimals: 1, unit: 'm', onInput: function (v) { st.D = v; redraw(); } });
    var sh = ui.slider({ label: 'Hành trình mỗi đốt h', min: 4, max: 12, step: 0.5, value: st.h, decimals: 1, unit: 'm', onInput: function (v) { st.h = v; redraw(); } });
    var s1 = ui.slider({ label: 'Trọng lượng chuông G₁', min: 100, max: 2000, step: 10, value: st.G1, unit: 'kN', onInput: function (v) { st.G1 = v; redraw(); } });
    var sb = ui.slider({ label: 'Đối trọng đặt trên chuông', min: 0, max: 800, step: 2, value: st.Gb, unit: 'kN', onInput: function (v) { st.Gb = v; redraw(); } });
    var s2 = ui.slider({ label: 'Trọng lượng đốt 2: G₂', min: 50, max: 1500, step: 10, value: st.G2, unit: 'kN', onInput: function (v) { st.G2 = v; redraw(); } });
    var s3 = ui.slider({ label: 'Trọng lượng đốt 3: G₃', min: 50, max: 1500, step: 10, value: st.G3, unit: 'kN', onInput: function (v) { st.G3 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D0)); sn.value = String(st.n); sV.set(st.V); sD.set(st.D); sh.set(st.h); s1.set(st.G1); sb.set(st.Gb); s2.set(st.G2); s3.set(st.G3); redraw(); }, 'btn secondary');
    var out = ui.readout([['k', 'Đang nâng tới đốt'], ['p', 'Áp lực khí p'], ['w', 'Cột nước Δh = p/γw'], ['V', 'Thể tích khí đang chứa / dung tích thay đổi'], ['s', 'Áp lực các bậc (kPa)']]);
    var g = {};
    function solve() {
      var n = st.n, G = [st.G1 + st.Gb, st.G2, st.G3], cum = 0, i;
      g.D = []; g.A = []; g.Vc = []; g.p = []; g.Vtot = 0;
      for (i = 0; i < n; i++) {
        g.D.push(st.D + 0.8 * i); g.A.push(Math.PI * g.D[i] * g.D[i] / 4);
        cum += G[i]; g.p.push(cum / g.A[i]); g.Vc.push(g.A[i] * st.h); g.Vtot += g.Vc[i];
      }
      g.Vg = st.V / 100 * g.Vtot;
      var rem = g.Vg; g.k = 0; g.z = 0;
      for (i = 0; i < n; i++) { if (rem <= g.Vc[i] + 1e-9 || i === n - 1) { g.k = i; g.z = Math.min(st.h, rem / g.A[i]); break; } rem -= g.Vc[i]; }
      g.pc = g.Vg <= 1e-9 ? 0 : g.p[g.k];
      // cao độ đáy của các đốt (so với vị trí nghỉ)
      g.yb = [];
      for (i = 0; i < n; i++) g.yb.push(i <= g.k ? g.z + st.h * (g.k - i) : 0);
      if (g.Vg <= 1e-9) g.yb = g.yb.map(function () { return 0; });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-7.2, 4.8, 7.2, -4.8], axis: false, grid: false, ratio: 0.66, maxH: 460,
      hint: 'Trái: mặt cắt bể (không theo tỉ lệ, chênh mực nước vẽ phóng đại) · Phải: áp lực khí theo thể tích khí', aria: 'Bể chứa khí ống lồng' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), n = st.n, i;
      var Dmax = g.D[n - 1] + 1.4, sx = 5.6 / Dmax, cx = -3.8, sy = 7.0 / ((n + 1) * st.h + 1.0), yG = -4.1;
      var X = function (d) { return d * sx; }, Y = function (z) { return yG + z * sy; };
      var Htank = st.h + 0.6, wT = X(Dmax) / 2;
      // bể nước
      M.poly([[cx - wT, Y(0)], [cx + wT, Y(0)], [cx + wT, Y(st.h + 0.3)], [cx - wT, Y(st.h + 0.3)]], { fill: C.fillBlue, color: C.fillBlue, width: 0 });
      M.line([cx - wT, Y(Htank)], [cx - wT, Y(0)], { color: C.text, width: 2.5 }); M.line([cx + wT, Y(Htank)], [cx + wT, Y(0)], { color: C.text, width: 2.5 });
      M.line([cx - wT - 0.3, Y(0)], [cx + wT + 0.3, Y(0)], { color: C.text, width: 2.5 });
      M.hatch([cx - wT - 0.3, Y(0)], [cx + wT + 0.3, Y(0)], [0, -1], 0.22, 14);
      // khí bên trong đốt trong cùng đang nâng: vùng từ mặt nước trong (thấp hơn Δh phóng đại) tới mái
      var dh = Math.min(0.12 * st.h, (g.pc / 9.81) * 4), wl = st.h + 0.3 - dh;
      var topB = g.yb[0] + st.h, w1 = X(g.D[0]) / 2;
      if (g.Vg > 1e-9) {
        var wo = X(g.D[g.k]) / 2;
        M.poly([[cx - wo, Y(wl)], [cx + wo, Y(wl)], [cx + wo, Y(g.yb[g.k] + st.h)], [cx - wo, Y(g.yb[g.k] + st.h)]], { fill: C.fillGreen, color: C.fillGreen, width: 0 });
        for (i = g.k - 1; i >= 0; i--) { var wi = X(g.D[i]) / 2; M.poly([[cx - wi, Y(g.yb[i + 1] + st.h)], [cx + wi, Y(g.yb[i + 1] + st.h)], [cx + wi, Y(g.yb[i] + st.h)], [cx - wi, Y(g.yb[i] + st.h)]], { fill: C.fillGreen, color: C.fillGreen, width: 0 }); }
        M.line([cx - wo, Y(wl)], [cx + wo, Y(wl)], { color: C.blue, width: 1.2 });
      }
      // các đốt (vẽ từ ngoài vào trong)
      for (i = n - 1; i >= 0; i--) {
        var w = X(g.D[i]) / 2, yb = Y(g.yb[i]), yt = Y(g.yb[i] + st.h);
        M.line([cx - w, yb], [cx - w, yt], { color: C.text, width: 3 }); M.line([cx + w, yb], [cx + w, yt], { color: C.text, width: 3 });
        if (i > 0) { M.line([cx - w, yt], [cx - w + 0.18, yt], { color: C.text, width: 3 }); M.line([cx + w, yt], [cx + w - 0.18, yt], { color: C.text, width: 3 }); }
        M.text([cx + w + 0.12, i === 0 ? (yb + yt) / 2 : yt - 0.3], i === 0 ? 'chuông' : 'đốt ' + (i + 1), { color: C.muted, size: 11, ax: 'left' });
      }
      // mái chuông
      var mx = [], my = [];
      for (i = 0; i <= 30; i++) { var tt = -1 + 2 * i / 30; mx.push(cx + w1 * tt); my.push(Y(topB) + 0.45 * (1 - tt * tt)); }
      board.create('curve', [mx, my], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      if (st.Gb > 0) M.poly([[cx - 0.5, Y(topB) + 0.47], [cx + 0.5, Y(topB) + 0.47], [cx + 0.5, Y(topB) + 0.8], [cx - 0.5, Y(topB) + 0.8]], { fill: C.muted, color: C.text, width: 1 });
      // khung dẫn hướng
      M.line([cx - wT - 0.45, Y(0)], [cx - wT - 0.45, 4.4], { color: C.muted, width: 1.4, dash: 2 }); M.line([cx + wT + 0.45, Y(0)], [cx + wT + 0.45, 4.4], { color: C.muted, width: 1.4, dash: 2 });
      if (g.Vg > 1e-9) {
        L4.arrow(board, C, [cx, Y(wl) + 0.1], [cx, Y(wl) + 1.0], { color: C.green, width: 2.5, size: 4 });
        M.text([cx + 0.15, Y(wl) + 1.25], 'p·A', { color: C.green, size: 13, ax: 'left' });
      }
      L4.arrow(board, C, [cx - 1.2, Y(topB) + 1.3], [cx - 1.2, Y(topB) + 0.5], { color: C.red, width: 2.5, size: 4 });
      M.text([cx - 1.35, Y(topB) + 1.05], 'ΣG', { color: C.red, size: 13, ax: 'right' });
      // biểu đồ p – V
      var gx0 = 1.2, gx1 = 6.7, gy0 = -3.4, gy1 = 3.4, pm = g.p[n - 1] * 1.2, kx = (gx1 - gx0) / g.Vtot, ky = (gy1 - gy0) / pm;
      var PX = function (v) { return gx0 + v * kx; }, PY = function (p) { return gy0 + p * ky; };
      M.line([gx0, gy0], [gx1 + 0.1, gy0], { color: C.text, width: 1.2 }); M.line([gx0, gy0], [gx0, gy1 + 0.4], { color: C.text, width: 1.2 });
      M.text([gx1, gy0 - 0.9], 'V (m³)', { color: C.muted, size: 12, ax: 'right' }); M.text([gx0 + 0.1, gy1 + 0.7], 'p (kPa)', { color: C.muted, size: 12, ax: 'left' });
      var v0 = 0;
      for (i = 0; i < n; i++) {
        var v1 = v0 + g.Vc[i];
        M.line([PX(v0), PY(g.p[i])], [PX(v1), PY(g.p[i])], { color: C.blue, width: 3 });
        if (i > 0) M.line([PX(v0), PY(g.p[i - 1])], [PX(v0), PY(g.p[i])], { color: C.blue, width: 1.5, dash: 2 });
        M.text([PX((v0 + v1) / 2), PY(g.p[i]) + 0.3], f(g.p[i], 3), { color: C.blue, size: 12 });
        M.text([PX(v1), gy0 - 0.4], f(v1, 0), { color: C.muted, size: 11 });
        v0 = v1;
      }
      M.line([PX(0), PY(0)], [PX(0), PY(g.p[0])], { color: C.blue, width: 1.5, dash: 2 });
      if (g.Vg > 1e-9) { M.dot([PX(g.Vg), PY(g.pc)], { size: 5, color: C.orange }); M.line([PX(g.Vg), gy0], [PX(g.Vg), PY(g.pc)], { color: C.orange, width: 1, dash: 2 }); }
    }
    function redraw() {
      solve();
      out('k', g.Vg <= 1e-9 ? 'chuông tì trên giá đỡ' : (g.k === 0 ? 'chuông' : 'đốt ' + (g.k + 1)));
      out('p', f(g.pc, 3) + ' kPa');
      out('w', f(g.pc / 9.81 * 1000, 0) + ' mm');
      out('V', f(g.Vg, 0) + ' / ' + f(g.Vtot, 0) + ' m³');
      out('s', g.p.map(function (x) { return f(x, 3); }).join(' → '));
      s2.input.disabled = st.n < 2; s3.input.disabled = st.n < 3;
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
