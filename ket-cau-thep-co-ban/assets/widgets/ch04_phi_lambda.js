/* ch04 bài 2: đường cong φ – λ theo TCVN 5575:2012 so với Euler; kiểm tra ổn định N/(φA) ≤ fγc cho I cán hoặc I tổ hợp.
   Mặc định: Ví dụ 2 (I tổ hợp bụng 300×8, cánh 300×14, l0x = l0y = 6 m, N = 1700 kN, CCT38). */
(function () {
  'use strict';
  GeoWidget.register('ch04_phi_lambda', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D = { s: 'TH', hw: 300, tw: 8, bf: 300, tf: 14, g: 'CCT38', N: 1700, lx: 6, ly: 6, gc: 1 };
    var st = Object.assign({}, D), ctl = {};
    var sS = ui.select({ label: 'Tiết diện', value: st.s, options: [['TH', 'I tổ hợp hàn (kích thước dưới đây)']].concat(S.IBEAMS.map(function (n) { return [n, 'I cán ' + n.slice(1) + ' (GOST 8239-89)']; })), onChange: function (v) { st.s = v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.g, options: S.GRADES.map(function (g) { return [g, g]; }), onChange: function (v) { st.g = v; redraw(); } });
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    mk('N', 'Lực nén tính toán N', 100, 4000, 10, 0, 'kN');
    mk('lx', 'Chiều dài tính toán l₀x', 1, 12, 0.1, 1, 'm');
    mk('ly', 'Chiều dài tính toán l₀y', 1, 12, 0.1, 1, 'm');
    mk('hw', 'I tổ hợp: chiều cao bụng h_w', 150, 700, 10, 0, 'mm');
    mk('tw', 'I tổ hợp: bề dày bụng t_w', 6, 20, 1, 0, 'mm');
    mk('bf', 'I tổ hợp: bề rộng cánh b_f', 120, 600, 10, 0, 'mm');
    mk('tf', 'I tổ hợp: bề dày cánh t_f', 8, 40, 1, 0, 'mm');
    var sC = ui.select({ label: 'Hệ số điều kiện làm việc γ_c', value: '1', options: [['1', '1,0'], ['0.95', '0,95'], ['0.9', '0,9']], onChange: function (v) { st.gc = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sS.value = st.s; sG.value = st.g; sC.value = '1'; redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'A (cm²); iₓ; i_y (cm)'], ['l', 'λx; λy; λ̄'], ['p', 'φ (theo λ_max)'], ['s', 'σ = N/(φA); f·γ_c'], ['r', 'Tỉ số N/(φAfγ_c)'], ['n', 'Khả năng chịu lực [N] = φAfγ_c']]);
    var B = GeoWidget.board2d(ui, { bbox: [-18, 1.18, 212, -0.16], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 420,
      hint: 'Xanh: φ theo TCVN 5575:2012 · Xám đứt: σ_cr/f theo Euler · Chấm đỏ: cột đang xét · Vạch cam: [λ] = 120', aria: 'Đường cong hệ số uốn dọc φ theo độ mảnh' });
    function calc() {
      var g, tmax;
      if (st.s === 'TH') { var b = S.builtI(st.hw, st.tw, st.bf, st.tf); g = { A: b.A / 100, ix: b.ix / 10, iy: b.iy / 10 }; tmax = Math.max(st.tf, st.tw); }
      else { g = S.I(st.s); tmax = g.tf; }
      var f = S.grade(st.g, tmax).f, lx = st.lx * 100 / g.ix, ly = st.ly * 100 / g.iy, lm = Math.max(lx, ly), phi = S.phi(lm, f);
      var sig = st.N * 1000 / (phi * g.A * 100);
      return { g: g, f: f, lx: lx, ly: ly, lm: lm, lb: S.lamBar(lm, f), phi: phi, sig: sig, r: sig / (f * st.gc), Nu: phi * g.A * 100 * f * st.gc / 1000 };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), f = r.f, i;
      M.line([0, 0], [205, 0], { color: C.muted, width: 1 }); M.line([0, 0], [0, 1.12], { color: C.muted, width: 1 });
      for (i = 20; i <= 200; i += 20) { M.line([i, 0], [i, -0.02], { color: C.muted, width: 1 }); M.text([i, -0.06], String(i), { color: C.muted, size: 11 }); }
      for (i = 2; i <= 10; i += 2) { M.line([0, i / 10], [-2.5, i / 10], { color: C.muted, width: 1 }); M.text([-9, i / 10], fmt(i / 10, 1), { color: C.muted, size: 11 }); }
      M.text([205, -0.12], 'λ', { color: C.muted, size: 13, ax: 'right' }); M.text([4, 1.13], 'φ ; σ_cr/f', { color: C.muted, size: 12, ax: 'left' });
      M.line([120, 0], [120, 1.05], { color: C.orange, width: 1.2, dash: 2 }); M.text([121, 1.07], '[λ] = 120', { color: C.orange, size: 11, ax: 'left' });
      board.create('curve', [function (l) { return l; }, function (l) { return Math.PI * Math.PI * S.E / (l * l * f); }, Math.PI * Math.sqrt(S.E / (1.08 * f)), 200], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('curve', [function (l) { return l; }, function (l) { return S.phi(l, f); }, 0, 200], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      var lm = Math.min(r.lm, 200);
      M.line([lm, 0], [lm, r.phi], { color: C.red, width: 1, dash: 2 }); M.line([0, r.phi], [lm, r.phi], { color: C.red, width: 1, dash: 2 });
      M.dot([lm, r.phi], { color: C.red, size: 5 });
      M.text([lm + 3, r.phi + 0.06], 'λ = ' + fmt(r.lm, 1) + ', φ = ' + fmt(r.phi, 3), { color: C.red, size: 12, ax: 'left' });
      M.text([150, 0.92], 'f = ' + f + ' MPa', { color: C.blue, size: 12 });
    }
    function redraw() {
      var r = calc();
      out('g', fmt(r.g.A, 1) + '; ' + fmt(r.g.ix, 2) + '; ' + fmt(r.g.iy, 2));
      out('l', fmt(r.lx, 1) + '; ' + fmt(r.ly, 1) + '; ' + fmt(r.lb, 3) + (r.lm > 120 ? ' (λ > 120 ✗)' : ''));
      out('p', fmt(r.phi, 3) + ' (λ = ' + fmt(r.lm, 1) + ', quanh trục ' + (r.ly >= r.lx ? 'y' : 'x') + ')');
      out('s', fmt(r.sig, 1) + ' MPa; ' + fmt(r.f * st.gc, 1) + ' MPa');
      out('r', L4.ratio(r.r));
      out('n', fmt(r.Nu, 0) + ' kN');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
