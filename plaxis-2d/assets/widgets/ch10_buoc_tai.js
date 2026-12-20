/* ch10_buoc_tai.js — Phân tích dẻo: chia tải thành các bước ΣMstage trên phần tử ba trục Hardening Soil (PK.txHS) */
(function () {
  'use strict';
  GeoWidget.register('ch10_buoc_tai', function (ui, el) {
    var st = { s3: 100, qt: 150, n: 5, phi: 30, E: 25000 }, g = ui.group('Đất và tải cần đặt');
    [['s3', 'Áp lực hông σ₃ (kN/m²)', 10, 1000, 10], ['phi', 'Góc ma sát φ′ (độ)', 10, 45, 1], ['E', 'E50 tham chiếu (kN/m²)', 2000, 200000, 1000], ['qt', 'Tải đích q = σ₁ − σ₃ (kN/m²)', 10, 2000, 10], ['n', 'Số bước tải (nguyên)', 1, 100, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['qf', 'Tải phá hoại qf'], ['sm', 'ΣMstage đạt được'], ['q', 'Tải đã đặt'], ['e', 'Biến dạng ε₁ cuối'], ['es', 'Độ cứng cát tuyến q/ε₁'], ['kq', 'Kết luận'], ['dung', 'Số bước dùng']]);
    var K = MK.svg(ui, 600, 420, draw);
    function draw() {
      var C = K.C(); K.clear(); var n = Math.max(1, Math.round(st.n));
      var h = PK.txHS({ E50ref: st.E, Eurref: 3 * st.E, m: 0.5, pref: 100, Rf: 0.9, c: 1, phi: st.phi }, st.s3), qf = h.qf, M = Math.min(1, qf / st.qt), ok = st.qt < qf;
      var x0 = 80, y0 = 50, w = 490, hh = 300, emax = Math.max(0.012, 1.25 * h.eps(Math.min(qf * 0.999, st.qt))), qm = 1.12 * Math.max(qf, st.qt), i;
      function X(e) { return x0 + w * e / emax; } function Y(q) { return y0 + hh - hh * q / qm; }
      K.line(x0, y0 + hh, x0 + w, y0 + hh, { 'stroke-width': 2 }); K.line(x0, y0, x0, y0 + hh, { 'stroke-width': 2 });
      K.text(x0, y0 - 14, 'q (kN/m²)', { 'font-size': 18, fill: C.muted }); K.text(x0 + w, y0 + hh + 34, 'ε₁ (%)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      for (i = 0; i <= 4; i++) { K.text(x0 - 8, Y(qm * i / 4) + 6, MK.f(qm * i / 4, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(X(emax * i / 4), y0 + hh + 24, MK.f(100 * emax * i / 4, 1), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      var P = []; for (i = 0; i <= 120; i++) { var e = emax * i / 120; P.push([X(e), Y(h.q(e))]); }
      K.poly(P, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(x0, Y(qf), x0 + w, Y(qf), { stroke: C.red, 'stroke-dasharray': '7 5' }); K.text(x0 + w - 4, Y(qf) + 24, 'qf', { fill: C.red, 'font-size': 20, 'text-anchor': 'end' });
      K.line(x0, Y(st.qt), x0 + w, Y(st.qt), { stroke: C.green, 'stroke-dasharray': '3 4' }); K.text(x0 + 6, Y(st.qt) - 8, 'tải đích', { fill: C.green, 'font-size': 18 });
      var qe = Math.min(st.qt, qf * 0.9999), k;
      for (k = 1; k <= n; k++) { var q = Math.min(k / n, M) * st.qt; if (q > qf * 0.9999) q = qf * 0.9999; var e2 = h.eps(q); K.circle(X(e2), Y(q), 5, { fill: C.orange }); if (k / n >= M) break; }
      var ef = h.eps(qe); K.circle(X(ef), Y(qe), 8, { fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      if (!ok) { K.arrow(X(ef) + 12, Y(qf) - 14, x0 + w - 30, Y(qf) - 14, C.red, 3); K.text((X(ef) + x0 + w) / 2 - 10, Y(qf) - 24, 'chảy dẻo', { fill: C.red, 'font-size': 18, 'text-anchor': 'middle' }); }
      var r = Math.min(1, M); out('qf', MK.f(qf, 1) + ' kN/m²'); out('sm', MK.f(r, 3) + (ok ? '' : ' (< 1)')); out('q', MK.f(r * st.qt, 1) + ' kN/m²');
      out('e', ok ? MK.f(100 * ef, 3) + ' %' : '≥ ' + MK.f(100 * ef, 2) + ' % và tăng mãi'); out('es', MK.f(qe / ef, 0) + ' kN/m²');
      out('kq', ok ? 'Đạt ΣMstage = 1' : 'Đất phá hoại: dừng ở ΣMstage < 1'); out('dung', MK.f(n, 0) + ' bước, mỗi bước ΔΣM = ' + MK.f(1 / n, 3));
    }
    draw(); el.__debug = function () { return st; };
  });
})();
