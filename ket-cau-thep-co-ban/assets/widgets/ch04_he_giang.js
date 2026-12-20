/* ch04 bài 5: độ mảnh tương đương và tính hệ giằng của cột rỗng hai nhánh chữ [ — bản giằng hoặc thanh giằng (thanh xiên + thanh ngang).
   Mặc định: Ví dụ 1 và 2 (cột 2[30, b = 340 mm, N = 1500 kN, l0 = 7 m; bản giằng 250×10, l1 = 85 cm, hàn hf = 8 mm). */
(function () {
  'use strict';
  GeoWidget.register('ch04_he_giang', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var ANG = [[40, 4], [45, 5], [50, 5], [56, 5], [63, 5], [63, 6], [75, 6]];
    var D = { sys: 'bg', C: 'C30', b: 340, N: 1500, l0: 7, l1: 85, d: 250, t: 10, hf: 8, ang: 2, th: 45 };
    var st = Object.assign({}, D), ctl = {};
    var sY = ui.select({ label: 'Hệ giằng', value: st.sys, options: [['bg', 'Bản giằng'], ['tg', 'Thanh giằng: thanh xiên + thanh ngang']], onChange: function (v) { st.sys = v; redraw(); } });
    var sC = ui.select({ label: 'Nhánh', value: st.C, options: L4.CHANNELS.map(function (n) { return [n, '[' + n.slice(1)]; }), onChange: function (v) { st.C = v; redraw(); } });
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    mk('N', 'Lực nén N', 200, 4000, 10, 0, 'kN');
    mk('l0', 'Chiều dài tính toán l₀x = l₀y', 2, 14, 0.1, 1, 'm');
    mk('b', 'Bề rộng cột b', 150, 700, 5, 0, 'mm');
    mk('l1', 'Bản giằng: khoảng thông thủy l₁', 30, 150, 1, 0, 'cm');
    mk('d', 'Bản giằng: chiều cao d', 100, 500, 10, 0, 'mm');
    mk('t', 'Bản giằng: bề dày t', 6, 20, 1, 0, 'mm');
    mk('hf', 'Bản giằng: chiều cao đường hàn h_f', 4, 14, 1, 0, 'mm');
    var sA = ui.select({ label: 'Thanh giằng: thép góc đều cạnh', value: String(st.ang), options: ANG.map(function (a, i) { return [String(i), 'L' + a[0] + '×' + a[1]]; }), onChange: function (v) { st.ang = +v; redraw(); } });
    mk('th', 'Thanh giằng: góc giữa thanh xiên và trục nhánh θ', 30, 60, 1, 0, '°');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sY.value = st.sys; sC.value = st.C; sA.value = String(st.ang); redraw(); }, 'btn secondary');
    var out = ui.readout([['c', 'Cột: c (mm); λx; λy'], ['o', 'λ₁; λ₀x; φ cột'], ['v', 'V_f = 7,15·10⁻⁶(2330 − E/f)N/φ; mỗi mặt V_s'], ['f1', '—'], ['f2', '—'], ['f3', '—'], ['f4', '—']]);
    var dts = ui.side.querySelectorAll('dl.readout dt');
    var B = GeoWidget.board2d(ui, { bbox: [-3.4, 4.4, 3.4, -4.4], axis: false, grid: false, keepAspect: true, ratio: 0.8, maxH: 460,
      hint: 'Một đoạn mặt đứng cột (một mặt giằng) · Mũi tên đỏ: lực cắt V_s mỗi mặt · Cam: hệ giằng', aria: 'Mặt đứng đoạn cột rỗng và lực trong hệ giằng' });
    function calc() {
      var ch = L4.C(st.C), f = S.grade('CCT38', ch.tf).f, A = 2 * ch.A, c = st.b - 2 * ch.z0 * 10;
      var Ix = 2 * (ch.Iy + ch.A * Math.pow(c / 20, 2)), ix = Math.sqrt(Ix / A), lx = st.l0 * 100 / ix, ly = st.l0 * 100 / ch.ix, r = { ch: ch, f: f, A: A, c: c, lx: lx, ly: ly };
      if (st.sys === 'bg') {
        r.l1 = st.l1 / ch.iy; r.l0 = Math.sqrt(lx * lx + r.l1 * r.l1);
      } else {
        var th = st.th * Math.PI / 180, an = S.angle(ANG[st.ang][0], ANG[st.ang][1]);
        r.an = an; r.pan = c / Math.tan(th); r.a = c / Math.sin(th); r.al = 10 * Math.pow(r.a, 3) / (c * c * r.pan); r.Ad = 2 * an.A;
        r.l0 = Math.sqrt(lx * lx + r.al * A * 100 / r.Ad); r.l1 = r.pan / 10 / ch.iy;
      }
      r.lm = Math.max(r.l0, ly); r.phi = S.phi(r.lm, f); r.Vf = L4.Vf(st.N, r.phi, f); r.Vs = r.Vf / 2;
      if (st.sys === 'bg') {
        var l = st.l1 * 10 + st.d; r.lc = l;
        r.F = r.Vs * l / c; r.M = r.Vs * l / 2 / 1000;
        r.sb = r.M * 1e6 / (st.t * st.d * st.d / 6); r.tb = r.F * 1e3 / (st.t * st.d);
        var lw = st.d - 10, Ww = 0.7 * st.hf * lw * lw / 6, Aw = 0.7 * st.hf * lw; r.sw = Math.sqrt(Math.pow(r.M * 1e6 / Ww, 2) + Math.pow(r.F * 1e3 / Aw, 2));
        r.k = (st.t * Math.pow(st.d, 3) / 12 / c) / (ch.Iy * 1e4 / l);
      } else {
        r.Nd = r.Vs * r.a / c; r.ld = r.a / r.an.imin; r.phid = S.phi(r.ld, f); r.sd = r.Nd * 1e3 / (r.phid * r.an.A);
      }
      return r;
    }
    function lab(i, s) { if (dts[i]) dts[i].textContent = s; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), y0 = -3.6, y1 = 3.6, i;
      var pitchmm = st.sys === 'bg' ? st.l1 * 10 + st.d : r.pan, sc = Math.min(2.6 / r.c, (y1 - y0) / ((st.sys === 'bg' ? 2.4 : 4.2) * pitchmm));
      var w = r.c * sc, xl = -w / 2, xr = w / 2;
      M.poly([[xl - 0.18, y0], [xl, y0], [xl, y1], [xl - 0.18, y1]], { fill: C.fillBlue, color: C.blue });
      M.poly([[xr, y0], [xr + 0.18, y0], [xr + 0.18, y1], [xr, y1]], { fill: C.fillBlue, color: C.blue });
      if (st.sys === 'bg') {
        var dd = st.d * sc, pitch = pitchmm * sc, n = Math.max(1, Math.floor((y1 - y0 - dd) / pitch)), ys = y0 + ((y1 - y0) - n * pitch) / 2;
        for (i = 0; i <= n; i++) { var yy = ys + i * pitch; M.poly([[xl - 0.12, yy - dd / 2], [xr + 0.12, yy - dd / 2], [xr + 0.12, yy + dd / 2], [xl - 0.12, yy + dd / 2]], { fill: C.fillOrange, color: C.orange }); }
        M.dim([xr + 0.18, ys], [xr + 0.18, ys + pitch], 'l = ' + fmt(r.lc, 0), [0.45, 0], { size: 12, tx: 0.6, ty: 0 });
        M.text([0, y1 + 0.45], 'F = ' + fmt(r.F, 1) + ' kN · M = ' + fmt(r.M, 2) + ' kN·m (mỗi bản)', { color: C.orange, size: 13 });
      } else {
        var pp = pitchmm * sc, m = Math.max(1, Math.floor((y1 - y0) / pp)), yb = y0 + ((y1 - y0) - m * pp) / 2;
        for (i = 0; i <= m; i++) M.line([xl, yb + i * pp], [xr, yb + i * pp], { color: C.orange, width: 2 });
        for (i = 0; i < m; i++) { if (i % 2 === 0) M.line([xl, yb + i * pp], [xr, yb + (i + 1) * pp], { color: C.orange, width: 2.5 }); else M.line([xr, yb + i * pp], [xl, yb + (i + 1) * pp], { color: C.orange, width: 2.5 }); }
        M.text([0, y1 + 0.45], 'N_d = ' + fmt(r.Nd, 1) + ' kN (thanh xiên) · θ = ' + st.th + '°', { color: C.orange, size: 13 });
      }
      M.force([xl - 1.1, y1 - 0.3], [xl - 0.25, y1 - 0.3], 'V_s', { lx: -0.2, ly: 0.3 });
      M.force([xr + 1.1, y0 + 0.3], [xr + 0.25, y0 + 0.3], 'V_s', { lx: 0.2, ly: -0.3 });
      M.dim([xl, y0], [xr, y0], 'c = ' + fmt(r.c, 0), [0, -0.4], { size: 12, ty: -0.25 });
    }
    function redraw() {
      var r = calc();
      out('c', fmt(r.c, 1) + '; ' + fmt(r.lx, 1) + '; ' + fmt(r.ly, 1));
      out('o', fmt(r.l1, 1) + (st.sys === 'bg' ? (r.l1 <= 40 ? ' ≤ 40 ✓' : ' > 40 ✗') : (r.l1 <= 80 && r.l1 <= r.l0 ? ' ✓' : ' ✗')) + '; ' + fmt(r.l0, 1) + '; ' + fmt(r.phi, 3));
      out('v', fmt(r.Vf, 2) + ' kN; ' + fmt(r.Vs, 2) + ' kN');
      if (st.sys === 'bg') {
        lab(3, 'Lực trong bản F = V_s·l/c; M = V_s·l/2'); lab(4, 'Bản giằng: σ = M/W; τ = F/(td)'); lab(5, 'Đường hàn góc: √(σ_M² + τ_F²) so với 126 MPa'); lab(6, 'Độ cứng (I_b/c)/(I₁/l) (nên ≥ 5)');
        out('f1', fmt(r.F, 1) + ' kN; ' + fmt(r.M, 2) + ' kN·m');
        out('f2', fmt(r.sb, 1) + (r.sb <= r.f ? ' ✓' : ' ✗') + '; ' + fmt(r.tb, 1) + ' MPa' + (r.tb <= 0.58 * r.f ? ' ✓' : ' ✗'));
        out('f3', fmt(r.sw, 1) + ' MPa' + (r.sw <= 126 ? ' ✓' : ' ✗'));
        out('f4', fmt(r.k, 1) + (r.k >= 5 ? ' ✓' : ' ✗'));
      } else {
        lab(3, 'Khoang l; thanh xiên a (mm); α₁ = 10a³/(c²l)'); lab(4, 'A_d1 (2 thanh, cm²); N_d = V_s·a/c'); lab(5, 'Thanh xiên: λ = a/i_min; φ'); lab(6, 'σ = N_d/(φA_d) so với fγ_c (γ_c = 0,75)');
        out('f1', fmt(r.pan, 0) + '; ' + fmt(r.a, 0) + '; ' + fmt(r.al, 1));
        out('f2', fmt(r.Ad / 100, 2) + '; ' + fmt(r.Nd, 2) + ' kN');
        out('f3', fmt(r.ld, 1) + (r.ld <= 150 ? '' : ' > 150 ✗') + '; ' + fmt(r.phid, 3));
        out('f4', fmt(r.sd, 1) + ' MPa ≤ ' + fmt(0.75 * r.f, 1) + (r.sd <= 0.75 * r.f ? ' ✓' : ' ✗'));
      }
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
