/* ch04_tai_trong.js — Tải dải bên hố đào: Δσv dưới tải và Δσh lên tường theo lời giải đàn hồi (Boussinesq tích phân theo bề rộng) */
(function () {
  'use strict';
  GeoWidget.register('ch04_tai_trong', function (ui, el) {
    var st = { q: 20, a: 1, b: 6, z: 3, H: 13 }, g = ui.group('Tải dải trên mặt đất');
    [['q', 'Tải q (kN/m²)', 0, 300, 5], ['a', 'Khoảng cách từ tường a (m)', 0, 30, 0.5], ['b', 'Bề rộng dải b (m)', 0.5, 40, 0.5], ['z', 'Độ sâu xem z (m)', 0.1, 40, 0.5], ['H', 'Chiều dài đoạn tường xét H (m)', 1, 40, 1]].forEach(function (x) {
      ui.number({ label: x[1], value: st[x[0]], min: x[2], max: x[3], step: x[4], onChange: function (v) { st[x[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['Q', 'Hợp lực tải Q = q·b'], ['sv', 'Δσv tại (0; z) dưới tường'], ['sh', 'Δσh lên tường tại z'], ['sh2', 'Tường cứng (≈ 2·Δσh)'], ['Ph', 'Lực ngang trên H, tường mềm'], ['rt', 'Ph / Q']]);
    var K = MK.svg(ui, 600, 395, draw);
    function sv(z) { var x1 = st.a, x2 = st.a + st.b; return st.q / Math.PI * (Math.atan(x2 / z) - Math.atan(x1 / z) + x2 * z / (x2 * x2 + z * z) - x1 * z / (x1 * x1 + z * z)); }
    function sh(z) { var x1 = st.a, x2 = st.a + st.b; return st.q / Math.PI * (Math.atan(x2 / z) - Math.atan(x1 / z) - x2 * z / (x2 * x2 + z * z) + x1 * z / (x1 * x1 + z * z)); }
    function calc() { var n = 400, h = st.H / n, S = 0, i; for (i = 0; i < n; i++) S += sh((i + 0.5) * h) * h; return { Q: st.q * st.b, sv: sv(st.z), sh: sh(st.z), Ph: S }; }
    function draw() {
      var C = K.C(), c = calc(), zmax = Math.max(st.H, st.z) * 1.05, y0 = 84, hz = 250, sz = hz / zmax, xw = 40, i;
      K.clear();
      var xmax = st.a + st.b + 1, sx = Math.min(sz, 235 / xmax);
      K.poly([[xw, y0], [290, y0], [290, y0 + hz], [xw, y0 + hz]], { fill: C.soil, stroke: C.border });
      K.line(xw, y0 - 4, xw, y0 + hz, { stroke: C.text, 'stroke-width': 8 });
      var xa = xw + st.a * sx, xb = Math.min(xw + (st.a + st.b) * sx, 288);
      K.poly([[xa, y0 - 14], [xb, y0 - 14], [xb, y0], [xa, y0]], { fill: C.fillRed, stroke: C.red, 'stroke-width': 2 });
      for (i = 0; i < 4; i++) { var xx = xa + (xb - xa) * (i + 0.5) / 4; K.arrow(xx, y0 - 44, xx, y0 - 16, C.red, 2); }
      K.text((xa + xb) / 2, y0 - 50, 'q = ' + MK.f(st.q, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.red });
      var yz = y0 + st.z * sz; K.line(xw, yz, 290, yz, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      K.line(xw, y0 + st.H * sz, 120, y0 + st.H * sz, { stroke: C.green, 'stroke-width': 2 }); K.text(130, y0 + st.H * sz + 6, 'H', { 'font-size': 18, fill: C.green });
      /* đồ thị Δσh */
      var x0 = 350, w = 220, m = 1e-9, P = [], P2 = [];
      for (i = 0; i <= 60; i++) { var zz = Math.max(0.05, zmax * i / 60); m = Math.max(m, 2 * sh(zz)); }
      K.text(460, 30, 'Δσh lên tường theo độ sâu', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted });
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + hz, { 'stroke-width': 2 });
      for (i = 0; i <= 60; i++) { var z2 = Math.max(0.05, zmax * i / 60); P.push([x0 + w * sh(z2) / m, y0 + z2 * sz]); P2.push([x0 + w * 2 * sh(z2) / m, y0 + z2 * sz]); }
      K.poly(P2, { open: true, fill: 'none', stroke: C.purple, 'stroke-width': 2, 'stroke-dasharray': '6 4' }); K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(x0, yz, x0 + w, yz, { stroke: C.muted, 'stroke-dasharray': '5 5' }); K.circle(x0 + w * c.sh / m, yz, 6, { fill: C.orange });
      K.text(x0 + w, y0 - 6, 'tới ' + MK.f(m, 1) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.text(x0, y0 + hz + 24, 'xanh: tường mềm', { 'font-size': 18, fill: C.blue }); K.text(x0, y0 + hz + 46, 'tím nét đứt: tường cứng (×2)', { 'font-size': 18, fill: C.purple });
      out('Q', MK.f(c.Q, 1) + ' kN/m'); out('sv', MK.f(c.sv, 2) + ' kN/m²'); out('sh', MK.f(c.sh, 2) + ' kN/m²'); out('sh2', MK.f(2 * c.sh, 2) + ' kN/m²'); out('Ph', MK.f(c.Ph, 1) + ' kN/m'); out('rt', MK.f(c.Ph / c.Q, 3));
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
