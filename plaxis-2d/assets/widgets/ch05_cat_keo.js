/* ch05_cat_keo.js — Mặt phẳng Mohr với vùng kéo: đường bền MC kéo dài sang σ < 0 tới −c·cotφ, và giới hạn cắt kéo (tension cut-off) */
(function () {
  'use strict';
  GeoWidget.register('ch05_cat_keo', function (ui, el) {
    var st = { c: 8, phi: 20, st: 0, s3: -5, s1: 5 }, D = Math.PI / 180, g = ui.group('Đất và trạng thái ứng suất (nén dương)');
    [['c', 'c (kN/m²)', 0, 200, 1], ['phi', 'φ (độ)', 1, 50, 1], ['st', 'Cường độ kéo cho phép σ_t (kN/m²)', 0, 100, 1], ['s3', 'σ₃ hữu hiệu (kN/m²)', -100, 500, 1], ['s1', 'σ₁ hữu hiệu (kN/m²)', -100, 800, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['tmax', 'Kéo tối đa theo MC: c·cotφ'], ['tuse', 'σ_t đang dùng'], ['f', 'f = (σ₁−σ₃)/2 + (σ₁+σ₃)/2·sinφ − c·cosφ'], ['kq', 'Kết luận']]);
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(); K.clear(); var tn = Math.tan(st.phi * D), tmax = st.c / tn, tuse = Math.min(st.st, tmax), s1 = Math.max(st.s1, st.s3), s3 = Math.min(st.s1, st.s3);
      var smin = -Math.max(tmax, -s3, 5) * 1.15, smax = Math.max(s1 * 1.1, 20), x0 = 40, w = 540, sc = w / (smax - smin), by = 285, y0 = 40, h = by - y0, sg = function (s) { return x0 + (s - smin) * sc; }, ta = function (t) { return by - t * sc; }, i;
      K.line(x0, by, x0 + w, by, { 'stroke-width': 2 }); K.line(sg(0), by, sg(0), y0, { 'stroke-width': 2 }); K.text(x0 + w, by + 28, 'σ′ (kN/m²)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' }); K.text(sg(0) + 8, y0 - 4, 'τ', { 'font-size': 18, fill: C.muted });
      var tm = Math.min(h / sc, st.c + smax * tn), se = (tm - st.c) / tn; K.line(sg(-tmax), by, sg(se), ta(st.c + se * tn), { stroke: C.red, 'stroke-width': 3 });
      K.line(sg(-tuse), by, sg(-tuse), ta(tm), { stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '8 5' });
      K.text(sg(-tuse) - 6, ta(tm) + 18, 'cắt kéo σ_t', { fill: C.purple, 'font-size': 16, 'text-anchor': 'end' }); K.text(sg(se) - 6, ta(st.c + se * tn) - 8, 'đường bền MC', { fill: C.red, 'font-size': 16, 'text-anchor': 'end' });
      var arc = [], cm = (s1 + s3) / 2, rr = (s1 - s3) / 2; for (i = 0; i <= 60; i++) { var a = Math.PI * i / 60; arc.push([sg(cm + rr * Math.cos(a)), ta(rr * Math.sin(a))]); }
      var f = (s1 - s3) / 2 + (s1 + s3) / 2 * Math.sin(st.phi * D) - st.c * Math.cos(st.phi * D), badMC = f > 1e-9, badT = s3 < -tuse - 1e-9;
      K.poly(arc, { open: true, fill: badMC || badT ? C.fillRed : C.fillBlue, stroke: badMC || badT ? C.red : C.blue, 'stroke-width': 3 });
      K.text(sg(s3), by + 22, 'σ₃', { 'font-size': 16, fill: C.blue, 'text-anchor': 'middle' }); K.text(sg(s1), by + 22, 'σ₁', { 'font-size': 16, fill: C.blue, 'text-anchor': 'middle' });
      K.text(sg(-tmax), by + 22, '−c·cotφ', { 'font-size': 16, fill: C.red, 'text-anchor': 'middle' });
      out('tmax', MK.f(tmax, 2) + ' kN/m²'); out('tuse', MK.f(tuse, 2) + ' kN/m²' + (st.st > tmax ? ' (bị giới hạn ≤ c·cotφ)' : '')); out('f', MK.f(f, 2) + ' kN/m²');
      out('kq', badMC ? 'Chảy dẻo MC' : badT ? 'Cắt kéo' : 'Chấp nhận');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
