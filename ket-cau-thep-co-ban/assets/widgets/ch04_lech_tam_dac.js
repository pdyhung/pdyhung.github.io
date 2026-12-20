/* ch04 bài 6: cột đặc I tổ hợp nén lệch tâm — độ lệch tâm tương đối m, m_e = ηm, kiểm tra bền, ổn định trong mặt phẳng uốn (φ_e) và ngoài mặt phẳng (c).
   φ_e và η phải tra bảng của tiêu chuẩn: ở đây là ô nhập, giá trị mặc định chỉ là GIÁ TRỊ MINH HỌA.
   c = β/(1 + α m_x) với α, β theo dạng công thức cho tiết diện chữ I hở (minh họa; khi thiết kế tra bảng tiêu chuẩn).
   Mặc định: Ví dụ 1–2 (N = 1500 kN, M = 300 kN·m, l0x = 9 m, l0y = 4,5 m, bụng 450×10, cánh 300×16). */
(function () {
  'use strict';
  GeoWidget.register('ch04_lech_tam_dac', function (ui, el) {
    var S = GeoWidget.Steel, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D = { N: 1500, M: 300, md: 'lin', lx: 9, ly: 4.5, hw: 450, tw: 10, bf: 300, tf: 16, eta: 1.3, pe: 0.52 };
    var st = Object.assign({}, D), ctl = {};
    function mk(k, lab, mn, mx, stp, dec, u) { ctl[k] = ui.slider({ label: lab, min: mn, max: mx, step: stp, value: st[k], decimals: dec, unit: u, onInput: function (v) { st[k] = v; redraw(); } }); }
    mk('N', 'Lực nén N', 100, 5000, 10, 0, 'kN');
    mk('M', 'Mômen lớn nhất M (trong mặt phẳng khung)', 0, 1200, 5, 0, 'kN·m');
    var sM = ui.select({ label: 'Biểu đồ mômen dọc cột', value: st.md, options: [['lin', 'Tuyến tính: M ở đỉnh, 0 ở chân'], ['const', 'Không đổi (M ở hai đầu cùng chiều)']], onChange: function (v) { st.md = v; redraw(); } });
    mk('lx', 'l₀x (trong mặt phẳng uốn)', 2, 20, 0.1, 1, 'm');
    mk('ly', 'l₀y (ngoài mặt phẳng uốn)', 1, 15, 0.1, 1, 'm');
    mk('hw', 'Bụng h_w', 200, 1000, 10, 0, 'mm');
    mk('tw', 'Bụng t_w', 6, 20, 1, 0, 'mm');
    mk('bf', 'Cánh b_f', 150, 600, 10, 0, 'mm');
    mk('tf', 'Cánh t_f', 8, 40, 1, 0, 'mm');
    mk('eta', 'η hệ số ảnh hưởng hình dạng (minh họa, tra bảng)', 1, 1.8, 0.01, 2, '');
    mk('pe', 'φ_e tra bảng theo λ̄x và m_e (minh họa)', 0.05, 1, 0.01, 2, '');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sM.value = st.md; redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'A (cm²); Wx (cm³); iₓ; i_y (cm)'], ['m', 'e = M/N; m = eA/W; m_e = ηm (tra φ_e)'], ['l', 'λx; λ̄x (tra φ_e); λy; φ_y'],
      ['b', 'Bền: N/A + M/W (MPa) → tỉ số'], ['p', 'Trong mặt phẳng: N/(φ_e A) → tỉ số'], ['c', "Ngoài mặt phẳng: M'; mₓ; α; β; c"], ['q', 'N/(c φ_y A) → tỉ số']]);
    var B = GeoWidget.board2d(ui, { bbox: [-5.2, 3.6, 5.2, -3.6], axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 420,
      hint: 'Trái: tiết diện · Giữa: ứng suất pháp N/A ± M/W (xanh: nén) · Phải: ba tỉ số kiểm tra (vạch đỏ = 1)', aria: 'Tiết diện cột nén lệch tâm và các tỉ số kiểm tra' });
    function calc() {
      var g = S.builtI(st.hw, st.tw, st.bf, st.tf), f = S.grade('CCT38', Math.max(st.tf, st.tw)).f;
      var e = st.M * 1000 / st.N, m = e * g.A / g.Wx, me = st.eta * m;
      var lx = st.lx * 1000 / g.ix, ly = st.ly * 1000 / g.iy, lbx = S.lamBar(lx, f), py = S.phi(ly, f);
      var s1 = st.N * 1000 / g.A, s2 = st.M * 1e6 / g.Wx;
      var Mp = st.md === 'lin' ? Math.max(2 / 3, 0.5) * st.M : st.M, mx = Mp * 1000 / st.N * g.A / g.Wx;
      var al = mx <= 1 ? 0.7 : 0.65 + 0.05 * mx, lc = 3.14 * L4.sq(f), be = ly <= lc ? 1 : Math.sqrt(S.phi(lc, f) / py), c = be / (1 + al * mx);
      return { g: g, f: f, e: e, m: m, me: me, lx: lx, ly: ly, lbx: lbx, py: py, s1: s1, s2: s2, rb: (s1 + s2) / f, rp: st.N * 1000 / (st.pe * g.A) / f,
        Mp: Mp, mx: mx, al: al, be: be, c: c, rc: st.N * 1000 / (c * py * g.A) / f };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), H = st.hw + 2 * st.tf, sc = 4.6 / Math.max(H, st.bf * 1.7), cx = -3.5;
      L4.drawI(M, C, cx, 0, sc, { h: H, b: st.bf, tw: st.tw, tf: st.tf });
      M.line([cx - st.bf * sc / 2 - 0.3, 0], [cx + st.bf * sc / 2 + 0.3, 0], { color: C.blue, width: 1, dash: 3 }); M.text([cx - st.bf * sc / 2 - 0.5, 0], 'x', { color: C.blue });
      var h2 = H * sc / 2, x0 = -1.4, k = 1.7 / Math.max(r.s1 + r.s2, Math.abs(r.s1 - r.s2), 1);
      var top = (r.s1 + r.s2) * k, bot = (r.s1 - r.s2) * k;
      M.line([x0, -h2], [x0, h2], { color: C.text, width: 1.5 });
      M.poly([[x0, h2], [x0 + top, h2], [x0 + bot, -h2], [x0, -h2]], { fill: C.fillBlue, color: C.blue });
      M.text([x0 + top + 0.1, h2 + 0.3], fmt(-(r.s1 + r.s2), 0), { size: 12, color: C.blue, ax: 'left' });
      M.text([x0 + bot + (bot < 0 ? -0.1 : 0.1), -h2 - 0.3], fmt(-(r.s1 - r.s2), 0), { size: 12, color: r.s1 - r.s2 >= 0 ? C.blue : C.orange, ax: bot < 0 ? 'right' : 'left' });
      M.text([x0, h2 + 0.75], 'σ (MPa, âm: nén)', { size: 12, color: C.muted, ax: 'left' });
      var bars = [['Bền', r.rb], ['φ_e', r.rp], ['ngoài', r.rc]], bx = 1.8, bw = 0.7, hs = 2.6;
      bars.forEach(function (q, i) {
        var x = bx + i * 1.15, hh = Math.min(q[1], 1.4) * hs, ok = q[1] <= 1;
        M.poly([[x, -2.4], [x + bw, -2.4], [x + bw, -2.4 + hh], [x, -2.4 + hh]], { fill: ok ? C.fillGreen : C.fillOrange, color: ok ? C.green : C.red });
        M.text([x + bw / 2, -2.75], q[0], { size: 12 }); M.text([x + bw / 2, -2.4 + hh + 0.25], fmt(q[1], 2), { size: 12, color: ok ? C.green : C.red });
      });
      M.line([bx - 0.2, -2.4 + hs], [bx + 3 * 1.15, -2.4 + hs], { color: C.red, width: 1.2, dash: 2 });
      M.line([bx - 0.2, -2.4], [bx + 3 * 1.15, -2.4], { color: C.muted, width: 1 });
    }
    function redraw() {
      var r = calc();
      out('g', fmt(r.g.A / 100, 1) + '; ' + fmt(r.g.Wx / 1000, 0) + '; ' + fmt(r.g.ix / 10, 2) + '; ' + fmt(r.g.iy / 10, 2));
      out('m', fmt(r.e, 0) + ' mm; ' + fmt(r.m, 3) + '; ' + fmt(r.me, 3) + (r.me > 20 ? ' (> 20: tính như cấu kiện chịu uốn)' : ''));
      out('l', fmt(r.lx, 1) + '; ' + fmt(r.lbx, 3) + '; ' + fmt(r.ly, 1) + '; ' + fmt(r.py, 3));
      out('b', fmt(r.s1, 1) + ' + ' + fmt(r.s2, 1) + ' = ' + fmt(r.s1 + r.s2, 1) + ' → ' + L4.ratio(r.rb));
      out('p', fmt(st.N * 1000 / (st.pe * r.g.A), 1) + ' MPa → ' + L4.ratio(r.rp));
      out('c', fmt(r.Mp, 0) + ' kN·m; ' + fmt(r.mx, 3) + '; ' + fmt(r.al, 3) + '; ' + fmt(r.be, 3) + '; ' + fmt(r.c, 3) + (r.mx > 5 ? ' (mₓ > 5: công thức này không áp dụng)' : ''));
      out('q', fmt(st.N * 1000 / (r.c * r.py * r.g.A), 1) + ' MPa → ' + L4.ratio(r.rc));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return calc(); };
  });
})();
