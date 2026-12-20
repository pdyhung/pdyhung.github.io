/* ch03 bài 4: chọn và kiểm tra dầm phụ thép I cán nóng (GOST 8239-89) — dầm đơn giản chịu tải sàn phân bố đều.
   Kiểm tra đàn hồi: σ = M/W_x, τ = V S_x/(I_x t_w), ứng suất cục bộ ở gối σ_c = R/(t_w l_z) với l_z = b + 2t_f
   (bỏ qua bán kính lượn, thiên về an toàn), độ võng 5 q_c L⁴/(384 E I) ≤ L/250. Thép CCT38. */
(function () {
  'use strict';
  GeoWidget.register('ch03_dam_hinh', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var f = 230, fv = 133, E = S.E;
    var D = { L: 6, a: 1.0, p: 15, t: 8, b: 100, sec: 'auto', diag: 'M' };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.L = ui.slider({ label: 'Nhịp dầm phụ L', min: 3, max: 9, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.a = ui.slider({ label: 'Khoảng cách dầm a', min: 0.6, max: 2, step: 0.1, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    ctl.p = ui.slider({ label: 'Hoạt tải tiêu chuẩn p_c', min: 5, max: 30, step: 1, value: st.p, unit: 'kN/m²', onInput: function (v) { st.p = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày sàn thép', min: 6, max: 14, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Chiều dài đoạn tựa ở gối b', min: 50, max: 200, step: 10, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    var sSec = ui.select({ label: 'Tiết diện', value: st.sec, options: [['auto', 'Tự chọn I nhẹ nhất đạt']].concat(S.IBEAMS.map(function (n) { return [n, n]; })), onChange: function (v) { st.sec = v; redraw(); } });
    var sD = ui.select({ label: 'Biểu đồ', value: st.diag, options: [['M', 'Mômen uốn M'], ['V', 'Lực cắt V']], onChange: function (v) { st.diag = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sSec.value = st.sec; sD.value = st.diag; redraw(); }, 'btn secondary');
    var out = ui.readout([['q', 'Tải q ; q_c (kể trọng lượng dầm)'], ['MV', 'M_max ; V_max'], ['sec', 'Tiết diện ; W_yc'], ['s', 'σ = M/W_x'], ['t', 'τ = V S_x/(I_x t_w)'], ['c', 'σ_c ở gối'], ['d', 'Độ võng Δ/L (≤ 1/250)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 3, 10, -3], axis: false, grid: false, ratio: 0.55, maxH: 380,
      hint: 'Dầm đơn giản chịu tải tính toán phân bố đều · biểu đồ M vẽ về phía thớ căng · góc phải: tiết diện I (tỉ lệ thật)', aria: 'Dầm phụ thép I cán và biểu đồ nội lực' });
    function check(s, q0, qc0) {
      var g = s.m * 9.81e-3, q = q0 + 1.05 * g, qc = qc0 + g, L = st.L, M = q * L * L / 8, V = q * L / 2;
      var sig = M * 1e6 / (s.Wx * 1e3), tau = V * 1e3 * s.Sx * 1e3 / (s.Ix * 1e4 * s.tw), lz = st.b + 2 * s.tf, sc = V * 1e3 / (s.tw * lz);
      var Dl = 5 * qc * Math.pow(L * 1000, 3) / (384 * E * s.Ix * 1e4);
      return { s: s, q: q, qc: qc, M: M, V: V, sig: sig, tau: tau, sc: sc, lz: lz, Dl: Dl, ok: sig <= f && tau <= fv && sc <= f && Dl <= 1 / 250 };
    }
    function calc() {
      var gs = st.t * 1e-3 * 78.5, q0 = (1.2 * st.p + 1.05 * gs) * st.a, qc0 = (st.p + gs) * st.a, c = null, k;
      if (st.sec === 'auto') {
        for (k = 0; k < S.IBEAMS.length; k++) { c = check(S.I(S.IBEAMS[k]), q0, qc0); if (c.ok) break; }
      } else c = check(S.I(st.sec), q0, qc0);
      c.Wyc = c.M * 1e6 / f / 1e3;
      c.model = { nodes: [[0, 0], [st.L, 0]], members: [{ i: 0, j: 1 }], supports: [{ n: 0, type: 'pin' }, { n: 1, type: 'roller' }],
        loads: [{ t: 'wg', m: 0, w: c.q, label: fmt(c.q, 2) + ' kN/m' }], EI: 2e4 };
      c.res = GeoWidget.Frame.solve(c.model);
      return c;
    }
    function draw(board, C) {
      GeoWidget.drawFrame(board, C, r.model, r.res, { size: 0.28, diagram: st.diag, scale: 1.6, showReactions: true, labels: ['A', 'B'], labelOff: [[-1.4, 1], [1.4, 1]] });
      var s = r.s, sc = 1.6 / 330;
      L3.drawI(GeoWidget.mech(board, C), C, st.L + 1.6, 1.6, sc, { h: s.h, bf: s.b, tw: s.tw, tf: s.tf });
      GeoWidget.mech(board, C).text([st.L + 1.6, 0.55], s.name, { color: C.blue, size: 14 });
    }
    function redraw() {
      r = calc();
      out('q', fmt(r.q, 2) + ' ; ' + fmt(r.qc, 2) + ' kN/m');
      out('MV', fmt(r.M, 2) + ' kN·m ; ' + fmt(r.V, 2) + ' kN');
      out('sec', r.s.name + ' (W_x = ' + r.s.Wx + ' cm³) ; ' + fmt(r.Wyc, 0) + ' cm³' + (st.sec === 'auto' && !r.ok ? ' ✗ I50 không đủ' : ''));
      out('s', fmt(r.sig, 1) + ' MPa → ' + L3.cell(r.sig / f));
      out('t', fmt(r.tau, 1) + ' MPa → ' + L3.cell(r.tau / fv));
      out('c', fmt(r.sc, 1) + ' MPa (l_z = ' + fmt(r.lz, 1) + ' mm) → ' + L3.cell(r.sc / f));
      out('d', '1/' + fmt(1 / r.Dl, 0) + ' → ' + L3.cell(r.Dl * 250));
      L3.view(ui, B, [-1.2, 2.8, st.L + 2.8, -2.6], 0.55, 380, draw);
    }
    redraw();
    el.__debug = function () { return { sec: r.s.name, sig: r.sig, tau: r.tau, sc: r.sc, Dl: r.Dl }; };
  });
})();
