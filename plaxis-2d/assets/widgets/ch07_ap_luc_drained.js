/* ch07_ap_luc_drained.js — Áp lực chủ động lên lưng tường, phân tích Drained: hữu hiệu (Rankine, PK.pa) cộng áp lực nước. Địa tầng lấy từ Đồ án 1 */
(function () {
  'use strict';
  GeoWidget.register('ch07_ap_luc_drained', function (ui, el) {
    var st = { gwl: 3, q: 20, z: 8, L: [{ n: 'Đất san lấp', h: 1.5, gu: 17, gs: 19, c: 1, phi: 24 }, { n: 'Sét dẻo mềm', h: 4.5, gu: 16, gs: 16.5, c: 8, phi: 20 }, { n: 'Cát mịn chặt vừa', h: 8, gu: 18.5, gs: 19.5, c: 1, phi: 30 }] }, ZM = 14;
    st.L.forEach(function (l, i) {
      var g = ui.group('Lớp ' + (i + 1) + ': ' + l.n);
      [['c', 'c′ (kN/m²)', 0, 100, 0.5], ['phi', 'φ′ (độ)', 5, 45, 1]].forEach(function (a) { ui.number({ label: a[1], value: l[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { l[a[0]] = v; draw(); } }, g); });
    });
    var g2 = ui.group('Nước, tải, điểm xem');
    [['gwl', 'Độ sâu mực nước (m)', 0, 14, 0.5], ['q', 'Tải mặt q (kN/m²)', 0, 100, 5], ['z', 'Độ sâu xem z (m)', 0.5, 14, 0.5]].forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g2); });
    var out = ui.readout([['sv', 'σ′v tại z'], ['pa', 'Áp lực hữu hiệu p′a'], ['u', 'Áp lực nước u'], ['pt', 'Tổng p′a + u'], ['Ee', 'Hợp lực hữu hiệu 0 → z'], ['Ew', 'Hợp lực nước 0 → z']]);
    var K = MK.svg(ui, 600, 440, draw);
    function prof(z) { var s = PK.stress(st.L, st.gwl, z, st.q), l = st.L[s.layer]; return { sve: s.sve, u: s.u, pa: PK.pa(s.sve, l.c, l.phi) }; }
    function calc() {
      var n = 280, dz = st.z / n, Ee = 0, Ew = 0, i, a, b;
      for (i = 0; i < n; i++) { a = prof(i * dz); b = prof((i + 1) * dz); Ee += (a.pa + b.pa) / 2 * dz; Ew += (a.u + b.u) / 2 * dz; }
      var p = prof(st.z); p.Ee = Ee; p.Ew = Ew; return p;
    }
    function draw() {
      var C = K.C(); K.clear(); var y0 = 50, s = 23, x0 = 190, w = 380, i, pm = 20, A = [], T = [], U = [];
      for (i = 0; i <= 140; i++) { var zz = ZM * i / 140, p = prof(zz); pm = Math.max(pm, p.pa + p.u); }
      pm = Math.ceil(pm / 20) * 20;
      PK.layers(K, { x: 20, w: 90, y0: y0, s: s, layers: st.L, zmax: ZM });
      st.L.reduce(function (top, l, k) { var bot = Math.min(ZM, top + l.h); if (k < 2 && bot < ZM) K.text(65, y0 + (top + bot) / 2 * s + 6, 'Lớp ' + (k + 1), { 'text-anchor': 'middle', 'font-size': 18 }); else if (k === 2) K.text(65, y0 + (top + ZM) / 2 * s + 6, 'Lớp 3', { 'text-anchor': 'middle', 'font-size': 18 }); return bot; }, 0);
      if (st.gwl <= ZM) PK.water(K, 10, 120, y0 + st.gwl * s);
      for (i = 0; i <= 140; i++) { var z = ZM * i / 140, q = prof(z), yy = y0 + z * s; A.push([x0 + w * q.pa / pm, yy]); T.push([x0 + w * (q.pa + q.u) / pm, yy]); }
      K.poly([[x0, y0]].concat(A).concat([[x0, y0 + ZM * s]]), { fill: C.fillGreen, stroke: 'none' });
      K.poly(A.concat(T.slice().reverse()), { fill: C.fillBlue, stroke: 'none' });
      K.line(x0, y0, x0 + w, y0, { stroke: C.muted }); K.line(x0, y0, x0, y0 + ZM * s, { 'stroke-width': 2 });
      K.text(x0 + w, y0 - 10, MK.f(pm, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0, y0 - 10, '0', { 'font-size': 18, fill: C.muted });
      K.poly(A, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 }); K.poly(T, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 3 });
      var zv = Math.min(st.z, ZM), yz = y0 + zv * s; K.line(10, yz, x0 + w, yz, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      var c = calc(); K.circle(x0 + w * (c.pa + c.u) / pm, yz, 6, { fill: C.red });
      K.text(x0 + 6, 424, 'p′a hữu hiệu', { fill: C.green, 'font-size': 18 }); K.text(x0 + 150, 424, '+ u nước', { fill: C.blue, 'font-size': 18 }); K.text(x0 + 260, 424, '= tổng', { fill: C.red, 'font-size': 18 });
      out('sv', MK.f(c.sve, 1) + ' kN/m²'); out('pa', MK.f(c.pa, 1) + ' kN/m²'); out('u', MK.f(c.u, 1) + ' kN/m²'); out('pt', MK.f(c.pa + c.u, 1) + ' kN/m²'); out('Ee', MK.f(c.Ee, 0) + ' kN/m'); out('Ew', MK.f(c.Ew, 0) + ' kN/m');
    }
    draw(); el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
