/* ch14_mat_cat.js — Mặt cắt Đồ án 3: nhập H, L, mực nước → đoạn ngàm, lớp ở đáy hố và chân cừ, bùn còn lại dưới đáy hố, σ′v ngoài hố tại đáy hố */
(function () {
  'use strict';
  GeoWidget.register('ch14_mat_cat', function (ui, el) {
    var D = window.DA3W, st = { H: D.H, L: D.L, gwl: D.gwl }, u = {}, g = ui.group('Mặt cắt hố đào');
    [['H', 'Độ sâu đào H (m)', 1, 12, 0.5], ['L', 'Chiều dài cừ L (m)', 3, 20, 0.5], ['gwl', 'Mực nước ngoài hố (m)', 0, 12, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['d', 'Đoạn ngàm d = L − H'], ['r', 'Tỉ số d / H'], ['ld', 'Lớp ở đáy hố'], ['lc', 'Lớp ở chân cừ'], ['bun', 'Bùn còn lại dưới đáy hố'], ['se', 'σ′v ngoài hố tại đáy hố (có q)'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.H = D.num(st.H, 1, 12, D.H); u.L = D.num(st.L, u.H + 0.5, 20, D.L); u.gwl = D.num(st.gwl, 0, u.H, D.gwl);
      var zmax = Math.max(16, u.L + 2), s = 390 / zmax, y0 = 50, x0 = 330, i;
      D.section(K, { x0: x0, y0: y0, s: s, xL: 10, xR: 590, zmax: zmax, H: u.H, L: u.L, gwl: u.gwl, struts: u.H > D.struts[0].z ? [D.struts[0].z] : [], q: true, names: true });
      K.text(x0 + 130, y0 + 3.2 * s, 'hố đào', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted });
      K.arrow(560, y0, 560, y0 + u.H * s, C.red, 3); K.arrow(560, y0 + u.H * s, 560, y0, C.red, 3);
      K.text(552, y0 + u.H * s / 2 + 6, 'H = ' + MK.f(u.H, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      K.arrow(x0 + 40, y0 + u.H * s + 2, x0 + 40, y0 + u.L * s - 2, C.green, 3); K.arrow(x0 + 40, y0 + u.L * s - 2, x0 + 40, y0 + u.H * s + 2, C.green, 3);
      K.text(x0 + 52, y0 + (u.H + u.L) * s / 2 + 6, 'd = ' + MK.f(u.L - u.H, 1), { 'font-size': 18, fill: C.green });
      K.text(x0 + 14, y0 + u.L * s + 22, 'chân cừ −' + MK.f(u.L, 1), { 'font-size': 18, fill: C.muted });
      var p = PK.stress(D.layers, u.gwl, u.H, D.q), li = D.layerAt(u.H);
      out('d', MK.f(u.L - u.H, 1) + ' m'); out('r', MK.f((u.L - u.H) / u.H, 2)); out('ld', D.short[li]); out('lc', D.short[D.layerAt(u.L)]);
      out('bun', li === 1 ? MK.f(D.bot[1] - u.H, 1) + ' m' : 'đáy hố không ở trong bùn'); out('se', MK.f(p.sve, 2) + ' kN/m²');
      out('used', 'H = ' + MK.f(u.H, 1) + ', L = ' + MK.f(u.L, 1) + ', mực nước −' + MK.f(u.gwl, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
