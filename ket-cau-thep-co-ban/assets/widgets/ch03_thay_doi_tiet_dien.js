/* ch03 bài 6: thay đổi bề rộng cánh dầm chính mẫu (bụng 1100×10, cánh 340×20, L = 12 m, q = 120 kN/m, CCT38).
   Mối nối cánh bằng đường hàn đối đầu thẳng: f_wt = 0,85f (kiểm tra bằng mắt) hoặc f (kiểm tra bằng phương pháp vật lý).
   Biểu đồ vật liệu: M khả năng của từng đoạn so với biểu đồ M do tải. */
(function () {
  'use strict';
  GeoWidget.register('ch03_thay_doi_tiet_dien', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt;
    var L = 12, q = 120, hw = 1100, tw = 10, bf = 340, tf = 20, f = 230;
    var full = S.builtI(hw, tw, bf, tf);
    var D = { x1: 2, bf1: 200, weld: 0.85 };
    var st = Object.assign({}, D), ctl = {}, r = null;
    ctl.x1 = ui.slider({ label: 'Vị trí đổi tiết diện x₁ (từ gối)', min: 0.5, max: 4.5, step: 0.25, value: st.x1, decimals: 2, unit: 'm', onInput: function (v) { st.x1 = v; redraw(); } });
    ctl.bf1 = ui.slider({ label: 'Bề rộng cánh đoạn đầu dầm b_f1', min: 150, max: 340, step: 10, value: st.bf1, unit: 'mm', onInput: function (v) { st.bf1 = v; redraw(); } });
    var sW = ui.select({ label: 'Đường hàn đối đầu nối cánh chịu kéo', value: String(st.weld), options: [['0.85', 'kiểm tra bằng mắt: f_wt = 0,85f'], ['1', 'kiểm tra bằng phương pháp vật lý: f_wt = f']], onChange: function (v) { st.weld = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sW.value = String(st.weld); redraw(); }, 'btn secondary');
    ui.button(row, 'b_f1 vừa đủ', function () { st.bf1 = Math.min(340, r.bf1use); ctl.bf1.set(st.bf1); redraw(); }, 'btn chip');
    var out = ui.readout([['M1', 'M₁ ; V₁ tại x₁'], ['req', 'b_f1 yêu cầu (kể cấu tạo)'], ['w', 'σ tại mối hàn cánh'], ['td', 'σ_td mép bụng tại x₁'], ['cs', 'Cấu tạo: b_f1 ≥ 180, ≥ b_f/2, ≥ h/10'], ['save', 'Thép cánh tiết kiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 6, 12.8, -0.8], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Trên: mặt bằng cánh dầm (bề rộng phóng đại) · dưới: biểu đồ vật liệu, xanh: khả năng chịu mômen của tiết diện, cam: M do tải, đỏ: khả năng tại mối hàn', aria: 'Biểu đồ vật liệu của dầm đổi tiết diện cánh' });
    function M(x) { return q * x * (L - x) / 2; }
    function calc() {
      var x1 = st.x1, s1 = S.builtI(hw, tw, st.bf1, tf), fwt = st.weld * f;
      var M1 = M(x1), V1 = q * (L / 2 - x1);
      var W1req = M1 * 1e6 / fwt, Af1 = Math.max(0, (W1req * (full.h / 2) - tw * Math.pow(hw, 3) / 12) * 2 / Math.pow(hw + tf, 2));
      var bfreq = Af1 / tf, bfuse = Math.ceil(Math.max(bfreq, 180, bf / 2, full.h / 10) / 10) * 10;
      var sw = M1 * 1e6 / s1.Wx, s1w = M1 * 1e6 * (hw / 2) / s1.Ix, t1 = V1 * 1e3 * s1.Sf / (s1.Ix * tw), td = Math.sqrt(s1w * s1w + 3 * t1 * t1);
      var save = 2 * 2 * x1 * 1000 * (bf - st.bf1) * tf * 7.85e-6, tot = 2 * L * 1000 * bf * tf * 7.85e-6;
      return { s1: s1, fwt: fwt, M1: M1, V1: V1, bfreq: bfreq, bf1use: bfuse, sw: sw, s1w: s1w, t1: t1, td: td, save: save, tot: tot,
        cap: full.Wx * f / 1e6, cap1: s1.Wx * f / 1e6, capw: s1.Wx * fwt / 1e6,
        cons: st.bf1 >= 180 && st.bf1 >= bf / 2 && st.bf1 >= full.h / 10 };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), x1 = st.x1, yc = 5, k = 1.2 / bf, sy = 3.6 / r.cap, i, n = 120, pts = [];
      // mặt bằng cánh
      var w0 = bf * k / 2, w1 = st.bf1 * k / 2, xa = x1, xb = L - x1, lt = 5 * (bf - st.bf1) / 2 / 1000;   // vát chuyển tiếp độ dốc 1:5
      Mh.poly([[0, yc - w1], [xa, yc - w1], [xa + lt, yc - w0], [xb - lt, yc - w0], [xb, yc - w1], [L, yc - w1], [L, yc + w1], [xb, yc + w1], [xb - lt, yc + w0], [xa + lt, yc + w0], [xa, yc + w1], [0, yc + w1]], { fill: C.fillBlue, color: C.blue });
      [xa, xb].forEach(function (x) { Mh.line([x, yc - w0 - 0.1], [x, yc + w0 + 0.1], { color: C.red, width: 2, dash: 2 }); });
      Mh.text([L / 2, yc + w0 + 0.3], 'cánh ' + bf + '×' + tf, { color: C.blue, size: 13 });
      Mh.text([x1 / 2, yc + w0 + 0.3], st.bf1 + '×' + tf, { color: C.blue, size: 13 });
      Mh.text([L - x1 / 2, yc + w0 + 0.3], st.bf1 + '×' + tf, { color: C.blue, size: 13 });
      // biểu đồ vật liệu
      Mh.line([0, 0], [L, 0], { color: C.text, width: 2 });
      for (i = 0; i <= n; i++) { var x = L * i / n; pts.push([x, M(x) * sy]); }
      Mh.poly([[0, 0]].concat(pts, [[L, 0]]), { fill: C.fillOrange, color: C.orange, width: 2 });
      var c0 = r.cap * sy, c1 = r.cap1 * sy, cw = r.capw * sy;
      Mh.line([0, c1], [xa, c1], { color: C.blue, width: 3 }); Mh.line([xa, c1], [xa, c0], { color: C.blue, width: 3 });
      Mh.line([xa, c0], [xb, c0], { color: C.blue, width: 3 }); Mh.line([xb, c0], [xb, c1], { color: C.blue, width: 3 }); Mh.line([xb, c1], [L, c1], { color: C.blue, width: 3 });
      [xa, xb].forEach(function (x) { Mh.dot([x, cw], { size: 4, color: C.red }); Mh.dot([x, M(x) * sy], { size: 3, color: C.orange }); });
      Mh.text([L / 2, c0 + 0.25], 'W·f = ' + fmt(r.cap, 0) + ' kN·m', { color: C.blue, size: 12 });
      Mh.text([L / 2, M(L / 2) * sy - 0.35], 'M_max = ' + fmt(M(L / 2), 0), { color: C.orange, size: 12 });
      Mh.text([x1, cw + 0.3], fmt(r.capw, 0), { color: C.red, size: 12 });
      Mh.text([x1 / 2 + 0.2, c1 + 0.25], fmt(r.cap1, 0), { color: C.blue, size: 12 });
    }
    function redraw() {
      r = calc();
      out('M1', fmt(r.M1, 0) + ' kN·m ; ' + fmt(r.V1, 0) + ' kN');
      out('req', fmt(r.bfreq, 0) + ' mm theo M → dùng ' + r.bf1use + ' mm');
      out('w', fmt(r.sw, 1) + ' MPa / f_wt = ' + fmt(r.fwt, 1) + ' → ' + L3.cell(r.sw / r.fwt));
      out('td', 'σ₁ = ' + fmt(r.s1w, 1) + ', τ₁ = ' + fmt(r.t1, 1) + ' → ' + fmt(r.td, 1) + ' MPa → ' + L3.cell(r.td / (1.15 * f)));
      out('cs', r.cons ? 'đạt ✓' : 'không đạt ✗');
      out('save', fmt(r.save, 0) + ' kg (' + fmt(r.save / r.tot * 100, 1) + '% thép cánh)');
      L3.view(ui, B, [-0.8, 6.2, L + 0.8, -0.6], 0.62, 440, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
