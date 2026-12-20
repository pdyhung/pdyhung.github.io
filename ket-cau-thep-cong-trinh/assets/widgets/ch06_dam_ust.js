(function () {
  'use strict';
  /* Dầm đơn giản ứng suất trước bằng dây thẳng đặt dưới cánh dưới, neo ở hai đầu dầm, giữ cách trục một khoảng e = y_b + a.
     Giai đoạn căng (tĩnh tải g + X):   σ_t = −X/A + X·e/W_t − M_g/W_t ;  σ_b = −X/A − X·e/W_b + M_g/W_b
     Giai đoạn sử dụng (q + X + ΔX):   ΔX = e·∫ΔM dx/(EI) / (L/(E_d A_d) + L/(EA) + e²L/(EI)),  ∫ΔM dx = (q − g)L³/12.
     Biểu đồ ứng suất pháp tại mặt cắt giữa nhịp theo chiều cao, so với giới hạn ±f. */
  var E = 2.1e5, ED = 1.95e5, F = 210, FD = 1100, AC = 140, LS = 12000, G = 2;
  function sec(bt, tt, bb, tb, hw, tw) {
    var h = tt + hw + tb, P = [[bt * tt, h - tt / 2, bt * tt * tt * tt / 12], [hw * tw, tb + hw / 2, tw * hw * hw * hw / 12], [bb * tb, tb / 2, bb * tb * tb * tb / 12]];
    var A = 0, Sy = 0; P.forEach(function (p) { A += p[0]; Sy += p[0] * p[1]; });
    var yb = Sy / A, I = 0; P.forEach(function (p) { I += p[2] + p[0] * (p[1] - yb) * (p[1] - yb); });
    return { bt: bt, tt: tt, bb: bb, tb: tb, hw: hw, tw: tw, h: h, A: A, yb: yb, yt: h - yb, I: I, Wt: I / (h - yb), Wb: I / yb };
  }
  var SECS = { asym: { name: 'Cánh trên 340×20, cánh dưới 220×14, bụng 566×10', s: sec(340, 20, 220, 14, 566, 10) },
    sym: { name: 'Đối xứng: hai cánh 260×16, bụng 568×10', s: sec(260, 16, 260, 16, 568, 10) } };
  GeoWidget.register('ch06_dam_ust', function (ui, el) {
    var cfg = {}; try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { sc: cfg.sc || 'asym', X: cfg.X != null ? cfg.X : 400, q: cfg.q || 42, a: cfg.a || 60, n: cfg.n || 4 };
    var st = Object.assign({}, D0), ctl = {};
    ctl.sc = ui.select({ label: 'Tiết diện (h = 600 mm)', value: st.sc, options: Object.keys(SECS).map(function (k) { return [k, SECS[k].name]; }), onChange: function (v) { st.sc = v; redraw(); } });
    function S(k, label, min, max, step, unit, dec) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('X', 'Lực căng X (sau mất mát)', 0, 800, 5, 'kN');
    S('q', 'Tải tính toán giai đoạn sử dụng q (gồm g = 2)', 2, 50, 1, 'kN/m');
    S('a', 'Khoảng cách dây dưới mép cánh dưới a', 30, 200, 5, 'mm');
    S('n', 'Số cáp Ø15,2 mm (140 mm²/cáp)', 1, 8, 1, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D0); ['X', 'q', 'a', 'n'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.sc.value = st.sc; redraw(); }, 'btn secondary');
    var out = ui.readout([['dX', 'Lực dây tăng thêm khi đặt tải ΔX'], ['s1', 'Giai đoạn căng: σ_trên ; σ_dưới'], ['s2', 'Giai đoạn sử dụng: σ_trên ; σ_dưới'], ['sd', 'Ứng suất dây (X + ΔX)/A_d'], ['rg', 'Khoảng X hợp lệ'], ['s0', 'So sánh: dầm không có dây, σ = M/W'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [0, 10.2, 20, -0.9], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 480,
      hint: 'Biểu đồ ứng suất pháp tại giữa nhịp: dương (kéo) vẽ sang phải. Vạch gạch đỏ là ±f = ±210 MPa. Nhịp 12 m, tĩnh tải lúc căng g = 2 kN/m.', aria: 'Ứng suất hai cánh dầm ứng suất trước ở giai đoạn căng và giai đoạn sử dụng' });
    var R = {};
    function calc() {
      var s = SECS[st.sc].s, e = s.yb + st.a, Ad = st.n * AC, L = LS, X = st.X * 1000, Mg = G * L * L / 8, Mq = st.q * L * L / 8;
      var num = e * (st.q - G) * L * L * L / 12 / (E * s.I), den = L / (ED * Ad) + L / (E * s.A) + e * e * L / (E * s.I), dX = num / den;
      var bt = -1 / s.A + e / s.Wt, bb = -1 / s.A - e / s.Wb;
      function sig(Xv, M) { return [Xv * bt - M / s.Wt, Xv * bb + M / s.Wb]; }
      var cons = [[-Mg / s.Wt, bt], [Mg / s.Wb, bb], [-Mq / s.Wt + dX * bt, bt], [Mq / s.Wb + dX * bb, bb]], lo = 0, hi = FD * Ad - dX;
      cons.forEach(function (c) { var x1 = (-F - c[0]) / c[1], x2 = (F - c[0]) / c[1]; lo = Math.max(lo, Math.min(x1, x2)); hi = Math.min(hi, Math.max(x1, x2)); });
      R = { s: s, e: e, Ad: Ad, dX: dX / 1000, s1: sig(X, Mg), s2: sig(X + dX, Mq), sd: (X + dX) / Ad, lo: lo / 1000, hi: hi / 1000, s0: [-Mq / s.Wt, Mq / s.Wb] };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), f = KCT6.f, s = R.s;
      // mặt đứng
      var x1 = 1.6, x2 = 18.4, yb = 8.2;
      M.poly([[x1, yb - 0.22], [x2, yb - 0.22], [x2, yb + 0.22], [x1, yb + 0.22]], { fill: C.bg, color: C.text, width: 2 });
      M.pin([x1 + 0.9, yb - 0.22], 0.24); M.roller([x2 - 0.9, yb - 0.22], 0.24);
      var yd = yb - 0.95;
      M.line([x1 + 0.05, yd], [x2 - 0.05, yd], { color: C.orange, width: 2.5, dash: 2 });
      M.line([x1 + 0.05, yb - 0.22], [x1 + 0.05, yd - 0.12], { color: C.text, width: 3 }); M.line([x2 - 0.05, yb - 0.22], [x2 - 0.05, yd - 0.12], { color: C.text, width: 3 });
      for (var i = 0; i <= 14; i++) { var x = x1 + (x2 - x1) * i / 14; board.create('arrow', [[x, yb + 1.15], [x, yb + 0.28]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.4, lastArrow: { type: 2, size: 3 } }); }
      M.line([x1, yb + 1.15], [x2, yb + 1.15], { color: C.red, width: 1.4 });
      M.text([(x1 + x2) / 2, yb + 1.5], 'q = ' + f(st.q, 0) + ' kN/m (giai đoạn sử dụng)', { color: C.red, size: 12 });
      M.text([(x1 + x2) / 2, yd - 0.35], 'dây ' + st.n + ' cáp: X = ' + f(st.X, 0) + ' kN khi căng → ' + f(st.X + R.dX, 1) + ' kN khi sử dụng', { color: C.orange, size: 12 });
      // tiết diện
      var y0 = 1.1, k = 4.0 / s.h, cxS = 2.4;
      function I(xa, ya, w, hh) { M.poly([[xa - w / 2, ya], [xa + w / 2, ya], [xa + w / 2, ya + hh], [xa - w / 2, ya + hh]], { fill: C.fillBlue, color: C.blue, width: 1 }); }
      I(cxS, y0, s.bb * k, s.tb * k); I(cxS, y0 + s.tb * k, s.tw * k * 1.6, s.hw * k); I(cxS, y0 + (s.tb + s.hw) * k, s.bt * k, s.tt * k);
      var yC = y0 + s.yb * k, yD = y0 - st.a * k;
      M.dot([cxS, yD], { size: 5, color: C.orange });
      M.text([cxS + 0.55, yD], 'dây', { color: C.orange, size: 12, ax: 'left' });
      M.line([cxS - 1.5, yC], [18.4, yC], { color: C.muted, width: 1, dash: 3 });
      M.text([18.4, yC + 0.22], 'trục trung hòa', { color: C.muted, size: 11, ax: 'right' });
      M.text([cxS, y0 + s.h * k + 0.4], 'giữa nhịp', { color: C.muted, size: 12 });
      // biểu đồ ứng suất
      var sx = 2.3 / F;
      [[8.0, R.s1, 'Giai đoạn căng: g + X'], [15.2, R.s2, 'Giai đoạn sử dụng: q + X + ΔX']].forEach(function (D) {
        var cx = D[0], sg = D[1], yB = y0, yT = y0 + s.h * k;
        M.line([cx, yB - 0.3], [cx, yT + 0.3], { color: C.text, width: 1.5 });
        [-1, 1].forEach(function (u) { M.line([cx + u * F * sx, yB - 0.2], [cx + u * F * sx, yT + 0.2], { color: C.red, width: 1.2, dash: 2 }); });
        var bad = Math.abs(sg[0]) > F + 1e-6 || Math.abs(sg[1]) > F + 1e-6;
        M.poly([[cx, yB], [cx + sg[1] * sx, yB], [cx + sg[0] * sx, yT], [cx, yT]], { fill: bad ? C.fillOrange : C.fillGreen, color: bad ? C.red : C.green, width: 2 });
        M.text([cx + sg[0] * sx + (sg[0] >= 0 ? 0.15 : -0.15), yT + 0.3], f(sg[0], 1), { color: Math.abs(sg[0]) > F ? C.red : C.text, size: 12, ax: sg[0] >= 0 ? 'left' : 'right' });
        M.text([cx + sg[1] * sx + (sg[1] >= 0 ? 0.15 : -0.15), yB - 0.3], f(sg[1], 1), { color: Math.abs(sg[1]) > F ? C.red : C.text, size: 12, ax: sg[1] >= 0 ? 'left' : 'right' });
        M.text([cx, yT + 0.95], D[2], { color: C.text, size: 13 });
        M.text([cx - F * sx, yB - 0.6], '−f', { color: C.red, size: 11 }); M.text([cx + F * sx, yB - 0.6], '+f', { color: C.red, size: 11 });
      });
    }
    function redraw() {
      calc();
      var f = KCT6.f, all = R.s1.concat(R.s2), okS = all.every(function (v) { return Math.abs(v) <= F + 1e-6; }), okD = R.sd <= FD + 1e-6;
      out('dX', f(R.dX, 1) + ' kN (e = ' + f(R.e, 0) + ' mm)');
      out('s1', f(R.s1[0], 1) + ' ; ' + f(R.s1[1], 1) + ' MPa');
      out('s2', f(R.s2[0], 1) + ' ; ' + f(R.s2[1], 1) + ' MPa');
      out('sd', f(R.sd, 0) + ' MPa (f_d = 1100)');
      out('rg', R.lo <= R.hi ? f(R.lo, 1) + ' ≤ X ≤ ' + f(R.hi, 1) + ' kN' : 'không có: tăng tiết diện hoặc số cáp');
      out('s0', f(R.s0[0], 1) + ' ; ' + f(R.s0[1], 1) + ' MPa');
      out('k', okS && okD ? 'Đạt cả hai giai đoạn ✓' : (!okS ? 'Thép vượt f ✗' : '') + (!okD ? ' Dây vượt f_d ✗' : ''));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
