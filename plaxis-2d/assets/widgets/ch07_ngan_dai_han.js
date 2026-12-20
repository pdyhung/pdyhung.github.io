/* ch07_ngan_dai_han.js — Áp lực chủ động tổng lên tường trong sét: ngắn hạn (Undrained, φ = 0: σv − 2su) và dài hạn (Drained: p′a + u). Địa tầng theo Đồ án 3 */
(function () {
  'use strict';
  GeoWidget.register('ch07_ngan_dai_han', function (ui, el) {
    var st = { gu: 15, gs: 15.5, gwl: 1, q: 10, su: 18, c: 7, phi: 18, z: 4 }, ZM = 8;
    var g = ui.group('Lớp bùn sét (dưới lớp san lấp dày 1 m)');
    [['gu', 'γunsat (kN/m³)', 10, 22, 0.1], ['gs', 'γsat (kN/m³)', 12, 24, 0.1], ['su', 'su (kN/m²)', 1, 200, 1], ['c', 'c′ (kN/m²)', 0, 100, 0.5], ['phi', 'φ′ (độ)', 5, 40, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var g2 = ui.group('Nước, tải, điểm xem');
    [['gwl', 'Độ sâu mực nước (m)', 0, 8, 0.5], ['q', 'Tải mặt q (kN/m²)', 0, 100, 5], ['z', 'Độ sâu xem z (m)', 0.5, 8, 0.5]].forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g2); });
    var out = ui.readout([['sv', 'σv tại z'], ['un', 'Ngắn hạn: σv − 2su'], ['dr', 'Dài hạn: p′a + u'], ['r', 'Dài hạn / ngắn hạn'], ['Eu', 'Hợp lực ngắn hạn 0 → z'], ['Ed', 'Hợp lực dài hạn 0 → z']]);
    var K = MK.svg(ui, 600, 420, draw);
    function layers() { return [{ h: 1, gu: 17.5, gs: 18.5 }, { h: 99, gu: st.gu, gs: st.gs }]; }
    function prof(z) { var s = PK.stress(layers(), st.gwl, z, st.q); return { sv: s.sv, u: s.u, un: Math.max(0, s.sv - 2 * st.su), dr: PK.pa(s.sve, st.c, st.phi) + s.u }; }
    function calc() {
      var n = 160, dz = st.z / n, Eu = 0, Ed = 0, i, a, b;
      for (i = 0; i < n; i++) { a = prof(i * dz); b = prof((i + 1) * dz); Eu += (a.un + b.un) / 2 * dz; Ed += (a.dr + b.dr) / 2 * dz; }
      var p = prof(st.z); p.Eu = Eu; p.Ed = Ed; return p;
    }
    function draw() {
      var C = K.C(); K.clear(); var y0 = 50, s = 40, x0 = 80, w = 480, pm = 20, i, U = [], D = [];
      for (i = 0; i <= 80; i++) { var p = prof(ZM * i / 80); pm = Math.max(pm, p.un, p.dr); }
      pm = Math.ceil(pm / 20) * 20;
      for (i = 0; i <= 80; i++) { var z = ZM * i / 80, q = prof(z); U.push([x0 + w * q.un / pm, y0 + z * s]); D.push([x0 + w * q.dr / pm, y0 + z * s]); }
      K.poly(U.concat(D.slice().reverse()), { fill: C.fillOrange, stroke: 'none' });
      K.line(x0, y0, x0 + w, y0, { stroke: C.muted }); K.line(x0, y0, x0, y0 + ZM * s, { 'stroke-width': 2 });
      K.text(x0 + w, y0 - 10, MK.f(pm, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0, y0 - 10, '0 (độ sâu z xuống dưới)', { 'font-size': 18, fill: C.muted });
      for (i = 0; i <= 8; i += 2) K.text(x0 - 8, y0 + i * s + 6, i + '', { 'text-anchor': 'end', 'font-size': 16, fill: C.muted });
      K.poly(U, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(D, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      var yz = y0 + st.z * s; K.line(x0, yz, x0 + w, yz, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      var c = calc(); K.circle(x0 + w * c.un / pm, yz, 6, { fill: C.blue }); K.circle(x0 + w * c.dr / pm, yz, 6, { fill: C.orange });
      K.line(76, 388, 102, 388, { stroke: C.blue, 'stroke-width': 4 }); K.text(110, 394, 'ngắn hạn, Undrained', { 'font-size': 18, fill: C.blue });
      K.line(318, 388, 344, 388, { stroke: C.orange, 'stroke-width': 4 }); K.text(352, 394, 'dài hạn, Drained', { 'font-size': 18, fill: C.orange });
      out('sv', MK.f(c.sv, 1) + ' kN/m²'); out('un', MK.f(c.un, 1) + ' kN/m²'); out('dr', MK.f(c.dr, 1) + ' kN/m²'); out('r', c.un > 0.05 ? MK.f(c.dr / c.un, 2) : '—'); out('Eu', MK.f(c.Eu, 0) + ' kN/m'); out('Ed', MK.f(c.Ed, 0) + ' kN/m');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
