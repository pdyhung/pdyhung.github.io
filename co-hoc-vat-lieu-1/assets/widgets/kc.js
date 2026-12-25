/* kc.js — Thư viện tính kết cấu dùng chung (trình duyệt: window.KC, nạp SAU 'co'; Node: require('../hinh_kc').KC).
   KHÔNG sửa khi viết chương. Dấu: lực dọc N > 0 là KÉO; V > 0 làm đoạn dầm quay THUẬN chiều kim đồng hồ; M > 0 căng thớ DƯỚI.
   dV/dx = −q (q > 0 hướng xuống), dM/dx = V.
   KC.truss({ nodes: {A:[0,0],…}, members: ['AB',['A','B1'],…], supports: {A:['x','y'], B:['y'], C:[[0.6,0.8]]}, loads: {C:[Fx,Fy]} })
     → { ok, why, N: {AB: …}, R: {A:[Rx,Ry]}, m, r, j }  (2D hoặc 3D; ok=false nếu siêu tĩnh, thiếu thanh hoặc biến hình)
     supports: 'x' | 'y' | 'z' hoặc vectơ phương phản lực. Khóa thanh: ghép tên hai nút theo thứ tự đã khai báo.
   KC.beam({ L, A: x gối 1, B: x gối 2 | fixed: 0 hoặc L (ngàm), P: [[x, P↓]], q: [[x1, x2, w1, w2]], M0: [[x, M ngược chiều kim đồng hồ > 0]] })
     → { R: [{x, F↑, M?}], V(x, phia), M(x, phia), zeros: [x có V đổi dấu], Vmax, Mmax:{x,v}, Mmin:{x,v}, xs: các điểm chia, pts(n) }
     phia = -1 lấy giá trị ngay bên trái, +1 (mặc định) ngay bên phải.
   KC.cable({ x: [0, x1, …, L], P: [P1, …], h: yB − yA, H }) → { y: [cao độ các nút, yA = 0], T: [lực căng từng đoạn], VA, VB, Tmax }
     (P hướng xuống, H thành phần ngang; phản lực đứng VA, VB hướng lên)
   KC.cableH({ x, P, h, i, y }) → H để nút i có cao độ y;  KC.cableHmax({ x, P, h, T }) → H để lực căng lớn nhất bằng T (nghiệm cáp căng) */
(function (root) {
  'use strict';
  var KC = {};
  /* Giải hệ vuông, chọn trụ; null nếu suy biến */
  KC.solve = function (A, b) {
    var n = b.length, M = A.map(function (r, i) { return r.concat(b[i]); }), i, j, k, p, t, mx = 0;
    A.forEach(function (r) { r.forEach(function (v) { mx = Math.max(mx, Math.abs(v)); }); });
    for (i = 0; i < n; i++) {
      for (p = i, j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
      if (Math.abs(M[p][i]) < 1e-9 * mx) return null;
      t = M[i]; M[i] = M[p]; M[p] = t;
      for (j = 0; j < n; j++) if (j !== i) { t = M[j][i] / M[i][i]; if (t) for (k = i; k <= n; k++) M[j][k] -= t * M[i][k]; }
    }
    return M.map(function (r, q) { return r[n] / r[q]; });
  };
  function ends(m) {
    if (Array.isArray(m)) return m;
    var t = m.match(/[A-Z][0-9']*/g); return [t[0], t[1]];
  }
  KC.ends = ends;
  KC.key = function (m) { return ends(m).join(''); };
  KC.truss = function (o) {
    var nm = Object.keys(o.nodes), d = o.nodes[nm[0]].length, mem = o.members.map(ends), sup = [], out = { N: {}, R: {}, ok: false, m: mem.length, j: nm.length };
    Object.keys(o.supports).forEach(function (k) { o.supports[k].forEach(function (s) {
      var u = Array.isArray(s) ? s : ['x', 'y', 'z'].slice(0, d).map(function (a) { return a === s ? 1 : 0; }), l = Math.hypot.apply(null, u);
      sup.push({ k: k, u: u.map(function (v) { return v / l; }) });
    }); });
    out.r = sup.length; var ne = d * nm.length, nu = mem.length + sup.length;
    if (nu !== ne) { out.why = nu < ne ? 'thiếu liên kết' : 'siêu tĩnh'; return out; }
    var A = [], b = [], i; for (i = 0; i < ne; i++) { A.push(new Array(nu).fill(0)); b.push(0); }
    mem.forEach(function (e, c) {
      var p = o.nodes[e[0]], q = o.nodes[e[1]], v = q.map(function (x, i) { return x - p[i]; }), l = Math.hypot.apply(null, v), a = nm.indexOf(e[0]), z = nm.indexOf(e[1]);
      v.forEach(function (x, i) { A[a * d + i][c] += x / l; A[z * d + i][c] -= x / l; });
    });
    sup.forEach(function (s, c) { var a = nm.indexOf(s.k); s.u.forEach(function (x, i) { A[a * d + i][mem.length + c] += x; }); });
    Object.keys(o.loads || {}).forEach(function (k) { o.loads[k].forEach(function (x, i) { b[nm.indexOf(k) * d + i] -= x; }); });
    var X = KC.solve(A, b); if (!X) { out.why = 'biến hình'; return out; }
    out.ok = true; var cl = function (x) { return Math.abs(x) < 1e-8 ? 0 : x; };
    mem.forEach(function (e, c) { out.N[e.join('')] = cl(X[c]); });
    sup.forEach(function (s, c) { var R = out.R[s.k] || (out.R[s.k] = new Array(d).fill(0)); s.u.forEach(function (x, i) { R[i] = cl(R[i] + x * X[mem.length + c]); }); });
    return out;
  };
  KC.beam = function (o) {
    var P = (o.P || []).slice(), q = (o.q || []).filter(function (a) { return a[1] - a[0] > 1e-9; }), M0 = (o.M0 || []).slice(), R = [], S = 0, SM = 0, L = o.L;
    var W = function (a) { var l = a[1] - a[0]; return [l * (a[2] + a[3]) / 2, l * l * (a[2] + 2 * a[3]) / 6]; };      // hợp lực, mômen quanh đầu trái đoạn
    P.forEach(function (p) { S += p[1]; SM += p[0] * p[1]; });
    q.forEach(function (a) { var w = W(a); S += w[0]; SM += w[0] * a[0] + w[1]; });
    M0.forEach(function (m) { SM -= m[1]; });       // SM: mômen thuận chiều quanh x = 0
    if (o.fixed != null) R.push({ x: o.fixed, F: S, M: SM - S * o.fixed });
    else { var FB = (SM - S * o.A) / (o.B - o.A); R.push({ x: o.A, F: S - FB }, { x: o.B, F: FB }); }
    R.forEach(function (r) { P.push([r.x, -r.F]); if (r.M != null) M0.push([r.x, r.M]); });
    var on = function (a, x, s) { return s < 0 ? a < x - 1e-9 : a <= x + 1e-9; }, z = function (v) { return Math.abs(v) < 1e-9 ? 0 : v; };
    function part(a, x) { var l = a[1] - a[0], t = Math.min(Math.max(x - a[0], 0), l), w = a[2] + (a[3] - a[2]) * t / l; return { F: t * (a[2] + w) / 2, m: t * t * (a[2] + 2 * w) / 6, t: t }; }
    var B = { R: R, L: L };
    B.V = function (x, s) { var v = 0; P.forEach(function (p) { if (on(p[0], x, s)) v -= p[1]; }); q.forEach(function (a) { v -= part(a, x).F; }); return z(v); };
    B.M = function (x, s) { var m = 0; P.forEach(function (p) { if (on(p[0], x, s)) m -= p[1] * (x - p[0]); }); M0.forEach(function (c) { if (on(c[0], x, s)) m -= c[1]; }); q.forEach(function (a) { var g = part(a, x); if (g.F || g.m) m -= g.F * (x - a[0]) - g.m; }); return z(m); };
    var xs = [0, L]; P.concat(M0).forEach(function (p) { xs.push(p[0]); }); q.forEach(function (a) { xs.push(a[0], a[1]); });
    xs = xs.sort(function (a, b) { return a - b; }).filter(function (x, i, a) { return !i || x - a[i - 1] > 1e-9; }); B.xs = xs;
    B.zeros = [];
    xs.forEach(function (x, i) {
      if (i && i < xs.length - 1 && B.V(x, -1) * B.V(x, 1) <= 0 && (B.V(x, -1) || B.V(x, 1))) B.zeros.push(x);
      if (i === xs.length - 1) return;
      var a = x, b = xs[i + 1], n = 24, k, u, v; for (k = 0; k < n; k++) {
        u = a + (b - a) * k / n; v = a + (b - a) * (k + 1) / n; var fu = B.V(u, 1), fv = B.V(v, -1);
        if (fu * fv < 0) { for (var t = 0; t < 60; t++) { var c = (u + v) / 2; if (B.V(c, 1) * fu > 0) u = c; else v = c; } B.zeros.push((u + v) / 2); }
        else if (fv === 0 && fu !== 0 && k < n - 1) B.zeros.push(v);
      }
    });
    B.zeros.sort(function (a, b) { return a - b; });
    var mx = { x: 0, v: -Infinity }, mn = { x: 0, v: Infinity }, vm = 0;
    xs.concat(B.zeros).forEach(function (x) { [-1, 1].forEach(function (s) { if ((x === 0 && s < 0) || (x === L && s > 0)) return; var m = B.M(x, s); if (m > mx.v + 1e-9) mx = { x: x, v: m }; if (m < mn.v - 1e-9) mn = { x: x, v: m }; vm = Math.max(vm, Math.abs(B.V(x, s))); }); });
    B.Mmax = mx; B.Mmin = mn; B.Vmax = vm;
    /* các điểm vẽ biểu đồ [[x, V, M], …], có bước nhảy tại điểm chia */
    B.pts = function (n) { var p = [[0, 0, 0]]; n = n || 24; for (var i = 0; i < xs.length - 1; i++) for (var k = 0; k <= n; k++) { var x = xs[i] + (xs[i + 1] - xs[i]) * k / n, s = k === 0 ? 1 : -1; p.push([x, B.V(x, s), B.M(x, s)]); } p.push([L, 0, 0]); return p; };
    return B;
  };
  KC.cable = function (o) {
    var x = o.x, n = x.length - 1, L = x[n] - x[0], h = o.h || 0, s = 0, i, y = [0], T = [];
    o.P.forEach(function (p, k) { s += p * (x[n] - x[k + 1]); });
    var VA = (s - o.H * h) / L, S = o.P.reduce(function (a, b) { return a + b; }, 0), v = VA;      // ΣM_B: VA·L + H·h = ΣP(L − x)
    for (i = 0; i < n; i++) { y.push(y[i] - v / o.H * (x[i + 1] - x[i])); T.push(Math.hypot(o.H, v)); if (i < n - 1) v -= o.P[i]; }
    return { y: y, T: T, VA: VA, VB: S - VA, H: o.H, Tmax: Math.max.apply(null, T) };
  };
  KC.cableH = function (o) {      // độ võng dưới dây cung tỉ lệ nghịch với H
    var r = KC.cable({ x: o.x, P: o.P, h: o.h, H: 1 }), n = o.x.length - 1, ch = (o.h || 0) * (o.x[o.i] - o.x[0]) / (o.x[n] - o.x[0]);
    return (ch - r.y[o.i]) / (ch - o.y);
  };
  KC.cableHmax = function (o) {
    var f = function (H) { return KC.cable({ x: o.x, P: o.P, h: o.h, H: H }).Tmax - o.T; }, b = o.T, a = b, i;
    for (i = 0; i < 4000 && f(a) > 0; i++) a -= o.T / 4000; if (a <= 0) return null;      // chưa có H nào đủ nhỏ
    b = Math.min(o.T, a + o.T / 4000); if (f(b) <= 0) return b; for (i = 0; i < 80; i++) { var c = (a + b) / 2; if (f(c) > 0) b = c; else a = c; } return (a + b) / 2;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = KC; else root.KC = KC;
})(typeof window !== 'undefined' ? window : this);
