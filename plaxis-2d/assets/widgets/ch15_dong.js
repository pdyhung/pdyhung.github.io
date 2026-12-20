/* ch15_dong.js — Bài toán động (chỉ giới thiệu): sóng cắt, kích thước phần tử ≤ λ/8, cản Rayleigh (CH15.dong) */
(function () {
  'use strict';
  GeoWidget.register('ch15_dong', function (ui, el) {
    var st = { E: 60000, nu: 0.3, g: 18, fmax: 10, H: 12, xi: 5, f1: 2.3, f2: 10 }, g = ui.group('Đất và tải động');
    CH15.inputs(ui, st, g, [['E', 'Mô đun E (kN/m²)', 2000, 500000, 1000], ['nu', 'Hệ số Poisson ν', 0.1, 0.45, 0.05], ['g', 'Trọng lượng riêng γ (kN/m³)', 12, 24, 0.5], ['fmax', 'Tần số lớn nhất cần mô phỏng (Hz)', 0.5, 100, 0.5], ['H', 'Bề dày lớp đất H (m)', 2, 60, 1], ['xi', 'Tỉ số cản mục tiêu ξ (%)', 0.5, 20, 0.5], ['f1', 'Tần số neo thứ nhất f1 (Hz)', 0.2, 50, 0.1], ['f2', 'Tần số neo thứ hai f2 (Hz)', 0.5, 100, 0.5]], draw);
    var out = ui.readout([['Vs', 'Vận tốc sóng cắt Vs'], ['Vp', 'Vận tốc sóng nén Vp'], ['lam', 'Bước sóng λ = Vs / fmax'], ['dx', 'Phần tử lớn nhất λ/8'], ['fn', 'Tần số riêng lớp f = Vs/4H'], ['ab', 'Rayleigh α ; β'], ['x12', 'Cản tại f1 ; f2'], ['ck', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 450, draw);
    function draw() {
      var C = K.C(); K.clear(); var f1 = Math.min(st.f1, st.f2), f2 = Math.max(st.f1, st.f2), d = CH15.dong({ E: st.E, nu: st.nu, g: st.g, fmax: st.fmax, H: st.H, xi: st.xi / 100, f1: f1, f2: f2 }), i, x0 = 40, w = 520;
      K.text(x0, 28, 'Một bước sóng λ chia thành các phần tử cạnh λ/8', { 'font-size': 18 });
      var P = []; for (i = 0; i <= 100; i++) P.push([x0 + w * i / 100, 85 - 45 * Math.sin(2 * Math.PI * i / 100)]); K.line(x0, 85, x0 + w, 85, { stroke: C.border });
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      for (i = 0; i <= 8; i++) { var xx = x0 + w * i / 8; K.line(xx, 40, xx, 135, { stroke: C.muted, 'stroke-dasharray': '3 4' }); K.circle(xx, 85 - 45 * Math.sin(2 * Math.PI * i / 8), 5, { fill: C.orange }); }
      K.text(x0, 158, 'λ = ' + MK.f(d.lam, 2) + ' m', { 'font-size': 18, fill: C.blue }); K.text(x0 + w, 158, 'cạnh phần tử ≤ ' + MK.f(d.dx, 2) + ' m', { 'font-size': 18, fill: C.orange, 'text-anchor': 'end' });
      var y0 = 200, h = 200, fm = Math.max(1.6 * f2, 2 * d.fn), mx = Math.max(st.xi / 100 * 3, 0.02), Y = function (v) { return y0 + h - h * Math.min(v, mx) / mx; }, Xf = function (f) { return x0 + 40 + (w - 40) * f / fm; };
      K.text(x0, y0 - 14, 'Tỉ số cản ξ(f) = α/(4πf) + πβf (%)', { 'font-size': 18 }); K.line(x0 + 40, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0 + 40, y0, x0 + 40, y0 + h, { 'stroke-width': 2 });
      K.text(x0 + 34, y0 + 6, MK.f(100 * mx, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 + 34, y0 + h + 6, '0', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.line(x0 + 40, Y(st.xi / 100), x0 + w, Y(st.xi / 100), { stroke: C.green, 'stroke-dasharray': '6 5' }); K.text(Xf((f1 + f2) / 2), Y(st.xi / 100) - 8, 'mục tiêu ' + MK.f(st.xi, 1) + ' %', { fill: C.green, 'font-size': 18, 'text-anchor': 'middle' });
      var Q = []; for (i = 1; i <= 200; i++) { var f = fm * i / 200; Q.push([Xf(f), Y(d.xi(f))]); } K.poly(Q, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 });
      [[f1, 'f1'], [f2, 'f2'], [d.fn, 'f_riêng']].forEach(function (a, k) { var X = Xf(a[0]); K.line(X, y0, X, y0 + h, { stroke: k === 2 ? C.purple : C.orange, 'stroke-dasharray': '4 4' }); K.text(X + (k === 1 ? -6 : 6), y0 + h - 8 - (k === 2 ? 24 : 0), a[1] + ' = ' + MK.f(a[0], 1), { 'font-size': 18, fill: k === 2 ? C.purple : C.orange, 'text-anchor': k === 1 ? 'end' : 'start' }); });
      K.text(x0 + w, y0 + h + 30, 'f (Hz)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      out('Vs', MK.f(d.Vs, 1) + ' m/s'); out('Vp', MK.f(d.Vp, 1) + ' m/s'); out('lam', MK.f(d.lam, 2) + ' m'); out('dx', MK.f(d.dx, 2) + ' m'); out('fn', MK.f(d.fn, 2) + ' Hz');
      out('ab', MK.f(d.alpha, 4) + ' ; ' + MK.f(d.beta, 5)); out('x12', MK.f(100 * d.xi(f1), 2) + ' % ; ' + MK.f(100 * d.xi(f2), 2) + ' %'); out('ck', CH15.clampMsg(st) + (st.f1 > st.f2 ? '; đã đổi chỗ f1, f2' : ''));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
