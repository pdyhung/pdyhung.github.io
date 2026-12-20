/* ch10_lien_tuc.js — Bài 4: dầm liên hợp liên tục 3 nhịp: bao mô men, vùng mô men âm, ảnh hưởng độ cứng vùng âm (MK.fem) */
(function () {
  'use strict';
  GeoWidget.register('ch10_lien_tuc', function (ui, el) {
    var P = { bc: 3.0, ts: 0.2, hh: 0, b1: 0.7, tf1: 0.036, hw: 3.0, tw: 0.02, b2: 0.9, tf2: 0.05 };
    var n = 200000 / 29440, Ipos = CH10.sec(P, n).I, Ineg0 = CH10.sec(P, 0).I;
    var st = { L1: 80, L2: 100, DC: 26.87, DW: 5.99, q: 8.38, rho: Math.round(Ineg0 / Ipos * 100) / 100, a: 0.2 };
    var g = ui.group('Nhịp (m) và tải (kN/m)'), g2 = ui.group('Độ cứng vùng mô men âm');
    [['L1', 'Nhịp biên L1 = L3 (m)', 20, 150, 1], ['L2', 'Nhịp giữa L2 (m)', 20, 200, 1], ['DC', 'Tĩnh tải DC (kN/m)', 0, 200, 0.01], ['DW', 'Tĩnh tải DW (kN/m)', 0, 100, 0.01], ['q', 'Tải làn nhân g (kN/m)', 0, 100, 0.1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    [['rho', 'Tỉ số EI vùng âm / vùng dương', 0.1, 1.5, 0.01], ['a', 'Chiều dài vùng âm / nhịp kề', 0, 0.4, 0.01]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    var out = ui.readout([['sup', 'M gối giữa: tĩnh tải'], ['env', 'M gối giữa: bao (min)'], ['m1', 'M dương nhịp biên: bao (max)'], ['m2', 'M dương nhịp giữa: bao (max)'], ['len', 'Đoạn M âm của tĩnh tải'], ['rho', 'EI vùng âm / dương']]);
    function F(x, d) { return MK.f(x, d).replace(/ /g, '\xa0'); }
    var K = MK.svg(ui, 600, 330, draw);
    function solve(ld) {
      var Ls = [st.L1, st.L2, st.L1], seg = 20, E = 2e8, A = 0.2, I = Ipos * 1;
      var m = MK.fem.beam(Ls, { seg: seg, E: E, A: A, I: I }), xs = [0, st.L1, st.L1 + st.L2, 2 * st.L1 + st.L2];
      m.elems.forEach(function (e, k) {
        var x0 = m.nodes[e.n[0]][0], x1 = m.nodes[e.n[1]][0], xc = (x0 + x1) / 2, neg = false;
        [1, 2].forEach(function (j) { var lo = xs[j] - st.a * Ls[j - 1], hi = xs[j] + st.a * Ls[j]; if (xc > lo && xc < hi) neg = true; });
        e.I = neg ? Ipos * st.rho : Ipos;
        var sp = x0 < xs[1] - 1e-9 ? 0 : (x0 < xs[2] - 1e-9 ? 1 : 2);
        var q = ld.w[sp]; if (q) e.loads.push({ t: 'dist', dir: 'gz', w1: -q });
      });
      var s = MK.fem.solve(m), M = [];
      m.elems.forEach(function (e, k) { M.push(s.at(k, 0).M); });
      M.push(s.at(m.elems.length - 1, s.L[m.elems.length - 1]).M);
      return { M: M, x: m.nodes.map(function (p) { return p[0]; }) };
    }
    function draw() {
      var C = K.C(); K.clear();
      var dl = solve({ w: [st.DC + st.DW, st.DC + st.DW, st.DC + st.DW] }), x = dl.x, N = x.length, mx = dl.M.slice(), mn = dl.M.slice();
      for (var mask = 1; mask < 8; mask++) {
        var r = solve({ w: [mask & 1 ? st.q : 0, mask & 2 ? st.q : 0, mask & 4 ? st.q : 0] });
        for (var i = 0; i < N; i++) { mx[i] = Math.max(mx[i], dl.M[i] + r.M[i]); mn[i] = Math.min(mn[i], dl.M[i] + r.M[i]); }
      }
      var Ltot = x[N - 1], xs = [0, st.L1, st.L1 + st.L2, Ltot], spanMax = function (a, b, arr) { var v = -1e18; for (var i = 0; i < N; i++) if (x[i] >= a - 1e-9 && x[i] <= b + 1e-9) v = Math.max(v, arr[i]); return v; };
      var iB = x.findIndex(function (v) { return Math.abs(v - st.L1) < 1e-6; });
      var len = 0; for (i = 0; i < N - 1; i++) { var a0 = dl.M[i], a1 = dl.M[i + 1], h = x[i + 1] - x[i]; if (a0 <= 0 && a1 <= 0) len += h; else if (a0 < 0 !== a1 < 0) len += h * (a0 < 0 ? -a0 : -a1) / Math.abs(a1 - a0); }
      st.res = { Mdl: dl.M[iB], Menv: mn[iB], m1: spanMax(0, st.L1, mx), m2: spanMax(xs[1], xs[2], mx), len: len, x: x, dl: dl.M, mx: mx, mn: mn };
      out('sup', F(st.res.Mdl, 0) + ' kN·m'); out('env', F(st.res.Menv, 0) + ' kN·m'); out('m1', F(st.res.m1, 0) + ' kN·m'); out('m2', F(st.res.m2, 0) + ' kN·m');
      out('len', F(len, 1) + ' m (cả hai trụ)'); out('rho', F(st.rho, 2));
      var X0 = 30, W = 540, yz = 140, all = mx.concat(mn), top = Math.max.apply(null, all), bot = Math.min.apply(null, all), sc = Math.min(110 / Math.max(-bot, 1), 110 / Math.max(top, 1));
      function PX(v) { return X0 + W * v / Ltot; } function PY(m) { return yz + m * sc; }
      var neg = []; K.line(X0, yz, X0 + W, yz, { stroke: C.muted });
      for (i = 0; i < N; i++) neg.push([PX(x[i]), PY(mx[i])]); for (i = N - 1; i >= 0; i--) neg.push([PX(x[i]), PY(mn[i])]);
      K.poly(neg, { fill: C.fillOrange, stroke: 'none' });
      K.poly(x.map(function (v, i) { return [PX(v), PY(dl.M[i])]; }), { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.poly(x.map(function (v, i) { return [PX(v), PY(mx[i])]; }), { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 2 });
      K.poly(x.map(function (v, i) { return [PX(v), PY(mn[i])]; }), { open: true, fill: 'none', stroke: C.red, 'stroke-width': 2 });
      var j;
      var yb = 300; K.line(X0, yb, X0 + W, yb, { stroke: C.text, 'stroke-width': 4 });
      for (j = 0; j < 4; j++) { K.poly([[PX(xs[j]), yb + 3], [PX(xs[j]) - 10, yb + 22], [PX(xs[j]) + 10, yb + 22]], { fill: C.panel, stroke: C.text }); }
      K.text(30, 22, 'Xanh: tĩnh tải. Cam, đỏ: bao max, min. M dương vẽ xuống (căng thớ dưới).', { 'font-size': 17, fill: C.muted });
      K.text(PX(xs[1]), yb - 8, 'L1 ' + F(st.L1, 0) + ' | L2 ' + F(st.L2, 0) + ' | L3 ' + F(st.L1, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
