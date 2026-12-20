/* ch15_mong_lun.js — Lún móng băng đàn hồi bằng PK.fe (plane strain, tam giác 6 nút) so với cộng lún từng lớp một chiều */
(function () {
  'use strict';
  GeoWidget.register('ch15_mong_lun', function (ui, el) {
    var st = { B: 2, q: 150, E: 10000, nu: 0.3, H: 20 }, g = ui.group('Móng băng trên lớp đàn hồi');
    CH15.inputs(ui, st, g, [['B', 'Bề rộng móng B (m)', 0.5, 8, 0.5], ['q', 'Áp lực q (kN/m²)', 10, 500, 10], ['E', 'Mô đun E (kN/m²)', 1000, 200000, 1000], ['nu', 'Hệ số Poisson ν', 0.1, 0.45, 0.05], ['H', 'Chiều dày lớp đến nền cứng H (m)', 2, 40, 1]], draw);
    var out = ui.readout([['fe', 'Lún tâm móng (phần tử hữu hạn)'], ['d1', 'Lún cộng từng lớp 1D'], ['rt', 'Tỉ số FE / 1D'], ['edge', 'Lún mép / lún tâm'], ['nd', 'Số bậc tự do, số phần tử'], ['ck', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 410, draw);
    function draw() {
      var C = K.C(), W = 15 * st.B, b = st.B / 2; K.clear();
      var f = PK.fe({ W: W, H: st.H, nx: 16, ny: 10, type: 6, E: st.E, nu: st.nu, q: st.q, bq: b, grade: 1.6 }), s1 = CH15.s1d(st.q, b, st.E, st.nu, st.H);
      var xm = Math.min(W, 6 * st.B), x0 = 60, w = 510, y0 = 70, h = 230, i, P = [], mx = Math.max(f.wmax, s1) * 1.15, wedge = 0;
      K.line(x0, y0, x0 + w, y0, { stroke: C.muted }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0, 24, 'Lún mặt đất w (mm), nửa mặt cắt đối xứng', { 'font-size': 18 });
      for (i = 0; i < f.xs.length; i++) { if (f.xs[i] > xm) break; P.push([x0 + w * f.xs[i] / xm, y0 + h * f.w[i] / mx]); }
      var j = P.length; if (j < f.xs.length) { var t = (xm - f.xs[j - 1]) / (f.xs[j] - f.xs[j - 1]); P.push([x0 + w, y0 + h * (f.w[j - 1] + t * (f.w[j] - f.w[j - 1])) / mx]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(x0, y0 + h * s1 / mx, x0 + w, y0 + h * s1 / mx, { stroke: C.orange, 'stroke-dasharray': '7 5', 'stroke-width': 2 });
      K.text(x0 + w, y0 + h * s1 / mx + (s1 > f.wmax ? 22 : -8), 'cộng lớp 1D: ' + MK.f(s1 * 1000, 1), { fill: C.orange, 'text-anchor': 'end', 'font-size': 18 });
      K.text(x0 + 8, y0 + h * f.wmax / mx + (s1 > f.wmax ? -8 : 24), 'FE: ' + MK.f(f.wmax * 1000, 1), { fill: C.blue, 'font-size': 18 });
      K.el('rect', { x: x0, y: y0 - 14, width: w * b / xm, height: 12, fill: C.concrete, stroke: C.text }); K.text(x0 + w * b / xm + 8, y0 - 4, 'nửa móng', { 'font-size': 18, fill: C.muted });
      [0, 0.5, 1].forEach(function (t2) { K.text(x0 + w * t2, y0 + h + 28, MK.f(xm * t2, 1) + ' m', { 'text-anchor': t2 === 0 ? 'start' : (t2 === 1 ? 'end' : 'middle'), 'font-size': 18, fill: C.muted }); });
      K.text(x0 - 6, y0 + 8, '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 6, y0 + h + 6, MK.f(mx * 1000, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.text(x0, y0 + h + 62, 'x tính từ trục móng; miền tính rộng ' + MK.f(W, 0) + ' m, sâu ' + MK.f(st.H, 0) + ' m, đáy ngàm', { 'font-size': 18, fill: C.muted });
      K.text(x0 + 6, y0 + h + 92, 'Nửa móng nằm trong 0 ≤ x ≤ ' + MK.f(b, 2) + ' m', { 'font-size': 18, fill: C.muted });
      out('fe', MK.f(f.wmax * 1000, 1) + ' mm'); out('d1', MK.f(s1 * 1000, 1) + ' mm'); out('rt', MK.f(f.wmax / s1, 2)); out('edge', MK.f(f.w[f.xs.reduce(function (a, x, k) { return Math.abs(x - b) < Math.abs(f.xs[a] - b) ? k : a; }, 0)] / f.wmax, 2));
      out('nd', f.ndof + ' ; ' + f.nel); out('ck', CH15.clampMsg(st));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
