/* ch05_dul.js — Lực căng cáp → tải trọng tương đương, ứng suất giữa nhịp, mất mát do ma sát (MK.fem) */
(function () {
  'use strict';
  GeoWidget.register('ch05_dul', function (ui, el) {
    var st = { L: 24, P: 4000, em: 0.6, ee: 0, b: 0.8, h: 1.6, g: 25, mu: 0.2, k: 0.00066, res: {} };
    var g = ui.group('Dầm giản đơn và một bó cáp parabol');
    [['L', 'Nhịp L (m)', 5, 60, 1], ['P', 'Lực căng hữu hiệu P (kN)', 0, 30000, 100], ['em', 'Độ lệch tâm giữa nhịp e_m (m, dưới trọng tâm)', -0.5, 1.5, 0.05], ['ee', 'Độ lệch tâm đầu dầm e_đ (m)', -0.5, 1.5, 0.05], ['b', 'Bề rộng mặt cắt b (m)', 0.2, 3, 0.05], ['h', 'Chiều cao mặt cắt h (m)', 0.4, 4, 0.05], ['g', 'Trọng lượng riêng γ (kN/m³)', 0, 30, 0.5], ['mu', 'Hệ số ma sát cong μ', 0, 0.5, 0.01], ['k', 'Hệ số ma sát lắc k (1/m)', 0, 0.01, 0.0001]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['w', 'Tải tương đương hướng lên w'], ['Mp', 'M giữa nhịp do cáp'], ['Mg', 'M giữa nhịp do bản thân'], ['st', 'σ thớ trên, giữa nhịp (cáp + bản thân)'], ['sb', 'σ thớ dưới, giữa nhịp (cáp + bản thân)'], ['th', 'Tổng góc lượn θ'], ['loss', 'Mất mát ma sát đến đầu xa']]);
    var K = MK.svg(ui, 600, 380, draw);
    function beamM(withP, withG) {
      var L = st.L, A = st.b * st.h, f = st.em - st.ee, m = MK.fem.beam([L], { E: 3e7, A: A, I: 0.05, seg: 20 });
      m.elems.forEach(function (e) {
        var w = (withP ? 8 * st.P * f / (L * L) : 0) - (withG ? st.g * A : 0);
        if (w) e.loads.push({ t: 'dist', dir: 'gz', w1: w });
      });
      if (withP && st.ee) m.nodal = [{ node: 0, My: st.P * st.ee }, { node: 20, My: -st.P * st.ee }];
      var s = MK.fem.solve(m), xs = [], Ms = [], le = L / 20;
      for (var k = 0; k < 20; k++) s.diag(k, 2).forEach(function (p) { xs.push((k * le + p.x) / L); Ms.push(p.M); });
      return { x: xs, M: Ms, mid: s.at(9, le).M };
    }
    function calc() {
      var A = st.b * st.h, W = st.b * st.h * st.h / 6, f = st.em - st.ee, a = beamM(true, false), b = beamM(false, true), c = beamM(true, true);
      var th = 8 * Math.abs(f) / st.L;
      st.res = { A: A, W: W, w: 8 * st.P * f / (st.L * st.L), a: a, b: b, c: c, Mp: a.mid, Mg: b.mid, Mt: c.mid, th: th,
        sTop: -st.P / A - c.mid / W, sBot: -st.P / A + c.mid / W, loss: 1 - Math.exp(-(st.mu * th + st.k * st.L)) };
    }
    function draw() {
      calc();
      var C = K.C(); K.clear(); var r = st.res, x0 = 40, w = 520, yc = 90, hp = 76, i;
      K.poly([[x0, yc - hp / 2], [x0 + w, yc - hp / 2], [x0 + w, yc + hp / 2], [x0, yc + hp / 2]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      K.line(x0, yc, x0 + w, yc, { stroke: C.muted, 'stroke-dasharray': '6 4' });
      var pts = [], sc = hp / st.h, f = st.em - st.ee, yy;
      for (i = 0; i <= 40; i++) { var t = i / 40; yy = yc + sc * (st.ee + 4 * f * t * (1 - t)); yy = Math.max(yc - hp / 2 + 3, Math.min(yc + hp / 2 - 3, yy)); pts.push([x0 + w * t, yy]); }
      K.poly(pts, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 4 });
      K.text(x0 + 6, yc - hp / 2 - 8, 'Cáp: e_đ = ' + MK.f(st.ee, 2) + ' m, e_m = ' + MK.f(st.em, 2) + ' m (dưới trọng tâm)', { 'font-size': 18, fill: C.red });
      var wmax = Math.abs(r.w) > 0 ? 1 : 0;
      if (wmax) for (i = 0; i <= 10; i++) { var xa = x0 + w * i / 10, up = r.w > 0; K.arrow(xa, up ? yc + hp / 2 + 42 : yc + hp / 2 + 8, xa, up ? yc + hp / 2 + 8 : yc + hp / 2 + 42, C.blue, 2); }
      K.text(x0 + 6, yc + hp / 2 + 58, 'Tải tương đương w = 8P(e_m − e_đ)/L² = ' + MK.f(r.w, 2) + ' kN/m', { 'font-size': 18, fill: C.blue });
      var by = 292, hf = 54;
      var mx = Math.max.apply(null, r.a.M.map(Math.abs).concat(r.c.M.map(Math.abs)).concat([1e-9]));
      K.line(x0, by, x0 + w, by, { stroke: C.muted });
      [[r.a, C.blue, C.fillBlue], [r.c, C.green, 'none']].forEach(function (q) {
        var p = [[x0, by]]; q[0].x.forEach(function (x, j) { p.push([x0 + w * x, by + hf * q[0].M[j] / mx]); }); p.push([x0 + w, by]);
        K.poly(p, { fill: q[2], stroke: q[1], 'stroke-width': 2 });
      });
      K.text(x0, 226, 'M do cáp (xanh dương) và M cáp + bản thân (xanh lục)', { 'font-size': 18, fill: C.muted });
      K.text(x0, 372, 'Quy ước: M > 0 căng thớ dưới (vẽ xuống); ứng suất kéo > 0', { 'font-size': 18, fill: C.muted });
      out('w', MK.f(r.w, 2) + ' kN/m'); out('Mp', MK.f(r.Mp, 1) + ' kN·m'); out('Mg', MK.f(r.Mg, 1) + ' kN·m');
      out('st', MK.f(r.sTop / 1000, 2) + ' MPa'); out('sb', MK.f(r.sBot / 1000, 2) + ' MPa');
      out('th', MK.f(r.th, 3) + ' rad'); out('loss', MK.f(r.loss * 100, 1) + ' %');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
