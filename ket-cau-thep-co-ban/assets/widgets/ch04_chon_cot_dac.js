/* ch04 bài 3: chọn tiết diện cột đặc I tổ hợp nén đúng tâm theo độ mảnh giả thiết, rồi kiểm tra ổn định tổng thể và cục bộ.
   Mặc định: Ví dụ 1 (N = 2000 kN, l0x = 7,2 m, l0y = 3,6 m, λ_gt = 70; tiết diện chọn: bụng 300×10, cánh 280×14). */
(function () {
  'use strict';
  GeoWidget.register('ch04_chon_cot_dac', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D = { N: 2000, lx: 7.2, ly: 3.6, lg: 70, hw: 300, tw: 10, bf: 280, tf: 14, g: 'CCT38' };
    var st = Object.assign({}, D), ctl = {};
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    var sG = ui.select({ label: 'Mác thép', value: st.g, options: S.GRADES.map(function (g) { return [g, g]; }), onChange: function (v) { st.g = v; redraw(); } });
    mk('N', 'Lực nén N', 200, 6000, 10, 0, 'kN');
    mk('lx', 'l₀x (quanh trục x)', 2, 14, 0.1, 1, 'm');
    mk('ly', 'l₀y (quanh trục y)', 1, 14, 0.1, 1, 'm');
    mk('lg', 'Độ mảnh giả thiết λ_gt', 40, 120, 1, 0, '');
    mk('hw', 'Chọn: chiều cao bụng h_w', 150, 800, 10, 0, 'mm');
    mk('tw', 'Chọn: bề dày bụng t_w', 6, 25, 1, 0, 'mm');
    mk('bf', 'Chọn: bề rộng cánh b_f', 150, 700, 10, 0, 'mm');
    mk('tf', 'Chọn: bề dày cánh t_f', 8, 40, 1, 0, 'mm');
    var row = ui.row();
    ui.button(row, '↻ Lặp: λ_gt ← (λ_gt + λ thực)/2', function () { var r = calc(); st.lg = Math.round((st.lg + r.lm) / 2); ctl.lg.set(st.lg); redraw(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sG.value = st.g; redraw(); }, 'btn secondary');
    var out = ui.readout([['a', 'Bước 1: φ_gt; A_yc (cm²)'], ['b', 'i_x,yc; i_y,yc → h ≈ iₓ/0,43; b ≈ i_y/0,24 (mm)'], ['c', 'Tiết diện chọn: A (cm²); λx; λy'], ['d', 'φ; σ = N/(φA)'], ['e', 'Ổn định tổng thể N/(φAfγ_c)'],
      ['f', 'Bản cánh b₀/t_f; giới hạn'], ['w', 'Bản bụng h_w/t_w; giới hạn'], ['m', 'Khối lượng 1 m cột']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5, 4.2, 5, -4.2], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 430,
      hint: 'Tiết diện vẽ theo tỉ lệ · Xanh lá: bản đạt ổn định cục bộ · Đỏ: không đạt · Khung đứt: kích thước gợi ý ở Bước 1', aria: 'Tiết diện cột I tổ hợp đã chọn' });
    function calc() {
      var f = S.grade(st.g, Math.max(st.tf, st.tw)).f, pg = S.phi(st.lg, f), Ayc = st.N * 1000 / (pg * f);
      var ixr = st.lx * 1000 / st.lg, iyr = st.ly * 1000 / st.lg;
      var g = S.builtI(st.hw, st.tw, st.bf, st.tf), lx = st.lx * 1000 / g.ix, ly = st.ly * 1000 / g.iy, lm = Math.max(lx, ly);
      var phi = S.phi(lm, f), lb = S.lamBar(lm, f), sig = st.N * 1000 / (phi * g.A);
      var b0 = (st.bf - st.tw) / 2, limF = L4.limFlange(lb, f), limW = L4.limWeb(lb, f);
      return { f: f, pg: pg, Ayc: Ayc, ixr: ixr, iyr: iyr, hr: ixr / 0.43, br: iyr / 0.24, g: g, lx: lx, ly: ly, lm: lm, phi: phi, lb: lb, sig: sig, r: sig / f,
        b0: b0, limF: limF, limW: limW, stiff: st.hw / st.tw > 2.3 * L4.sq(f), m: g.A * 1e-6 * S.rho };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), H = st.hw + 2 * st.tf, Bw = st.bf;
      var sc = 6.0 / Math.max(H, Bw, r.hr, r.br), okF = r.b0 / st.tf <= r.limF, okW = st.hw / st.tw <= r.limW;
      var h = H * sc, b = Bw * sc, tw = st.tw * sc, tf = st.tf * sc;
      M.poly([[-b / 2, h / 2], [b / 2, h / 2], [b / 2, h / 2 - tf], [-b / 2, h / 2 - tf]], { fill: okF ? C.fillGreen : C.fillOrange, color: okF ? C.green : C.red });
      M.poly([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, -h / 2 + tf], [-b / 2, -h / 2 + tf]], { fill: okF ? C.fillGreen : C.fillOrange, color: okF ? C.green : C.red });
      M.poly([[-tw / 2, h / 2 - tf], [tw / 2, h / 2 - tf], [tw / 2, -h / 2 + tf], [-tw / 2, -h / 2 + tf]], { fill: okW ? C.fillGreen : C.fillOrange, color: okW ? C.green : C.red });
      var gh = r.hr * sc, gb = r.br * sc;
      board.create('polygon', [[-gb / 2, gh / 2], [gb / 2, gh / 2], [gb / 2, -gh / 2], [-gb / 2, -gh / 2]], { fillOpacity: 0, borders: { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
      M.line([-b / 2 - 0.5, 0], [b / 2 + 0.5, 0], { color: C.blue, width: 1, dash: 3 }); M.text([-b / 2 - 0.75, 0], 'x', { color: C.blue });
      M.line([0, -h / 2 - 0.4], [0, h / 2 + 0.4], { color: C.orange, width: 1, dash: 3 }); M.text([0.25, h / 2 + 0.6], 'y', { color: C.orange });
      M.dim([-b / 2, -h / 2], [b / 2, -h / 2], 'b_f = ' + st.bf, [0, -0.45], { size: 12, ty: -0.25 });
      M.dim([b / 2, h / 2], [b / 2, -h / 2], 'h = ' + H, [0.5, 0], { size: 12, tx: 0.75, ty: 0 });
      M.text([0, -h / 2 - 1.25], 'bụng ' + st.hw + '×' + st.tw + ' · cánh ' + st.bf + '×' + st.tf + ' (mm)', { size: 13 });
    }
    function redraw() {
      var r = calc();
      out('a', fmt(r.pg, 3) + '; ' + fmt(r.Ayc / 100, 1));
      out('b', fmt(r.ixr / 10, 2) + '; ' + fmt(r.iyr / 10, 2) + ' cm → ' + fmt(r.hr, 0) + '; ' + fmt(r.br, 0));
      out('c', fmt(r.g.A / 100, 1) + '; ' + fmt(r.lx, 1) + '; ' + fmt(r.ly, 1) + (r.lm > 120 ? ' (λ > 120 ✗)' : ''));
      out('d', fmt(r.phi, 3) + '; ' + fmt(r.sig, 1) + ' MPa (f = ' + r.f + ')');
      out('e', L4.ratio(r.r) + (Math.abs(r.lm - st.lg) > 15 ? ' · λ thực lệch xa λ_gt: nên lặp' : ''));
      out('f', fmt(r.b0 / st.tf, 2) + ' ≤ ' + fmt(r.limF, 2) + (r.b0 / st.tf <= r.limF ? ' ✓' : ' ✗'));
      out('w', fmt(st.hw / st.tw, 1) + ' ≤ ' + fmt(r.limW, 1) + (st.hw / st.tw <= r.limW ? ' ✓' : ' ✗') + (r.stiff ? ' · cần sườn ngang' : ''));
      out('m', fmt(r.m, 1) + ' kg/m');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
