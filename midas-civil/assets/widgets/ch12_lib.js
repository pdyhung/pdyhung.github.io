/* ch12_lib.js — Thư viện cầu đúc hẫng cho Chương 12 (KHÔNG phải widget). Nạp sau mk: widgets: ['mk','ch12_lib','ch12_xxx']
   MK.cb.P(o)             → bộ thông số mặc định (nhịp giữa 110 m, h trụ 6 m, h giữa 3 m, parabol bậc 2…) ghi đè bằng o
   MK.cb.h(x, P)          → chiều cao hộp tại khoảng cách x kể từ tim trụ (m)
   MK.cb.sec(x, P)        → {h, A, I, yt, yb, tb, tw}: mặt cắt hộp đơn giản (cánh trên B×tt, cánh dưới bb×tb, 2 sườn tw)
   MK.cb.segs(P)          → các đốt: [{name, a, b, L, mid}] (K0 nửa, K1…K12, nửa đốt hợp long)
   MK.cb.segW(P, a, b)    → {W, c}: trọng lượng (kN) và vị trí trọng tâm của đoạn dầm a–b (tích phân số)
   MK.cb.cant(P, k, o)    → mô hình công xôn: trụ + K0 + k đốt; o = {trav, travM, wet:{W,c}} → {m, sol, tip, Mroot, Vroot, dTip, xs}
   MK.cb.frame(P)         → khung cầu hoàn thiện: 72 phần tử dầm + 6 phần tử trụ (đánh số như tệp MCT) */
(function () {
  'use strict';
  var MK = window.MK, cb = MK.cb = {};
  cb.P = function (o) {
    var P = { Lc: 55, x0: 1.5, K0h: 7, segL: [3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4], hp: 6, hm: 3, n: 2, B: 10.5, bb: 5.5, tt: 0.3, tbP: 0.8, tbM: 0.25, twP: 0.6, twM: 0.4, gam: 25, E: 3.57e7, Ep: 2.77e7 };
    for (var k in (o || {})) P[k] = o[k];
    return P;
  };
  cb.h = function (x, P) {
    x = Math.abs(x); if (x <= P.x0) return P.hp; if (x >= P.Lc) return P.hm;
    var u = (x - P.x0) / (P.Lc - P.x0); return P.hm + (P.hp - P.hm) * Math.pow(1 - u, P.n);
  };
  cb.sec = function (x, P) {
    var h = cb.h(x, P), xi = P.hp > P.hm ? (h - P.hm) / (P.hp - P.hm) : 0;
    var tb = P.tbM + (P.tbP - P.tbM) * xi, tw = P.twM + (P.twP - P.twM) * xi, hw = h - P.tt - tb;
    var parts = [[P.B * P.tt, P.tt / 2, P.B * P.tt * P.tt * P.tt / 12], [2 * tw * hw, P.tt + hw / 2, 2 * tw * hw * hw * hw / 12], [P.bb * tb, h - tb / 2, P.bb * tb * tb * tb / 12]];
    var A = 0, S = 0; parts.forEach(function (p) { A += p[0]; S += p[0] * p[1]; });
    var yt = S / A, I = 0; parts.forEach(function (p) { I += p[2] + p[0] * Math.pow(p[1] - yt, 2); });
    return { h: h, A: A, I: I, yt: yt, yb: h - yt, tb: tb, tw: tw };
  };
  cb.segs = function (P) {
    var out = [{ name: 'K0 (nửa)', a: 0, b: P.K0h, L: P.K0h, mid: P.K0h / 2 }], x = P.K0h;
    P.segL.forEach(function (L, i) { out.push({ name: 'K' + (i + 1), a: x, b: x + L, L: L, mid: x + L / 2 }); x += L; });
    out.push({ name: 'HL (nửa)', a: x, b: P.Lc, L: P.Lc - x, mid: (x + P.Lc) / 2 });
    return out;
  };
  cb.segW = function (P, a, b) {
    var n = 40, h = (b - a) / n, W = 0, S = 0;
    for (var i = 0; i <= n; i++) { var x = a + i * h, w = (i === 0 || i === n) ? 1 : (i % 2 ? 4 : 2), A = cb.sec(x, P).A; W += w * A; S += w * A * x; }
    return { W: W * h / 3 * P.gam, c: S / W };
  };
  /* công xôn bên phải trụ: nút 0 = tim trụ (ngàm), nút tại 1,5 m, mép K0, đầu mỗi đốt */
  cb.cant = function (P, k, o) {
    o = o || {}; var xs = [0, P.x0, P.K0h], x = P.K0h, i;
    for (i = 0; i < k; i++) { x += P.segL[i]; xs.push(x); }
    var nodes = xs.map(function (v) { return [v, 0]; }), elems = [];
    for (var e = 0; e < xs.length - 1; e++) {
      var a = xs[e], b = xs[e + 1], s = cb.sec((a + b) / 2, P), sa = cb.sec(a, P), sb = cb.sec(b, P);
      elems.push({ n: [e, e + 1], E: P.E, A: s.A, I: s.I, type: 'beam', loads: [{ t: 'dist', dir: 'gz', w1: -P.gam * sa.A, w2: -P.gam * sb.A }] });
    }
    var tip = xs.length - 1, nodal = [], Fz = 0, My = 0;
    if (o.trav) { Fz -= o.trav; My -= (o.travM || 0); }
    if (o.wet) { Fz -= o.wet.W; My -= o.wet.W * o.wet.c; }
    if (Fz || My) nodal.push({ node: tip, Fz: Fz, My: My });
    var m = { nodes: nodes, elems: elems, sup: [{ node: 0, ux: 1, uz: 1, ry: 1 }], nodal: nodal };
    var sol = MK.fem.solve(m), r0 = sol.at(0, 0);
    return { m: m, sol: sol, tip: tip, xs: xs, Mroot: r0.M, Vroot: r0.V, dTip: sol.d[tip][1] };
  };
  /* bó cáp: st = {n, fpu, kj, mu, kw, L, ang, dset, Ep} → lực kích, hao ma sát (đầu xa), chiều dài ảnh hưởng của tụt neo */
  cb.dul = function (st) {
    var A = st.n * 98.7, alpha = st.ang * Math.PI / 180, s0 = st.kj * st.fpu;
    function sig(x) { return s0 * Math.exp(-(st.mu * alpha * x / st.L + st.kw * x)); }
    var sF = sig(st.L), gr = (s0 - sF) / st.L, dE = st.dset / 1000 * st.Ep, xs, sa0, sam;
    if (gr <= 0 || st.dset <= 0) { xs = 0; sa0 = s0; sam = sF; }
    else { xs = Math.sqrt(dE / gr); if (xs <= st.L) { sa0 = s0 - 2 * gr * xs; sam = sF; } else { xs = dE / (2 * gr * st.L) + st.L / 2; sa0 = s0 - 2 * gr * xs; sam = sF - 2 * gr * (xs - st.L); } }
    function after(x) { var s = sig(x), r = 2 * gr * (xs - x); return (xs > 0 && x < xs) ? s - r : s; }
    return { A: A, s0: s0, sF: sF, xs: xs, sa0: sa0, sam: sam, sig: sig, after: after, Pj: s0 * A / 1000, Pf: sF * A / 1000, P0: sa0 * A / 1000, Pm: sam * A / 1000 };
  };
  cb.stage = function (P, st) {
    var sg = cb.segs(P);
      var k = st.k, r = cb.cant(P, k), xs = r.xs, tipX = xs[xs.length - 1], i, j, Mg = [], Mp = [], dg = 0, dp = 0, tot = [];
      function Mps(x) { var cnt = 0; for (var q = 1; q <= k; q++) if (sg[q].b > x + 1e-9) cnt++; var s = cb.sec(x, P); return st.nt * st.Pt * cnt * (s.yt - st.cov); }
      var n = 110, h = tipX / n;
      for (i = 0; i < n; i++) {
        var x = (i + 0.5) * h, e = 0; while (e < xs.length - 2 && x > xs[e + 1]) e++;
        var mg = r.sol.at(e, x - xs[e]).M, mp = Mps(x), s2 = cb.sec(x, P);
        dg += mg / (P.E * s2.I) * (tipX - x) * h; dp += mp / (P.E * s2.I) * (tipX - x) * h;
      }
      var ptot = st.nt * st.Pt * k, sr = cb.sec(0, P), Mp0 = Mps(1e-6), Mg0 = r.Mroot, Mn = Mg0 + Mp0;
      /* ứng suất (MPa, kéo +): σ = −P/A − M·y/I tại thớ trên (M sagging dương gây nén trên) */
      var sT = (-ptot / sr.A + (-Mn * sr.yt / sr.I) * 1) / 1000, sB = (-ptot / sr.A + Mn * sr.yb / sr.I) / 1000;
      var cam = -(dg + dp) * (1 + st.phi);
      return { r: r, tipX: tipX, dg: dg, dp: dp, Mg0: Mg0, Mp0: Mp0, Mn: Mn, sT: sT, sB: sB, cam: cam, Mps: Mps, ptot: ptot, dfem: r.dTip };
  };
  /* khoảng cách nút nửa trái (nút 1…37): 2@1, 3@4, 2@1, 11@4, 3, 5.5, 1.5, 1.5, 5.5, 3, 11@4, 1 */
  cb.leftDist = [1, 1, 4, 4, 4, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 5.5, 1.5, 1.5, 5.5, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1];
  cb.frame = function (P) {
    var xl = [0]; cb.leftDist.forEach(function (d) { xl.push(xl[xl.length - 1] + d); });   /* 37 giá trị, nút 1…37 */
    var nodes = [], j; for (j = 0; j < 37; j++) nodes.push([xl[j], 0]);
    for (j = 0; j < 36; j++) nodes.push([250 - xl[j], 0]);      /* nút 38…73 */
    var conn = [], i;
    for (i = 1; i <= 36; i++) conn.push([i, i + 1]);
    for (i = 1; i <= 35; i++) conn.push([37 + i, 38 + i]);
    conn.push([73, 37]);
    var elems = [], info = [];
    function dp(x) { return Math.min(Math.abs(x - 70), Math.abs(x - 180)); }
    conn.forEach(function (c, ei) {
      var xa = nodes[c[0] - 1][0], xb = nodes[c[1] - 1][0], s = cb.sec(dp((xa + xb) / 2), P);
      var qa = P.gam * cb.sec(dp(xa), P).A, qb = P.gam * cb.sec(dp(xb), P).A;
      var h = s.h, beq = 12 * s.I / (h * h * h);
      elems.push({ n: [c[0] - 1, c[1] - 1], E: P.E, A: beq * h, I: s.I, type: 'beam', loads: [{ t: 'dist', dir: 'gz', w1: -qa, w2: -qb }] });
      info.push({ id: ei + 1, i: c[0], j: c[1], h: h, b: beq, A: s.A, I: s.I, q1: qa, q2: qb });
    });
    /* trụ: 22 → 74 → 75 → 76 ; 59 → 77 → 78 → 79 (z = −6; −7,5; −18) */
    var pz = [-6, -7.5, -18];
    [22, 59].forEach(function (top) {
      var prev = top;
      pz.forEach(function (z, q) {
        nodes.push([nodes[top - 1][0], z]); var nid = nodes.length, Ap = 3 * 6;
        elems.push({ n: [prev - 1, nid - 1], E: P.Ep, A: Ap, I: 6 * 27 / 12, type: 'beam', loads: [{ t: 'dist', dir: 'gz', w1: -P.gam * Ap, w2: -P.gam * Ap }] });
        info.push({ id: elems.length, i: prev, j: nid, pier: true }); prev = nid;
      });
    });
    return { nodes: nodes, elems: elems, info: info, sup: [{ node: 0, ux: 1, uz: 1 }, { node: 37, uz: 1 }, { node: 75, ux: 1, uz: 1, ry: 1 }, { node: 78, ux: 1, uz: 1, ry: 1 }] };
  };
})();
