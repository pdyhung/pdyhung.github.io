(function () {
  'use strict';
  /* Kiểm tra tiết diện dầm cầu trục chữ I hàn không đối xứng: ứng suất pháp do M_x và M_y (lực hãm ngang, chỉ cánh trên chịu),
     ứng suất tiếp, ứng suất cục bộ dưới bánh xe σ_loc = γ_f1 P/(t_w l_z), l_z = 3,25·∛(I_1f/t_w), ứng suất tương đương.
     cfg: {"h":65,"tw":1.0,"bt":38,"tt":2.0,"bb":28,"tb":1.6,"Mx":644.1,"My":23.9,"V":477.1,"Vm":238.6,"Ploc":326.7,"Ir":1080,"f":210} */
  GeoWidget.register('ch01b_tiet_dien_dct', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { h: 65, tw: 1.0, bt: 38, tt: 2.0, bb: 28, tb: 1.6, Mx: 644.1, My: 23.9, V: 477.1, Vm: 238.6, Ploc: 326.7, Ir: 1080, f: 210 };
    Object.keys(cfg).forEach(function (k) { D0[k] = cfg[k]; });
    var st = JSON.parse(JSON.stringify(D0)), Lb = GeoWidget.ch01b, R = {};
    var sF = ui.select({ label: 'Thép', value: String(st.f), options: [['210', 'CCT34: f = 210 MPa'], ['230', 'CCT38: f = 230 MPa']], onChange: function (v) { st.f = +v; redraw(); } });
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('h', 'Chiều cao dầm h', 30, 160, 1, 'cm', 0);
    S('tw', 'Chiều dày bụng t_w', 0.6, 2.0, 0.1, 'cm', 1);
    S('bt', 'Cánh trên b_t', 15, 70, 1, 'cm', 0);
    S('tt', 'Cánh trên t_t', 1.0, 4.0, 0.1, 'cm', 1);
    S('bb', 'Cánh dưới b_b', 15, 70, 1, 'cm', 0);
    S('tb', 'Cánh dưới t_b', 1.0, 4.0, 0.1, 'cm', 1);
    S('Mx', 'Mômen đứng M_x', 0, 4000, 5, 'kN·m', 1);
    S('My', 'Mômen ngang do lực hãm M_y', 0, 200, 0.5, 'kN·m', 1);
    S('V', 'Lực cắt lớn nhất (ở gối) V', 0, 2000, 5, 'kN', 1);
    S('Vm', 'Lực cắt tại tiết diện có M_x lớn nhất', 0, 2000, 5, 'kN', 1);
    S('Ploc', 'Áp lực bánh xe cho ứng suất cục bộ γ_f1 P', 0, 1000, 5, 'kN', 1);
    S('Ir', 'Mômen quán tính của ray I_r', 200, 5000, 10, 'cm⁴', 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.f = D0.f; sF.value = String(st.f); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'A · y_c (từ đáy) · I_x'], ['w', 'W_x trên · W_x dưới · W_y cánh trên'], ['z', 'I_1f · l_z']]);
    var tab = Lb.table(ui, 'Kiểm tra (MPa)');
    var B = GeoWidget.board2d(ui, { bbox: [-70, 55, 70, -50], axis: false, grid: false, ratio: 0.72, maxH: 460,
      hint: 'Trái: tiết diện dầm và ray (đúng tỷ lệ), mũi tên ngang là lực hãm T chỉ do cánh trên (hoặc dầm hãm) chịu. Phải: σ do M_x theo chiều cao (dương: nén) và phần cộng thêm do M_y ở mép cánh trên.', aria: 'Tiết diện dầm cầu trục và biểu đồ ứng suất' });
    function compute() {
      var s = Lb.Tsec(st.h, st.tw, st.bt, st.tt, st.bb, st.tb), r = { s: s }, f = st.f;
      r.sx = st.Mx * 1000 / s.Wt; r.sy = st.My * 1000 / s.Wyt; r.st = r.sx + r.sy; r.sb = st.Mx * 1000 / s.Wb;
      var yt = st.h - s.yc - st.tt;
      r.Sna = st.bt * st.tt * (st.h - s.yc - st.tt / 2) + st.tw * yt * yt / 2;
      r.tau = st.V * r.Sna / (s.I * st.tw) * 10;
      r.I1f = st.Ir + st.bt * Math.pow(st.tt, 3) / 12;
      r.lz = 3.25 * Math.pow(r.I1f / st.tw, 1 / 3);
      r.sloc = st.Ploc * 10 / (st.tw * r.lz);
      r.sxw = st.Mx * 1000 / s.I * yt;
      r.tauw = st.Vm * s.St / (s.I * st.tw) * 10;
      r.sred = Math.sqrt(r.sxw * r.sxw + r.sloc * r.sloc - r.sxw * r.sloc + 3 * r.tauw * r.tauw);
      r.fv = 0.58 * f;
      R = r;
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), s = R.s, k = 80 / Math.max(st.h + 10, Math.max(st.bt, st.bb) * 1.4), cx = -32, y0 = -st.h * k / 2 - 4;
      var sec = { h: st.h, tw: st.tw, bt: st.bt, tt: st.tt, bb: st.bb, tb: st.tb };
      var cy = y0 + st.h * k / 2;
      Lb.drawI(M, C, cx, cy, k, sec);
      var yTop = y0 + st.h * k, rw = 12 * k, rh = 12 * k;   // ray minh họa: đế rộng 12 cm, cao 12 cm
      M.poly([[cx - rw / 2, yTop], [cx + rw / 2, yTop], [cx + rw / 2, yTop + 0.15 * rh], [cx + 0.15 * rw, yTop + 0.25 * rh], [cx + 0.15 * rw, yTop + 0.62 * rh], [cx + 0.3 * rw, yTop + 0.68 * rh], [cx + 0.3 * rw, yTop + rh], [cx - 0.3 * rw, yTop + rh], [cx - 0.3 * rw, yTop + 0.68 * rh], [cx - 0.15 * rw, yTop + 0.62 * rh], [cx - 0.15 * rw, yTop + 0.25 * rh], [cx - rw / 2, yTop + 0.15 * rh]], { fill: C.fillOrange, color: C.orange, width: 1.2 });
      M.text([cx + rw + 2, yTop + rh * 0.8], 'ray', { color: C.orange, size: 12, ax: 'left' });
      M.force([cx, yTop + rh + 10], [cx, yTop + rh + 0.5], 'P', { color: C.red, labelAt: [cx + 3, yTop + rh + 8], anchorX: 'left' });
      M.force([cx - st.bt * k / 2 - 14, yTop - st.tt * k / 2], [cx - st.bt * k / 2 - 1, yTop - st.tt * k / 2], 'T', { color: C.red, labelAt: [cx - st.bt * k / 2 - 12, yTop + 3] });
      // trục trung hòa
      var yNA = y0 + s.yc * k;
      M.line([cx - Math.max(st.bt, st.bb) * k / 2 - 4, yNA], [cx + Math.max(st.bt, st.bb) * k / 2 + 4, yNA], { color: C.muted, width: 1, dash: 2 });
      M.text([cx + Math.max(st.bt, st.bb) * k / 2 + 5, yNA], 'TTH', { color: C.muted, size: 11, ax: 'left' });
      // ứng suất do Mx
      var x0 = 25, big = Math.max(R.st, R.sb, 1), sc = 30 / big, yB = y0, yT = y0 + st.h * k;
      M.line([x0, yB - 3], [x0, yT + 3], { color: C.text, width: 1.5 });
      M.poly([[x0, yNA], [x0 + R.sx * sc, yT], [x0, yT]], { fill: C.fillBlue, color: C.blue, width: 2 });
      M.poly([[x0, yNA], [x0 - R.sb * sc, yB], [x0, yB]], { fill: C.fillBlue, color: C.blue, width: 2 });
      if (R.sy > 0) M.poly([[x0 + R.sx * sc, yT], [x0 + R.st * sc, yT], [x0 + R.st * sc, yT - st.tt * k], [x0 + R.sx * sc, yT - st.tt * k]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
      M.text([x0 + R.st * sc + 2, yT + 2], GeoWidget.fmt(R.st, 1), { color: C.orange, size: 13, ax: 'left' });
      M.text([x0 - R.sb * sc - 2, yB - 2], '−' + GeoWidget.fmt(R.sb, 1), { color: C.blue, size: 13, ax: 'right' });
      M.text([x0 + 2, yT + 12], 'σ (MPa): M_x (xanh) + M_y ở cánh trên (cam)', { color: C.muted, size: 12, ax: 'left' });
    }
    function redraw() {
      compute();
      var s = R.s, f = st.f, F = function (x, d) { return GeoWidget.fmt(x, d == null ? 1 : d); };
      out('g', F(s.A) + ' cm² · ' + F(s.yc, 2) + ' cm · ' + F(s.I, 0) + ' cm⁴');
      out('w', F(s.Wt, 0) + ' · ' + F(s.Wb, 0) + ' · ' + F(s.Wyt, 1) + ' cm³');
      out('z', F(R.I1f, 0) + ' cm⁴ · ' + F(R.lz, 1) + ' cm');
      tab([['Cánh trên: M_x/W_t + M_y/W_y', F(R.st), F(f, 0), R.st / f],
        ['Cánh dưới: M_x/W_b', F(R.sb), F(f, 0), R.sb / f],
        ['Ứng suất tiếp ở gối τ = VS/(It_w)', F(R.tau), F(R.fv), R.tau / R.fv],
        ['Cục bộ dưới bánh xe σ_loc', F(R.sloc), F(f, 0), R.sloc / f],
        ['Tương đương ở mép trên bụng', F(R.sred), F(1.15 * f), R.sred / (1.15 * f)]],
        'Ứng suất tương đương √(σ² + σ_loc² − σσ_loc + 3τ²) tính tại mép trên bản bụng ở tiết diện có M_x lớn nhất; giới hạn 1,15f là giá trị minh họa. Chưa xét mỏi và ổn định cục bộ bản bụng.');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, R: R }; };
  });
})();
