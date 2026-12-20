/* ch13_lib.js — Mô hình dùng chung của Chương 13 (cầu dây văng / Extradosed): dùng được cả trong trình duyệt (cần mk.js) lẫn Node (CH13.MK = MK).
   CH13.stay(p) → mô hình MK.fem nửa cầu đối xứng một tháp: dầm x = −90…90 (19 nút, cách 10 m), tháp tại x = 0, 4 cặp dây trái/phải.
   p: q (kN/m, tải một mặt phẳng dây), h (cao độ neo cao nhất trên tháp, m), xa (vị trí neo trên dầm), fr (tỉ lệ cao độ neo trên tháp), Ed Ad Id Et At It Ec Ac.
   CH13.ulf(p) → điều chỉnh lực căng: hệ số x[k] (kN) để chuyển vị đứng tại các điểm neo bằng 0; trả s0 (chưa căng), sf (đã căng), T (lực dây tổng), …
   CH13.live(p, u, qL) → số gia khi hoạt tải qL (kN/m) phủ nửa trái dầm. */
(function (root) {
  'use strict';
  var CH13 = {};
  function MK() { return CH13.MK || root.MK; }
  CH13.def = { q: 91.5, h: 40, xa: [20, 40, 60, 80], fr: [0.7, 0.8, 0.9, 1], Ed: 3.6057e7, Ad: 3.4, Id: 4.533, Et: 3.9944e7, At: 8.75, It: 8.93, Ec: 1.97e8, Ac: 0.00672 };
  function P(p) { var o = {}, k; for (k in CH13.def) o[k] = CH13.def[k]; for (k in p || {}) if (p[k] !== undefined) o[k] = p[k]; return o; }
  CH13.P = P;
  CH13.stay = function (p0) {
    var p = P(p0), nodes = [], elems = [], i, k, n = p.xa.length;
    for (i = 0; i <= 18; i++) nodes.push([-90 + 10 * i, 0]);
    var tIdx = [9], tz = p.fr.map(function (f) { return p.h * f; });
    nodes.push([0, tz[0] / 2]); tIdx.push(nodes.length - 1);
    tz.forEach(function (z) { nodes.push([0, z]); tIdx.push(nodes.length - 1); });
    for (i = 0; i < 18; i++) elems.push({ n: [i, i + 1], E: p.Ed, A: p.Ad, I: p.Id, type: 'beam', loads: [{ t: 'dist', dir: 'gz', w1: -p.q }] });
    for (i = 0; i < tIdx.length - 1; i++) elems.push({ n: [tIdx[i], tIdx[i + 1]], E: p.Et, A: p.At, I: p.It, type: 'beam', loads: [] });
    var cab = [];
    p.xa.forEach(function (xa, k2) {
      [-1, 1].forEach(function (s) {
        var d = (s * xa + 90) / 10, t = tIdx[k2 + 2];
        elems.push({ n: [d, t], E: p.Ec, A: p.Ac, type: 'truss', loads: [] });
        cab.push({ k: k2, s: s, e: elems.length - 1, d: d, t: t });
      });
    });
    return { nodes: nodes, elems: elems, sup: [{ node: 0, uz: 1 }, { node: 9, ux: 1, uz: 1 }, { node: 18, uz: 1 }], nodal: [], cab: cab, tIdx: tIdx, p: p, nDeck: 18 };
  };
  CH13.dir = function (m, c) { var a = m.nodes[c.d], b = m.nodes[c.t], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { ux: (b[0] - a[0]) / L, uz: (b[1] - a[1]) / L, L: L, alpha: Math.atan2(b[1] - a[1], Math.abs(b[0] - a[0])) }; };
  function solve(m, nodal, noq) {
    var mm = {}, k; for (k in m) mm[k] = m[k];
    mm.nodal = nodal; if (noq) mm.elems = m.elems.map(function (e) { var o = {}, j; for (j in e) o[j] = e[j]; o.loads = []; return o; });
    return MK().fem.solve(mm);
  }
  CH13.solve = solve;
  CH13.unitF = function (m, k, f) {
    var F = []; m.cab.filter(function (c) { return c.k === k; }).forEach(function (c) { var d = CH13.dir(m, c); F.push({ node: c.d, Fx: f * d.ux, Fz: f * d.uz }); F.push({ node: c.t, Fx: -f * d.ux, Fz: -f * d.uz }); });
    return F;
  };
  CH13.gauss = function (M) {
    var n = M.length, i, r, c, pv, t, f;
    for (i = 0; i < n; i++) {
      pv = i; for (r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[pv][i])) pv = r;
      t = M[i]; M[i] = M[pv]; M[pv] = t;
      for (r = 0; r < n; r++) { if (r === i) continue; f = M[r][i] / M[i][i]; for (c = i; c <= n; c++) M[r][c] -= f * M[i][c]; }
    }
    return M.map(function (row, j) { return row[n] / row[j]; });
  };
  CH13.ulf = function (p0) {
    var m = CH13.stay(p0), n = m.p.xa.length, s0 = solve(m, [], false), k, anchors = [];
    for (k = 0; k < n; k++) anchors.push(m.cab.filter(function (c) { return c.k === k && c.s === -1; })[0].d);
    var b = anchors.map(function (d) { return -s0.d[d][1]; });
    var A = []; for (k = 0; k < n; k++) { var su = solve(m, CH13.unitF(m, k, 1), true); A.push(anchors.map(function (d) { return su.d[d][1]; })); }
    var M = anchors.map(function (_, j) { return A.map(function (r) { return r[j]; }).concat([b[j]]); });
    var x = CH13.gauss(M), F = []; x.forEach(function (v, k2) { F = F.concat(CH13.unitF(m, k2, v)); });
    var sf = solve(m, F, false);
    var T = [], Tv = [];
    for (k = 0; k < n; k++) { var c = m.cab.filter(function (cc) { return cc.k === k && cc.s === -1; })[0]; var t = x[k] + sf.at(c.e, 0).N; T.push(t); Tv.push(t * Math.sin(CH13.dir(m, c).alpha)); }
    return { m: m, x: x, s0: s0, sf: sf, T: T, Tv: Tv, anchors: anchors, F: F };
  };
  CH13.Mdeck = function (m, s, nseg) {
    var out = [], e, j; nseg = nseg || 4;
    for (e = 0; e < m.nDeck; e++) for (j = 0; j <= nseg; j++) { if (e > 0 && j === 0) continue; out.push({ x: m.nodes[e][0] + 10 * j / nseg, M: s.at(e, 10 * j / nseg).M }); }
    return out;
  };
  CH13.live = function (p0, qL, nLoaded) {
    var m = CH13.stay(p0), mm = {}, k; for (k in m) mm[k] = m[k];
    mm.elems = m.elems.map(function (e, i) { var o = {}, j; for (j in e) o[j] = e[j]; o.loads = i < (nLoaded || 9) ? [{ t: 'dist', dir: 'gz', w1: -qL }] : []; return o; });
    var s = MK().fem.solve(mm), left = m.cab.filter(function (c) { return c.s === -1; });
    var dN = left.map(function (c) { return s.at(c.e, 0).N; });
    var Tv = m.cab.map(function (c) { return s.at(c.e, 0).N * Math.sin(CH13.dir(m, c).alpha); });
    var tot = Tv.reduce(function (a, b2) { return a + b2; }, 0);
    return { m: m, s: s, dN: dN, share: tot / (qL * 10 * (nLoaded || 9)), top: s.d[m.tIdx[m.tIdx.length - 1]][0] };
  };
  /* Vòm parabol có thanh căng: dầm (thanh căng) 0…n, vòm n+1…2n−1 (hai đầu trùng nút dầm), thanh treo tại các nút 1…n−1. nq: số khoang dầm đặt tải q từ trái. */
  CH13.tied = function (p) {
    var nodes = [], elems = [], n = p.n, dx = p.L / n, i;
    for (i = 0; i <= n; i++) nodes.push([i * dx, 0]);
    for (i = 1; i < n; i++) nodes.push([i * dx, 4 * p.f * i * dx * (p.L - i * dx) / (p.L * p.L)]);
    var A = function (i2) { return i2 === 0 ? 0 : (i2 === n ? n : n + i2); };
    for (i = 0; i < n; i++) elems.push({ n: [i, i + 1], E: 2.1e8, A: 0.15, I: 0.02, type: 'beam', loads: i < p.nq ? [{ t: 'dist', dir: 'gz', w1: -p.q }] : [] });
    for (i = 0; i < n; i++) elems.push({ n: [A(i), A(i + 1)], E: 2.1e8, A: 0.2, I: 0.05, type: 'beam', loads: [] });
    var hang = []; for (i = 1; i < n; i++) { elems.push({ n: [i, A(i)], E: 1.97e8, A: 0.003, type: 'truss', loads: [] }); hang.push(elems.length - 1); }
    return { nodes: nodes, elems: elems, sup: [{ node: 0, ux: 1, uz: 1 }, { node: n, uz: 1 }], nodal: [], hang: hang, n: n };
  };
  /* Vòm ba khớp parabol (khớp ở đỉnh), tải nút thẳng đứng p (kN/m theo phương ngang) phủ nửa trái nếu half = true */
  CH13.three = function (p) {
    var nodes = [], elems = [], n = p.n, dx = p.L / n, i, nodal = [];
    for (i = 0; i <= n; i++) nodes.push([i * dx, 4 * p.f * i * dx * (p.L - i * dx) / (p.L * p.L)]);
    for (i = 0; i < n; i++) elems.push({ n: [i, i + 1], E: 2.1e8, A: 0.2, I: 0.05, type: 'beam', rel: i === n / 2 - 1 ? [false, true] : [false, false], loads: [] });
    for (i = 0; i <= n; i++) {
      var tr = (i === 0 || i === n) ? dx / 2 : dx;
      if (p.half) { if (i < n / 2) nodal.push({ node: i, Fz: -p.p * tr }); else if (i === n / 2) nodal.push({ node: i, Fz: -p.p * dx / 2 }); }
      else nodal.push({ node: i, Fz: -p.p * tr });
    }
    return { nodes: nodes, elems: elems, sup: [{ node: 0, ux: 1, uz: 1 }, { node: n, ux: 1, uz: 1 }], nodal: nodal };
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = CH13; else root.CH13 = CH13;
})(typeof window !== 'undefined' ? window : globalThis);
