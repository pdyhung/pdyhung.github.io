/* ch09_k0_da1.js — K0 procedure trên địa tầng đồ án 1: σ'h = K0·σ'v, K0 = (1 − sinφ)·OCR^sinφ; so với giới hạn chủ động Rankine (PK.stress, PK.pa, PK.pp) */
(function () {
  'use strict';
  GeoWidget.register('ch09_k0_da1', function (ui, el) {
    var LY = [{ h: 1.5, gu: 17, gs: 19, c: 1, phi: 24 }, { h: 4.5, gu: 16, gs: 16.5, c: 8, phi: 20, clay: 1 }, { h: 8, gu: 18.5, gs: 19.5, c: 1, phi: 30 }, { h: 18, gu: 19, gs: 20, c: 3, phi: 31 }, { h: 18, gu: 20, gs: 20.5, c: 30, phi: 24 }], H = 30;
    var st = { g: 3, q: 0, ocr: 1, z: 10 }, D = Math.PI / 180;
    var g1 = ui.group('Điều kiện');
    [['g', 'Mực nước, độ sâu (m)', 0, 30, 0.5], ['q', 'Tải mặt q (kN/m²)', 0, 100, 5], ['ocr', 'OCR của lớp sét 2', 1, 5, 0.1], ['z', 'Độ sâu xem z (m)', 0, 30, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g1); });
    var out = ui.readout([['z', 'Lớp tại điểm xem'], ['k0', 'K0 của lớp'], ['sve', "σ′v"], ['sh', "σ′h = K0·σ′v"], ['u', 'u'], ['sht', 'σh tổng = σ′h + u'], ['ka', "σ′h chủ động (Rankine)"], ['ck', 'So với trạng thái giới hạn']]);
    function k0(l) { var s = Math.sin(l.phi * D); return (1 - s) * (l.clay ? Math.pow(st.ocr, s) : 1); }
    var K = MK.svg(ui, 600, 430, draw);
    function draw() {
      var C = K.C(); K.clear(); var y0 = 40, s = 350 / H, xc = 44, wc = 90, x0 = 190, w = 380, i, top = 0, vmax = PK.stress(LY, st.g, H, st.q).sv + 1, z = Math.min(st.z, H);
      PK.layers(K, { x: xc, w: wc, y0: y0, s: s, layers: LY, zmax: H });
      LY.forEach(function (l, k) { var hh = Math.min(l.h, H - top); if (hh > 0) K.text(xc + wc / 2, y0 + (top + hh / 2) * s + 6, String(k + 1), { 'text-anchor': 'middle', 'font-size': 16 }); top += l.h; });
      [0, 10, 20, 30].forEach(function (d) { K.text(xc - 6, y0 + d * s + 6, MK.f(d, 0), { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); });
      if (st.g <= H) PK.water(K, xc - 4, xc + wc + 4, y0 + st.g * s);
      K.line(x0, y0, x0 + w, y0); K.line(x0, y0, x0, y0 + H * s); K.text(x0 + w, y0 - 10, MK.f(vmax - 1, 0) + ' kN/m²', { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); K.text(x0, y0 - 10, '0', { 'font-size': 16, fill: C.muted });
      var A = [[], [], [], []]; for (i = 0; i <= 150; i++) { var zz = Math.min(H - 1e-6, Math.max(1e-6, H * i / 150)), r = PK.stress(LY, st.g, zz, st.q), l = LY[r.layer], yy = y0 + zz * s;
        A[0].push([x0 + w * r.sve / vmax, yy]); A[1].push([x0 + w * k0(l) * r.sve / vmax, yy]); A[2].push([x0 + w * r.u / vmax, yy]); A[3].push([x0 + w * PK.pa(r.sve, l.c, l.phi) / vmax, yy]); }
      K.poly(A[3], { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
      [[2, C.blue], [0, C.green], [1, C.orange]].forEach(function (p) { K.poly(A[p[0]], { open: true, fill: 'none', stroke: p[1], 'stroke-width': 3 }); });
      K.line(xc, y0 + z * s, x0 + w, y0 + z * s, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      [["σ′v", C.green, 190], ["σ′h = K0σ′v", C.orange, 250], ['u', C.blue, 395], ['σ′h chủ động', C.muted, 440]].forEach(function (t) { K.text(t[2], 420, t[0], { fill: t[1], 'font-size': 16 }); });
      var r2 = PK.stress(LY, st.g, z, st.q), l2 = LY[r2.layer], kk = k0(l2), sh = kk * r2.sve, pa = PK.pa(r2.sve, l2.c, l2.phi), pp = PK.pp(r2.sve, l2.c, l2.phi);
      out('z', 'Lớp ' + (r2.layer + 1) + ' (φ′ = ' + MK.f(l2.phi, 0) + '°)'); out('k0', MK.f(kk, 3)); out('sve', MK.f(r2.sve, 1) + ' kN/m²'); out('sh', MK.f(sh, 1) + ' kN/m²'); out('u', MK.f(r2.u, 1) + ' kN/m²'); out('sht', MK.f(sh + r2.u, 1) + ' kN/m²'); out('ka', MK.f(pa, 1) + ' kN/m²');
      out('ck', sh < pa ? 'Dưới giới hạn chủ động: vô lý' : (sh > pp ? 'Vượt giới hạn bị động: vô lý' : 'Nằm giữa chủ động và bị động'));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
