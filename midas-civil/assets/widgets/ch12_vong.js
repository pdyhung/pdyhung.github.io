/* ch12_vong.js — Nội lực theo giai đoạn và độ vồng: M do bản thân, M do DƯL, ứng suất gốc, võng đầu mút và độ vồng cần đặt */
(function () {
  'use strict';
  GeoWidget.register('ch12_vong', function (ui, el) {
    var st = { k: 12, nt: 2, Pt: 2350, cov: 0.2, phi: 1.5 }, P = MK.cb.P(), sg = MK.cb.segs(P);
    var g = ui.group('Giai đoạn và cáp');
    ui.slider({ label: 'Số đốt đã đúc k', min: 1, max: 12, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.round(v); draw(); } });
    ui.number({ label: 'Số bó cáp trên mỗi đốt', value: st.nt, min: 0, max: 6, step: 1, onChange: function (v) { st.nt = Math.round(v); draw(); } }, g);
    ui.number({ label: 'Lực mỗi bó sau mất mát (kN)', value: st.Pt, min: 0, max: 4000, step: 50, onChange: function (v) { st.Pt = v; draw(); } }, g);
    ui.number({ label: 'Lớp phủ tim bó tới mặt trên (m)', value: st.cov, min: 0.1, max: 0.5, step: 0.05, onChange: function (v) { st.cov = v; draw(); } }, g);
    ui.number({ label: 'Hệ số từ biến φ', value: st.phi, min: 0, max: 3, step: 0.1, onChange: function (v) { st.phi = v; draw(); } }, g);
    var out = ui.readout([['Mg', 'M gốc, bản thân (kN·m)'], ['Mp', 'M gốc, DƯL (kN·m)'], ['Mn', 'M gốc ròng (kN·m)'], ['st', 'σ thớ trên gốc (MPa)'], ['sb', 'σ thớ dưới gốc (MPa)'], ['dg', 'Võng đầu mút, bản thân (mm)'], ['dp', 'Vồng đầu mút, DƯL (mm)'], ['cam', 'Độ vồng cần đặt (mm)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function calc() { return MK.cb.stage(P, st); }
    function draw() {
      var C = K.C(); K.clear(); var c = calc(), sx = 520 / 55, x0 = 40, yb = 150, sc = 85 / 285000, i, ptsG = [[x0, yb]], ptsN = [[x0, yb]], x;
      var xs = c.r.xs;
      for (i = 0; i <= 80; i++) { x = c.tipX * i / 80; var e = 0; while (e < xs.length - 2 && x > xs[e + 1]) e++; var mg = c.r.sol.at(e, Math.min(x - xs[e], xs[e + 1] - xs[e])).M, mn = mg + c.Mps(x); ptsG.push([x0 + x * sx, yb + mg * sc]); ptsN.push([x0 + x * sx, yb + mn * sc]); }
      K.line(x0, yb, x0 + 55 * sx, yb, { stroke: C.muted });
      K.poly(ptsG.concat([[x0 + c.tipX * sx, yb]]), { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      K.poly(ptsN, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 2.5 });
      K.text(x0 + 6, 28, 'Biểu đồ M (căng thớ trên vẽ phía trên)', { fill: C.muted, 'font-size': 18 });
      K.text(x0 + c.tipX * sx - 4, yb + 26, 'xanh dương: bản thân', { 'text-anchor': 'end', fill: C.blue, 'font-size': 18 });
      K.text(x0 + c.tipX * sx - 4, yb + 50, 'xanh lá: bản thân + DƯL', { 'text-anchor': 'end', fill: C.green, 'font-size': 18 });
      /* dạng võng phóng đại */
      var base = 270, mag = 55 / Math.max(1e-4, Math.abs(c.dg + c.dp) + 1e-9), pts = [];
      for (i = 0; i <= 40; i++) { x = c.tipX * i / 40; var f = Math.pow(x / c.tipX, 2) * (3 - x / c.tipX) / 2; pts.push([x0 + x * sx, base - (c.dg + c.dp) * f * Math.min(mag, 2000)]); }
      K.line(x0, base, x0 + 55 * sx, base, { stroke: C.muted, 'stroke-dasharray': '4 3' });
      K.poly(pts, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      K.text(x0 + 6, base + 40, 'Dạng võng (phóng đại)', { fill: C.muted, 'font-size': 18 });
      out('Mg', MK.f(c.Mg0, 0)); out('Mp', MK.f(c.Mp0, 0)); out('Mn', MK.f(c.Mn, 0));
      out('st', MK.f(c.sT, 2)); out('sb', MK.f(c.sB, 2)); out('dg', MK.f(c.dg * 1000, 1)); out('dp', MK.f(c.dp * 1000, 1)); out('cam', MK.f(c.cam * 1000, 1));
      st.c = { Mg: c.Mg0, Mp: c.Mp0, Mn: c.Mn, sT: c.sT, sB: c.sB, dg: c.dg, dfem: c.dfem, dp: c.dp, cam: c.cam };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
