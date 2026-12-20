/* ch01_cot_dat.js — Cột đất ba lớp: ứng suất tổng, áp lực nước, ứng suất hữu hiệu (PK.stress) */
(function () {
  'use strict';
  GeoWidget.register('ch01_cot_dat', function (ui, el) {
    var st = { gwl: 2, q: 0, z: 10, L: [{ h: 4, gu: 17, gs: 19 }, { h: 6, gu: 16, gs: 16.5 }, { h: 10, gu: 19, gs: 20 }] };
    st.L.forEach(function (l, i) { var g = ui.group('Lớp ' + (i + 1)); [['h', 'Bề dày (m)', 0.5, 30, 0.5], ['gu', 'γunsat (kN/m³)', 8, 26, 0.1], ['gs', 'γsat (kN/m³)', 10, 26, 0.1]].forEach(function (a) { ui.number({ label: a[1], value: l[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { l[a[0]] = v; draw(); } }, g); }); });
    var g = ui.group('Nước, tải, điểm xem');
    [['gwl', 'Độ sâu mực nước (m)', 0, 60, 0.5], ['q', 'Tải mặt q (kN/m²)', 0, 200, 5], ['z', 'Độ sâu xem (m)', 0, 90, 0.5]].forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['z', 'Tại độ sâu'], ['sv', 'Ứng suất tổng σv'], ['u', 'Áp lực nước u'], ['se', 'Hữu hiệu σ′v']]);
    var K = MK.svg(ui, 600, 430, draw);
    function draw() {
      var C = K.C(); K.clear(); var H = st.L.reduce(function (s, l) { return s + l.h; }, 0), y0 = 50, s = 350 / H, x0 = 200, w = 370, z = Math.min(st.z, H), m = PK.stress(st.L, st.gwl, H, st.q).sv, top = 0;
      PK.layers(K, { x: 20, w: 130, y0: y0, s: s, layers: st.L, zmax: H });
      st.L.forEach(function (l, i) { K.text(85, y0 + (top + l.h * (i ? 0.5 : 0.78)) * s + 7, 'Lớp ' + (i + 1), { 'text-anchor': 'middle', 'font-size': 20 }); top += l.h; });
      if (st.gwl <= H) PK.water(K, 10, 160, y0 + st.gwl * s);
      var A = [[], [], []], i; for (i = 0; i <= 200; i++) { var zz = H * i / 200, r = PK.stress(st.L, st.gwl, zz, st.q); [r.sv, r.u, r.sve].forEach(function (v, k) { A[k].push([x0 + w * v / m, y0 + zz * s]); }); }
      K.line(x0, y0, x0 + w, y0); K.line(x0, y0, x0, y0 + H * s); K.text(x0 + w, y0 - 10, MK.f(m, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0, y0 - 10, '0', { 'font-size': 18, fill: C.muted });
      [C.red, C.blue, C.green].forEach(function (c, k) { K.poly(A[k], { open: true, fill: 'none', stroke: c, 'stroke-width': 3 }); });
      K.line(10, y0 + z * s, x0 + w, y0 + z * s, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      [['σv tổng', C.red], ['u nước', C.blue], ['σ′v hữu hiệu', C.green]].forEach(function (t, k) { K.text([x0, x0 + 110, x0 + 215][k], 424, t[0], { fill: t[1], 'font-size': 20 }); });
      var r2 = PK.stress(st.L, st.gwl, z, st.q); out('z', MK.f(z, 1) + ' m' + (st.z > H ? ' (đáy cột)' : '')); out('sv', MK.f(r2.sv, 1) + ' kN/m²'); out('u', MK.f(r2.u, 1) + ' kN/m²'); out('se', MK.f(r2.sve, 1) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
