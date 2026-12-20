/* ch04_thanh_chong.js — Độ cứng thanh chống thép hình: EA một thanh, Ls, nhịp B, Leq = B/2, k = EA/(Ls·Leq) */
(function () {
  'use strict';
  GeoWidget.register('ch04_thanh_chong', function (ui, el) {
    var AT = { H300: 118.4, H350: 171.9, H400: 218.7 };
    var st = { thep: 'H400', A: 218.7, Ls: 5, B: 32, u: 5, E: 210000 };
    var g = ui.group('Thanh chống'), boxA;
    ui.select({ label: 'Tiết diện thép hình', value: st.thep, options: [['H300', 'H300×300×10×15'], ['H350', 'H350×350×12×19'], ['H400', 'H400×400×13×21'], ['tu', 'Tự nhập diện tích A']], onChange: function (v) { st.thep = v; if (AT[v]) { st.A = AT[v]; An.value = st.A; } boxA.style.display = v === 'tu' ? '' : 'none'; draw(); } });
    function num(key, label, min, max, step) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    var An = num('A', 'Diện tích A (cm²)', 20, 600, 0.1); boxA = An.parentNode; boxA.style.display = 'none';
    num('E', 'E thép (MPa)', 150000, 230000, 1000); num('Ls', 'Bước thanh chống Ls (m)', 1, 15, 0.5); num('B', 'Bề rộng hố = nhịp thanh B (m)', 4, 80, 0.5); num('u', 'Mỗi tường dịch thêm u (mm)', 0, 50, 1);
    var out = ui.readout([['EA', 'EA một thanh'], ['Leq', 'Leq = B/2'], ['k', 'k = EA/(Ls·Leq)'], ['N', 'Lực N tại u (mỗi mét tường)'], ['P', 'Lực một thanh P = N·Ls'], ['sg', 'Ứng suất P/A']]);
    var K = MK.svg(ui, 600, 380, draw);
    function calc() { var EA = st.E * 1000 * st.A * 1e-4, Leq = st.B / 2, k = EA / (st.Ls * Leq), N = k * st.u / 1000, P = N * st.Ls; return { EA: EA, Leq: Leq, k: k, N: N, P: P, sg: P / (st.A * 1e-4) / 1000 }; }
    function draw() {
      var C = K.C(), c = calc(), i, xl = 60, xr = 540, xm = 300;
      K.clear();
      K.text(300, 24, 'Mặt bằng hố đào: hai tường, các thanh chống cách nhau Ls', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted });
      K.poly([[xl - 18, 40], [xl, 40], [xl, 190], [xl - 18, 190]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.poly([[xr, 40], [xr + 18, 40], [xr + 18, 190], [xr, 190]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      var ys = [65, 115, 165];
      ys.forEach(function (y) { K.line(xl, y, xr, y, { stroke: C.steel, 'stroke-width': 6 }); });
      K.line(xl - 30, 65, xl - 30, 115, { stroke: C.blue }); K.text(xl + 8, 95, 'Ls = ' + MK.f(st.Ls, 1) + ' m', { 'font-size': 18, fill: C.blue });
      K.line(xm, 40, xm, 190, { stroke: C.red, 'stroke-dasharray': '6 5' }); K.text(xm + 8, 56, 'trục đối xứng', { 'font-size': 18, fill: C.red });
      K.dim(xl, xm, 212, 'Leq = B/2 = ' + MK.f(c.Leq, 1) + ' m', C.green); K.dim(xl, xr, 242, 'B = ' + MK.f(st.B, 1) + ' m', C.muted);
      /* đồ thị N theo u */
      var x0 = 90, y0 = 355, w = 460, h = 85, umax = Math.max(50, st.u * 1.2) , Nm = c.k * umax / 1000, i2;
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 - h, { 'stroke-width': 2 });
      K.line(x0, y0, x0 + w, y0 - h, { stroke: C.blue, 'stroke-width': 3 });
      var px = x0 + w * st.u / umax, py = y0 - h * st.u / umax;
      K.circle(px, py, 6, { fill: C.orange }); K.line(px, y0, px, py, { stroke: C.orange, 'stroke-dasharray': '4 4' });
      K.text(x0 + w, y0 + 20, 'u (mm): 0 → ' + MK.f(umax, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.text(x0 + 8, y0 - h - 6, 'N = k·u, tới ' + MK.f(Nm, 0) + ' kN/m', { 'font-size': 18, fill: C.muted });
      out('EA', MK.f(c.EA, 0) + ' kN'); out('Leq', MK.f(c.Leq, 2) + ' m'); out('k', MK.f(c.k, 0) + ' kN/m/m'); out('N', MK.f(c.N, 1) + ' kN/m'); out('P', MK.f(c.P, 0) + ' kN'); out('sg', MK.f(c.sg, 1) + ' MPa');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
