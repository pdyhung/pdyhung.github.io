/* ch03 bài 10: dầm khoét lỗ (castellated) chế tạo từ thép I cán: cắt bụng theo đường răng cưa biên độ d, dịch nửa bước, hàn lại.
   h₁ = h + d, lỗ lục giác cao 2d, cạnh trên lỗ dài e, góc vát 60°, bước lỗ s = 2(e + d/tan60°). Bỏ qua bán kính lượn.
   Tại lỗ: hai chữ T, lực dọc N = M/h_c (h_c: khoảng cách trọng tâm hai chữ T), mômen cục bộ Vierendeel M_T = (V/2)(e/2);
   ứng suất mép chữ T σ = N/A_T ± M_T/W_T; cắt ở trụ bụng τ = V s/(h_c e t_w). Dầm đơn giản tải đều, CCT38.
   Độ võng ước tính (minh họa): 1,1 × 5q_cL⁴/(384 E I_lỗ) để kể gần đúng biến dạng cắt của trụ bụng. */
(function () {
  'use strict';
  GeoWidget.register('ch03_dam_khoet_lo', function (ui, el) {
    var S = GeoWidget.Steel, L3 = GeoWidget.ch03, fmt = GeoWidget.fmt, E = S.E, f = 230, fv = 133;
    var D = { sec: 'I30', k: 1.5, e: 120, L: 9, q: 15, x: 0.5 };
    var st = Object.assign({}, D), ctl = {}, r = null;
    var sS = ui.select({ label: 'Thép I gốc', value: st.sec, options: S.IBEAMS.slice(5).map(function (n) { return [n, n]; }), onChange: function (v) { st.sec = v; redraw(); } });
    ctl.k = ui.slider({ label: 'Tỉ số chiều cao h₁/h', min: 1.3, max: 1.6, step: 0.02, value: st.k, decimals: 2, onInput: function (v) { st.k = v; redraw(); } });
    ctl.e = ui.slider({ label: 'Cạnh trên lỗ (bề rộng trụ bụng) e', min: 60, max: 250, step: 10, value: st.e, unit: 'mm', onInput: function (v) { st.e = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Nhịp L', min: 4, max: 14, step: 0.5, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; if (st.x > v / 2) { st.x = v / 2; ctl.x.set(st.x); } redraw(); } });
    ctl.q = ui.slider({ label: 'Tải tính toán q (q_c = q/1,2)', min: 2, max: 60, step: 0.5, value: st.q, decimals: 1, unit: 'kN/m', onInput: function (v) { st.q = v; redraw(); } });
    ctl.x = ui.slider({ label: 'Lỗ kiểm tra cách gối x', min: 0.2, max: 7, step: 0.05, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = Math.min(v, st.L / 2); redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); sS.value = st.sec; redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'h₁ ; lỗ 2d ; bước s'], ['I', 'I tại lỗ / I gốc ; W tại lỗ / W gốc'], ['m', 'σ giữa nhịp: I gốc → khoét lỗ'], ['T', 'Chữ T tại x: N/A_T + M_T/W_T'], ['p', 'τ trụ bụng tại x'], ['d', 'Độ võng ước tính (I gốc → khoét lỗ)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-100, 600, 2400, -250], axis: false, grid: false, ratio: 0.5, maxH: 380,
      hint: 'Mặt đứng một đoạn dầm khoét lỗ (mm, đúng tỉ lệ), nét đứt: chiều cao thép I gốc · bên phải: tiết diện chữ T tại lỗ', aria: 'Mặt đứng dầm khoét lỗ lục giác và tiết diện chữ T' });
    function calc() {
      var s = S.I(st.sec), h = s.h, b = s.b, tw = s.tw, tf = s.tf, d = (st.k - 1) * h, h1 = h + d, e = st.e;
      var stem = h1 / 2 - d - tf, Af = b * tf, As = stem * tw, AT = Af + As;
      var yT = (Af * tf / 2 + As * (tf + stem / 2)) / AT;
      var IT = b * Math.pow(tf, 3) / 12 + Af * Math.pow(yT - tf / 2, 2) + tw * Math.pow(stem, 3) / 12 + As * Math.pow(tf + stem / 2 - yT, 2);
      var WTo = IT / yT, WTi = IT / (tf + stem - yT), hc = h1 - 2 * yT, Ih = 2 * (IT + AT * hc * hc / 4), Wh = Ih / (h1 / 2);
      var sp = 2 * (e + d / Math.tan(Math.PI / 3)), L = st.L, q = st.q, qc = q / 1.2, Mm = q * L * L / 8;
      var x = Math.min(st.x, L / 2), Mx = q * x * (L - x) / 2, Vx = q * (L / 2 - x);
      var N = Mx * 1e6 / hc, MT = Vx * 1e3 / 2 * e / 2, sN = N / AT, sTi = sN + MT / WTi, sTo = sN + MT / WTo;
      var tau = Vx * 1e3 * sp / (hc * e * tw);
      var D0 = 5 * qc * Math.pow(L * 1000, 4) / (384 * E * s.Ix * 1e4), D1 = 1.1 * 5 * qc * Math.pow(L * 1000, 4) / (384 * E * Ih);
      return { s: s, d: d, h1: h1, e: e, stem: stem, AT: AT, yT: yT, IT: IT, hc: hc, Ih: Ih, Wh: Wh, sp: sp, Mm: Mm,
        s0: Mm * 1e6 / (s.Wx * 1e3), s1: Mm * 1e6 / Wh, x: x, N: N, MT: MT, sN: sN, sT: Math.max(sTi, sTo), tau: tau, D0: D0, D1: D1, L: L };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = r.s, h1 = r.h1, d = r.d, e = r.e, sp = r.sp, tf = s.tf, bb = d / Math.tan(Math.PI / 3);
      var len = Math.max(3, Math.round(1900 / sp)) * sp, yc = h1 / 2, i;
      Mh.poly([[0, 0], [len, 0], [len, h1], [0, h1]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
      Mh.line([0, tf], [len, tf], { color: C.blue, width: 1 }); Mh.line([0, h1 - tf], [len, h1 - tf], { color: C.blue, width: 1 });
      for (i = 0; ; i++) {
        var cx = sp / 2 + i * sp; if (cx + e / 2 + bb > len) break;
        Mh.poly([[cx - e / 2, yc + d], [cx + e / 2, yc + d], [cx + e / 2 + bb, yc], [cx + e / 2, yc - d], [cx - e / 2, yc - d], [cx - e / 2 - bb, yc]], { fill: C.bg, color: C.blue, width: 1.5 });
        if (i === 0) Mh.dim([cx - e / 2, yc + d], [cx + e / 2, yc + d], 'e', [0, 0], { ty: -25 });
      }
      Mh.line([-40, s.h], [len + 40, s.h], { color: C.muted, width: 1.2, dash: 2 });
      Mh.text([len - 20, s.h + 28], 'h = ' + s.h + ' (thép gốc)', { color: C.muted, size: 12, ax: 'right' });
      Mh.dim([len, 0], [len, h1], 'h₁ = ' + fmt(h1, 0), [130, 0], { tx: 75, ty: 0 });
      Mh.dim([sp / 2, -10], [sp * 1.5, -10], 's = ' + fmt(sp, 0), [0, -70], { ty: -30 });
      // tiết diện chữ T tại lỗ
      var cxT = len + 420, top = h1, w = s.b, st2 = r.stem;
      Mh.poly([[cxT - w / 2, top], [cxT + w / 2, top], [cxT + w / 2, top - tf], [cxT - w / 2, top - tf]], { fill: C.fillOrange, color: C.orange });
      Mh.poly([[cxT - s.tw / 2, top - tf], [cxT + s.tw / 2, top - tf], [cxT + s.tw / 2, top - tf - st2], [cxT - s.tw / 2, top - tf - st2]], { fill: C.fillOrange, color: C.orange });
      Mh.poly([[cxT - w / 2, 0], [cxT + w / 2, 0], [cxT + w / 2, tf], [cxT - w / 2, tf]], { fill: C.fillOrange, color: C.orange });
      Mh.poly([[cxT - s.tw / 2, tf], [cxT + s.tw / 2, tf], [cxT + s.tw / 2, tf + st2], [cxT - s.tw / 2, tf + st2]], { fill: C.fillOrange, color: C.orange });
      Mh.line([cxT - w / 2 - 30, top - r.yT], [cxT + w / 2 + 30, top - r.yT], { color: C.red, width: 1, dash: 2 });
      Mh.line([cxT - w / 2 - 30, r.yT], [cxT + w / 2 + 30, r.yT], { color: C.red, width: 1, dash: 2 });
      Mh.dim([cxT + w / 2 + 40, r.yT], [cxT + w / 2 + 40, top - r.yT], 'h_c', [40, 0], { tx: 30, ty: 0 });
      Mh.text([cxT, -60], 'tại lỗ', { color: C.orange, size: 13 });
    }
    function redraw() {
      r = calc();
      var s = r.s;
      out('g', fmt(r.h1, 0) + ' ; ' + fmt(2 * r.d, 0) + ' ; ' + fmt(r.sp, 0) + ' mm');
      out('I', fmt(r.Ih / (s.Ix * 1e4), 2) + ' lần ; ' + fmt(r.Wh / (s.Wx * 1e3), 2) + ' lần (cùng ' + fmt(s.m, 1) + ' kg/m)');
      out('m', fmt(r.s0, 1) + ' → ' + fmt(r.s1, 1) + ' MPa → ' + L3.cell(r.s1 / f));
      out('T', fmt(r.sN, 1) + ' + ' + fmt(r.sT - r.sN, 1) + ' = ' + fmt(r.sT, 1) + ' MPa → ' + L3.cell(r.sT / f));
      out('p', fmt(r.tau, 1) + ' MPa → ' + L3.cell(r.tau / fv));
      out('d', 'L/' + fmt(r.L * 1000 / r.D0, 0) + ' → L/' + fmt(r.L * 1000 / r.D1, 0));
      var len = Math.max(3, Math.round(1900 / r.sp)) * r.sp;
      L3.view(ui, B, [-80, r.h1 + 120, len + 420 + s.b / 2 + 160, -170], 0.5, 380, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
