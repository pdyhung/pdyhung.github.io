/* ch12_mat_cat.js — Mặt cắt Đồ án 1: nhập độ sâu đào, chiều dài tường, mực nước → ngàm, lớp đất ở đáy hố và chân tường, σ′v tại đáy hố */
(function () {
  'use strict';
  GeoWidget.register('ch12_mat_cat', function (ui, el) {
    var D = window.DA1W, st = { H: D.H, L: D.L, gwl: D.gwl }, u = {}, g = ui.group('Mặt cắt hố đào');
    [['H', 'Độ sâu đào H (m)', 1, 20, 0.5], ['L', 'Chiều dài tường L (m)', 5, 45, 0.5], ['gwl', 'Mực nước ngoài hố (m)', 0, 20, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['d', 'Chiều sâu ngàm d = L − H'], ['r', 'Tỉ số d / H'], ['ld', 'Lớp ở đáy hố'], ['lc', 'Lớp ở chân tường'], ['dh', 'Chênh cột nước hai phía'], ['se', 'σ′v ngoài hố tại đáy hố'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.H = D.num(st.H, 1, 20, D.H); u.L = D.num(st.L, u.H + 1, 45, D.L); u.gwl = D.num(st.gwl, 0, u.H, D.gwl);
      var zmax = Math.max(34, u.L + 3), s = 400 / zmax, y0 = 50, x0 = 330, i;
      D.section(K, { x0: x0, y0: y0, s: s, xL: 10, xR: 590, zmax: zmax, H: u.H, L: u.L, gwl: u.gwl, t: D.t, struts: [], q: false, names: true });
      K.text(x0 + 120, y0 + 24, 'hố đào', { 'text-anchor': 'middle', 'font-size': 20, fill: C.muted });
      K.arrow(572, y0, 572, y0 + u.H * s, C.red, 3); K.arrow(572, y0 + u.H * s, 572, y0, C.red, 3);
      K.text(566, y0 + u.H * s / 2 + 6, 'H = ' + MK.f(u.H, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      K.arrow(x0 + 30, y0 + u.H * s + 2, x0 + 30, y0 + u.L * s - 2, C.green, 3); K.arrow(x0 + 30, y0 + u.L * s - 2, x0 + 30, y0 + u.H * s + 2, C.green, 3);
      K.text(x0 + 42, y0 + (u.H + u.L) * s / 2 + 6, 'd = ' + MK.f(u.L - u.H, 1), { 'font-size': 18, fill: C.green });
      K.text(x0 + 14, y0 + u.L * s + 22, 'chân tường −' + MK.f(u.L, 1), { 'font-size': 18, fill: C.muted });
      var d = u.L - u.H, p = PK.stress(D.layers, u.gwl, u.H, 0);
      out('d', MK.f(d, 1) + ' m'); out('r', MK.f(d / u.H, 2)); out('ld', D.short[D.layerAt(u.H)]); out('lc', D.short[D.layerAt(u.L)]);
      out('dh', MK.f(u.H - u.gwl, 1) + ' m'); out('se', MK.f(p.sve, 1) + ' kN/m²');
      out('used', 'H = ' + MK.f(u.H, 1) + ', L = ' + MK.f(u.L, 1) + ', mực nước −' + MK.f(u.gwl, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
