/* ch14_thong_so.js — Bùn sét: nhập su, c′, φ′, Rinter, độ sâu xem → su/σ′v, τf = c′ + σ′v·tanφ′, áp lực chủ động (A) c′φ′ + nước và (B) su φ = 0, ci và φi của mặt tiếp xúc */
(function () {
  'use strict';
  GeoWidget.register('ch14_thong_so', function (ui, el) {
    var D = window.DA3W, mud = D.layers[1], st = { su: mud.su, c: mud.c, phi: mud.phi, Ri: mud.Rinter, z: 4.5 }, u = {}, g = ui.group('Thông số lớp bùn');
    [['su', 'su (kN/m²)', 1, 80, 1], ['c', "c′ (kN/m²)", 0, 30, 0.5], ['phi', "φ′ (độ)", 5, 35, 1], ['Ri', 'Rinter', 0.1, 1, 0.05], ['z', 'Độ sâu xem z (m, trong bùn)', 1.5, 8, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['se', "σ′v tại z (chưa có q)"], ['tf', "τf = c′ + σ′v·tanφ′"], ['rt', "su / σ′v"], ['pa', 'pa (A): c′, φ′ + nước, có q'], ['pb', 'pa (B): su, φ = 0, có q'], ['ci', 'ci = Rinter·c′'], ['pi', 'φi (độ)'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 440, draw), D2R = Math.PI / 180;
    function pa(z, A) {
      var q = PK.stress(D.layers, D.gwl, z, D.q);
      return A ? PK.pa(q.sve, u.c, u.phi) + q.u : PK.pa(q.sv, u.su, 0);
    }
    function draw() {
      var C = K.C(); K.clear();
      u.su = D.num(st.su, 1, 80, mud.su); u.c = D.num(st.c, 0, 30, mud.c); u.phi = D.num(st.phi, 5, 35, mud.phi); u.Ri = D.num(st.Ri, 0.1, 1, mud.Rinter); u.z = D.num(st.z, 1.5, 8, 4.5);
      var x0 = 90, w = 470, y0 = 50, h = 300, z0 = 1, z1 = 8, i, mx = 20, zz;
      function Y(z) { return y0 + h * (z - z0) / (z1 - z0); }
      for (i = 0; i <= 28; i++) { zz = z0 + (z1 - z0) * i / 28; mx = Math.max(mx, pa(zz, true), pa(zz, false)); }
      mx = Math.ceil(mx / 20) * 20;
      function X(p) { return x0 + w * p / mx; }
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0 + w, y0);
      for (i = 0; i <= mx; i += mx / 4) { K.line(X(i), y0 - 4, X(i), y0); K.text(X(i), y0 - 10, MK.f(i, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      for (zz = 2; zz <= 8; zz += 2) { K.line(x0 - 4, Y(zz), x0, Y(zz)); K.text(x0 - 8, Y(zz) + 6, '−' + zz, { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); }
      [[true, C.blue], [false, C.orange]].forEach(function (a) {
        var P = []; for (i = 0; i <= 56; i++) { zz = z0 + (z1 - z0) * i / 56; P.push([X(pa(zz, a[0])), Y(zz)]); }
        K.poly(P, { open: true, fill: 'none', stroke: a[1], 'stroke-width': 3 });
      });
      K.line(x0, Y(u.z), x0 + w, Y(u.z), { stroke: C.muted, 'stroke-dasharray': '5 5' });
      K.circle(X(pa(u.z, true)), Y(u.z), 6, { fill: C.blue }); K.circle(X(pa(u.z, false)), Y(u.z), 6, { fill: C.orange });
      K.text(x0 + w, y0 + h + 28, 'áp lực chủ động toàn phần (kN/m²)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      K.text(x0 + 6, y0 + h + 56, '— (A) c′, φ′ cộng nước', { 'font-size': 18, fill: C.blue }); K.text(x0 + 270, y0 + h + 56, '— (B) su, φ = 0', { 'font-size': 18, fill: C.orange });
      var s0 = PK.stress(D.layers, D.gwl, u.z, 0), tf = u.c + s0.sve * Math.tan(u.phi * D2R), phi_i = Math.atan(u.Ri * Math.tan(u.phi * D2R)) / D2R;
      out('se', MK.f(s0.sve, 2) + ' kN/m²'); out('tf', MK.f(tf, 2) + ' kN/m²'); out('rt', MK.f(u.su / s0.sve, 2) + (u.su / s0.sve > 0.35 ? ' (cao)' : ''));
      out('pa', MK.f(pa(u.z, true), 2) + ' kN/m²'); out('pb', MK.f(pa(u.z, false), 2) + ' kN/m²'); out('ci', MK.f(u.Ri * u.c, 2) + ' kN/m²'); out('pi', MK.f(phi_i, 1) + '°');
      out('used', 'su = ' + MK.f(u.su, 0) + ', c′ = ' + MK.f(u.c, 1) + ', φ′ = ' + MK.f(u.phi, 0) + ', Rinter = ' + MK.f(u.Ri, 2) + ', z = ' + MK.f(u.z, 1));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
