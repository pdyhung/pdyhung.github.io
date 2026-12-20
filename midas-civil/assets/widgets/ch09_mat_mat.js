/* ch09_mat_mat.js — Mất mát ứng suất: ma sát, tụt neo, co ngắn đàn hồi, từ biến, co ngót, chùng */
(function () {
  'use strict';
  GeoWidget.register('ch09_mat_mat', function (ui, el) {
    var X = CH09, f = MK.f, st = { mu: 0.2, k: 0.0007, dset: 6, f: 0.75, both: 'one', N: 2, RH: 70, nStr: 24 };
    function par() { var p = {}, k; for (k in X.D) p[k] = X.D[k]; p.mu = st.mu; p.k = st.k; p.dset = st.dset; p.em = st.f; p.e0 = 0; p.N = st.N; p.RH = st.RH; p.nStr = st.nStr; return p; }
    var g = ui.group('Cáp 30 m, 0,75·fpu, tao 140 mm²');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    num('Hệ số ma sát cong μ', 'mu', 0, 0.5, 0.01);
    num('Hệ số ma sát lắc k (1/m)', 'k', 0, 0.005, 0.0001);
    num('Độ tụt neo (mm)', 'dset', 0, 15, 1);
    num('Độ võng cáp f = em (m)', 'f', 0, 0.8, 0.05);
    num('Số tao cáp', 'nStr', 6, 60, 1);
    num('Số bó căng lần lượt N', 'N', 1, 10, 1);
    num('Độ ẩm tương đối RH (%)', 'RH', 40, 99, 1);
    ui.select({ label: 'Cách kéo cáp', value: st.both, options: [['one', 'Một đầu'], ['both', 'Hai đầu']], onChange: function (v) { st.both = v; draw(); } });
    var out = ui.readout([['pj', 'Lực kích Pj'], ['fr', 'Ma sát tại giữa nhịp'], ['xs', 'Vùng ảnh hưởng tụt neo'], ['sl', 'Mất mát tại neo'], ['es', 'Co ngắn đàn hồi'], ['pi', 'Pi (giữa nhịp)'], ['lt', 'Dài hạn (co ngót+từ biến+chùng)'], ['pe', 'Pe (giữa nhịp)'], ['tot', 'Tổng mất mát']]);
    var K = MK.svg(ui, 600, 320, draw);
    function draw() {
      var p = par(), C = K.C(), both = st.both === 'both', sl = X.slip(p, both), Pj = X.Pj(p), im = X.immediate(p, both), lt = X.longterm(p, im.Pi), i, n = 80;
      function Pat(x, afterSlip) { var d = both ? Math.min(x, p.L - x) : x; return afterSlip ? sl.prof(d) : X.fric(p, d); }
      var pmin = Math.min(lt.Pe, Pat(0, true), Pat(p.L, true)) * 0.97, pmax = Pj * 1.01, x0 = 90, w = 480, y0 = 30, h = 190;
      function sx(x) { return x0 + w * x / p.L; }
      function sy(P) { return y0 + h * (pmax - P) / (pmax - pmin); }
      K.clear();
      K.line(x0, y0 + h, x0 + w, y0 + h, { stroke: C.muted }); K.line(x0, y0, x0, y0 + h, { stroke: C.muted });
      [pmin, (pmin + pmax) / 2, pmax].forEach(function (v) { K.line(x0 - 5, sy(v), x0, sy(v), { stroke: C.muted }); K.text(x0 - 8, sy(v) + 6, f(v, 0), { 'text-anchor': 'end', fill: C.muted, 'font-size': 17 }); });
      K.text(x0 + w / 2, y0 + h + 48, 'x (m) dọc cáp', { 'text-anchor': 'middle', fill: C.muted, 'font-size': 18 });
      K.text(x0 + 4, y0 - 8, 'P (kN)', { fill: C.muted, 'font-size': 18 });
      [0, 0.5, 1].forEach(function (t) { K.text(sx(p.L * t), y0 + h + 20, f(p.L * t, 0), { 'text-anchor': 'middle', fill: C.muted, 'font-size': 17 }); });
      K.line(x0, sy(Pj), x0 + w, sy(Pj), { stroke: C.muted, 'stroke-dasharray': '6 5' });
      var a = [], b = [];
      for (i = 0; i <= n; i++) { a.push([sx(p.L * i / n), sy(Pat(p.L * i / n, false))]); b.push([sx(p.L * i / n), sy(Pat(p.L * i / n, true))]); }
      K.poly(a, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.poly(b, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 4 });
      K.line(sx(p.L / 2), y0, sx(p.L / 2), y0 + h, { stroke: C.muted, 'stroke-dasharray': '3 4' });
      K.circle(sx(p.L / 2), sy(im.Pi), 7, { fill: C.orange, stroke: C.text }); K.circle(sx(p.L / 2), sy(lt.Pe), 7, { fill: C.red, stroke: C.text });
      K.text(sx(p.L / 2) + 12, sy(im.Pi) - 8, 'Pi', { fill: C.orange, 'font-size': 18 }); K.text(sx(p.L / 2) + 12, sy(lt.Pe) + 20, 'Pe', { fill: C.red, 'font-size': 18 });
      K.text(x0 + w - 4, y0 + 18, 'xanh lá: sau ma sát; xanh dương: sau tụt neo', { 'text-anchor': 'end', fill: C.muted, 'font-size': 16 });
      out('pj', f(Pj, 0) + ' kN');
      out('fr', f(im.dFric, 1) + ' kN (' + f(100 * im.dFric / Pj, 1) + '%)');
      out('xs', (sl.over ? 'hết cáp, ' : '') + f(sl.xs, 1) + ' m');
      out('sl', f(sl.dP0, 0) + ' kN (' + f(100 * sl.dP0 / Pj, 1) + '%)');
      out('es', f(im.dES, 1) + ' kN');
      out('pi', f(im.Pi, 0) + ' kN');
      out('lt', f(lt.total, 0) + ' kN');
      out('pe', f(lt.Pe, 0) + ' kN');
      out('tot', f(100 * (Pj - lt.Pe) / Pj, 1) + '% so với Pj');
      st.res = { Pj: Pj, im: im, lt: lt, sl: sl };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
