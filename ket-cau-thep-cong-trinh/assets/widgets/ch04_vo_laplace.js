(function () {
  'use strict';
  /* Vỏ tròn xoay chịu áp lực đều: phương trình Laplace σ1/r1 + σ2/r2 = p/t.
     Trụ: σ2 = pr/t, σ1 = pr/2t. Cầu: σ = pr/2t. Nón (nửa góc đỉnh α): σ2 = pr/(t cosα), σ1 = pr/(2t cosα).
     p tính bằng kPa, r bằng m, t bằng mm → ứng suất ra MPa. γc = 0,8 (minh họa). */
  GeoWidget.register('ch04_vo_laplace', function (ui, el) {
    var L4 = GeoWidget.ch04, f = L4.f;
    var D = L4.cfg(el, { shape: 'tru', p: 960, r: 1.0, t: 6, a: 30, steel: 210 });
    var st = JSON.parse(JSON.stringify(D)), GC = 0.8;
    var sel = ui.select({ label: 'Dạng vỏ', value: st.shape, options: [['tru', 'Vỏ trụ (kín hai đầu)'], ['cau', 'Vỏ cầu'], ['non', 'Vỏ nón']], onChange: function (v) { st.shape = v; redraw(); } });
    var sp = ui.slider({ label: 'Áp lực tính toán p', min: 10, max: 3000, step: 10, value: st.p, unit: 'kPa', onInput: function (v) { st.p = v; redraw(); } });
    var sr = ui.slider({ label: 'Bán kính vĩ tuyến tại điểm xét r', min: 0.2, max: 20, step: 0.1, value: st.r, decimals: 1, unit: 'm', onInput: function (v) { st.r = v; redraw(); } });
    var stt = ui.slider({ label: 'Chiều dày thành t', min: 2, max: 40, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var sa = ui.slider({ label: 'Nửa góc ở đỉnh nón α', min: 10, max: 70, step: 1, value: st.a, unit: '°', onInput: function (v) { st.a = v; redraw(); } });
    var sst = ui.select({ label: 'Thép', value: String(st.steel), options: [['210', 'CCT34, f = 210 MPa'], ['230', 'CCT38, f = 230 MPa']], onChange: function (v) { st.steel = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sel.value = st.shape; sp.set(st.p); sr.set(st.r); stt.set(st.t); sa.set(st.a); sst.value = String(st.steel); redraw(); }, 'btn secondary');
    var out = ui.readout([['rr', 'Bán kính cong r₁ ; r₂ tại điểm xét'], ['s1', 'σ₁ (kinh tuyến)'], ['s2', 'σ₂ (vòng)'], ['td', 'σ<sub>td</sub> = √(σ₁² − σ₁σ₂ + σ₂²)'], ['tr', 'Chiều dày yêu cầu (γ<sub>c</sub> = 0,8)'], ['kl', 'Kết luận']]);
    var g = {};
    function solve() {
      var p = st.p, r = st.r, t = st.t, ca = Math.cos(st.a * Math.PI / 180);
      if (st.shape === 'tru') { g.r1 = Infinity; g.r2 = r; g.s2 = p * r / t; g.s1 = g.s2 / 2; }
      else if (st.shape === 'cau') { g.r1 = r; g.r2 = r; g.s1 = g.s2 = p * r / (2 * t); }
      else { g.r1 = Infinity; g.r2 = r / ca; g.s2 = p * r / (t * ca); g.s1 = g.s2 / 2; }
      g.td = Math.sqrt(g.s1 * g.s1 - g.s1 * g.s2 + g.s2 * g.s2);
      g.R = GC * st.steel;
      g.smax = Math.max(g.s1, g.s2);
      g.treq = t * g.smax / g.R;              // ứng suất tỉ lệ nghịch với t
      g.ok = g.smax <= g.R + 1e-9 && g.td <= g.R + 1e-9;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-6.4, 4.3, 6.4, -4.3], axis: false, grid: false, ratio: 0.68, maxH: 440,
      hint: 'Trái: mặt cắt qua trục vỏ, điểm xét M và hai bán kính cong · Phải: phân tố tại M và so sánh ứng suất với γc·f', aria: 'Ứng suất màng trong vỏ tròn xoay' });
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), x0 = -3.4, Mp, nrm, axisPt, i;
      M.line([x0, 4.0], [x0, -4.0], { color: C.muted, width: 1, dash: 2 });
      M.text([x0 + 0.15, 3.85], 'trục', { color: C.muted, size: 11, ax: 'left' });
      var wall = { color: C.text, width: 3.5 }, pres = [];
      if (st.shape === 'tru') {
        var R = 1.9;
        M.line([x0 - R, -2.9], [x0 - R, 2.9], wall); M.line([x0 + R, -2.9], [x0 + R, 2.9], wall);
        M.line([x0 - R, 2.9], [x0 + R, 2.9], { color: C.text, width: 1.5, dash: 2 }); M.line([x0 - R, -2.9], [x0 + R, -2.9], { color: C.text, width: 1.5, dash: 2 });
        Mp = [x0 + R, 0.6]; nrm = [1, 0]; axisPt = [x0, 0.6];
        for (i = -2; i <= 2; i++) { pres.push([[x0 + R - 0.75, i * 1.15], [1, 0]]); pres.push([[x0 - R + 0.75, i * 1.15], [-1, 0]]); }
        M.text([x0 + R + 0.25, -1.5], 'r₁ = ∞', { color: C.orange, size: 13, ax: 'left' });
      } else if (st.shape === 'cau') {
        var Rs = 2.5;
        board.create('circle', [[x0, 0], Rs], { fixed: true, highlight: false, strokeColor: C.text, strokeWidth: 3.5, fillColor: 'none' });
        var th = 35 * Math.PI / 180; Mp = [x0 + Rs * Math.cos(th), Rs * Math.sin(th)]; nrm = [Math.cos(th), Math.sin(th)]; axisPt = [x0, 0];
        for (i = 0; i < 10; i++) { var a = (i + 0.5) * 2 * Math.PI / 10; pres.push([[x0 + (Rs - 0.8) * Math.cos(a), (Rs - 0.8) * Math.sin(a)], [Math.cos(a), Math.sin(a)]]); }
        M.dot([x0, 0], { size: 3, color: C.purple });
        M.text([x0 - 0.3, -0.35], 'O', { color: C.purple, size: 13 });
      } else {
        var al = st.a * Math.PI / 180, Rd = 2.4, h = Math.min(6.4, Rd / Math.tan(al)), w = h * Math.tan(al);
        var yA = -h / 2 - 0.4, yT = h / 2 - 0.4;
        M.line([x0, yA], [x0 + w, yT], wall); M.line([x0, yA], [x0 - w, yT], wall);
        M.line([x0 - w, yT], [x0 + w, yT], { color: C.text, width: 1.5, dash: 2 });
        var s = 0.62; Mp = [x0 + w * s, yA + h * s];
        nrm = [Math.cos(al), -Math.sin(al)]; axisPt = [x0, Mp[1] + (Mp[0] - x0) * Math.tan(al)];
        for (i = 0; i < 4; i++) { var u = 0.4 + i * 0.17, P1 = [x0 + w * u, yA + h * u], P2 = [x0 - w * u, yA + h * u];
          pres.push([[P1[0] - nrm[0] * 0.8, P1[1] - nrm[1] * 0.8], nrm]); pres.push([[P2[0] + nrm[0] * 0.8, P2[1] - nrm[1] * 0.8], [-nrm[0], nrm[1]]]); }
        var ax = [], ay = [], ra = 1.1;
        for (i = 0; i <= 24; i++) { var tt = Math.PI / 2 - al * i / 24; ax.push(x0 + ra * Math.cos(tt)); ay.push(yA + ra * Math.sin(tt)); }
        board.create('curve', [ax, ay], { strokeColor: C.green, strokeWidth: 2, fixed: true, highlight: false });
        M.text([x0 + (ra + 0.3) * Math.sin(al / 2), yA + (ra + 0.3) * Math.cos(al / 2)], 'α', { color: C.green, size: 14 });
        M.text([Mp[0] + 0.3, Mp[1] - 0.7], 'r₁ = ∞', { color: C.orange, size: 13, ax: 'left' });
      }
      pres.forEach(function (q) { L4.arrow(board, C, q[0], [q[0][0] + q[1][0] * 0.6, q[0][1] + q[1][1] * 0.6], { color: C.red, width: 2, size: 4 }); });
      M.text([x0 + 0.45, st.shape === 'cau' ? -1.2 : -0.75], 'p', { color: C.red, size: 15 });
      // r2: từ M theo pháp tuyến vào trục
      M.line(Mp, axisPt, { color: C.purple, width: 2 });
      M.dot(axisPt, { size: 2.5, color: C.purple });
      var mid = [(Mp[0] + axisPt[0]) / 2, (Mp[1] + axisPt[1]) / 2];
      M.text([mid[0] - (st.shape === 'cau' ? 0.35 : 0), mid[1] + (st.shape === 'cau' ? 0.6 : 0.32)], st.shape === 'cau' ? 'r₁ = r₂ = r' : 'r₂', { color: C.purple, size: 13 });
      M.dot(Mp, { size: 4, color: C.blue });
      M.text([Mp[0] + 0.3 * nrm[0] + 0.15, Mp[1] + 0.3 * nrm[1] + 0.3], 'M', { color: C.blue, size: 15 });
      // phân tố tại M
      var ex = 2.6, ey = 2.2, hs = 0.55, sm = Math.max(g.s1, g.s2, 1e-9), k = 1.0 / sm;
      M.poly([[ex - hs, ey - hs], [ex + hs, ey - hs], [ex + hs, ey + hs], [ex - hs, ey + hs]], { fill: C.fillBlue, color: C.text, width: 1.5 });
      var l1 = Math.max(0.15, g.s1 * k), l2 = Math.max(0.15, g.s2 * k);
      L4.arrow(board, C, [ex, ey + hs + 0.05], [ex, ey + hs + 0.05 + l1], { color: C.orange, width: 2.5, size: 4 });
      L4.arrow(board, C, [ex, ey - hs - 0.05], [ex, ey - hs - 0.05 - l1], { color: C.orange, width: 2.5, size: 4 });
      L4.arrow(board, C, [ex + hs + 0.05, ey], [ex + hs + 0.05 + l2, ey], { color: C.blue, width: 2.5, size: 4 });
      L4.arrow(board, C, [ex - hs - 0.05, ey], [ex - hs - 0.05 - l2, ey], { color: C.blue, width: 2.5, size: 4 });
      M.text([ex + 0.2, ey + hs + l1 + 0.05], 'σ₁ (kinh tuyến)', { color: C.orange, size: 13, ax: 'left' });
      M.text([ex + hs + l2 + 0.12, ey + 0.32], 'σ₂ (vòng)', { color: C.blue, size: 13, ax: 'left' });
      // thanh so sánh
      var x1 = 1.0, top = Math.max(g.s2, g.s1, g.R), kb = 3.6 / top, xv = x1 + 3.85;
      var bad = function (v) { return v > g.R + 1e-9 ? C.red : null; };
      L4.bar(board, C, M, { x0: x1, y: -0.6, len: g.s1 * kb, h: 0.42, color: bad(g.s1) || C.orange, label: 'σ₁' });
      L4.bar(board, C, M, { x0: x1, y: -1.35, len: g.s2 * kb, h: 0.42, color: bad(g.s2) || C.blue, label: 'σ₂' });
      L4.bar(board, C, M, { x0: x1, y: -2.1, len: g.td * kb, h: 0.42, color: bad(g.td) || C.green, label: 'σtd' });
      [[g.s1, -0.6], [g.s2, -1.35], [g.td, -2.1]].forEach(function (q) { M.text([xv, q[1]], f(q[0]), { ax: 'left', size: 13 }); });
      M.line([x1, -0.15], [x1, -2.55], { color: C.text, width: 1.2 });
      M.line([x1 + g.R * kb, -0.15], [x1 + g.R * kb, -2.75], { color: C.orange, width: 2, dash: 2 });
      M.text([x1 + g.R * kb, -3.05], 'γc·f = ' + f(g.R, 0) + ' MPa', { color: C.orange, size: 12 });
      M.text([x1, -3.7], 'ứng suất (MPa)', { color: C.muted, size: 11, ax: 'left' });
    }
    function redraw() {
      solve();
      out('rr', (isFinite(g.r1) ? f(g.r1, 2) + ' m' : '∞') + ' ; ' + f(g.r2, 2) + ' m');
      out('s1', f(g.s1) + ' MPa'); out('s2', f(g.s2) + ' MPa'); out('td', f(g.td) + ' MPa');
      out('tr', f(g.treq, 2) + ' mm');
      out('kl', g.ok ? 'Đạt: σ ≤ γc·f = ' + f(g.R, 0) + ' MPa' : 'Không đạt: cần t ≥ ' + f(g.treq, 2) + ' mm');
      sa.input.disabled = st.shape !== 'non';
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, g: g }; };
  });
})();
