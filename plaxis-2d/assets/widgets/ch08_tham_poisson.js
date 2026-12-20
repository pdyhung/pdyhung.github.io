/* ch08_tham_poisson.js — Hệ số thấm từ thí nghiệm cột nước giảm/không đổi, so bậc độ lớn với các lớp Đồ án 1; ν từ K0 = 1 − sinφ′ */
(function () {
  'use strict';
  GeoWidget.register('ch08_tham_poisson', function (ui, el) {
    var LAY = [['Lớp 1 san lấp', 1], ['Lớp 2 sét mềm', 8.64e-4], ['Lớp 3 cát mịn', 2], ['Lớp 4 cát lẫn sét', 0.8], ['Lớp 5 sét cứng', 8.64e-5]];
    var st = { kind: 'fall', a: 0.5, A: 50, L: 4, h1: 100, h2: 90, t: 4200, V: 14, h: 20, tc: 60, Ac: 50, Lc: 10, phi: 20 }, D = Math.PI / 180;
    ui.select({ label: 'Thí nghiệm', value: 'fall', options: [['fall', 'Cột nước giảm (đất dính)'], ['const', 'Cột nước không đổi (đất rời)']], onChange: function (v) { st.kind = v; gF.style.display = v === 'fall' ? '' : 'none'; gC.style.display = v === 'fall' ? 'none' : ''; draw(); } });
    var gF = ui.group('Cột nước giảm'), gC = ui.group('Cột nước không đổi'), gP = ui.group('Hệ số Poisson');
    function add(g, key, label, mn, mx, step) { ui.number({ label: label, value: st[key], min: mn, max: mx, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    add(gF, 'a', 'Ống đứng a (cm²)', 0.01, 20, 0.05); add(gF, 'A', 'Mẫu A (cm²)', 5, 200, 1); add(gF, 'L', 'Chiều cao mẫu L (cm)', 0.5, 50, 0.5);
    add(gF, 'h1', 'Cột nước đầu h1 (cm)', 5, 300, 1); add(gF, 'h2', 'Cột nước cuối h2 (cm)', 1, 299, 1); add(gF, 't', 'Thời gian t (s)', 1, 1e6, 10);
    add(gC, 'Ac', 'Mẫu A (cm²)', 5, 200, 1); add(gC, 'Lc', 'Chiều cao mẫu L (cm)', 0.5, 50, 0.5); add(gC, 'h', 'Chênh cột nước h (cm)', 1, 300, 1);
    add(gC, 'V', 'Thể tích nước thu V (cm³)', 0.01, 1e5, 0.5); add(gC, 'tc', 'Thời gian t (s)', 1, 1e6, 10);
    add(gP, 'phi', "φ′ của đất (độ)", 5, 45, 0.5);
    gC.style.display = 'none';
    var out = ui.readout([['ms', 'k (m/s)'], ['md', 'k (m/ngày)'], ['gan', 'Gần lớp nào nhất'], ['nu', 'ν từ K0 = 1 − sinφ′']]);
    var K = MK.svg(ui, 600, 380, draw);
    function kcalc() {
      if (st.kind === 'fall') { if (!(st.h1 > st.h2)) return null; return st.a * st.L / (st.A * st.t) * Math.log(st.h1 / st.h2) / 100; }
      return st.V * st.Lc / (st.Ac * st.h * st.tc) / 100;
    }
    function draw() {
      var C = K.C(); K.clear(); var k = kcalc(), x0 = 190, w = 380, lo = -6, hi = 1, i;
      var X = function (v) { return x0 + w * (Math.log10(v) - lo) / (hi - lo); };
      K.text(x0, 28, 'k (m/ngày), thang lôgarit', { 'font-size': 18, fill: C.muted });
      for (i = lo; i <= hi; i++) { K.line(X(Math.pow(10, i)), 50, X(Math.pow(10, i)), 300, { stroke: C.border }); K.text(X(Math.pow(10, i)), 326, '10' + String(i).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      LAY.forEach(function (l, j) { var y = 80 + j * 48; K.text(x0 - 10, y + 6, l[0], { 'text-anchor': 'end', 'font-size': 18 }); K.circle(X(l[1]), y, 8, { fill: PK.col(C, j), stroke: C.text, 'stroke-width': 1.5 }); });
      var near = 0, best = 1e9;
      if (k) {
        var kd = k * 86400; LAY.forEach(function (l, j) { var d = Math.abs(Math.log10(l[1]) - Math.log10(kd)); if (d < best) { best = d; near = j; } });
        var xk = Math.max(x0, Math.min(x0 + w, X(kd))); K.line(xk, 50, xk, 300, { stroke: C.orange, 'stroke-width': 3 });
        K.text(Math.min(xk + 8, 590), 346, 'thí nghiệm', { 'font-size': 18, fill: C.orange, 'text-anchor': xk > 480 ? 'end' : 'start' });
        out('ms', sci(k)); out('md', sci(kd));
        out('gan', best < 1 ? LAY[near][0] + (best > 0.5 ? ' (lệch hơn nửa bậc)' : '') : 'Lệch hơn một bậc so với mọi lớp: kiểm tra lại');
      } else { out('ms', '—'); out('md', '—'); out('gan', 'h1 phải lớn hơn h2'); }
      var K0 = 1 - Math.sin(st.phi * D); out('nu', MK.f(K0 / (1 + K0), 3) + ' (K0 = ' + MK.f(K0, 3) + ')');
    }
    function sci(v) { if (!(v > 0)) return '—'; var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e); if (m >= 9.995) { m = 1; e++; } return MK.f(m, 2) + '·10' + String(e).replace('-', '⁻').replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); }
    draw(); el.__debug = function () { return st; };
  });
})();
