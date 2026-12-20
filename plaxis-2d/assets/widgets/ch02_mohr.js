/* ch02_mohr.js — Vòng tròn Mohr kéo bằng ô nhập; báo khi chạm đường phá hoại Mohr–Coulomb (nén dương) */
(function () {
  'use strict';
  GeoWidget.register('ch02_mohr', function (ui, el) {
    var st = { s1: 250, s3: 100, c: 0, phi: 30, th: 60 }, D = Math.PI / 180;
    var g = ui.group('Trạng thái ứng suất và đất');
    [['s1', "σ′1 lớn nhất (kN/m²)", 0, 1000, 5], ['s3', "σ′3 nhỏ nhất (kN/m²)", 0, 1000, 5], ['c', "c′ (kN/m²)", 0, 200, 1], ['phi', "φ′ (độ)", 0, 45, 1], ['th', 'Góc θ của mặt xét (độ)', 0, 90, 1]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { if (isFinite(v)) st[a[0]] = Math.min(a[3], Math.max(a[2], v)); draw(); } }, g);
    });
    var out = ui.readout([['use', 'Đang dùng'], ['R', 'Tâm và bán kính vòng'], ['q', 'Độ lệch q = σ′1 − σ′3'], ['f', 'σ′1 khi phá hoại (cùng σ′3)'], ['fs', 'Hệ số an toàn R_f / R'], ['pl', 'Mặt θ: σ′ ; τ'], ['st', 'Kết luận']]);
    var K = MK.svg(ui, 600, 380, draw);
    function draw() {
      var C = K.C(); K.clear(); var s1 = Math.max(st.s1, st.s3), s3 = Math.min(st.s1, st.s3), ph = st.phi * D, cen = (s1 + s3) / 2, R = (s1 - s3) / 2, Rf = st.c * Math.cos(ph) + cen * Math.sin(ph);
      var Rm = Math.max(R, Rf), xm = Math.max(40, (cen + Rm) * 1.12), x0 = 50, yb = 330, sc = Math.min(520 / xm, 280 / Math.max(Rm * 1.15, 1)), i;
      var X = function (s) { return x0 + s * sc; }, Y = function (t) { return yb - t * sc; };
      K.line(x0, yb, 580, yb, { 'stroke-width': 2 }); K.line(x0, yb, x0, 30, { 'stroke-width': 2 });
      K.text(580, yb + 30, "σ′", { 'text-anchor': 'end', 'font-size': 20, fill: C.muted }); K.text(x0 + 8, 34, 'τ', { 'font-size': 20, fill: C.muted });
      var xe = Math.min(xm, (yb - 30) / sc / Math.max(Math.tan(ph), 1e-9)); if (st.phi === 0) xe = xm;
      K.line(X(0), Y(st.c), X(xe), Y(st.c + xe * Math.tan(ph)), { stroke: C.red, 'stroke-width': 3 });
      K.text(X(xe) - 6, Y(st.c + xe * Math.tan(ph)) + (st.phi === 0 ? -8 : 24), 'đường phá hoại', { fill: C.red, 'font-size': 18, 'text-anchor': 'end' });
      function arc(c0, r0, col, dash, wd) { var P = []; for (i = 0; i <= 90; i++) { var a = Math.PI * i / 90; P.push([X(c0 + r0 * Math.cos(a)), Y(r0 * Math.sin(a))]); } K.poly(P, { open: true, fill: 'none', stroke: col, 'stroke-width': wd, 'stroke-dasharray': dash }); }
      var fail = R >= Rf - 1e-9 && R > 0;
      arc(cen, Rf, C.red, '7 5', 2); arc(cen, R, fail ? C.red : C.green, null, 4);
      K.line(X(s3), yb - 5, X(s3), yb + 5); K.line(X(s1), yb - 5, X(s1), yb + 5);
      K.text(X(s3), yb + 24, "σ′3", { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(X(s1), yb + 24, "σ′1", { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var a2 = 2 * st.th * D, sg = cen + R * Math.cos(a2), ta = R * Math.sin(a2);
      K.line(X(cen), Y(0), X(sg), Y(ta), { stroke: C.blue, 'stroke-width': 2 }); K.circle(X(sg), Y(ta), 7, { fill: C.blue });
      K.line(X(sg), Y(ta), X(sg), yb, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      if (Rf > 0) K.circle(X(cen - Rf * Math.sin(ph)), Y(Rf * Math.cos(ph)), 6, { fill: C.yellow });
      var fs = R > 0 ? Rf / R : Infinity, s1f = s3 * PK.Kp(st.phi) + 2 * st.c * Math.sqrt(PK.Kp(st.phi));
      K.text(x0 + 14, 62, fail ? 'CHẠM đường phá hoại' : 'Còn an toàn', { fill: fail ? C.red : C.green, 'font-size': 22 });
      out('use', "σ′1 = " + MK.f(s1, 1) + " ; σ′3 = " + MK.f(s3, 1)); out('R', MK.f(cen, 1) + ' ; ' + MK.f(R, 1) + ' kN/m²'); out('q', MK.f(2 * R, 1) + ' kN/m²'); out('f', MK.f(s1f, 1) + ' kN/m²');
      out('fs', isFinite(fs) ? MK.f(fs, 2) : '—'); out('pl', MK.f(sg, 1) + ' ; ' + MK.f(ta, 1) + ' kN/m²'); out('st', fail ? 'Phá hoại (R ≥ R_f)' : 'Chưa phá hoại');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
