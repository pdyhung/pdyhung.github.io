/* ch08_hs_quy_doi.js — Quy mô đun đo ở ứng suất σ′ về áp lực chuẩn pref của Hardening Soil: Eref = E / ((c·cosφ + σ′·sinφ)/(c·cosφ + pref·sinφ))^m */
(function () {
  'use strict';
  GeoWidget.register('ch08_hs_quy_doi', function (ui, el) {
    var st = { E: 25000, s: 53.5, c: 1, phi: 30, m: 0.5, pref: 100, n: 3, loai: 'E50' }, D = Math.PI / 180, g = ui.group('Mô đun đo được');
    ui.select({ label: 'Loại mô đun đo', value: 'E50', options: [['E50', 'E50 (ba trục, σ′ = σ′3)'], ['Eoed', 'Eoed (nén một trục, σ′ = σ′1)']], onChange: function (v) { st.loai = v; draw(); } });
    [['E', 'Mô đun đo (kN/m²)', 100, 500000, 100], ['s', 'Ứng suất σ′ lúc đo (kN/m²)', 5, 2000, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g);
    });
    var g2 = ui.group('Thông số đất');
    [['c', "c′ (kN/m²)", 0, 200, 1], ['phi', "φ′ (độ)", 0, 45, 0.5], ['m', 'Số mũ m', 0.3, 1, 0.05], ['pref', 'pref (kN/m²)', 50, 200, 10]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g2);
    });
    ui.select({ label: 'Eur,ref / E50,ref', value: '3', options: [['3', '3'], ['4', '4'], ['5', '5']], onChange: function (v) { st.n = +v; draw(); } });
    var out = ui.readout([['f', 'Hệ số quy đổi (σ′ so với pref)'], ['ref', 'Mô đun tại pref'], ['eur', 'Eur,ref (hệ số × mô đun trên)'], ['chk', 'Mô đun tại σ′ = 200']]);
    var K = MK.svg(ui, 600, 400, draw);
    function fac(s, m) { var a = st.c * Math.cos(st.phi * D), b = Math.sin(st.phi * D); return Math.pow((a + s * b) / (a + st.pref * b), m === undefined ? st.m : m); }
    function draw() {
      var C = K.C(); K.clear(); var x0 = 80, y0 = 50, w = 480, h = 290, smax = Math.max(400, st.s * 1.3), ref = st.E / fac(st.s), i;
      var f = function (s, m) { return ref * fac(s, m); };
      var ymax = Math.max(f(smax), st.E, ref) * 1.15, X = function (s) { return x0 + w * s / smax; }, Y = function (v) { return y0 + h * (1 - v / ymax); };
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      for (i = 0; i <= 4; i++) { var sv = smax * i / 4; K.text(X(sv), y0 + h + 24, MK.f(sv, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, Y(ymax * i / 4 / 1.08 * 1.08) + 6, MK.f(ymax * i / 4 / 1000, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); }
      K.text(x0 + w, y0 + h + 48, 'σ′ (kN/m²)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 - 8, y0 - 16, 'E (MPa)', { 'font-size': 18, fill: C.muted });
      [0.5, 1].forEach(function (mm) { if (Math.abs(mm - st.m) < 1e-9) return; var p = []; for (i = 0; i <= 60; i++) { var s = smax * i / 60; if (f(s, mm) <= ymax) p.push([X(s), Y(f(s, mm))]); } if (p.length > 1) K.poly(p, { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '5 5' }); });
      var P = []; for (i = 0; i <= 60; i++) { var s2 = smax * i / 60; P.push([X(s2), Y(f(s2))]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(X(st.pref), Y(0), X(st.pref), Y(ref), { stroke: C.orange, 'stroke-dasharray': '6 4' });
      K.circle(X(st.pref), Y(ref), 7, { fill: C.orange }); K.circle(X(st.s), Y(st.E), 7, { fill: C.red });
      K.text(X(st.s) + 10, Y(st.E) + 28, 'đo', { 'font-size': 18, fill: C.red });
      K.text(X(st.pref) - 10, Y(ref) - 14, 'pref', { 'font-size': 18, fill: C.orange, 'text-anchor': 'end' });
      K.text(x0 + w - 4, y0 + 20, 'm = ' + MK.f(st.m, 2) + ' (liền); nét đứt: m = 0,5 và 1 nếu nằm trong khung', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      out('f', MK.f(fac(st.s), 3)); out('ref', (st.loai === 'E50' ? 'E50,ref = ' : 'Eoed,ref = ') + MK.f(ref, 0) + ' kN/m²');
      out('eur', MK.f(st.n * ref, 0) + ' kN/m²'); out('chk', MK.f(f(200), 0) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
