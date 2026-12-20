/* ch09_mai_doc.js — Mặt đất dốc: K0 procedure cho ứng suất cắt bằng 0 trên mặt song song mái, nhưng nền thật phải có τ = γ·z·sinβ·cosβ → phải dùng Gravity loading */
(function () {
  'use strict';
  GeoWidget.register('ch09_mai_doc', function (ui, el) {
    var st = { b: 15, phi: 30, g: 19, z: 5 }, D = Math.PI / 180;
    var g1 = ui.group('Mái đất');
    [['b', 'Góc dốc mặt đất β (°)', 0, 60, 1], ['phi', "Góc ma sát φ′ (°)", 10, 45, 1], ['g', 'Trọng lượng riêng γ (kN/m³)', 14, 24, 0.5], ['z', 'Độ sâu thẳng đứng z (m)', 0.5, 30, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g1); });
    var out = ui.readout([['sn', 'Pháp tuyến σ′n trên mặt song song mái'], ['t', 'Cắt τ cần để cân bằng'], ['tf', 'Cắt lớn nhất σ′n·tanφ′'], ['m', 'Mức huy động τ / τf'], ['k0', 'K0 procedure cho τ'], ['kl', 'Kết luận']]);
    var K = MK.svg(ui, 600, 350, draw);
    function draw() {
      var C = K.C(); K.clear(); var b = st.b * D, sn = st.g * st.z * Math.pow(Math.cos(b), 2), t = st.g * st.z * Math.sin(b) * Math.cos(b), tf = sn * Math.tan(st.phi * D), m = tf > 0 ? t / tf : 0;
      var x0 = 50, y0 = 90, tb = Math.tan(b), Lh = Math.min(400, 150 / Math.max(tb, 0.01)), x1 = x0 + Lh, yb = y0 + Lh * tb, xr = 560, yg = 262;
      K.poly([[x0, y0], [x1, yb], [xr, yb], [xr, yg], [x0, yg]], { fill: C.soil, stroke: C.border });
      K.line(x0, y0, x1, yb, { 'stroke-width': 4 }); K.line(x1, yb, xr, yb, { 'stroke-width': 4 });
      var d = Math.min(110, 8 + st.z * 5), cx = x0 + Lh / 2, cy = y0 + tb * (cx - x0) + d, a = 70;
      K.line(x0 + 10, y0 + 10 * tb + d, x1 - 10, y0 + (Lh - 10) * tb + d, { stroke: C.muted, 'stroke-dasharray': '6 5', 'stroke-width': 2 });
      K.arrow(cx, cy, cx, cy + a, C.red, 3); K.text(cx + 8, cy + a + 6, 'γz', { 'font-size': 18, fill: C.red });
      K.arrow(cx, cy, cx + a * Math.sin(b) * Math.cos(b), cy + a * Math.sin(b) * Math.sin(b), C.orange, 3);
      K.arrow(cx, cy, cx - a * Math.sin(b) * Math.cos(b), cy + a * Math.cos(b) * Math.cos(b), C.blue, 3);
      K.text(x0 + 4, y0 - 14, 'β = ' + MK.f(st.b, 0) + '°', { 'font-size': 18 });
      K.text(xr - 8, yg - 8, 'đỏ: trọng lượng; xanh: σ′n; cam: τ', { 'text-anchor': 'end', 'font-size': 14, fill: C.muted });
      K.arrow(x0 + 20, 300, x0 + 20 + 500 * Math.min(1, m), 300, m > 1 ? C.red : C.green, 8); K.line(x0 + 520, 290, x0 + 520, 310, { 'stroke-width': 2 }); K.text(x0 + 520, 284, '100 %', { 'text-anchor': 'middle', 'font-size': 14, fill: C.muted });
      K.text(x0 + 20, 332, 'τ/τf: ' + MK.f(Math.min(m, 9.99) * 100, 0) + ' % (thanh dài bằng vạch 100 % thì đạt giới hạn trượt)', { 'font-size': 16, fill: C.muted });
      out('sn', MK.f(sn, 1) + ' kN/m²'); out('t', MK.f(t, 1) + ' kN/m²'); out('tf', MK.f(tf, 1) + ' kN/m²'); out('m', MK.f(m * 100, 0) + ' %'); out('k0', t > 0.05 ? 'cho τ = 0: không cân bằng' : 'τ = 0: phù hợp');
      out('kl', st.b === 0 ? 'Nền ngang: dùng K0 procedure' : (m >= 1 ? 'Mái đã tới phá hoại (β ≥ φ′)' : 'Phải dùng Gravity loading'));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
