/* ch06_tx_hs.js — Nén ba trục ảo Hardening Soil: gia tải – dỡ tải – gia tải lại (PK.txHS). Đường dỡ/gia lại là đàn hồi với E_ur. */
(function () {
  'use strict';
  GeoWidget.register('ch06_tx_hs', function (ui, el) {
    var st = { E50: 30000, Eur: 90000, m: 0.5, c: 1, phi: 30, s3: 100, Rf: 0.9, ea: 0.8, mc: false }, g = ui.group('Thông số đất (p_ref = 100 kN/m²) và thí nghiệm');
    [['E50', 'E50ref (kN/m²)', 1000, 300000, 1000], ['Eur', 'Eurref (kN/m²)', 1000, 900000, 3000], ['m', 'Số mũ m', 0, 1, 0.05], ['c', "c' (kN/m²)", 0, 100, 1], ['phi', "φ' (độ)", 10, 45, 1], ['s3', "σ₃' (kN/m²)", 5, 800, 5], ['Rf', 'Rf', 0.5, 0.99, 0.01], ['ea', 'Dỡ tải tại ε₁ (%)', 0.05, 20, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    ui.checkbox('Vẽ thêm Mohr–Coulomb với E = E50 (so sánh)', false, function (v) { st.mc = v; draw(); }, g);
    var out = ui.readout([['e50', 'E50 tại σ₃′ này'], ['eur', 'E_ur tại σ₃′ này'], ['qf', 'Bền q_f'], ['ef', 'ε₁ khi đạt q_f'], ['ed', 'ε₁ dỡ tải đang dùng'], ['qd', 'q tại điểm dỡ tải'], ['er', 'Biến dạng dư sau dỡ về q = 0']]);
    var K = MK.svg(ui, 600, 372, draw);
    function tk(mx) { var s = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20], i = 0; while (i < s.length - 1 && mx / s[i] > 6) i++; return s[i]; }
    function draw() {
      var C = K.C(); K.clear();
      var P = { E50ref: st.E50, Eurref: st.Eur, m: st.m, pref: 100, Rf: st.Rf, c: st.c, phi: st.phi }, hs = PK.txHS(P, st.s3), ef = hs.qf / (hs.Ei * (1 - st.Rf));
      var et = Math.min(st.ea / 100, ef), qt = hs.q(et), er = et - qt / hs.Eur;
      var x0 = 78, y0 = 40, w = 500, h = 250, xm = Math.max(et * 1.3, 0.008), ym = hs.qf * 1.15, X = function (e) { return x0 + e / xm * w; }, Y = function (q) { return y0 + h - q / ym * h; }, i;
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0 - 8, y0 - 14, 'q = σ₁ − σ₃ (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 44, 'ε₁ (%)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      var step = tk(xm * 100); for (i = 0; i * step <= xm * 100 + 1e-9; i++) { var xx = X(i * step / 100); K.line(xx, y0 + h, xx, y0 + h + 6, { 'stroke-width': 1.5 }); K.text(xx, y0 + h + 26, MK.f(i * step, step < 1 ? 1 : 0), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); }
      K.line(x0, Y(hs.qf), x0 + w, Y(hs.qf), { stroke: C.red, 'stroke-dasharray': '6 5' }); K.text(x0 + w - 4, Y(hs.qf) - 8, 'q_f = ' + MK.f(hs.qf, 0), { fill: C.red, 'font-size': 18, 'text-anchor': 'end' });
      /* đường hyperbol */
      var pts = [], n = 80, ee; for (i = 0; i <= n; i++) { ee = Math.min(xm, ef) * i / n; pts.push([X(ee), Y(hs.q(ee))]); } if (xm > ef) pts.push([X(xm), Y(hs.qf)]);
      if (st.mc) { var em = hs.E50, ey = hs.qf / em, mp = [[X(0), Y(0)], [X(Math.min(ey, xm)), Y(Math.min(hs.qf, em * xm))]]; if (ey < xm) mp.push([X(xm), Y(hs.qf)]); K.poly(mp, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '3 5' }); K.text(x0 + 10, Y(hs.qf * 0.93) + 2, 'MC, E = E50', { fill: C.orange, 'font-size': 17 }); }
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      /* E50 cát tuyến */
      var q5 = 0.5 * hs.qf, e5 = q5 / hs.E50; if (e5 <= xm) { K.line(X(0), Y(0), X(e5), Y(q5), { stroke: C.purple, 'stroke-width': 3 }); K.circle(X(e5), Y(q5), 5, { fill: C.purple }); K.text(X(e5) + 10, Y(q5) + 22, 'E50', { fill: C.purple, 'font-size': 18 }); }
      /* dỡ / gia lại */
      K.line(X(et), Y(qt), X(er), Y(0), { stroke: C.green, 'stroke-width': 3.5 }); K.circle(X(et), Y(qt), 6, { fill: C.blue }); K.circle(X(er), Y(0), 6, { fill: C.green });
      K.text((X(et) + X(er)) / 2 - 12, (Y(qt) + Y(0)) / 2 - 4, 'E_ur', { fill: C.green, 'font-size': 18, 'text-anchor': 'end' });
      K.text(x0 + 4, 362, 'xanh dương: gia tải · xanh lá: dỡ và gia tải lại cùng một đường', { 'font-size': 16, fill: C.muted });
      out('e50', MK.f(hs.E50, 0) + ' kN/m²'); out('eur', MK.f(hs.Eur, 0) + ' kN/m²'); out('qf', MK.f(hs.qf, 1) + ' kN/m²'); out('ef', MK.f(ef * 100, 2) + ' %');
      out('ed', MK.f(et * 100, 2) + ' %' + (st.ea / 100 > ef ? ' (bị chặn ở ε khi đạt q_f)' : '')); out('qd', MK.f(qt, 1) + ' kN/m²'); out('er', MK.f(er * 100, 3) + ' %');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
