/* ch05_quy_doi_e.js — E, ν → G, K, E_oed (và ngược lại); đường E_oed/E theo ν (trục log) */
(function () {
  'use strict';
  GeoWidget.register('ch05_quy_doi_e', function (ui, el) {
    var st = { E: 25000, nu: 0.3, Eoed: 30000 }, g = ui.group('Môđun');
    [['E', 'E (kN/m²)', 100, 500000, 500], ['nu', 'ν', 0, 0.49, 0.01], ['Eoed', 'E_oed đo được (kN/m²)', 100, 800000, 500]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['G', 'G = E/(2(1+ν))'], ['Kb', 'K = E/(3(1−2ν))'], ['Eoed', 'E_oed = E(1−ν)/((1+ν)(1−2ν))'], ['r', 'E_oed / E'], ['E2', 'E suy ngược từ E_oed đo được']]);
    function eo(E, nu) { return E * (1 - nu) / ((1 + nu) * (1 - 2 * nu)); }
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(), x0 = 70, w = 500, y0 = 40, h = 230, i; K.clear(); var lo = Math.log(0.9), hi = Math.log(20), Y = function (r) { return y0 + h - h * (Math.log(r) - lo) / (hi - lo); }, X = function (n) { return x0 + w * n / 0.49; };
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      [1, 2, 5, 10, 20].forEach(function (r) { K.line(x0, Y(r), x0 + w, Y(r), { stroke: C.border }); K.text(x0 - 8, Y(r) + 6, String(r), { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' }); });
      [0, 0.1, 0.2, 0.3, 0.4].forEach(function (n) { K.text(X(n), y0 + h + 24, MK.f(n, 1), { 'font-size': 18, fill: C.muted, 'text-anchor': 'middle' }); });
      K.text(x0 + w, y0 + h + 24, 'ν', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' }); K.text(x0, y0 - 14, 'E_oed / E (thang log)', { 'font-size': 18, fill: C.muted });
      var pts = []; for (i = 0; i <= 98; i++) { var n = 0.005 * i; pts.push([X(n), Y(eo(1, n))]); } K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      var r = eo(1, st.nu); K.line(X(st.nu), y0 + h, X(st.nu), Y(r), { stroke: C.muted, 'stroke-dasharray': '5 4' }); K.circle(X(st.nu), Y(r), 7, { fill: C.orange });
      K.text(X(st.nu) + (st.nu > 0.3 ? -12 : 12), Y(r) - 12, MK.f(r, 2), { 'font-size': 20, fill: C.orange, 'text-anchor': st.nu > 0.3 ? 'end' : 'start' });
      K.text(x0 + 8, y0 + h + 52, 'ν → 0,5: đất bị chặn nở hông, E_oed tăng vọt', { 'font-size': 17, fill: C.muted });
      out('G', MK.f(st.E / (2 * (1 + st.nu)), 0) + ' kN/m²'); out('Kb', MK.f(st.E / (3 * (1 - 2 * st.nu)), 0) + ' kN/m²'); out('Eoed', MK.f(eo(st.E, st.nu), 0) + ' kN/m²'); out('r', MK.f(r, 3));
      out('E2', MK.f(st.Eoed * (1 + st.nu) * (1 - 2 * st.nu) / (1 - st.nu), 0) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
