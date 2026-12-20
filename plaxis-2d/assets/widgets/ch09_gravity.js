/* ch09_gravity.js — Gravity loading cho K0 = ν/(1−ν) (đàn hồi, không nở hông) so với K0 procedure (Jaky) trên nền đồ án 1 (PK.K0, PK.stress) */
(function () {
  'use strict';
  GeoWidget.register('ch09_gravity', function (ui, el) {
    var LY = [{ h: 1.5, gu: 17, gs: 19 }, { h: 4.5, gu: 16, gs: 16.5 }, { h: 8, gu: 18.5, gs: 19.5 }, { h: 18, gu: 19, gs: 20 }, { h: 18, gu: 20, gs: 20.5 }];
    var st = { nu: 0.3, phi: 30, z: 10 };
    var g1 = ui.group('Thông số');
    [['nu', 'Hệ số Poisson ν', 0.1, 0.49, 0.01], ['phi', "Góc ma sát φ′ (°)", 10, 45, 1], ['z', 'Độ sâu xem z (m), mực nước −3 m', 0, 50, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g1); });
    var out = ui.readout([['kg', 'K0 của Gravity loading = ν/(1−ν)'], ['kj', 'K0 của K0 procedure = 1 − sinφ′'], ['nm', 'ν để hai cách khớp nhau'], ['sve', "σ′v tại z"], ['shg', "σ′h (Gravity loading)"], ['shj', "σ′h (K0 procedure)"], ['d', 'Gravity loading chênh']]);
    var K = MK.svg(ui, 600, 380, draw);
    function draw() {
      var C = K.C(); K.clear(); var x0 = 70, y0 = 30, w = 500, h = 290, kg = st.nu / (1 - st.nu), kj = PK.K0(st.phi), nm = kj / (1 + kj), i, P = [];
      function X(v) { return x0 + w * (v - 0.1) / 0.4; } function Y(k) { return y0 + h * (1 - k / 1.0); }
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      [0, 0.25, 0.5, 0.75, 1].forEach(function (k) { K.line(x0, Y(k), x0 + w, Y(k), { stroke: C.border }); K.text(x0 - 8, Y(k) + 6, MK.f(k, 2), { 'text-anchor': 'end', 'font-size': 16, fill: C.muted }); });
      [0.1, 0.2, 0.3, 0.4, 0.5].forEach(function (v) { K.text(X(v), y0 + h + 24, MK.f(v, 1), { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted }); });
      K.text(x0 + w / 2, y0 + h + 52, 'hệ số Poisson ν', { 'text-anchor': 'middle', 'font-size': 18 }); K.text(x0, 18, 'K0', { 'font-size': 18 });
      for (i = 0; i <= 80; i++) { var v = 0.1 + 0.39 * i / 80; P.push([X(v), Y(v / (1 - v))]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(x0, Y(kj), x0 + w, Y(kj), { stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '8 5' });
      K.text(x0 + w - 6, Y(kj) - 8, 'Jaky: 1 − sinφ′', { 'text-anchor': 'end', 'font-size': 16, fill: C.orange }); K.text(X(0.1) + 8, Y(0.1 / 0.9) - 10, 'ν/(1−ν)', { 'font-size': 16, fill: C.blue });
      if (nm >= 0.1 && nm <= 0.5) { K.line(X(nm), Y(kj), X(nm), y0 + h, { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.circle(X(nm), Y(kj), 6, { fill: C.green }); }
      K.circle(X(st.nu), Y(kg), 7, { fill: C.blue });
      var se = PK.stress(LY, 3, Math.min(st.z, 50), 0).sve;
      out('kg', MK.f(kg, 3)); out('kj', MK.f(kj, 3)); out('nm', MK.f(nm, 3)); out('sve', MK.f(se, 1) + ' kN/m²'); out('shg', MK.f(kg * se, 1) + ' kN/m²'); out('shj', MK.f(kj * se, 1) + ' kN/m²'); out('d', MK.f((kg / kj - 1) * 100, 0) + ' %');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
