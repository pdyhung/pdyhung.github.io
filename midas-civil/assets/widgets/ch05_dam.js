/* ch05_dam.js — Tải trọng trên dầm: phân bố đều, hình thang, tập trung, mô men → biểu đồ M, V (MK.fem) */
(function () {
  'use strict';
  GeoWidget.register('ch05_dam', function (ui, el) {
    var st = { sch: 'ss', type: 'udl', L: 8, q1: 20, q2: 0, P: 100, a: 3, M0: 50, res: {} };
    var NS = 40;
    var g = ui.group('Sơ đồ và tải trọng');
    ui.select({ label: 'Sơ đồ dầm', value: st.sch, options: [['ss', 'Giản đơn'], ['cant', 'Công xôn (ngàm trái)'], ['fix', 'Ngàm hai đầu']], onChange: function (v) { st.sch = v; draw(); } }, g);
    ui.select({ label: 'Kiểu tải (Load Type)', value: st.type, options: [['udl', 'Phân bố đều (Uniform)'], ['trap', 'Phân bố hình thang (Trapezoid)'], ['pt', 'Lực tập trung (Concentrated)'], ['mom', 'Mô men tập trung (Moment)']], onChange: function (v) { st.type = v; draw(); } }, g);
    [['L', 'Nhịp L (m)', 1, 40, 0.5], ['q1', 'q đầu trái (kN/m)', 0, 500, 1], ['q2', 'q đầu phải, chỉ hình thang (kN/m)', 0, 500, 1], ['P', 'Lực P (kN, hướng xuống)', 0, 2000, 5], ['a', 'Vị trí a từ đầu trái (m)', 0, 40, 0.5], ['M0', 'Mô men M₀ (kN·m, chiều kim đồng hồ)', -2000, 2000, 5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['RA', 'Phản lực gối trái'], ['RB', 'Phản lực gối phải'], ['MA', 'Mô men ngàm trái'], ['Mp', 'M lớn nhất (căng dưới)'], ['Mn', 'M nhỏ nhất (căng trên)'], ['V', 'Lực cắt |V| lớn nhất']]);
    var K = MK.svg(ui, 600, 400, draw);
    function solve() {
      var L = Math.max(st.L, 0.5), left = st.sch === 'ss' ? 'pin' : 'fix', right = st.sch === 'ss' ? 'roller' : (st.sch === 'cant' ? 'free' : 'fix');
      var m = MK.fem.beam([L], { E: 3e7, A: 1, I: 0.05, seg: NS, left: left, right: right });
      var le = L / NS, k, node = Math.min(NS, Math.max(0, Math.round(st.a / le)));
      st.aSnap = node * le;
      if (st.type === 'udl' || st.type === 'trap') m.elems.forEach(function (e, i) {
        var q2 = st.type === 'udl' ? st.q1 : st.q2;
        e.loads.push({ t: 'dist', dir: 'gz', w1: -(st.q1 + (q2 - st.q1) * i / NS), w2: -(st.q1 + (q2 - st.q1) * (i + 1) / NS) });
      });
      if (st.type === 'pt') m.nodal = [{ node: node, Fz: -st.P }];
      if (st.type === 'mom') m.nodal = [{ node: node, My: -st.M0 }];
      var s = MK.fem.solve(m), xs = [], Ms = [], Vs = [];
      for (k = 0; k < NS; k++) { var dg = s.diag(k, 2); dg.forEach(function (p) { xs.push(k * le + p.x); Ms.push(p.M); Vs.push(p.V); }); }
      st.res = { x: xs, M: Ms, V: Vs, RA: s.R[0][1], MA: s.R[0][2], RB: s.R[NS] ? s.R[NS][1] : 0, L: L };
      st.res.Mp = Math.max.apply(null, Ms); st.res.Mn = Math.min.apply(null, Ms);
      st.res.Vm = Math.max.apply(null, Vs.map(Math.abs));
    }
    function draw() {
      solve();
      var C = K.C(); K.clear(); var r = st.res, L = r.L;
      var x0 = 50, w = 500, yb = 92, X = function (x) { return x0 + w * x / L; }, k;
      K.line(x0, yb, x0 + w, yb, { stroke: C.text, 'stroke-width': 6 });
      if (st.sch === 'ss') {
        K.poly([[x0, yb + 3], [x0 - 14, yb + 26], [x0 + 14, yb + 26]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
        K.poly([[x0 + w, yb + 3], [x0 + w - 14, yb + 24], [x0 + w + 14, yb + 24]], { fill: 'none', stroke: C.text, 'stroke-width': 2 }); K.circle(x0 + w, yb + 29, 5, { fill: C.bg, stroke: C.text });
      } else {
        K.line(x0, yb - 22, x0, yb + 22, { stroke: C.text, 'stroke-width': 7 });
        if (st.sch === 'fix') K.line(x0 + w, yb - 22, x0 + w, yb + 22, { stroke: C.text, 'stroke-width': 7 });
      }
      var qm = Math.max(st.q1, st.type === 'trap' ? st.q2 : st.q1, 1);
      if (st.type === 'udl' || st.type === 'trap') {
        var q2 = st.type === 'udl' ? st.q1 : st.q2, pts = [[x0, yb - 8 - 40 * st.q1 / qm]];
        for (k = 0; k <= 12; k++) { var t = k / 12, h = 40 * (st.q1 + (q2 - st.q1) * t) / qm; if (h > 3) K.arrow(x0 + w * t, yb - 8 - h, x0 + w * t, yb - 8, C.red, 2); pts.push([x0 + w * t, yb - 8 - h]); }
        K.poly(pts, { open: true, fill: 'none', stroke: C.red, 'stroke-width': 2 });
        K.text(x0 + 4, yb - 66, 'q = ' + MK.f(st.q1, 1) + (st.type === 'trap' ? ' → ' + MK.f(st.q2, 1) : '') + ' kN/m', { fill: C.red, 'font-size': 18 });
      } else if (st.type === 'pt') {
        K.arrow(X(st.aSnap), yb - 62, X(st.aSnap), yb - 6, C.red, 4); K.text(X(st.aSnap) + 8, yb - 56, 'P = ' + MK.f(st.P, 0) + ' kN', { fill: C.red, 'font-size': 18 });
      } else {
        var cx = X(st.aSnap), cw = st.M0 >= 0;
        K.el('path', { d: 'M ' + (cx - 22) + ' ' + (yb - 20) + ' A 24 24 0 1 ' + (cw ? 1 : 0) + ' ' + (cx + 22) + ' ' + (yb - 20), fill: 'none', stroke: C.red, 'stroke-width': 3 });
        K.poly([[cx + 22, yb - 20], [cx + 12, yb - 32 + (cw ? 0 : 0)], [cx + 31, yb - 33]], { fill: C.red });
        K.text(cx + 30, yb - 44, 'M₀ = ' + MK.f(st.M0, 0), { fill: C.red, 'font-size': 18 });
      }
      K.dim(x0, x0 + w, yb + 52, 'L = ' + MK.f(L, 1) + ' m', C.muted);
      function plot(vals, base, half, col, fill, sign, title) {
        var mx = Math.max.apply(null, vals.map(Math.abs).concat([1e-9])), pts = [[x0, base]];
        K.line(x0, base, x0 + w, base, { stroke: C.muted });
        r.x.forEach(function (x, i) { pts.push([X(x), base + sign * half * vals[i] / mx]); });
        pts.push([x0 + w, base]);
        K.poly(pts, { fill: fill, stroke: col, 'stroke-width': 2 });
        K.text(x0, base - half - 6, title, { fill: C.muted, 'font-size': 18 });
      }
      plot(r.M, 238, 46, C.blue, C.fillBlue, 1, 'Biểu đồ M (vẽ về phía thớ căng)');
      plot(r.V, 350, 36, C.green, C.fillGreen, -1, 'Biểu đồ V');
      out('RA', MK.f(r.RA, 2) + ' kN'); out('RB', st.sch === 'cant' ? '— (tự do)' : MK.f(r.RB, 2) + ' kN');
      out('MA', st.sch === 'ss' ? '— (gối khớp)' : MK.f(r.MA, 2) + ' kN·m');
      out('Mp', MK.f(r.Mp, 2) + ' kN·m'); out('Mn', MK.f(r.Mn, 2) + ' kN·m'); out('V', MK.f(r.Vm, 2) + ' kN');
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
