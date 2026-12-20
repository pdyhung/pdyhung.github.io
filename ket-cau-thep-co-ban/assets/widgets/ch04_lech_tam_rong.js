/* ch04 bài 7: cột rỗng hai nhánh chữ I nén lệch tâm, hệ thanh giằng (xiên + ngang) — nội lực nhánh N_nh = N/2 ± M/C, kiểm tra nhánh như cột nén đúng tâm,
   kiểm tra cả cột trong mặt phẳng uốn với λ0 và m = eAa/I (φ_e: ô nhập, mặc định là GIÁ TRỊ MINH HỌA), tính thanh xiên theo max(V, V_f).
   Mặc định: Ví dụ 1–3 (N = 2000 kN, M = 600 kN·m, C = 1 m, 2I45, l0y = 10 m, khoang 1,2 m, l0x = 20 m, V = 60 kN, L75×6). */
(function () {
  'use strict';
  GeoWidget.register('ch04_lech_tam_rong', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var ANG = [[50, 5], [56, 5], [63, 5], [63, 6], [75, 6]];
    var D = { I: 'I45', N: 2000, M: 600, C: 1.0, ly: 10, l1: 1.2, lx: 20, V: 60, ang: 4, pe: 0.62 };
    var st = Object.assign({}, D), ctl = {};
    var sI = ui.select({ label: 'Nhánh (I cán)', value: st.I, options: S.IBEAMS.slice(5).map(function (n) { return [n, n]; }), onChange: function (v) { st.I = v; redraw(); } });
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    mk('N', 'Lực nén N', 200, 6000, 10, 0, 'kN');
    mk('M', 'Mômen M (dương: nén thêm nhánh trái)', -2000, 2000, 10, 0, 'kN·m');
    mk('C', 'Khoảng cách trục hai nhánh C', 0.4, 2, 0.05, 2, 'm');
    mk('ly', 'l₀y ngoài mặt phẳng (cả cột và nhánh)', 2, 20, 0.1, 1, 'm');
    mk('l1', 'Khoang giằng l (chiều dài nhánh giữa hai mắt)', 0.4, 3, 0.05, 2, 'm');
    mk('lx', 'l₀x trong mặt phẳng uốn của cả cột', 4, 40, 0.5, 1, 'm');
    mk('V', 'Lực cắt thực V', 0, 300, 1, 0, 'kN');
    var sA = ui.select({ label: 'Thanh giằng: thép góc', value: String(st.ang), options: ANG.map(function (a, i) { return [String(i), 'L' + a[0] + '×' + a[1]]; }), onChange: function (v) { st.ang = +v; redraw(); } });
    mk('pe', 'φ_e của cả cột, tra bảng theo λ̄₀ và m (minh họa)', 0.1, 1, 0.01, 2, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sI.value = st.I; sA.value = String(st.ang); redraw(); }, 'btn secondary');
    var out = ui.readout([['n', 'N_nh trái; N_nh phải = N/2 ± M/C (kN)'], ['b', 'Nhánh chịu nén lớn: λ ngoài = l₀y/iₓ; λ₁ = l/i_y; φ'], ['r', 'Nhánh: N_nh/(φA₁f)'],
      ['w', 'Cả cột: λx; α₁; λ₀ ; λ̄₀'], ['m', 'm = eAa/I (tra φ_e); N/(φ_e A f)'], ['v', 'V_f; lực cắt tính toán; N_d thanh xiên'], ['d', 'Thanh xiên: λ; φ; σ so với 0,75f']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4.2, 4.6, 4.2, -4.4], axis: false, grid: false, keepAspect: true, ratio: 0.8, maxH: 460,
      hint: 'Đoạn mặt đứng cột rỗng (mặt phẳng uốn) · Đỏ: lực nén trong nhánh · Xanh lá: nhánh đạt · Cam: thanh giằng', aria: 'Cột rỗng nén lệch tâm và nội lực nhánh' });
    function calc() {
      var s = S.I(st.I), f = S.grade('CCT38', s.tf).f, A1 = s.A * 100, A = 2 * A1, Cm = st.C * 1000;
      var NL = st.N / 2 + st.M / st.C, NR = st.N / 2 - st.M / st.C, Nb = Math.max(NL, NR);
      var lo = st.ly * 100 / s.ix, li = st.l1 * 100 / s.iy, lb = Math.max(lo, li), pb = S.phi(lb, f), rb = Nb * 1000 / (pb * A1 * f);
      var Ix = 2 * (s.Iy * 1e4 + A1 * Cm * Cm / 4), ix = Math.sqrt(Ix / A), lx = st.lx * 1000 / ix;
      var an = S.angle(ANG[st.ang][0], ANG[st.ang][1]), a = Math.sqrt(Cm * Cm + Math.pow(st.l1 * 1000, 2)), al = 10 * Math.pow(a, 3) / (Cm * Cm * st.l1 * 1000);
      var l0 = Math.sqrt(lx * lx + al * A / (2 * an.A)), e = Math.abs(st.M) / st.N * 1000, m = e * A * (Cm / 2) / Ix;
      var p0 = S.phi(l0, f), Vf = L4.Vf(st.N, p0, f), Vd = Math.max(Vf, st.V), Nd = Vd / 2 * a / Cm, ld = a / an.imin, pd = S.phi(ld, f), sd = Nd * 1000 / (pd * an.A);
      return { s: s, f: f, A: A, NL: NL, NR: NR, lo: lo, li: li, pb: pb, rb: rb, lx: lx, al: al, l0: l0, lb0: S.lamBar(l0, f), m: m, re: st.N * 1000 / (st.pe * A * f), Vf: Vf, Vd: Vd, Nd: Nd, ld: ld, pd: pd, sd: sd, a: a };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), H = 6.0, y0 = -3.2, y1 = y0 + H, i;
      var sc = Math.min(4.2 / (st.C * 1000), H / (3.2 * st.l1 * 1000)), w = st.C * 1000 * sc, xl = -w / 2, xr = w / 2, bw = 0.16;
      var okL = r.NL <= 0 || r.NL * 1000 / (r.pb * r.s.A * 100 * r.f) <= 1, okR = r.NR <= 0 || r.NR * 1000 / (r.pb * r.s.A * 100 * r.f) <= 1;
      M.poly([[xl - bw, y0], [xl + bw, y0], [xl + bw, y1], [xl - bw, y1]], { fill: okL ? C.fillGreen : C.fillOrange, color: okL ? C.green : C.red });
      M.poly([[xr - bw, y0], [xr + bw, y0], [xr + bw, y1], [xr - bw, y1]], { fill: okR ? C.fillGreen : C.fillOrange, color: okR ? C.green : C.red });
      var pp = st.l1 * 1000 * sc, n = Math.max(1, Math.floor(H / pp)), yb = y0 + (H - n * pp) / 2;
      for (i = 0; i <= n; i++) M.line([xl + bw, yb + i * pp], [xr - bw, yb + i * pp], { color: C.orange, width: 1.5 });
      for (i = 0; i < n; i++) { if (i % 2 === 0) M.line([xl + bw, yb + i * pp], [xr - bw, yb + (i + 1) * pp], { color: C.orange, width: 2 }); else M.line([xr - bw, yb + i * pp], [xl + bw, yb + (i + 1) * pp], { color: C.orange, width: 2 }); }
      function arrow(x, Nv) {
        if (Math.abs(Nv) < 1e-6) return;
        var comp = Nv > 0, len = 0.35 + 0.8 * Math.min(1, Math.abs(Nv) / Math.max(Math.abs(r.NL), Math.abs(r.NR)));
        if (comp) M.force([x, y1 + 0.1 + len], [x, y1 + 0.1], fmt(Nv, 0) + ' kN', { color: C.red, lx: 0, ly: 0.3, fontSize: 13 });
        else M.force([x, y1 + 0.1], [x, y1 + 0.1 + len], fmt(-Nv, 0) + ' kN (kéo)', { color: C.blue, lx: 0, ly: len + 0.3, fontSize: 13 });
      }
      arrow(xl, r.NL); arrow(xr, r.NR);
      M.dim([xl, y0], [xr, y0], 'C = ' + fmt(st.C, 2) + ' m', [0, -0.4], { size: 12, ty: -0.25 });
      M.text([0, y0 - 1.05], 'N = ' + fmt(st.N, 0) + ' kN · M = ' + fmt(st.M, 0) + ' kN·m', { size: 13 });
      M.dim([xr + bw, yb], [xr + bw, yb + pp], 'l = ' + fmt(st.l1, 2), [0.45, 0], { size: 12, tx: 0.55, ty: 0 });
    }
    function redraw() {
      var r = calc();
      out('n', fmt(r.NL, 0) + '; ' + fmt(r.NR, 0) + (Math.min(r.NL, r.NR) < 0 ? ' (một nhánh chịu kéo)' : ''));
      out('b', fmt(r.lo, 1) + '; ' + fmt(r.li, 1) + (r.li <= 80 && r.li <= r.l0 ? ' ✓' : ' ✗ (λ₁ ≤ 80 và ≤ λ₀)') + '; ' + fmt(r.pb, 3));
      out('r', L4.ratio(r.rb));
      out('w', fmt(r.lx, 1) + '; ' + fmt(r.al, 1) + '; ' + fmt(r.l0, 1) + '; ' + fmt(r.lb0, 3));
      out('m', fmt(r.m, 3) + '; ' + L4.ratio(r.re));
      out('v', fmt(r.Vf, 1) + ' kN; ' + fmt(r.Vd, 1) + ' kN; ' + fmt(r.Nd, 1) + ' kN');
      out('d', fmt(r.ld, 1) + (r.ld > 150 ? ' > 150 ✗' : '') + '; ' + fmt(r.pd, 3) + '; ' + fmt(r.sd, 1) + ' MPa ≤ ' + fmt(0.75 * r.f, 1) + (r.sd <= 0.75 * r.f ? ' ✓' : ' ✗'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
