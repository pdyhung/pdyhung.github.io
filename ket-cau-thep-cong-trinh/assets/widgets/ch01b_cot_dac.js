(function () {
  'use strict';
  /* Kiểm tra cột đặc tiết diện chữ I hàn chịu nén lệch tâm: bền, ổn định trong mặt phẳng (φ_e), ngoài mặt phẳng (c·φ_y),
     ổn định cục bộ bản cánh và bản bụng. φ_e dùng công thức gần đúng của sách (thiên về an toàn).
     cfg: {"N":420,"M":260,"Mp":200,"lx":12.6,"ly":3.5,"h":50,"bf":30,"tf":1.4,"tw":1.0,"eta":1.3,"f":210} */
  GeoWidget.register('ch01b_cot_dac', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { N: 420, M: 260, Mp: 200, lx: 12.6, ly: 3.5, h: 50, bf: 30, tf: 1.4, tw: 1.0, eta: 1.3, f: 210 };
    Object.keys(cfg).forEach(function (k) { D0[k] = cfg[k]; });
    var st = JSON.parse(JSON.stringify(D0)), L = GeoWidget.ch01b, E = L.E, R = {};
    var sF = ui.select({ label: 'Thép', value: String(st.f), options: [['210', 'CCT34: f = 210 MPa'], ['230', 'CCT38: f = 230 MPa']], onChange: function (v) { st.f = +v; redraw(); } });
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('N', 'Lực nén N', 50, 2500, 10, 'kN', 0);
    S('M', 'Mômen trong mặt phẳng M', 0, 700, 5, 'kN·m', 0);
    S('Mp', 'M′: mômen ở 1/3 giữa cột (cho ngoài mặt phẳng)', 0, 700, 5, 'kN·m', 0);
    S('lx', 'Chiều dài tính toán trong mặt phẳng l_x', 2, 25, 0.1, 'm', 1);
    S('ly', 'Chiều dài tính toán ngoài mặt phẳng l_y', 1, 12, 0.1, 'm', 1);
    S('h', 'Chiều cao tiết diện h', 25, 100, 1, 'cm', 0);
    S('bf', 'Bề rộng cánh b_f', 15, 60, 1, 'cm', 0);
    S('tf', 'Chiều dày cánh t_f', 0.8, 3.5, 0.1, 'cm', 1);
    S('tw', 'Chiều dày bụng t_w', 0.6, 2.0, 0.1, 'cm', 1);
    S('eta', 'Hệ số ảnh hưởng hình dạng η', 1.0, 1.8, 0.05, '', 2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.f = D0.f; sF.value = String(st.f); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'A · I_x · W_x · i_x · i_y'], ['l', 'λ_x · λ_y · λ̄_x'], ['m', 'm = eA/W · m_e = ηm · φ_e'], ['c', 'm_x · c · φ_y']]);
    var tab = L.table(ui, 'Kiểm tra (MPa)');
    var B = GeoWidget.board2d(ui, { bbox: [-60, 45, 60, -45], axis: false, grid: false, ratio: 0.78, maxH: 460,
      hint: 'Trái: tiết diện vẽ đúng tỷ lệ. Phải: ứng suất pháp σ = N/A ± M·y/I theo chiều cao tiết diện (dương là nén). Kéo thanh trượt để chọn tiết diện đạt mọi điều kiện.', aria: 'Tiết diện chữ I và biểu đồ ứng suất pháp' });
    function compute() {
      var s = L.Isec(st.h, st.bf, st.tf, st.tw), f = st.f, r = { s: s };
      r.lamx = st.lx * 100 / s.ix; r.lamy = st.ly * 100 / s.iy;
      r.lbx = r.lamx * Math.sqrt(f / E); r.lby = r.lamy * Math.sqrt(f / E);
      r.sN = st.N * 10 / s.A; r.sM = st.M * 1000 / s.Wx;
      r.s1 = r.sN + r.sM;
      r.m = st.N > 0 ? (st.M * 100 / st.N) * s.A / s.Wx : 0;
      r.me = st.eta * r.m;
      r.pe = L.phie(r.lbx, r.me, f);
      r.s2 = st.N * 10 / (r.pe * s.A);
      var Mp = Math.max(Math.min(st.Mp, st.M), st.M / 2);
      r.Mp = Mp;
      r.mx = st.N > 0 ? (Mp * 100 / st.N) * s.A / s.Wx : 0;
      var cc = L.cCoef(r.mx, r.lamy, f); r.c = cc.c; r.py = L.phi(r.lby, f);
      r.s3 = st.N * 10 / (r.c * r.py * s.A);
      r.bo = (st.bf - st.tw) / 2 / st.tf; r.blim = (0.36 + 0.1 * Math.min(Math.max(r.lbx, 0.8), 4)) * Math.sqrt(E / f);
      var y = s.hw / 2, sw = r.sN + st.M * 1000 / s.Ix * y, sw1 = r.sN - st.M * 1000 / s.Ix * y;
      r.aw = sw > 0 ? (sw - sw1) / sw : 0;
      var l0 = (r.lbx <= 2 ? 1.3 + 0.15 * r.lbx * r.lbx : 1.2 + 0.35 * r.lbx); l0 = Math.min(l0, 2.3) * Math.sqrt(E / f);
      function l1(a) { return Math.min(4.35 * Math.sqrt((2 * a - 1) * E / (sw * (2 - a + a))), 3.8 * Math.sqrt(E / f)); }
      r.wlim = r.aw <= 0.5 ? l0 : r.aw >= 1 ? l1(r.aw) : l0 + (l1(1) - l0) * (r.aw - 0.5) / 0.5;
      r.hwtw = s.hw / st.tw;
      R = r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), s = R.s, k = 58 / Math.max(s.h, s.bf * 1.2, 40), cx = -30;
      L.drawI(M, C, cx, 0, k, s);
      M.dim([cx - s.bf * k / 2, -s.h * k / 2 - 2], [cx + s.bf * k / 2, -s.h * k / 2 - 2], 'b_f = ' + GeoWidget.fmt(st.bf, 0) + ' cm', [0, -2], { ty: -2.5 });
      M.dim([cx - s.bf * k / 2 - 2, -s.h * k / 2], [cx - s.bf * k / 2 - 2, s.h * k / 2], 'h = ' + GeoWidget.fmt(st.h, 0) + ' cm', [-2, 0], { tx: -8, ty: 0 });
      M.line([cx - s.bf * k / 2 - 6, 0], [cx + s.bf * k / 2 + 6, 0], { color: C.muted, width: 1, dash: 2 });
      M.text([cx + s.bf * k / 2 + 7, 1.8], 'x', { color: C.muted, size: 13 });
      M.line([cx, -s.h * k / 2 - 4], [cx, s.h * k / 2 + 4], { color: C.muted, width: 1, dash: 2 });
      M.text([cx + 1.8, s.h * k / 2 + 5], 'y', { color: C.muted, size: 13 });
      // biểu đồ ứng suất
      var x0 = 22, h2 = s.h * k / 2, big = Math.max(Math.abs(R.sN + R.sM), Math.abs(R.sN - R.sM), 1), sc = 26 / big;
      var top = (R.sN + R.sM) * sc, bot = (R.sN - R.sM) * sc;
      M.line([x0, -h2 - 3], [x0, h2 + 3], { color: C.text, width: 1.5 });
      M.poly([[x0, h2], [x0 + top, h2], [x0 + bot, -h2], [x0, -h2]], { fill: C.fillOrange, color: C.orange, width: 2 });
      M.text([x0 + top + (top >= 0 ? 2 : -2), h2 + 3], GeoWidget.fmt(R.sN + R.sM, 1), { color: C.orange, size: 13, ax: top >= 0 ? 'left' : 'right' });
      M.text([x0 + bot + (bot >= 0 ? 2 : -2), -h2 - 3], GeoWidget.fmt(R.sN - R.sM, 1), { color: C.orange, size: 13, ax: bot >= 0 ? 'left' : 'right' });
      M.text([x0 + 3, h2 + 9], 'σ (MPa), dương: nén', { color: C.muted, size: 12, ax: 'left' });
      // lực
      M.text([cx, h2 + 9], 'N = ' + GeoWidget.fmt(st.N, 0) + ' kN, M = ' + GeoWidget.fmt(st.M, 0) + ' kN·m', { color: C.red, size: 13 });
    }
    function redraw() {
      compute();
      var s = R.s, f = st.f, F = function (x, d) { return GeoWidget.fmt(x, d == null ? 1 : d); };
      out('g', F(s.A, 1) + ' cm² · ' + F(s.Ix, 0) + ' cm⁴ · ' + F(s.Wx, 0) + ' cm³ · ' + F(s.ix, 2) + ' · ' + F(s.iy, 2) + ' cm');
      out('l', F(R.lamx, 1) + ' · ' + F(R.lamy, 1) + ' · ' + F(R.lbx, 3));
      out('m', F(R.m, 2) + ' · ' + F(R.me, 2) + ' · ' + F(R.pe, 3));
      out('c', F(R.mx, 2) + ' (M′ = ' + F(R.Mp, 0) + ') · ' + F(R.c, 3) + ' · ' + F(R.py, 3));
      var rows = [
        ['Bền: N/A + M/W', F(R.s1), F(f, 0), R.s1 / f],
        ['Ổn định trong mặt phẳng: N/(φ_e A)', F(R.s2), F(f, 0), R.s2 / f],
        ['Ổn định ngoài mặt phẳng: N/(c φ_y A)', F(R.s3), F(f, 0), R.s3 / f],
        ['Độ mảnh lớn nhất λ', F(Math.max(R.lamx, R.lamy)), '120', Math.max(R.lamx, R.lamy) / 120],
        ['Bản cánh b₀/t_f', F(R.bo), F(R.blim), R.bo / R.blim],
        ['Bản bụng h_w/t_w', F(R.hwtw), F(R.wlim), R.hwtw / R.wlim]];
      tab(rows, 'φ_e theo công thức gần đúng của sách (thiên về an toàn); thiết kế thật tra bảng φ_e của tiêu chuẩn theo λ̄ và m_e. ' +
        (R.mx > 5 ? '<b>m_x > 5: ngoài phạm vi công thức c đơn giản, cần kiểm tra theo công thức có hệ số φ_b.</b> ' : '') + '[λ] = 120 là giá trị minh họa cho cột chính.');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
