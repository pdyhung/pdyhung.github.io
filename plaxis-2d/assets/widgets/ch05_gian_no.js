/* ch05_gian_no.js — Góc giãn nở ψ: biến dạng thể tích khi nén ba trục thoát nước (PK.txMC), so ψ = 0, ψ nhập và ψ = φ */
(function () {
  'use strict';
  GeoWidget.register('ch05_gian_no', function (ui, el) {
    var st = { c: 1, phi: 35, psi: 5, s3: 100, E: 50000, nu: 0.28, em: 5 }, g = ui.group('Đất và thí nghiệm');
    [['phi', 'φ (độ)', 15, 50, 1], ['psi', 'ψ (độ)', 0, 50, 1], ['c', 'c (kN/m²)', 0, 100, 1], ['s3', 'σ₃ hữu hiệu (kN/m²)', 5, 1000, 10], ['E', 'E (kN/m²)', 1000, 500000, 1000], ['nu', 'ν', 0, 0.49, 0.01], ['em', 'Nén tới ε₁ (%)', 1, 15, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['rec', 'ψ gợi ý (φ − 30°, tối thiểu 0)'], ['use', 'ψ đang dùng'], ['v0', 'Nở thể tích với ψ = 0'], ['v1', 'Nở thể tích với ψ nhập'], ['v2', 'Nở thể tích nếu ψ = φ'], ['k', 'Tốc độ nở dε_v/dε₁ khi chảy dẻo (ψ nhập)']]);
    var K = MK.svg(ui, 600, 340, draw);
    function dv(psi, e) { return -PK.txMC({ E: st.E, nu: st.nu, c: st.c, phi: st.phi, psi: psi }, st.s3).at(e).ev; }
    function draw() {
      var C = K.C(); K.clear(); var psi = Math.min(st.psi, st.phi), em = st.em / 100, x0 = 70, w = 500, y0 = 44, h = 230, i, cs = [[0, C.muted, ''], [psi, C.orange, ''], [st.phi, C.red, '7 5']], lo = 0, hi = 0.001;
      cs.forEach(function (q) { for (i = 0; i <= 40; i++) { var v = dv(q[0], em * i / 40); lo = Math.min(lo, v); hi = Math.max(hi, v); } });
      var pad = (hi - lo) * 0.08; lo -= pad; hi += pad; var X = function (e) { return x0 + w * e / em; }, Y = function (v) { return y0 + h - h * (v - lo) / (hi - lo); };
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, Y(0), x0 + w, Y(0), { stroke: C.muted, 'stroke-dasharray': '5 4' });
      K.text(x0, y0 - 16, 'nở thể tích −ε_v (%)  (lên = nở, xuống = co)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 44, 'ε₁ (%)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      [lo, 0, hi].forEach(function (v, j) { if (j !== 1 || true) K.text(x0 - 8, Y(v) + 6, MK.f(v * 100, 1), { 'font-size': 16, fill: C.muted, 'text-anchor': 'end' }); });
      [0, 0.5, 1].forEach(function (t) { K.text(X(em * t), y0 + h + 22, MK.f(em * t * 100, 1), { 'font-size': 16, fill: C.muted, 'text-anchor': 'middle' }); });
      cs.forEach(function (q) { var P = []; for (i = 0; i <= 120; i++) { var e = em * i / 120; P.push([X(e), Y(dv(q[0], e))]); } var a = { open: true, fill: 'none', stroke: q[1], 'stroke-width': 3.5 }; if (q[2]) a['stroke-dasharray'] = q[2]; K.poly(P, a); });
      K.text(x0, 332, 'xám: ψ = 0 · cam: ψ nhập · đỏ nét đứt: ψ = φ (không dùng)', { 'font-size': 16, fill: C.muted });
      var s = Math.sin(psi * Math.PI / 180);
      out('rec', MK.f(Math.max(0, st.phi - 30), 0) + '°'); out('use', MK.f(psi, 0) + '°' + (st.psi > st.phi ? ' (bị giới hạn ≤ φ)' : '')); out('v0', MK.f(dv(0, em) * 100, 2) + ' %'); out('v1', MK.f(dv(psi, em) * 100, 2) + ' %'); out('v2', MK.f(dv(st.phi, em) * 100, 2) + ' %'); out('k', MK.f(2 * s / (1 - s), 3));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
