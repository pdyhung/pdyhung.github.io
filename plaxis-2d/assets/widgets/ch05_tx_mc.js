/* ch05_tx_mc.js — Nén ba trục ảo với Mohr–Coulomb (PK.txMC): đường q–ε, gia tải rồi dỡ tải, vòng Mohr tại trạng thái đang xem */
(function () {
  'use strict';
  GeoWidget.register('ch05_tx_mc', function (ui, el) {
    var st = { E: 25000, nu: 0.3, c: 1, phi: 30, psi: 0, s3: 100, ea: 2 }, D = Math.PI / 180, g = ui.group('Thông số đất và thí nghiệm');
    [['E', 'E (kN/m²)', 500, 500000, 500], ['nu', 'ν', 0, 0.49, 0.01], ['c', 'c (kN/m²)', 0, 200, 1], ['phi', 'φ (độ)', 1, 50, 1], ['psi', 'ψ (độ)', 0, 50, 1], ['s3', 'σ₃ hữu hiệu (kN/m²)', 1, 1000, 10], ['ea', 'Biến dạng nén tới ε₁ (%)', 0.1, 10, 0.25]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['qf', 'Bền q_f = σ₁ − σ₃'], ['s1', 'σ₁ khi phá hoại'], ['ey', 'Biến dạng chảy ε_y = q_f/E'], ['qa', 'q tại ε₁ đang xem'], ['er', 'Biến dạng dư sau dỡ tải'], ['ps', 'ψ đang dùng']]);
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(); K.clear(); var psi = Math.min(st.psi, st.phi), P = { E: st.E, nu: st.nu, c: st.c, phi: st.phi, psi: psi }, tx = PK.txMC(P, st.s3), ea = st.ea / 100, r = tx.at(ea);
      var x0 = 62, w = 240, y0 = 50, h = 230, em = ea * 1.1, qm = Math.max(tx.qf, r.q) * 1.18, sx = w / em, sy = h / qm, X = function (e) { return x0 + e * sx; }, Y = function (q) { return y0 + h - q * sy; };
      K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 });
      K.text(x0, y0 - 22, 'q (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + h + 28, 'ε₁ (%)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      K.text(x0 - 6, y0 + h + 6, '0', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });      K.line(x0, Y(tx.qf), x0 + w, Y(tx.qf), { stroke: C.red, 'stroke-dasharray': '6 5' }); K.text(x0 + 6, Y(tx.qf) - 6, 'q_f = ' + MK.f(tx.qf, 0), { fill: C.red, 'font-size': 18 });
      K.line(X(tx.ey), y0 + h, X(tx.ey), Y(tx.qf), { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.text(X(tx.ey), y0 + h + 22, 'ε_y = ' + MK.f(tx.ey * 100, 2), { fill: C.muted, 'font-size': 16, 'text-anchor': tx.ey * sx < 40 ? 'start' : 'middle' });
      var pts = [[X(0), Y(0)]]; if (tx.ey < ea) pts.push([X(tx.ey), Y(tx.qf)]); pts.push([X(ea), Y(r.q)]);
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3.5 });
      var er = ea - r.q / st.E; K.line(X(ea), Y(r.q), X(er), Y(0), { stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '7 4' });
      K.circle(X(ea), Y(r.q), 6, { fill: C.blue }); K.circle(X(er), Y(0), 6, { fill: C.orange });
      K.text(x0, 322, 'xanh: gia tải · cam: dỡ tải', { 'font-size': 16, fill: C.muted });
      /* vòng Mohr */
      var s1 = st.s3 + r.q, s1f = st.s3 + tx.qf, ccot = st.c / Math.tan(st.phi * D), smax = s1f * 1.08, ox = 350, pw = 235, sc = pw / (smax + ccot), bx = ox + ccot * sc, by = y0 + h;
      var sg = function (s) { return bx + s * sc; }, tau = function (t) { return by - t * sc; };
      K.line(ox, by, ox + pw + 8, by, { 'stroke-width': 2 }); K.line(bx, by, bx, y0, { 'stroke-width': 2 });
      K.text(ox + pw, by + 46, 'σ′ (kN/m²)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' }); K.text(bx + 8, y0 - 6, 'τ', { 'font-size': 18, fill: C.muted });
      var tmax = h / sc, sEnd = Math.min(smax, (tmax - st.c) / Math.tan(st.phi * D)); K.line(sg(-ccot), by, sg(sEnd), tau(st.c + sEnd * Math.tan(st.phi * D)), { stroke: C.red, 'stroke-width': 3 });
      K.text(sg(sEnd) - 4, tau(st.c + sEnd * Math.tan(st.phi * D)) + 22, 'τ = c + σ′tanφ', { fill: C.red, 'font-size': 16, 'text-anchor': 'end' });
      var arc = [], i, cm = (s1 + st.s3) / 2, rr = r.q / 2; for (i = 0; i <= 60; i++) { var a = Math.PI * i / 60; arc.push([sg(cm + rr * Math.cos(a)), tau(rr * Math.sin(a))]); }
      K.poly(arc, { open: true, fill: C.fillBlue, stroke: C.blue, 'stroke-width': 3 });
      K.text(sg(st.s3), by + 22, 'σ₃', { 'font-size': 16, fill: C.blue, 'text-anchor': 'middle' }); K.text(sg(s1), by + 22, 'σ₁', { 'font-size': 16, fill: C.blue, 'text-anchor': 'middle' });
      K.text(ox, 30, r.q >= tx.qf - 1e-9 ? 'Vòng Mohr chạm: chảy dẻo' : 'Vòng Mohr chưa chạm: đàn hồi', { 'font-size': 17, fill: r.q >= tx.qf - 1e-9 ? C.red : C.green });
      out('qf', MK.f(tx.qf, 1) + ' kN/m²'); out('s1', MK.f(st.s3 + tx.qf, 1) + ' kN/m²'); out('ey', MK.f(tx.ey * 100, 3) + ' %'); out('qa', MK.f(r.q, 1) + ' kN/m²'); out('er', MK.f(er * 100, 3) + ' %'); out('ps', MK.f(psi, 0) + '°' + (st.psi > st.phi ? ' (bị giới hạn ≤ φ)' : ''));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
