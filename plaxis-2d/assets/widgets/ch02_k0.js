/* ch02_k0.js — K0 = (1 − sinφ′)·OCR^sinφ′ nằm giữa Ka và Kp (PK.K0/Ka/Kp) */
(function () {
  'use strict';
  GeoWidget.register('ch02_k0', function (ui, el) {
    var st = { phi: 30, ocr: 1, sv: 88, k0m: 0 }, D = Math.PI / 180;
    var g = ui.group('Đất và ứng suất');
    [['phi', 'Góc ma sát φ′ (độ)', 5, 45, 1], ['ocr', 'Hệ số quá cố kết OCR', 1, 20, 0.5], ['sv', 'Ứng suất hữu hiệu σ′v (kN/m²)', 1, 400, 1], ['k0m', 'K0 tự nhập (0 = dùng công thức)', 0, 3, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['nc', 'K0 cố kết thường (Jaky)'], ['oc', 'K0 theo OCR'], ['k', 'K0 đang dùng'], ['ka', 'Ka'], ['kp', 'Kp'], ['sh', 'σ′h = K0·σ′v'], ['ck', 'Kiểm tra']]);
    var K = MK.svg(ui, 600, 420, draw);
    function draw() {
      var C = K.C(); K.clear(); var x0 = 80, y0 = 40, w = 490, h = 320, xm = Math.max(300, st.sv * 1.3), ym = 1.1 * xm, sc = w / xm, sy = h / ym;
      var nc = PK.K0(st.phi), oc = nc * Math.pow(st.ocr, Math.sin(st.phi * D)), ka = PK.Ka(st.phi), kp = PK.Kp(st.phi), k0 = st.k0m > 0 ? st.k0m : oc;
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0 + w, y0 + h + 30, "σ′v (kN/m²), đến " + MK.f(xm, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 - 12, "σ′h (kN/m²), đến " + MK.f(ym, 0), { 'font-size': 18, fill: C.muted });
      function ln(k, col, wd, dash) { var xe = Math.min(xm, ym / k); K.line(x0, y0 + h, x0 + xe * sc, y0 + h - k * xe * sy, { stroke: col, 'stroke-width': wd, 'stroke-dasharray': dash }); return [x0 + xe * sc, y0 + h - k * xe * sy]; }
      var pa = ln(ka, C.red, 2.5, '8 5'), pp = ln(kp, C.blue, 2.5, '8 5'), p0 = ln(k0, C.green, 4);
      K.text(Math.min(x0 + w - 6, pa[0]), pa[1] + 24, 'Ka', { fill: C.red, 'font-size': 20, 'text-anchor': 'end' });
      K.text(pp[0] + (pp[0] > x0 + w - 60 ? -8 : 8), y0 + 26, 'Kp', { fill: C.blue, 'font-size': 20, 'text-anchor': pp[0] > x0 + w - 60 ? 'end' : 'start' });
      K.text(Math.min(x0 + w - 6, p0[0]), p0[1] - 10, 'K0', { fill: C.green, 'font-size': 20, 'text-anchor': 'end' });
      var px = x0 + st.sv * sc, py = y0 + h - k0 * st.sv * sy;
      K.line(px, py, px, y0 + h, { stroke: C.muted, 'stroke-dasharray': '5 5' }); K.line(x0, py, px, py, { stroke: C.muted, 'stroke-dasharray': '5 5' }); K.circle(px, py, 7, { fill: C.green });
      var ok = k0 >= ka && k0 <= kp;
      out('nc', MK.f(nc, 3)); out('oc', MK.f(oc, 3)); out('k', MK.f(k0, 3) + (st.k0m > 0 ? ' (tự nhập)' : '')); out('ka', MK.f(ka, 3)); out('kp', MK.f(kp, 3)); out('sh', MK.f(k0 * st.sv, 1) + ' kN/m²');
      out('ck', ok ? 'Ka ≤ K0 ≤ Kp: hợp lệ' : (k0 < ka ? 'K0 < Ka: đất đã phá hoại chủ động' : 'K0 > Kp: đất đã phá hoại bị động'));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
