/* ch05 bài 1: gió tĩnh lên tháp dàn 4 mặt theo từng đoạn chiều cao → lực cắt V(z) và mômen M(z) */
(function () {
  'use strict';
  GeoWidget.register('ch05_gio_thap', function (ui, el) {
    var L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var D = { H: 40, b0: 5, bt: 1.5, phi: 0.2, W0: 0.95, cx: 1.4, cA: 2 };
    var st = Object.assign({}, D), gQ = 1.2, N = 8;
    var S = {};
    S.H = ui.slider({ label: 'Chiều cao tháp H', min: 20, max: 60, step: 5, value: st.H, unit: 'm', onInput: function (v) { st.H = v; redraw(); } });
    S.b0 = ui.slider({ label: 'Bề rộng chân b₀', min: 2, max: 8, step: 0.25, value: st.b0, decimals: 2, unit: 'm', onInput: function (v) { st.b0 = v; redraw(); } });
    S.bt = ui.slider({ label: 'Bề rộng đỉnh bₜ', min: 1, max: 3, step: 0.25, value: st.bt, decimals: 2, unit: 'm', onInput: function (v) { st.bt = v; redraw(); } });
    S.phi = ui.slider({ label: 'Độ đặc mặt dàn φ = Aₙ/A', min: 0.1, max: 0.5, step: 0.01, value: st.phi, decimals: 2, onInput: function (v) { st.phi = v; redraw(); } });
    S.W0 = ui.slider({ label: 'Áp lực gió tiêu chuẩn W₀', min: 0.55, max: 1.55, step: 0.05, value: st.W0, decimals: 2, unit: 'kN/m²', onInput: function (v) { st.W0 = v; redraw(); } });
    S.cx = ui.slider({ label: 'Hệ số khí động mặt đón gió cₓ', min: 1.2, max: 2, step: 0.05, value: st.cx, decimals: 2, onInput: function (v) { st.cx = v; redraw(); } });
    S.cA = ui.slider({ label: 'Anten đỉnh: c·A', min: 0, max: 6, step: 0.5, value: st.cA, decimals: 1, unit: 'm²', onInput: function (v) { st.cA = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['ct', 'Hệ số che chắn η, hệ số cả tháp cₜ = cₓ(1 + η)'], ['f8', 'Lực gió đoạn trên cùng'], ['fa', 'Lực gió lên anten'], ['V', 'Lực cắt chân tháp V₀'], ['M', 'Mômen chân tháp M₀'], ['N', 'Lực dọc một thanh cánh ở chân do gió (gió theo mặt) ≈ M₀/(2b₀)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-13, 45, 35, -5], axis: false, grid: false, ratio: 0.85, maxH: 560,
      hint: 'Trái: tháp chia 8 đoạn, mũi tên đỏ là lực gió tính toán của từng đoạn (kN) · Giữa: lực cắt V(z) · Phải: mômen M(z)', aria: 'Tháp dàn chịu gió theo độ cao và biểu đồ lực cắt, mômen dọc thân tháp' });
    var cur = null;
    function calc() {
      if (st.bt > st.b0) st.bt = st.b0;
      return L5.wind({ H: st.H, b0: st.b0, bt: st.bt, n: N, W0: st.W0, gQ: gQ, cx: st.cx, phi: st.phi, cA: st.cA });
    }
    function draw(board, C) {
      var w = cur, M = GeoWidget.mech(board, C), H = st.H, b = w.b, Hs = H / 40;
      // tháp
      M.line([-st.b0 / 2, 0], [-st.bt / 2, H], { color: C.text, width: 3 });
      M.line([st.b0 / 2, 0], [st.bt / 2, H], { color: C.text, width: 3 });
      w.seg.forEach(function (g) {
        var a = b(g.z1) / 2, c = b(g.z2) / 2;
        M.line([-c, g.z2], [c, g.z2], { color: C.muted, width: 1.5 });
        M.line([-a, g.z1], [c, g.z2], { color: C.muted, width: 1 }); M.line([a, g.z1], [-c, g.z2], { color: C.muted, width: 1 });
      });
      M.line([-st.b0 / 2 - 1, 0], [st.b0 / 2 + 1, 0], { color: C.text, width: 2 });
      for (var i = 0; i < 6; i++) { var x = -st.b0 / 2 - 1 + i * (st.b0 + 2) / 5; M.line([x, 0], [x - 0.6, -0.8 * Hs], { color: C.muted, width: 1 }); }
      if (st.cA > 0) { M.line([0, H], [0, H + 2.5 * Hs], { color: C.text, width: 2.5 }); M.poly([[-0.35, H + 1.2 * Hs], [0.35, H + 1.2 * Hs], [0.35, H + 2.5 * Hs], [-0.35, H + 2.5 * Hs]], { fill: C.fillPurple, color: C.purple }); }
      // lực gió
      var Fm = Math.max.apply(null, w.seg.map(function (g) { return g.F; }).concat([w.Fa])) || 1, Lmax = 7;
      w.seg.forEach(function (g) {
        var x1 = -b(g.zm) / 2 - 0.3, len = Lmax * g.F / Fm;
        M.force([x1 - len, g.zm], [x1, g.zm], null, { color: C.red, width: 2.5 });
        M.text([x1 - len / 2, g.zm + 1.1 * Hs], fmt(g.F, 2), { color: C.red, size: 11 });
      });
      if (st.cA > 0) { var la = Lmax * w.Fa / Fm; M.force([-0.5 - la, H + 1.85 * Hs], [-0.5, H + 1.85 * Hs], null, { color: C.purple, width: 2.5 }); M.text([-0.5 - la / 2, H + 2.9 * Hs], fmt(w.Fa, 2), { color: C.purple, size: 11 }); }
      // V(z) bậc thang
      var xV = 7, wV = 10, V0 = w.V(0) || 1, xM = 22, wM = 11, M0 = w.M(0) || 1, zs = [0], k;
      w.seg.forEach(function (g) { zs.push(g.zm); }); zs.push(H);
      var pv = [[xV, H]];
      for (k = zs.length - 1; k >= 1; k--) { var vv = w.V(zs[k] - 1e-6); pv.push([xV + wV * vv / V0, zs[k]]); pv.push([xV + wV * vv / V0, zs[k - 1]]); }
      pv.push([xV, 0]);
      M.poly(pv, { fill: C.fillOrange, color: C.orange, width: 2 });
      M.line([xV, -0.5], [xV, H + 1], { color: C.text, width: 1.5 });
      M.text([xV + wV / 2, H + 3.2 * Hs], 'V(z), kN', { color: C.orange, size: 13 });
      M.text([xV + wV + 0.3, 1.2 * Hs], fmt(V0, 1), { color: C.orange, size: 12, ax: 'left' });
      // M(z)
      var pm = [[xM, H]];
      for (k = zs.length - 1; k >= 0; k--) pm.push([xM + wM * w.M(zs[k]) / M0, zs[k]]);
      pm.push([xM, 0]);
      M.poly(pm, { fill: C.fillBlue, color: C.blue, width: 2 });
      M.line([xM, -0.5], [xM, H + 1], { color: C.text, width: 1.5 });
      M.text([xM + wM / 2, H + 3.2 * Hs], 'M(z), kN·m', { color: C.blue, size: 13 });
      M.text([xM + wM + 0.3, 1.2 * Hs], fmt(M0, 0), { color: C.blue, size: 12, ax: 'left' });
      var zh = H / 2, Mh = w.M(zh);
      M.dot([xM + wM * Mh / M0, zh], { size: 2.5, color: C.blue });
      M.text([xM + wM * Mh / M0 + 1.0, zh], fmt(Mh, 0) + ' (z = ' + fmt(zh, 1) + ' m)', { color: C.blue, size: 11, ax: 'left' });
      // trục cao độ
      for (var zz = 0; zz <= H + 1e-9; zz += (H > 40 ? 20 : 10)) { M.text([xV - 0.4, zz], fmt(zz, 0), { color: C.muted, size: 10, ax: 'right' }); }
    }
    function redraw() {
      cur = calc();
      var top = cur.seg[N - 1];
      out('ct', 'η = ' + fmt(cur.eta, 3) + ' ; cₜ = ' + fmt(st.cx, 2) + '·(1 + ' + fmt(cur.eta, 3) + ') = ' + fmt(cur.ct, 3));
      out('f8', 'F₈ = W₀·γ·k·cₜ·φ·A = ' + fmt(st.W0, 2) + '·1,2·' + fmt(top.k, 3) + '·' + fmt(cur.ct, 3) + '·' + fmt(st.phi, 2) + '·' + fmt(top.A, 3) + ' = ' + fmt(top.F, 2) + ' kN');
      out('fa', st.cA > 0 ? 'Fₐ = ' + fmt(st.W0, 2) + '·1,2·' + fmt(L5.kz(st.H), 3) + '·' + fmt(st.cA, 1) + ' = ' + fmt(cur.Fa, 2) + ' kN' : 'không có anten');
      out('V', fmt(cur.V(0), 2) + ' kN');
      out('M', fmt(cur.M(0), 1) + ' kN·m');
      out('N', fmt(cur.M(0) / (2 * st.b0), 1) + ' kN (kéo ở phía đón gió, nén ở phía khuất gió)');
      L5.view(ui, B, [-13, st.H * 1.12 + 2, 35, -st.H * 0.06 - 1], 0.85, 560, draw);
    }
    redraw();
    el.__debug = function () { return { V0: cur.V(0), M0: cur.M(0), F: cur.seg.map(function (g) { return g.F; }), Fa: cur.Fa }; };
  });
})();
