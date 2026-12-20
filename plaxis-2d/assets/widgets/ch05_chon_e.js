/* ch05_chon_e.js — Chọn E cho Mohr–Coulomb: so đường HS (PK.txHS) với MC (PK.txMC) trên cùng một thí nghiệm nén ba trục thoát nước */
(function () {
  'use strict';
  GeoWidget.register('ch05_chon_e', function (ui, el) {
    var st = { s3: 100, E50r: 30000, n: 3, m: 0.5, c: 1, phi: 30, E: 30000, nu: 0.3, ec: 0.5 }, g = ui.group('Đất (Hardening Soil làm chuẩn) và E của MC');
    [['s3', 'σ₃ hữu hiệu (kN/m²)', 5, 1000, 10], ['E50r', 'E50ref tại 100 kN/m² (kN/m²)', 1000, 300000, 1000], ['n', 'Eur/E50', 1, 8, 0.5], ['m', 'Số mũ m', 0.3, 1, 0.1], ['c', 'c (kN/m²)', 0, 100, 1], ['phi', 'φ (độ)', 10, 50, 1], ['E', 'E nhập cho MC (kN/m²)', 1000, 500000, 1000], ['nu', 'ν', 0, 0.49, 0.01], ['ec', 'Biến dạng ε₁ để so sánh (%)', 0.05, 5, 0.05]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['E50', 'E50 tại σ₃ này'], ['Eur', 'E_ur tại σ₃ này'], ['Eoed', 'E_oed của E đã nhập'], ['qhs', 'q của HS tại ε so sánh'], ['qmc', 'q của MC tại ε so sánh'], ['sai', 'MC lệch so với HS'], ['qf', 'q_f (chung của hai mô hình)']]);
    var K = MK.svg(ui, 600, 340, draw);
    function draw() {
      var C = K.C(); K.clear(); var hs = PK.txHS({ E50ref: st.E50r, Eurref: st.n * st.E50r, m: st.m, pref: 100, Rf: 0.9, c: st.c, phi: st.phi }, st.s3), mc = PK.txMC({ E: st.E, nu: st.nu, c: st.c, phi: st.phi, psi: 0 }, st.s3);
      var ec = st.ec / 100, qh = hs.q(ec), qm = mc.at(ec).q, x0 = 66, w = 510, y0 = 42, h = 230, em = Math.max(ec * 1.6, 0.012), qmax = hs.qf * 1.15, X = function (e) { return x0 + w * e / em; }, Y = function (q) { return y0 + h - h * q / qmax; }, i;
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0, y0 - 16, 'q = σ₁ − σ₃ (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 46, 'ε₁ (%)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      [0, 0.25, 0.5, 0.75, 1].forEach(function (t) { K.text(X(em * t), y0 + h + 22, MK.f(em * t * 100, 1), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); });
      K.line(x0, Y(hs.qf), x0 + w, Y(hs.qf), { stroke: C.red, 'stroke-dasharray': '6 5' }); K.text(x0 + w, Y(hs.qf) - 6, 'q_f = ' + MK.f(hs.qf, 0), { fill: C.red, 'font-size': 18, 'text-anchor': 'end' });
      var P = []; for (i = 0; i <= 120; i++) { var e = em * i / 120; P.push([X(e), Y(hs.q(e))]); } K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      var ey = Math.min(em, mc.ey); K.poly([[X(0), Y(0)], [X(ey), Y(mc.at(ey).q)], [X(em), Y(mc.at(em).q)]], { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3.5 });
      var e50 = 0.5 * hs.qf / hs.E50, eur = 0.5 * hs.qf / hs.Eur; K.line(X(0), Y(0), X(e50), Y(0.5 * hs.qf), { stroke: C.teal, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }); K.line(X(0), Y(0), X(eur), Y(0.5 * hs.qf), { stroke: C.green, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' });
      K.circle(X(e50), Y(0.5 * hs.qf), 5, { fill: C.teal });
      K.line(X(ec), y0 + h, X(ec), Y(Math.max(qh, qm)), { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.circle(X(ec), Y(qh), 6, { fill: C.blue }); K.circle(X(ec), Y(qm), 6, { fill: C.orange });
      K.text(x0 + w - 4, y0 + h - 70, 'xanh dương: HS · cam: MC', { 'font-size': 17, fill: C.muted, 'text-anchor': 'end' });
      K.text(x0 + w - 4, y0 + h - 46, 'xanh ngọc: E50 (cát tuyến) · xanh lá: E_ur', { 'font-size': 17, fill: C.muted, 'text-anchor': 'end' });
      out('E50', MK.f(hs.E50, 0) + ' kN/m²'); out('Eur', MK.f(hs.Eur, 0) + ' kN/m²'); out('Eoed', MK.f(st.E * (1 - st.nu) / ((1 + st.nu) * (1 - 2 * st.nu)), 0) + ' kN/m²');
      out('qhs', MK.f(qh, 1) + ' kN/m²'); out('qmc', MK.f(qm, 1) + ' kN/m²'); out('sai', (qm >= qh ? '+' : '−') + MK.f(Math.abs(qm - qh) / qh * 100, 1) + ' %'); out('qf', MK.f(hs.qf, 1) + ' kN/m²');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
