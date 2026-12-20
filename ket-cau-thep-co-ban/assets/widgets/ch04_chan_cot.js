/* ch04 bài 8: chân cột đặc I nén đúng tâm có dầm đế (hai bản đặt sát mặt ngoài hai cánh) — diện tích bản đế theo cường độ chịu nén cục bộ của bê tông,
   chiều dày bản đế theo mômen các ô bản (ô công xôn, ô kê ba cạnh; tuỳ chọn sườn giữa hai cánh), chiều cao dầm đế theo đường hàn.
   Hệ số α_b của ô kê ba cạnh: GIÁ TRỊ MINH HỌA nội suy từ bảng thường dùng (khi thiết kế tra bảng). ψ: hệ số tăng cường độ cục bộ (cho trong ví dụ).
   Mặc định: Ví dụ 1–2 (N = 2000 kN, cột bụng 300×10, cánh 280×14; B20, ψ = 1,2; bản đế 450 × 340; có sườn giữa). */
(function () {
  'use strict';
  var AB = [[0.5, 0.060], [0.6, 0.074], [0.7, 0.088], [0.8, 0.097], [0.9, 0.107], [1.0, 0.112], [1.2, 0.120], [1.4, 0.126], [2.0, 0.132]];
  function alphaB(r) {
    if (r >= 2) return r > 2 ? 0.133 : 0.132;
    for (var i = 1; i < AB.length; i++) if (r <= AB[i][0]) { var a = AB[i - 1], b = AB[i]; return a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0]); }
    return 0.133;
  }
  GeoWidget.register('ch04_chan_cot', function (ui, el) {
    var S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    var D = { N: 2000, Rb: 11.5, psi: 1.2, hw: 300, tw: 10, bf: 280, tf: 14, L: 450, B: 340, ttr: 10, rib: true, hf: 10 };
    var st = Object.assign({}, D), ctl = {};
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    mk('N', 'Lực nén chân cột N', 200, 6000, 10, 0, 'kN');
    var sR = ui.select({ label: 'Bê tông móng (cường độ chịu nén R_b)', value: '11.5', options: [['8.5', 'B15: R_b = 8,5 MPa'], ['11.5', 'B20: R_b = 11,5 MPa'], ['14.5', 'B25: R_b = 14,5 MPa']], onChange: function (v) { st.Rb = +v; redraw(); } });
    mk('psi', 'Hệ số tăng cường độ cục bộ ψ (cho trong đề)', 1, 1.5, 0.05, 2, '');
    mk('L', 'Bản đế: chiều dài L (theo phương bụng)', 250, 1000, 5, 0, 'mm');
    mk('B', 'Bản đế: chiều rộng B (theo phương cánh)', 200, 900, 5, 0, 'mm');
    mk('hw', 'Cột: chiều cao bụng h_w', 150, 800, 10, 0, 'mm');
    mk('bf', 'Cột: bề rộng cánh b_f', 150, 600, 10, 0, 'mm');
    mk('ttr', 'Bề dày dầm đế', 8, 20, 1, 0, 'mm');
    mk('hf', 'Đường hàn dầm đế – cánh cột h_f', 6, 14, 1, 0, 'mm');
    var cR = ui.checkbox(' Sườn giữa hai cánh (chia đôi ô bản)', st.rib, function (v) { st.rib = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sR.value = '11.5'; cR.checked = st.rib; redraw(); }, 'btn secondary');
    var out = ui.readout([['a', 'R_b,loc = ψR_b; A_yc = N/R_b,loc (cm²)'], ['s', 'σ = N/(BL) so với R_b,loc'], ['1', 'Ô 1 công xôn: c (mm); M₁ = σc²/2 (N·mm/mm)'], ['2', 'Ô 2 kê ba cạnh: a₁; b₁; b₁/a₁; α_b (minh họa)'], ['m', 'M₂ = α_bσa₁² (N·mm/mm)'],
      ['t', 't_bd = √(6M_max/f) → chọn'], ['h', 'Dầm đế: l_w = N/(4·126·h_f) + 10 → h_dđ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 4, 5, -4], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 440,
      hint: 'Mặt bằng chân cột theo tỉ lệ · Xanh: cột · Cam: dầm đế, sườn · Ô 1: công xôn · Ô 2: ô kê ba cạnh', aria: 'Mặt bằng bản đế chân cột' });
    function fOf(t) { return t <= 20 ? 230 : t <= 40 ? 220 : 210; }
    function calc() {
      var h = st.hw + 2 * st.tf, Rl = st.psi * st.Rb, Ayc = st.N * 1000 / Rl, sig = st.N * 1000 / (st.B * st.L);
      var c = (st.L - h - 2 * st.ttr) / 2, M1 = c > 0 ? sig * c * c / 2 : 0;
      var a1 = st.rib ? (st.hw - 10) / 2 : st.hw, b1 = (st.B - st.tw) / 2, rr = b1 / a1, ab = rr < 0.5 ? NaN : alphaB(rr);
      var M2 = rr < 0.5 ? sig * b1 * b1 / 2 : ab * sig * a1 * a1, Mm = Math.max(M1, M2), t = Math.sqrt(6 * Mm / 230);
      if (t > 20) t = Math.sqrt(6 * Mm / fOf(t)); if (t > 40) t = Math.sqrt(6 * Mm / 210);
      var tc = Math.ceil(t / 2) * 2, lw = st.N * 1000 / (4 * 126 * st.hf) + 10, lmax = 85 * 0.7 * st.hf;
      return { h: h, Rl: Rl, Ayc: Ayc, sig: sig, c: c, M1: M1, a1: a1, b1: b1, rr: rr, ab: ab, M2: M2, t: t, tc: tc, lw: lw, lmax: lmax, htr: Math.ceil(lw / 10) * 10 };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), sc = Math.min(8.2 / st.L, 6.6 / st.B), Lh = st.L * sc / 2, Bh = st.B * sc / 2;
      var hh = r.h * sc / 2, bh = st.bf * sc / 2, tf = st.tf * sc, tw = Math.max(st.tw * sc, 0.03), tt = st.ttr * sc;
      M.poly([[-Lh, -Bh], [Lh, -Bh], [Lh, Bh], [-Lh, Bh]], { fill: C.bg, color: C.text, width: 2 });
      /* ô 1 (công xôn) và ô 2 */
      var x1 = hh + tt;
      [-1, 1].forEach(function (s) {
        M.poly([[s * x1, -Bh], [s * Lh, -Bh], [s * Lh, Bh], [s * x1, Bh]], { fill: C.fillPurple, color: C.purple, width: 0.8 });
        M.text([s * (x1 + Lh) / 2, 0], '1', { color: C.purple, size: 15 });
      });
      M.poly([[-hh + tf, tw / 2], [hh - tf, tw / 2], [hh - tf, Bh], [-hh + tf, Bh]], { fill: C.fillGreen, color: C.green, width: 0.8 });
      M.poly([[-hh + tf, -tw / 2], [hh - tf, -tw / 2], [hh - tf, -Bh], [-hh + tf, -Bh]], { fill: C.fillGreen, color: C.green, width: 0.8 });
      /* cột: cánh song song trục y (theo B), bụng theo trục x (theo L) */
      [-1, 1].forEach(function (s) { M.poly([[s * hh, -bh], [s * (hh - tf), -bh], [s * (hh - tf), bh], [s * hh, bh]], { fill: C.fillBlue, color: C.blue }); });
      M.poly([[-hh + tf, -tw / 2], [hh - tf, -tw / 2], [hh - tf, tw / 2], [-hh + tf, tw / 2]], { fill: C.fillBlue, color: C.blue });
      [-1, 1].forEach(function (s) { M.poly([[s * hh, -Bh], [s * (hh + tt), -Bh], [s * (hh + tt), Bh], [s * hh, Bh]], { fill: C.fillOrange, color: C.orange }); });
      if (st.rib) { M.poly([[-0.03, tw / 2], [0.03, tw / 2], [0.03, Bh], [-0.03, Bh]], { fill: C.fillOrange, color: C.orange }); M.poly([[-0.03, -tw / 2], [0.03, -tw / 2], [0.03, -Bh], [-0.03, -Bh]], { fill: C.fillOrange, color: C.orange }); }
      var q = st.rib ? (hh - tf) / 2 : 0;
      M.text([q, Bh * 0.55], '2', { color: C.green, size: 15 }); M.text([-q, -Bh * 0.55], '2', { color: C.green, size: 15 });
      M.dim([-Lh, -Bh], [Lh, -Bh], 'L = ' + st.L, [0, -0.45], { size: 12, ty: -0.25 });
      M.dim([Lh, -Bh], [Lh, Bh], 'B = ' + st.B, [0.45, 0], { size: 12, tx: 0.65, ty: 0 });
      M.text([0, Bh + 0.4], 't_bd = ' + r.tc + ' mm · σ = ' + fmt(r.sig, 2) + ' MPa', { size: 13 });
    }
    function redraw() {
      var r = calc();
      out('a', fmt(r.Rl, 2) + ' MPa; ' + fmt(r.Ayc / 100, 0));
      out('s', fmt(r.sig, 2) + ' MPa' + (r.sig <= r.Rl ? ' ≤ ' : ' > ') + fmt(r.Rl, 2) + (r.sig <= r.Rl ? ' ✓' : ' ✗ tăng B, L'));
      out('1', fmt(r.c, 0) + (r.c < 0 ? ' (L quá nhỏ)' : '') + '; ' + fmt(r.M1, 0));
      out('2', fmt(r.a1, 0) + '; ' + fmt(r.b1, 0) + '; ' + fmt(r.rr, 2) + '; ' + (isNaN(r.ab) ? 'b₁/a₁ < 0,5: tính như công xôn dài b₁' : fmt(r.ab, 4)));
      out('m', fmt(r.M2, 0));
      out('t', fmt(r.t, 1) + ' mm → ' + r.tc + ' mm' + (r.tc > 40 ? ' (quá dày: thêm sườn)' : ''));
      out('h', fmt(r.lw, 0) + ' mm' + (r.lw - 10 > r.lmax ? ' > 85β_f h_f ✗ tăng h_f' : '') + ' → ' + r.htr + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
