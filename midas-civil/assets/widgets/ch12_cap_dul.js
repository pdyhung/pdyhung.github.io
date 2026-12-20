/* ch12_cap_dul.js — Cáp DƯL đúc hẫng: lực kích, tổn hao ma sát, tụt neo, chiều dài ảnh hưởng của tụt neo */
(function () {
  'use strict';
  GeoWidget.register('ch12_cap_dul', function (ui, el) {
    var st = { n: 19, fpu: 1860, kj: 0.75, mu: 0.2, kw: 0.001, L: 30, ang: 20, dset: 6, Ep: 195000 };
    var g = ui.group('Bó cáp');
    [['n', 'Số tao 12,7 mm', 1, 40, 1], ['fpu', 'Cường độ fpu (MPa)', 1000, 2000, 10], ['kj', 'Hệ số kích fj/fpu', 0.5, 0.85, 0.01], ['L', 'Chiều dài bó từ đầu kích L (m)', 3, 120, 1], ['ang', 'Tổng góc lệch α (độ)', 0, 90, 1], ['mu', 'Ma sát cong μ', 0, 0.4, 0.01], ['kw', 'Ma sát lắc k (1/m)', 0, 0.005, 0.0005], ['dset', 'Tụt neo Δ (mm)', 0, 12, 1], ['Ep', 'Mô đun Ep (MPa)', 150000, 210000, 1000]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(1, Math.round(v)) : v; draw(); } }, g);
    });
    var out = ui.readout([['A', 'Diện tích bó Aps'], ['Pj', 'Lực kích Pj'], ['Pf', 'Lực đầu xa (ma sát)'], ['loss', 'Hao ma sát'], ['xs', 'Dài ảnh hưởng tụt neo'], ['P0', 'Lực đầu kích sau tụt neo'], ['Pm', 'Lực đầu xa sau tụt neo']]);
    var K = MK.svg(ui, 600, 330, draw);
    function calc() { return MK.cb.dul(st); }
    function draw() {
      var C = K.C(); K.clear(); var r = calc(), i, X0 = 70, X1 = 570, Y0 = 40, Y1 = 270;
      var smin = Math.min(r.sa0, r.sam, r.sF) * 0.9, smax = r.s0 * 1.02;
      function X(x) { return X0 + (X1 - X0) * x / st.L; } function Y(s) { return Y1 - (Y1 - Y0) * (s - smin) / (smax - smin); }
      K.line(X0, Y1, X1, Y1, { stroke: C.muted }); K.line(X0, Y0, X0, Y1, { stroke: C.muted });
      var a = [], b = []; for (i = 0; i <= 60; i++) { var x = st.L * i / 60; a.push([X(x), Y(r.sig(x))]); b.push([X(x), Y(r.after(x))]); }
      K.poly(a, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 2.5 });
      K.poly(b, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 2.5, 'stroke-dasharray': '7 4' });
      if (r.xs > 0 && r.xs <= st.L) K.dim(X0, X(r.xs), Y1 + 30, 'x = ' + MK.f(r.xs, 1) + ' m', C.red);
      K.text(X0 + 8, Y0 + 20, 'ứng suất σpe (MPa)', { fill: C.muted, 'font-size': 18 });
      K.text(X1, Y1 - 10, 'x (m) →', { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 });
      K.text(X1 - 10, Y(r.sF) - 10, 'sau ma sát', { 'text-anchor': 'end', fill: C.blue, 'font-size': 18 });
      K.text(X0 + 10, Y(r.sa0) + 26, 'sau tụt neo', { fill: C.red, 'font-size': 18 });
      out('A', MK.f(r.A, 0) + ' mm²'); out('Pj', MK.f(r.s0 * r.A / 1000, 0) + ' kN'); out('Pf', MK.f(r.sF * r.A / 1000, 0) + ' kN');
      out('loss', MK.f((1 - r.sF / r.s0) * 100, 1) + ' %'); out('xs', r.xs > 0 ? MK.f(r.xs, 1) + ' m' : '0'); out('P0', MK.f(r.sa0 * r.A / 1000, 0) + ' kN'); out('Pm', MK.f(r.sam * r.A / 1000, 0) + ' kN');
      st.r = { Pj: r.s0 * r.A / 1000, Pf: r.sF * r.A / 1000, xs: r.xs, P0: r.sa0 * r.A / 1000 };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
