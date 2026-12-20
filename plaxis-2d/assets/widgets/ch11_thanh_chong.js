/* ch11_thanh_chong.js — Lực thanh chống: kN/m → kN/thanh; độ mảnh và lực tới hạn Euler (chỉ là kiểm tra sơ bộ, cần kiểm theo tiêu chuẩn thép) */
(function () {
  'use strict';
  GeoWidget.register('ch11_thanh_chong', function (ui, el) {
    var D = CH11.da(el), E = 2.1e8, SEC = D.sec;
    var st = { N: 380, Ls: D.Ls, sec: 'H400', Lk: 8, mu: 1, fy: 235 }, used = {};
    var g = ui.group('Lực, bước chống và chiều dài');
    var def = [['N', 'Lực chống N (kN/m)', -200, 3000, 10], ['Ls', 'Bước thanh chống Ls (m)', 1, 15, 0.5], ['Lk', 'Chiều dài giữa hai giằng ngang L (m)', 1, 40, 0.5], ['mu', 'Hệ số chiều dài μ', 0.5, 2, 0.1], ['fy', 'Giới hạn chảy fy (N/mm²)', 150, 500, 5]];
    def.forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    ui.select({ label: 'Tiết diện thép H', value: st.sec, options: Object.keys(SEC).map(function (k) { return [k, SEC[k].ten]; }), onChange: function (v) { st.sec = v; draw(); } });
    var out = ui.readout([['Np', 'Lực trên một thanh'], ['sg', 'Ứng suất nén N/A'], ['lam', 'Độ mảnh λ = μL/r'], ['lc', 'Độ mảnh phân ranh λc'], ['pe', 'Lực Euler Pcr'], ['py', 'Lực chảy Py = fy·A'], ['fs', 'Pcr / N'], ['kl', 'Nhận xét'], ['dung', 'Đang dùng']]);
    var K = MK.svg(ui, 640, 430, draw);
    function draw() {
      var C = K.C(); K.clear(); var i, S = SEC[st.sec], A = S.A, I = S.Iy * 1e-8, rr = Math.sqrt(I / A);
      def.forEach(function (a) { used[a[0]] = CH11.clamp(isFinite(st[a[0]]) ? st[a[0]] : a[2], a[2], a[3]); });
      var N = used.N, Ls = used.Ls, L = used.Lk, mu = used.mu, fy = used.fy * 1000, Np = N * Ls, Le = mu * L, lam = Le / rr, lc = Math.PI * Math.sqrt(E / fy);
      var Pcr = Math.PI * Math.PI * E * I / (Le * Le), Py = fy * A, sg = Np / A / 1000, fsE = Np > 0 ? Pcr / Np : Infinity;
      var x0 = 80, y0 = 40, w = 520, h = 320, Lmax = 40, ymax = CH11.nice(Math.max(1.3 * Py, 1.2 * Np), 1000);
      function X(l) { return x0 + w * l / Lmax; } function Y(p) { return y0 + h - h * Math.min(p, ymax) / ymax; }
      K.line(x0, y0, x0, y0 + h, { 'stroke-width': 2 }); K.line(x0, y0 + h, x0 + w, y0 + h, { 'stroke-width': 2 });
      for (i = 0; i <= 4; i++) { K.text(x0 - 8, Y(ymax * i / 4) + 6, MK.f(ymax * i / 4, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(X(10 * i), y0 + h + 24, MK.f(10 * i, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      K.text(x0 + w, y0 + h + 50, 'Chiều dài tính toán μL (m)', { 'text-anchor': 'end', 'font-size': 18 }); K.text(x0 - 60, 24, 'Lực (kN)', { 'font-size': 18 });
      var pe = [], a; for (i = 0; i <= 120; i++) { a = 1 + (Lmax - 1) * i / 120; pe.push([X(a), Y(Math.PI * Math.PI * E * I / (a * a))]); }
      K.poly(pe, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.line(x0, Y(Py), x0 + w, Y(Py), { stroke: C.orange, 'stroke-width': 3, 'stroke-dasharray': '8 5' }); K.line(x0, Y(Np), x0 + w, Y(Np), { stroke: C.red, 'stroke-width': 3 });
      var lcL = Math.PI * Math.sqrt(E * I / Py); K.line(X(lcL), y0, X(lcL), y0 + h, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(X(lcL) + 6, y0 + h - 8, 'Pcr = Py', { 'font-size': 18, fill: C.muted }); var xc = Math.min(Le, Lmax); K.circle(X(xc), Y(Pcr), 7, { fill: C.yellow, stroke: C.text });
      K.text(x0 + w - 8, y0 + 24, '— Euler Pcr', { 'text-anchor': 'end', 'font-size': 18, fill: C.blue }); K.text(x0 + w - 8, y0 + 48, '- - Py = fy·A', { 'text-anchor': 'end', 'font-size': 18, fill: C.orange }); K.text(x0 + w - 8, y0 + 72, '— N một thanh', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      var kl = Np <= 0 ? 'N ≤ 0: thanh không chịu nén' : (lam < lc ? 'λ < λc: Euler lạc quan, dùng đường cong cột của tiêu chuẩn' : (fsE < 1 ? 'Mất ổn định: giảm L hoặc tăng tiết diện' : 'Euler đủ, vẫn kiểm theo tiêu chuẩn'));
      out('Np', MK.f(Np, 0) + ' kN (= ' + MK.f(N, 0) + ' × ' + MK.f(Ls, 1) + ')'); out('sg', MK.f(sg, 1) + ' N/mm²'); out('lam', MK.f(lam, 0)); out('lc', MK.f(lc, 0)); out('pe', MK.f(Pcr, 0) + ' kN'); out('py', MK.f(Py, 0) + ' kN');
      out('fs', Np > 0 ? MK.f(fsE, 2) : '—'); out('kl', kl); out('dung', 'r = ' + MK.f(rr * 100, 2) + ' cm; A = ' + MK.f(A * 1e4, 1) + ' cm²; μL = ' + MK.f(Le, 1) + ' m');
    }
    draw(); el.__debug = function () { return { st: st, used: used }; };
  });
})();
