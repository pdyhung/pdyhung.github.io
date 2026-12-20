/* ch06_lib.js — Thư viện khung phẳng cho Chương 6 (KHÔNG phải widget). Nạp sau mk: widgets: ['mk','ch06_lib','ch06_xxx']
   MK.fr.rect(b,h) / MK.fr.ibeam(h,bf,tw,tf) → {A, I}
   MK.fr.portal(o) → khung cổng 5 nút (1 chân trái, 2 đỉnh cột trái, 3 giữa dầm, 4 đỉnh cột phải, 5 chân phải)
        o = {L, h, col:{b,h}, beam:{b,h}, E, g, base:'fix'|'pin', hinge:[trái, giữa, phải] (khớp ở dầm)}
   MK.fr.solve(F, c) → lời giải một trường hợp tải, c = {self:true, dist:[{el:[chỉ số], w}], nodal:[{node,Fx,Fz,My}]}
   MK.fr.combo([[sol, hệ số], …]) → tổ hợp tuyến tính (cùng giao diện: d, R, end, at, diag)
   MK.fr.view / MK.fr.draw(K, F, sol, o) → vẽ khung, biến dạng hoặc biểu đồ M, V, N. */
(function () {
  'use strict';
  var MK = window.MK, fr = MK.fr = {};
  fr.rect = function (b, h) { return { A: b * h, I: b * h * h * h / 12, b: b, h: h }; };
  fr.ibeam = function (h, bf, tw, tf) { var hw = h - 2 * tf; return { A: 2 * bf * tf + hw * tw, I: (bf * h * h * h - (bf - tw) * hw * hw * hw) / 12, h: h }; };
  fr.len = function (F, i) { var e = F.el[i], a = F.nodes[e.n[0]], b = F.nodes[e.n[1]]; return Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)); };
  fr.portal = function (o) {
    var L = o.L, h = o.h, hg = o.hinge || [false, false, false];
    var sup = o.base === 'pin' ? [{ node: 0, ux: 1, uz: 1 }, { node: 4, ux: 1, uz: 1 }] : [{ node: 0, ux: 1, uz: 1, ry: 1 }, { node: 4, ux: 1, uz: 1, ry: 1 }];
    return { nodes: [[0, 0], [0, h], [L / 2, h], [L, h], [L, 0]], E: o.E, g: o.g, sec: { col: fr.rect(o.col.b, o.col.h), beam: fr.rect(o.beam.b, o.beam.h) },
      el: [{ n: [0, 1], s: 'col' }, { n: [1, 2], s: 'beam', rel: [!!hg[0], !!hg[1]] }, { n: [2, 3], s: 'beam', rel: [!!hg[1], !!hg[2]] }, { n: [3, 4], s: 'col' }], sup: sup, beamEl: [1, 2] };
  };
  fr.solve = function (F, c) {
    var tz = 0, tx = 0;
    var elems = F.el.map(function (e, i) {
      var s = F.sec[e.s], L = fr.len(F, i), loads = [];
      if (c.self) { loads.push({ t: 'dist', dir: 'gz', w1: -F.g * s.A, w2: -F.g * s.A }); tz -= F.g * s.A * L; }
      (c.dist || []).forEach(function (d) { if (d.el.indexOf(i) >= 0) { loads.push({ t: 'dist', dir: d.dir || 'gz', w1: d.w, w2: d.w }); tz += d.w * L; } });
      return { n: e.n, E: F.E, A: s.A, I: s.I, type: 'beam', rel: e.rel || [false, false], loads: loads };
    });
    (c.nodal || []).forEach(function (n) { tz += n.Fz || 0; tx += n.Fx || 0; });
    var sol = MK.fem.solve({ nodes: F.nodes, elems: elems, sup: F.sup, nodal: c.nodal || [] });
    sol.Wz = tz; sol.Wx = tx; sol.F = F; return sol;
  };
  fr.combo = function (list) {
    var s0 = list[0][0], o = {};
    function sum(get) { return list.reduce(function (a, p) { return a + p[1] * get(p[0]); }, 0); }
    o.d = s0.d.map(function (r, i) { return [0, 1, 2].map(function (k) { return sum(function (s) { return s.d[i][k]; }); }); });
    o.R = s0.R.map(function (r, i) { return [0, 1, 2].map(function (k) { return sum(function (s) { return s.R[i][k]; }); }); });
    o.end = s0.end.map(function (r, e) { return [0, 1, 2, 3, 4, 5].map(function (k) { return sum(function (s) { return s.end[e][k]; }); }); });
    o.at = function (e, x) { var r = { N: 0, V: 0, M: 0 }; list.forEach(function (p) { var a = p[0].at(e, x); r.N += p[1] * a.N; r.V += p[1] * a.V; r.M += p[1] * a.M; }); return r; };
    o.diag = function (e, n) { n = n || 20; var L = s0.L[e], out = []; for (var k = 0; k <= n; k++) { var x = L * k / n, r = o.at(e, x); r.x = x; out.push(r); } return out; };
    o.L = s0.L; o.ang = s0.ang; o.F = s0.F; o.Wz = sum(function (s) { return s.Wz; }); o.Wx = sum(function (s) { return s.Wx; });
    return o;
  };
  /* M lớn nhất theo trị tuyệt đối trên phần tử e: trả {M, x} */
  fr.maxM = function (sol, e, n) { var best = { M: 0, x: 0 }; sol.diag(e, n || 40).forEach(function (p) { if (Math.abs(p.M) > Math.abs(best.M)) best = { M: p.M, x: p.x }; }); return best; };


  /* Mũi tên tải: q (kN/m, xuống) trên các phần tử dầm danh sách els, P (kN, ngang) tại nút node. */
  fr.drawLoads = function (K, F, V, o) {
    var C = K.C();
    (o.els || []).forEach(function (ei) {
      var e = F.el[ei], a = F.nodes[e.n[0]], b = F.nodes[e.n[1]], n = Math.max(3, Math.round(Math.abs(b[0] - a[0]) * V.s / 34));
      for (var k = 0; k <= n; k++) { var t = k / n, x = V.X(a[0] + (b[0] - a[0]) * t), y = V.Y(a[1] + (b[1] - a[1]) * t); K.arrow(x, y - 32, x, y - 6, C.red, 1.6); }
      K.line(V.X(a[0]), V.Y(a[1]) - 32, V.X(b[0]), V.Y(b[1]) - 32, { stroke: C.red, 'stroke-width': 1.6 });
    });
    if (o.P) { var p = F.nodes[o.node === undefined ? 1 : o.node], x = V.X(p[0]), y = V.Y(p[1]); K.arrow(x - 54, y - 14, x - 8, y - 14, C.red, 3); K.text(x - 56, y - 22, MK.f(o.P, 1) + ' kN', { 'text-anchor': 'end', fill: C.red, 'font-size': 19 }); }
    if (o.qText) K.text(V.X(F.nodes[F.el[o.els[0]].n[0]][0]) + 6, V.Y(F.nodes[F.el[o.els[0]].n[0]][1]) - 40, o.qText, { fill: C.red, 'font-size': 19 });
  };
  var sup = function (F, base, ns) { return ns.map(function (n) { return base === 'pin' ? { node: n, ux: 1, uz: 1 } : { node: n, ux: 1, uz: 1, ry: 1 }; }); };
  /* Khung 1A của chương (do sách đặt): cột c.b×c.h, dầm b×h; TT = q trên dầm + P ngang tại nút 2 */
  fr.kc1 = function (o) {
    var F = fr.portal({ L: o.L, h: o.h, col: { b: o.cb, h: o.ch }, beam: { b: o.bb, h: o.bh }, E: o.E || 2.944e7, g: o.g || 24, base: o.base || 'fix', hinge: o.hinge });
    var BT = fr.solve(F, { self: true }), TT = fr.solve(F, { dist: [{ el: [1, 2], w: -o.q }], nodal: o.P ? [{ node: 1, Fx: o.P }] : [] });
    var g1 = o.g1 === undefined ? 1.25 : o.g1, g2 = o.g2 === undefined ? 1.5 : o.g2;
    return { F: F, BT: BT, TT: TT, TH: fr.combo([[BT, g1], [TT, g2]]) };
  };
  /* Khung nhà dân dụng 2 tầng 2 nhịp (nút 0–8, phần tử 0–9) */
  fr.nhaDD = function (o) {
    var L = o.L, H = o.H, c = fr.rect(o.cb, o.ch), nodes = [[0, 0], [L, 0], [2 * L, 0], [0, H], [L, H], [2 * L, H], [0, 2 * H], [L, 2 * H], [2 * L, 2 * H]];
    var F = { nodes: nodes, E: o.E || 2.944e7, g: o.g || 24, sec: { col: c, beam: fr.rect(o.bb, o.bh) }, sup: sup(null, o.base, [0, 1, 2]),
      el: [{ n: [0, 3], s: 'col' }, { n: [1, 4], s: 'col' }, { n: [2, 5], s: 'col' }, { n: [3, 6], s: 'col' }, { n: [4, 7], s: 'col' }, { n: [5, 8], s: 'col' }, { n: [3, 4], s: 'beam' }, { n: [4, 5], s: 'beam' }, { n: [6, 7], s: 'beam' }, { n: [7, 8], s: 'beam' }] };
    var tw = o.wall ? 16 * 0.2 * (H - o.bh) : 0;
    var cs = { BT: { self: true, dist: o.wall ? [{ el: [6, 7], w: -tw }] : [] }, Q: { dist: [{ el: [6, 7, 8, 9], w: -o.qo * o.B }] }, W: { nodal: o.Hw ? [{ node: 3, Fx: o.Hw }, { node: 6, Fx: o.Hw }] : [] } };
    return { F: F, cs: cs, tw: tw, q: o.qo * o.B, beams: [6, 7, 8, 9], cols: [0, 1, 2, 3, 4, 5], top: 6, factors: [['BT', 1.25], ['Q', 1.5], ['W', 1.5]] };
  };
  /* Khung nhà công nghiệp 1 nhịp, kèo hai mái: nút 0 chân trái, 1 mép mái trái, 2 đỉnh mái, 3 mép mái phải, 4 chân phải */
  fr.nhaCN = function (o) {
    var L = o.L, H = o.H, f = o.f, ang = Math.atan2(f, L / 2), ca = Math.cos(ang);
    var F = { nodes: [[0, 0], [0, H], [L / 2, H + f], [L, H], [L, 0]], E: o.E || 2e8, g: 78.5, sec: { col: fr.ibeam(0.5, 0.2, 0.01, 0.016), beam: fr.ibeam(0.3, 0.15, 0.008, 0.012) }, sup: sup(null, o.base, [0, 4]),
      el: [{ n: [0, 1], s: 'col' }, { n: [1, 2], s: 'beam' }, { n: [2, 3], s: 'beam' }, { n: [3, 4], s: 'col' }] };
    var cs = { BT: { self: true, dist: [{ el: [1, 2], w: -12 * 0.05 * o.B }] }, Q: { dist: [{ el: [1, 2], w: -o.qo * o.B * ca }] }, W: { nodal: o.Hw ? [{ node: 1, Fx: o.Hw }] : [] } };
    return { F: F, cs: cs, tw: 0, q: o.qo * o.B, beams: [1, 2], cols: [0, 3], top: 1, ang: ang, factors: [['BT', 1.25], ['Q', 1.5], ['W', 1.5]] };
  };
  fr.runNha = function (M) {
    var sols = {}, list = [];
    M.factors.forEach(function (p) { sols[p[0]] = fr.solve(M.F, M.cs[p[0]]); list.push([sols[p[0]], p[1]]); });
    sols.TH = fr.combo(list); return sols;
  };

  fr.view = function (F, W, H, pad, top, bot) {
    var xs = F.nodes.map(function (n) { return n[0]; }), zs = F.nodes.map(function (n) { return n[1]; });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), z0 = Math.min.apply(0, zs), z1 = Math.max.apply(0, zs);
    top = top || 0; bot = bot || 0;
    var s = Math.min((W - 2 * pad) / Math.max(x1 - x0, 1e-6), (H - 2 * pad - top - bot) / Math.max(z1 - z0, 1e-6));
    var ox = (W - s * (x1 - x0)) / 2, oy = H - pad - bot - (H - 2 * pad - top - bot - s * (z1 - z0)) / 2;
    return { s: s, X: function (x) { return ox + (x - x0) * s; }, Y: function (z) { return oy - (z - z0) * s; } };
  };
  fr.supports = function (K, F, V, C) {
    F.sup.forEach(function (sp) {
      var p = F.nodes[sp.node], x = V.X(p[0]), y = V.Y(p[1]);
      if (sp.ux && sp.uz && sp.ry) { K.line(x - 22, y + 4, x + 22, y + 4, { stroke: C.text, 'stroke-width': 4 }); for (var k = -2; k <= 2; k++) K.line(x + k * 10, y + 5, x + k * 10 - 8, y + 15, { stroke: C.muted }); }
      else if (sp.ux && sp.uz) { K.poly([[x, y], [x - 15, y + 24], [x + 15, y + 24]], { fill: C.panel, stroke: C.text, 'stroke-width': 2 }); K.line(x - 22, y + 26, x + 22, y + 26, { stroke: C.muted }); }
      else if (sp.uz) { K.poly([[x, y], [x - 14, y + 20], [x + 14, y + 20]], { fill: C.panel, stroke: C.text, 'stroke-width': 2 }); K.circle(x - 7, y + 26, 5, { fill: 'none', stroke: C.text }); K.circle(x + 7, y + 26, 5, { fill: 'none', stroke: C.text }); K.line(x - 22, y + 32, x + 22, y + 32, { stroke: C.muted }); }
    });
  };
  /* mode: 'none' | 'def' | 'M' | 'V' | 'N'; o = {W,H,pad,top,sc (hệ số phóng đại/biên độ),dec,hinges} → trả view */
  fr.draw = function (K, F, sol, o) {
    var C = K.C(), V = fr.view(F, o.W, o.H, o.pad || 70, o.top || 0, o.bot || 0), mode = o.mode || 'none', i, k;
    var col = { M: C.red, V: C.green, N: C.purple, def: C.orange }[mode] || C.blue;
    function P(i) { return F.nodes[i]; }
    if (mode === 'def') F.el.forEach(function (e, ei) {
      var a = P(e.n[0]), b = P(e.n[1]), L = fr.len(F, ei), c = (b[0] - a[0]) / L, s = (b[1] - a[1]) / L, da = sol.d[e.n[0]], db = sol.d[e.n[1]], pts = [];
      var ua = da[0] * c + da[1] * s, va = -da[0] * s + da[1] * c, ub = db[0] * c + db[1] * s, vb = -db[0] * s + db[1] * c;
      for (k = 0; k <= 16; k++) { var t = k / 16, h1 = 1 - 3 * t * t + 2 * t * t * t, h2 = t - 2 * t * t + t * t * t, h3 = 3 * t * t - 2 * t * t * t, h4 = -t * t + t * t * t;
        var u = ua + (ub - ua) * t, v = va * h1 + da[2] * L * h2 + vb * h3 + db[2] * L * h4;
        pts.push([V.X(a[0] + (b[0] - a[0]) * t + o.sc * (u * c - v * s)), V.Y(a[1] + (b[1] - a[1]) * t + o.sc * (u * s + v * c))]); }
      K.poly(pts, { open: true, fill: 'none', stroke: col, 'stroke-width': 4 });
    });
    F.el.forEach(function (e) { var a = P(e.n[0]), b = P(e.n[1]); K.line(V.X(a[0]), V.Y(a[1]), V.X(b[0]), V.Y(b[1]), { stroke: mode === 'def' ? C.muted : C.blue, 'stroke-width': mode === 'def' ? 2 : 5, 'stroke-dasharray': mode === 'def' ? '6 5' : null }); });
    fr.supports(K, F, V, C);
    F.el.forEach(function (e) { [0, 1].forEach(function (j) { if (e.rel && e.rel[j]) { var a = P(e.n[0]), b = P(e.n[1]), p = P(e.n[j]), q = P(e.n[1 - j]), L = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)), t = 7 / V.s / L * 2.2;
      K.circle(V.X(p[0] + (q[0] - p[0]) * t), V.Y(p[1] + (q[1] - p[1]) * t), 6, { fill: C.bg, stroke: C.text, 'stroke-width': 2 }); } }); });
    if (mode === 'M' || mode === 'V' || mode === 'N') {
      var ds = F.el.map(function (e, ei) { return sol.diag(ei, 24); }), mx = 1e-9;
      ds.forEach(function (d) { d.forEach(function (p) { mx = Math.max(mx, Math.abs(p[mode])); }); });
      var amp = (o.amp || 60) / V.s * (o.k || 1);
      F.el.forEach(function (e, ei) {
        var a = P(e.n[0]), b = P(e.n[1]), L = sol.L[ei], c = (b[0] - a[0]) / L, s = (b[1] - a[1]) / L, sg = mode === 'M' ? -1 : 1, pts = [], base = [], best = 0;
        ds[ei].forEach(function (p, idx) { var t = p.x / L, v = sg * p[mode] / mx * amp, bx = a[0] + (b[0] - a[0]) * t, bz = a[1] + (b[1] - a[1]) * t;
          pts.push([V.X(bx - s * v), V.Y(bz + c * v)]); base.push([V.X(bx), V.Y(bz)]); if (Math.abs(p[mode]) > Math.abs(ds[ei][best][mode])) best = idx; });
        K.poly(base.concat(pts.slice().reverse()), { fill: mode === 'M' ? C.fillRed : mode === 'V' ? C.fillGreen : C.fillOrange, stroke: 'none' });
        K.poly(pts, { open: true, fill: 'none', stroke: col, 'stroke-width': 2.5 });
        var idxs = [0, ds[ei].length - 1]; if (best > 0 && best < ds[ei].length - 1) idxs.push(best);
        idxs.forEach(function (ix) { var p = ds[ei][ix], v = p[mode]; if (Math.abs(v) < 0.005 * mx + 1e-9) return; var q = pts[ix], off = ix === 0 ? -1 : ix === ds[ei].length - 1 ? 1 : 0;
          var nx = (-s) * sg * (v >= 0 ? 1 : -1), nz = c * sg * (v >= 0 ? 1 : -1);
          K.text(q[0] + (nx * 16) + off * 0, q[1] - nz * 16 + 6, MK.f(v, o.dec === undefined ? 1 : o.dec), { 'text-anchor': 'middle', 'font-size': 18, fill: col, 'font-weight': 600 }); });
      });
    }
    F.nodes.forEach(function (p, i) { K.circle(V.X(p[0]), V.Y(p[1]), 4, { fill: C.text }); });
    return V;
  };
})();
