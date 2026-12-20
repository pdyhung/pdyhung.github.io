/* ch06_e_ung_suat.js — Độ cứng phụ thuộc ứng suất: E50, Eoed, Eur theo ứng suất đứng hữu hiệu (đất ở trạng thái K0nc). Công thức dùng cùng dạng với PK.txHS. */
(function () {
  'use strict';
  GeoWidget.register('ch06_e_ung_suat', function (ui, el) {
    var st = { E50: 30000, Eoed: 30000, Eur: 90000, m: 0.5, pref: 100, c: 1, phi: 30, sv: 100 }, D = Math.PI / 180, g = ui.group('Thông số tham chiếu và ứng suất');
    [['E50', 'E50ref (kN/m²)', 1000, 300000, 1000], ['Eoed', 'Eoedref (kN/m²)', 1000, 300000, 1000], ['Eur', 'Eurref (kN/m²)', 1000, 900000, 3000], ['m', 'Số mũ m', 0, 1, 0.05], ['pref', 'p_ref (kN/m²)', 10, 1000, 10], ['c', "c' (kN/m²)", 0, 100, 1], ['phi', "φ' (độ)", 10, 45, 1], ['sv', "σ′v xem (kN/m²)", 5, 400, 5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['k0', 'K0nc = 1 − sinφ′'], ['s3', "σ₃′ = K0nc·σ′v"], ['e50', 'E50 tại σ₃′'], ['eoed', 'Eoed tại σ′v'], ['eur', 'Eur tại σ₃′'], ['tl', 'Eur / E50']]);
    var K = MK.svg(ui, 600, 372, draw);
    function mod(sv) { var sn = Math.sin(st.phi * D), cs = Math.cos(st.phi * D), k0 = 1 - sn, cc = st.c * cs, d3 = cc + st.pref * sn, f3 = Math.pow((cc + k0 * sv * sn) / d3, st.m), f1 = Math.pow((cc + sv * sn) / d3, st.m);
      return { k0: k0, s3: k0 * sv, e50: st.E50 * f3, eur: st.Eur * f3, eoed: st.Eoed * f1 }; }
    function draw() {
      var C = K.C(); K.clear(); var x0 = 84, y0 = 40, w = 490, h = 240, sm = 400, i, mx = 0, cur = mod(st.sv);
      for (i = 0; i <= 40; i++) { var a = mod(sm * i / 40); mx = Math.max(mx, a.e50, a.eoed, a.eur); }
      var top = mx * 1.08, X = function (s) { return x0 + s / sm * w; }, Y = function (e) { return y0 + h - e / top * h; };
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0 - 8, y0 - 14, 'E (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 46, "σ′v (kN/m²)", { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      for (i = 0; i <= 4; i++) { K.line(X(i * 100), y0 + h, X(i * 100), y0 + h + 6, { 'stroke-width': 1.5 }); K.text(X(i * 100), y0 + h + 26, String(i * 100), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); }
      var tickE = top > 2e5 ? 1e5 : top > 1e5 ? 5e4 : top > 4e4 ? 2e4 : 1e4; for (i = 1; i * tickE < top; i++) { K.line(x0 - 6, Y(i * tickE), x0, Y(i * tickE), { 'stroke-width': 1.5 }); K.text(x0 - 10, Y(i * tickE) + 5, MK.f(i * tickE, 0), { 'font-size': 15, fill: C.muted, 'text-anchor': 'end' }); }
      var A = [[], [], []]; for (i = 0; i <= 80; i++) { var s = sm * i / 80, v = mod(s); A[0].push([X(s), Y(v.eur)]); A[1].push([X(s), Y(v.eoed)]); A[2].push([X(s), Y(v.e50)]); }
      var cols = [C.orange, C.green, C.blue], nm = ['E_ur', 'Eoed', 'E50'], vals = [cur.eur, cur.eoed, cur.e50];
      cols.forEach(function (c, k) { K.poly(A[k], { open: true, fill: 'none', stroke: c, 'stroke-width': 3.5 }); K.circle(X(st.sv), Y(vals[k]), 6, { fill: c }); });
      K.line(X(st.sv), y0 + h, X(st.sv), y0, { stroke: C.muted, 'stroke-dasharray': '5 5' });
      [['E_ur', C.orange, 0], ['Eoed', C.green, 90], ['E50', C.blue, 180]].forEach(function (t) { K.text(x0 + 10 + t[2], 362, t[0], { fill: t[1], 'font-size': 19 }); });
      K.text(x0 + 280, 362, 'chấm: giá trị tại σ′v đang xem', { fill: C.muted, 'font-size': 16 });
      out('k0', MK.f(cur.k0, 3)); out('s3', MK.f(cur.s3, 1) + ' kN/m²'); out('e50', MK.f(cur.e50, 0) + ' kN/m²'); out('eoed', MK.f(cur.eoed, 0) + ' kN/m²'); out('eur', MK.f(cur.eur, 0) + ' kN/m²'); out('tl', MK.f(cur.eur / cur.e50, 2));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
