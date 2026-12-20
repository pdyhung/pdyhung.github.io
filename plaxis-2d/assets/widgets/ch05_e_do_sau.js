/* ch05_e_do_sau.js — Độ cứng tăng theo chiều sâu trong một lớp: E(y) = E_ref + (y_ref − y)·E_inc (cao độ y âm) */
(function () {
  'use strict';
  GeoWidget.register('ch05_e_do_sau', function (ui, el) {
    var st = { Er: 21000, Ei: 1000, zr: 6, z1: 6, z2: 14, z: 10 }, g = ui.group('Lớp đất và độ cứng');
    [['z1', 'Đỉnh lớp (độ sâu, m)', 0, 60, 0.5], ['z2', 'Đáy lớp (độ sâu, m)', 0.5, 80, 0.5], ['Er', 'E_ref tại mốc (kN/m²)', 500, 300000, 500], ['Ei', 'E_inc (kN/m² mỗi m)', 0, 20000, 100], ['zr', 'Mốc y_ref (độ sâu, m)', 0, 60, 0.5], ['z', 'Độ sâu xem (m)', 0, 80, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['lop', 'Lớp đang dùng'], ['Ez', 'E tại độ sâu xem'], ['Et', 'E ở đỉnh lớp'], ['Ed', 'E ở đáy lớp'], ['Em', 'E tại giữa lớp'], ['r', 'E đáy / E đỉnh']]);
    function E(z) { return st.Er + Math.max(0, z - st.zr) * st.Ei; }
    var K = MK.svg(ui, 600, 340, draw);
    function draw() {
      var C = K.C(); K.clear(); var z1 = st.z1, z2 = Math.max(st.z2, z1 + 0.5), zm = z2 * 1.08, em = Math.ceil(Math.max(E(z2), E(z1), E(st.z)) * 1.1 / 4000) * 4000, x0 = 90, w = 480, y0 = 40, h = 255, X = function (e) { return x0 + w * e / em; }, Y = function (z) { return y0 + h * z / zm; }, i;
      K.poly([[x0, Y(z1)], [x0 + w, Y(z1)], [x0 + w, Y(z2)], [x0, Y(z2)]], { fill: C.fillOrange, stroke: 'none' });
      K.line(x0, y0, x0 + w, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0 + w, y0 - 12, 'E (kN/m²)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' }); K.text(x0 - 10, y0 - 12, 'z (m)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      for (i = 0; i <= 4; i++) { K.text(x0 - 10, Y(zm * i / 4) + 6, MK.f(zm * i / 4, 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'end' }); K.text(X(em * i / 4), y0 + h + 22, MK.f(em * i / 4, 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); }
      var P = [], za = z1, zb = z2; for (i = 0; i <= 40; i++) { var z = za + (zb - za) * i / 40; P.push([X(E(z)), Y(z)]); } K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      K.line(X(E(st.z)), Y(z1), X(E(st.z)), Y(z2), { stroke: C.muted, 'stroke-dasharray': '6 5' });
      if (st.z >= z1 && st.z <= z2) { K.line(x0, Y(st.z), x0 + w, Y(st.z), { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.circle(X(E(st.z)), Y(st.z), 6, { fill: C.orange }); }
      K.text(x0, 334, 'xanh: E tăng dần · đứt: E hằng số = giá trị tại độ sâu xem', { 'font-size': 16, fill: C.muted });
      out('lop', MK.f(z1, 1) + ' – ' + MK.f(z2, 1) + ' m' + (st.z2 < z1 + 0.5 ? ' (đáy bị nâng lên ≥ đỉnh + 0,5)' : '')); out('Ez', MK.f(E(st.z), 0) + ' kN/m²'); out('Et', MK.f(E(z1), 0) + ' kN/m²'); out('Ed', MK.f(E(z2), 0) + ' kN/m²'); out('Em', MK.f(E((z1 + z2) / 2), 0) + ' kN/m²'); out('r', MK.f(E(z2) / E(z1), 2));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
