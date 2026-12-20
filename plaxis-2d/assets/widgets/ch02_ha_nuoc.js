/* ch02_ha_nuoc.js — Hạ mực nước ngầm làm tăng ứng suất hữu hiệu (PK.stress) và gây lún lớp sét. Địa tầng: ba lớp đầu của DA1 (+ cát lẫn sét) */
(function () {
  'use strict';
  GeoWidget.register('ch02_ha_nuoc', function (ui, el) {
    var L = [{ h: 1.5, gu: 17, gs: 19 }, { h: 4.5, gu: 16, gs: 16.5 }, { h: 8, gu: 18.5, gs: 19.5 }, { h: 18, gu: 19, gs: 20 }];
    var st = { g0: 3, g1: 9, z: 12, Eo: 9630 }, ZM = 16;
    var g = ui.group('Mực nước, điểm xem, độ cứng sét');
    [['g0', 'Mực nước cũ, độ sâu (m)', 0, 15, 0.5], ['g1', 'Mực nước mới, độ sâu (m)', 0, 15, 0.5], ['z', 'Điểm xem, độ sâu z (m)', 0.5, 16, 0.5], ['Eo', 'E_oed của lớp sét (kN/m²)', 500, 100000, 500]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['gw', 'Mực nước dùng (cũ → mới)'], ['a', 'σ′v tại z, mực nước cũ'], ['b', 'σ′v tại z, mực nước mới'], ['d', 'Tăng Δσ′v tại z'], ['s', 'Lún lớp sét −1,5…−6 m']]);
    var K = MK.svg(ui, 600, 420, draw);
    function se(gw, z) { return PK.stress(L, gw, z, 0).sve; }
    function draw() {
      var C = K.C(); K.clear(); var y0 = 40, s = 340 / ZM, x0 = 200, w = 360, xm = 300, i;
      PK.layers(K, { x: 20, w: 110, y0: y0, s: s, layers: L, zmax: ZM });
      K.text(75, y0 + 0.75 * s * 1.5 / 1.5 - 4, 'Lấp', { 'text-anchor': 'middle', 'font-size': 18 });
      K.text(75, y0 + 3.75 * s + 6, 'Sét', { 'text-anchor': 'middle', 'font-size': 20 });
      K.text(75, y0 + 10 * s, 'Cát', { 'text-anchor': 'middle', 'font-size': 20 });
      PK.water(K, 10, 140, y0 + st.g0 * s);
      K.line(10, y0 + st.g1 * s, 140, y0 + st.g1 * s, { stroke: C.orange, 'stroke-width': 2, 'stroke-dasharray': '8 5' });
      K.line(x0, y0, x0 + w, y0); K.line(x0, y0, x0, y0 + ZM * s);
      K.text(x0 + w, y0 - 10, MK.f(xm, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0, y0 - 10, '0', { 'font-size': 18, fill: C.muted });
      var A = [], Bn = [];
      for (i = 0; i <= 160; i++) { var zz = ZM * i / 160; A.push([x0 + w * se(st.g0, zz) / xm, y0 + zz * s]); Bn.push([x0 + w * se(st.g1, zz) / xm, y0 + zz * s]); }
      K.poly(A.concat(Bn.slice().reverse()), { fill: C.fillGreen, stroke: 'none' });
      K.poly(A, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.poly(Bn, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      var yz = y0 + st.z * s; K.line(10, yz, x0 + w, yz, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      var a = se(st.g0, st.z), b = se(st.g1, st.z);
      K.circle(x0 + w * a / xm, yz, 6, { fill: C.blue }); K.circle(x0 + w * b / xm, yz, 6, { fill: C.orange });
      K.text(x0 + w, y0 + ZM * s + 34, 'σ′v: nước cũ', { fill: C.blue, 'font-size': 20, 'text-anchor': 'end' });
      K.text(x0 + w, y0 + ZM * s + 12, 'σ′v: nước mới', { fill: C.orange, 'font-size': 20, 'text-anchor': 'end' });
      K.text(150, y0 + st.g0 * s - 6, 'cũ', { fill: C.blue, 'font-size': 18 });
      K.text(150, y0 + st.g1 * s + (Math.abs(st.g1 - st.g0) * s < 22 ? 20 : -6), 'mới', { fill: C.orange, 'font-size': 18 });
      var sum = 0, n = 180, dz = 4.5 / n; for (i = 0; i < n; i++) { var zm = 1.5 + (i + 0.5) * dz; sum += (se(st.g1, zm) - se(st.g0, zm)) * dz / st.Eo; }
      out('gw', MK.f(st.g0, 1) + ' → ' + MK.f(st.g1, 1) + ' m'); out('a', MK.f(a, 1) + ' kN/m²'); out('b', MK.f(b, 1) + ' kN/m²'); out('d', MK.f(b - a, 1) + ' kN/m²'); out('s', MK.f(sum * 1000, 1) + ' mm');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
