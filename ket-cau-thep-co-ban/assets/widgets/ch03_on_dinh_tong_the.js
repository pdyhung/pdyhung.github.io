/* ch03 bài 7: ổn định tổng thể dầm I tổ hợp hàn đối xứng, gối khớp hai đầu, không có giằng trung gian (S.phiB, phụ lục E TCVN 5575:2012).
   Kiểm tra σ = M/(φ_b W_c) ≤ fγ_c. Điều kiện không cần kiểm tra theo tỉ số l₀/b_f (bảng của TCVN 5575:2012, cùng dạng SNiP II-23-81*):
   tải ở cánh trên: [0,35 + 0,0032 b/t + (0,76 − 0,02 b/t) b/h_fk]√(E/f); tải ở cánh dưới: [0,57 + 0,0032 b/t + (0,92 − 0,02 b/t) b/h_fk]√(E/f),
   dùng khi 1 ≤ h_fk/b_f ≤ 6 và 15 ≤ b_f/t_f ≤ 35 (b/t < 15 lấy bằng 15). */
(function () {
  'use strict';
  GeoWidget.register('ch03_on_dinh_tong_the', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt, E = S.E;
    var P1 = { hw: 500, tw: 8, bf: 200, tf: 12, l0: 6, M: 180, load: 'udl', fl: 'top' };
    var P2 = { hw: 1100, tw: 10, bf: 340, tf: 20, l0: 12, M: 800, load: 'udl', fl: 'top' };
    var st = Object.assign({}, P1), ctl = {}, r = null;
    ctl.l0 = ui.slider({ label: 'Chiều dài tính toán ngoài mặt phẳng l₀', min: 1, max: 16, step: 0.25, value: st.l0, decimals: 2, unit: 'm', onInput: function (v) { st.l0 = v; redraw(); } });
    ctl.M = ui.slider({ label: 'Mômen tính toán M', min: 20, max: 2500, step: 10, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    ctl.hw = ui.slider({ label: 'Chiều cao bụng h_w', min: 300, max: 1500, step: 10, value: st.hw, unit: 'mm', onInput: function (v) { st.hw = v; redraw(); } });
    ctl.tw = ui.slider({ label: 'Chiều dày bụng t_w', min: 6, max: 16, step: 1, value: st.tw, unit: 'mm', onInput: function (v) { st.tw = v; redraw(); } });
    ctl.bf = ui.slider({ label: 'Bề rộng cánh b_f', min: 120, max: 500, step: 10, value: st.bf, unit: 'mm', onInput: function (v) { st.bf = v; redraw(); } });
    ctl.tf = ui.slider({ label: 'Chiều dày cánh t_f', min: 8, max: 30, step: 1, value: st.tf, unit: 'mm', onInput: function (v) { st.tf = v; redraw(); } });
    var sL = ui.select({ label: 'Tải trọng', value: st.load + '|' + st.fl, options: [['udl|top', 'phân bố đều, đặt ở cánh trên'], ['udl|bot', 'phân bố đều, đặt ở cánh dưới'], ['P|top', 'tập trung giữa nhịp, ở cánh trên'], ['P|bot', 'tập trung giữa nhịp, ở cánh dưới']], onChange: function (v) { var p = v.split('|'); st.load = p[0]; st.fl = p[1]; redraw(); } });
    var row = ui.row();
    function preset(P) { st = Object.assign({}, P); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sL.value = st.load + '|' + st.fl; redraw(); }
    ui.button(row, 'Dầm sàn 6 m (Ví dụ 1)', function () { preset(P1); }, 'btn chip');
    ui.button(row, 'Dầm chính khi lắp (Ví dụ 3)', function () { preset(P2); }, 'btn chip');
    var out = ui.readout([['a', 'α ; ψ'], ['p', 'φ₁ → φ_b'], ['s', 'σ = M/(φ_b W)'], ['st', 'σ = M/W (bền)'], ['lim', 'l₀/b_f và giới hạn không cần kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 1.15, 16.5, -0.12], axis: true, grid: false, keepAspect: false, ratio: 0.6, maxH: 400,
      hint: 'Đường cong: φ_b theo l₀ của tiết diện đang chọn · chấm cam: l₀ hiện tại · vạch xanh lá: l₀ lớn nhất không cần kiểm tra ổn định', aria: 'Đồ thị hệ số ổn định tổng thể φb theo chiều dài tính toán' });
    function phib(l0, s) { return S.phiB({ Iy: s.Iy, Ix: s.Ix, It: s.It, h: s.h, l0: l0 * 1000, f: r.f, load: st.load, flange: st.fl }); }
    function calc() {
      var s = S.builtI(st.hw, st.tw, st.bf, st.tf), f = S.grade('CCT38', st.tf).f;
      r = { s: s, f: f };
      var p = phib(st.l0, s), hfk = st.hw + st.tf, bt = Math.max(15, st.bf / st.tf), bh = st.bf / hfk, k;
      k = st.fl === 'top' ? 0.35 + 0.0032 * bt + (0.76 - 0.02 * bt) * bh : 0.57 + 0.0032 * bt + (0.92 - 0.02 * bt) * bh;
      var lim = k * Math.sqrt(E / f), inR = hfk / st.bf >= 1 && hfk / st.bf <= 6 && st.bf / st.tf <= 35;
      r.p = p; r.sig = st.M * 1e6 / (p.phib * s.Wx); r.sigs = st.M * 1e6 / s.Wx; r.lim = lim; r.inR = inR; r.l0b = st.l0 * 1000 / st.bf;
      return r;
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = r.s;
      board.create('functiongraph', [function (x) { return phib(Math.max(x, 0.3), s).phib; }, 0.3, 16], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      var xl = r.lim * st.bf / 1000;
      if (r.inR && xl < 16) { Mh.line([xl, 0], [xl, 1.05], { color: C.green, width: 2, dash: 2 }); Mh.text([xl, 1.09], 'l₀/b_f giới hạn', { color: C.green, size: 12 }); }
      Mh.dot([st.l0, r.p.phib], { size: 5, color: C.orange });
      Mh.text([st.l0 + 0.3, r.p.phib + 0.06], 'φ_b = ' + fmt(r.p.phib, 3), { color: C.orange, size: 13, ax: 'left' });
      Mh.text([15.8, 0.05], 'l₀ (m)', { color: C.muted, size: 12, ax: 'right' });
    }
    function redraw() {
      calc();
      out('a', fmt(r.p.alpha, 3) + ' ; ' + fmt(r.p.psi, 3));
      out('p', fmt(r.p.phi1, 3) + ' → ' + fmt(r.p.phib, 3));
      out('s', fmt(r.sig, 1) + ' MPa → ' + L3.cell(r.sig / r.f));
      out('st', fmt(r.sigs, 1) + ' MPa → ' + L3.cell(r.sigs / r.f));
      out('lim', fmt(r.l0b, 1) + ' / ' + (r.inR ? fmt(r.lim, 1) + (r.l0b <= r.lim ? ' → không cần kiểm tra' : ' → phải kiểm tra') : 'ngoài phạm vi công thức'));
      if (!B) return;
      var bb = [-0.9, 1.18, 16.6, -0.12];
      if (B.board) B.board.setBoundingBox(bb, false); else B.bbox = bb;
      B.build(draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
