/* ch01_bang_tron.js — Cùng tải q, cùng nửa bề rộng: móng băng (plane strain) và móng tròn (axisymmetry), ứng suất dưới tâm */
(function () {
  'use strict';
  GeoWidget.register('ch01_bang_tron', function (ui, el) {
    var st = { q: 100, b: 2, z: 4 }, g = ui.group('Móng và độ sâu');
    [['q', 'Tải q (kN/m²)', 1, 1000, 5], ['b', 'Nửa bề rộng = bán kính b (m)', 0.5, 20, 0.5], ['z', 'Độ sâu xem z (m)', 0.1, 60, 0.5]].forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['s', 'Δσ băng'], ['c', 'Δσ tròn'], ['r', 'Tỉ số tròn/băng'], ['Ps', 'Tải băng trên 1 m'], ['Pc', 'Tải tròn cả móng'], ['Pr', 'Tải tròn trên 1 radian']]);
    function strip(z) { var a = Math.atan(st.b / z); return st.q / Math.PI * (2 * a + Math.sin(2 * a)); }
    function circ(z) { return st.q * (1 - Math.pow(1 + Math.pow(st.b / z, 2), -1.5)); }
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var zm = Math.max(6 * st.b, 1.25 * st.z), x0 = 70, y0 = 60, w = 480, h = 310, i, S = [], R = [];
      for (i = 0; i <= 80; i++) { var z = Math.max(1e-3, zm * i / 80); S.push([x0 + w * strip(z) / st.q, y0 + h * z / zm]); R.push([x0 + w * circ(z) / st.q, y0 + h * z / zm]); }
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      [0.25, 0.5, 0.75, 1].forEach(function (t) { K.line(x0 + w * t, y0, x0 + w * t, y0 + h, { stroke: C.border }); K.text(x0 + w * t, y0 - 10, MK.f(st.q * t, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); });
      K.text(x0, 24, 'Δσ dưới tâm móng (kN/m²)', { 'font-size': 18 });
      for (i = 0; i <= 3; i++) K.text(x0 - 8, y0 + h * i / 3 + 6, MK.f(zm * i / 3, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.poly(S, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(R, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      var yz = y0 + h * st.z / zm, a = strip(st.z), c = circ(st.z);
      K.line(x0, yz, x0 + w, yz, { stroke: C.muted, 'stroke-dasharray': '6 5' }); K.circle(x0 + w * a / st.q, yz, 6, { fill: C.blue }); K.circle(x0 + w * c / st.q, yz, 6, { fill: C.orange });
      K.text(x0 + w, y0 + h - 40, 'băng (plane strain)', { fill: C.blue, 'font-size': 20, 'text-anchor': 'end' }); K.text(x0 + w, y0 + h - 12, 'tròn (axisymmetry)', { fill: C.orange, 'font-size': 20, 'text-anchor': 'end' });
      out('s', MK.f(a, 1) + ' kN/m²'); out('c', MK.f(c, 1) + ' kN/m²'); out('r', MK.f(c / a, 2)); out('Ps', MK.f(2 * st.b * st.q, 0) + ' kN/m'); out('Pc', MK.f(Math.PI * st.b * st.b * st.q, 0) + ' kN'); out('Pr', MK.f(st.b * st.b * st.q / 2, 0) + ' kN/rad');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
