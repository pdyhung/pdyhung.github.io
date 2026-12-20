/* ch13_phi_tuyen.js — Phi tuyến hình học: mô đun tương đương Ernst của dây và hiệu ứng P-Δ của tháp */
(function () {
  'use strict';
  var E = 197000;  // E (MPa); γ = 78,5 kN/m³ = 0,0785 MPa/m
  function ernst(Lh, s) { var gl = 0.0785 * Lh; return 1 / (1 + gl * gl * E / (12 * s * s * s)); }
  GeoWidget.register('ch13_phi_tuyen', function (ui, el) {
    var st = { Lh: 200, s: 450, P: 14196, I: 8.93, Ht: 40, K: 2 };
    var g = ui.group('Dây văng (độ võng do tự trọng) và tháp (hiệu ứng P-Δ)');
    [['Lh', 'Hình chiếu ngang của dây Lh (m)', 20, 500, 5], ['s', 'Ứng suất dây σ (MPa)', 100, 1000, 10], ['P', 'Lực nén dọc tháp P (kN)', 1000, 400000, 500], ['I', 'Mô men quán tính tháp I (m⁴)', 1, 40, 0.1], ['Ht', 'Chiều cao tháp tự do (m)', 10, 150, 1], ['K', 'Hệ số chiều dài tính toán K', 0.7, 2.5, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['er', 'Eeq / E (Ernst)'], ['ee', 'Eeq của dây'], ['Pcr', 'Lực tới hạn Euler của tháp'], ['lam', 'Hệ số ổn định Pcr / P'], ['am', 'Hệ số khuếch đại 1/(1 − P/Pcr)'], ['ex', 'Khuếch đại chính xác (công xôn)'], ['sag', 'Độ võng dây ở giữa ≈ γ·Lh²/(8σ)']]);
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var x0 = 80, y0 = 258, w = 480, h = 200;
      function X(s) { return x0 + (s - 100) / 900 * w; } function Y(r) { return y0 - r * h; }
      K.line(x0, y0, x0 + w, y0, { stroke: C.text }); K.line(x0, y0, x0, y0 - h - 10, { stroke: C.text });
      [0, 0.5, 1].forEach(function (r) { K.line(x0, Y(r), x0 + w, Y(r), { stroke: C.border, 'stroke-dasharray': '3 4' }); K.text(x0 - 8, Y(r) + 6, MK.f(r, 1), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); });
      [200, 400, 600, 800, 1000].forEach(function (s) { K.text(X(s), y0 + 24, String(s), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); });
      K.text(x0 + w / 2, y0 + 50, 'Ứng suất dây σ (MPa)', { 'text-anchor': 'middle', 'font-size': 19, fill: C.muted });
      K.text(x0 + 4, y0 - h - 16, 'Eeq / E', { 'font-size': 19, fill: C.muted });
      [[st.Lh / 2, C.green], [st.Lh, C.blue], [st.Lh * 2, C.red]].forEach(function (c, i) {
        var pts = []; for (var s = 100; s <= 1000; s += 30) pts.push([X(s), Y(ernst(c[0], s))]);
        K.poly(pts, { open: true, fill: 'none', stroke: c[1], 'stroke-width': i === 1 ? 4 : 2 });
        K.line(x0 + w - 150, y0 - 70 + i * 24 - 6, x0 + w - 120, y0 - 70 + i * 24 - 6, { stroke: c[1], 'stroke-width': i === 1 ? 4 : 2 });
        K.text(x0 + w - 112, y0 - 70 + i * 24, 'Lh = ' + MK.f(c[0], 0) + ' m', { 'font-size': 18, fill: c[1] });
      });
      var er = ernst(st.Lh, st.s);
      K.circle(X(Math.min(1000, st.s)), Y(er), 7, { fill: C.orange, stroke: C.text });
      var EI = 3.9944e7 * st.I, L = st.Ht * st.K, Pcr = Math.PI * Math.PI * EI / (L * L), r = st.P / Pcr;
      var am = r < 1 ? 1 / (1 - r) : Infinity;
      var u = Math.sqrt(st.P / (3.9944e7 * st.I)) * st.Ht, ex = u < Math.PI / 2 ? 3 * (Math.tan(u) - u) / (u * u * u) : Infinity;
      out('er', MK.f(er, 3)); out('ee', MK.f(er * E, 0) + ' MPa'); out('Pcr', MK.f(Pcr, 0) + ' kN');
      out('lam', MK.f(Pcr / st.P, 2)); out('am', isFinite(am) ? MK.f(am, 3) : '∞ (mất ổn định)'); out('ex', isFinite(ex) ? MK.f(ex, 3) : '∞');
      out('sag', MK.f(0.0785 * st.Lh * st.Lh / (8 * st.s) * 1000, 0) + ' mm');
      st.res = { er: er, Pcr: Pcr, am: am, ex: ex };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
