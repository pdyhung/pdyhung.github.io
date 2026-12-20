/* pk.js — Thư viện địa kỹ thuật dùng chung của sách PLAXIS 2D (KHÔNG phải widget). Nạp sau mk.js: widgets: ['mk', 'pk', 'chNN_ten'].
   Trong Node: const { MK, PK } = require('./_plaxis'). Đơn vị kN, m, độ, ngày. Độ sâu z dương hướng XUỐNG từ mặt đất. Nén là dương.
   Đây là mô hình đơn giản để hiểu và đối chiếu, KHÔNG thay PLAXIS.
   PK.GW = 10 (kN/m³)
   PK.stress(layers, gwl, z, q) → {sv, u, sve, layer}; layers = [{h, gu, gs, c, phi, K0, name}] (gu = γunsat, gs = γsat; lớp cuối kéo dài vô hạn)
   PK.K0(phi), PK.Ka(phi), PK.Kp(phi); PK.pa(sve, c, phi), PK.pp(sve, c, phi)  (Rankine, pa ≥ 0)
   PK.wall(o) → tường trên gối đàn hồi–dẻo, tính lần lượt theo giai đoạn. o = { L (dài tường), EI, layers (thêm kh: hệ số nền kN/m³ mỗi lớp), q,
       gwl (mực nước phía đất), seep: true|false (thấm quanh chân tường hay thủy tĩnh), dz: 0.5,
       stages: [{ name, exc (độ sâu đào), gwf (mực nước trong hố, mặc định = max(exc, gwl)), struts: [{ z, k (kN/m/m), N0 (lực kích trước kN/m) }] }] }
       struts của mỗi giai đoạn = danh sách thanh chống ĐANG CÓ trong giai đoạn đó (so khớp theo z; lắp ở giai đoạn nào thì bắt đầu chịu lực từ chuyển vị của giai đoạn trước).
       → [{ name, ok, z[], w[] (m, dương = vào hố), M[] (kNm/m, dương = căng phía hố), Q[], pb[], pf[] (áp lực hữu hiệu sau, trước), ub[], uf[], N: [{z, N (kN/m)}], wmax, Mmax, Mmin }]
   PK.strutK(E, A, Ls, Lhalf) = E·A/(Ls·Lhalf) (kN/m trên mỗi mét tường)
   PK.txMC({E, nu, c, phi, psi}, s3) → {qf, at(ea) → {q, ev}};  PK.txHS({E50ref, Eurref, m, pref, Rf, c, phi}, s3) → {E50, Eur, qf, qa, eps(q), q(eps)}
   PK.consU(Tv) độ cố kết trung bình (0..1); PK.consUz(Z, Tv) = u/u0 tại Z = z/Hdr (0 ở mặt thoát nước, 1 ở biên không thấm)
   PK.seep({ B2 (nửa bề rộng hố), R (bề rộng phía đất), toe (chân tường, tính từ mực nước ngoài), dh (chênh mực nước = độ sâu đáy hố dưới mực nước ngoài), T (đáy lớp thấm), d (cạnh lưới) })
       → { h[j][i] (cột áp, 0 phía ngoài, −dh tại đáy hố; null = ngoài miền), xs, zs, iw, qk (lưu lượng/k cho nửa hố), qin, hToe, iExit (gradien ra trung bình sát tường) }
   PK.bishop({ H, beta, c, phi, g, ru, xc, yc, R, n }) → F (null nếu cung không cắt mái); PK.bishopMin({H, beta, c, phi, g, ru}) → {F, xc, yc, R}. Gốc tọa độ ở chân mái, y lên, mái dốc lên về phía +x.
   PK.fe({ W, H, nx, ny, type: 3|6, E, nu, q, bq, full }) → miền phẳng W×H, đáy ngàm, hai bên trượt, tải đều q trên bề rộng bq tính từ trái. → { wmax, w[] (lún mặt), xs, ndof, nel, nodes, els, u }
   PK.peck({type:'sand'|'soft'|'stiff', g, H, phi, su}) → {p, zt, zb} (bao áp lực hình thang: tăng tới zt, đều đến zb, giảm về H; cát: chữ nhật)
   PK.sec.wall(t, E) / PK.sec.piles(D, s, E) / PK.sec.sheet(A cm²/m, I cm⁴/m, E) → {EA, EI, d (bề dày tương đương √12EI/EA)}
   Vẽ: PK.col(C, i) màu lớp đất i; PK.layers(K, {x, w, y0, s, layers, zmax}) vẽ cột/khối địa tầng; PK.water(K, x1, x2, y) đường mực nước có tam giác; */
(function () {
  'use strict';
  var PK = window.PK = { GW: 10 }, D = Math.PI / 180;
  PK.stress = function (ly, gwl, z, q) {
    var sv = q || 0, top = 0, i, l = ly[0];
    for (i = 0; i < ly.length; i++) {
      l = ly[i]; var bot = i === ly.length - 1 ? Infinity : top + l.h, b = Math.min(z, bot);
      if (b > top) { var dry = Math.max(0, Math.min(b, gwl) - top); sv += dry * l.gu + (b - top - dry) * l.gs; }
      if (z <= bot) break; top = bot;
    }
    if (gwl < 0) sv += -gwl * PK.GW;
    var u = Math.max(0, z - gwl) * PK.GW;
    return { sv: sv, u: u, sve: sv - u, layer: Math.min(i, ly.length - 1) };
  };
  PK.K0 = function (p) { return 1 - Math.sin(p * D); };
  PK.Ka = function (p) { return Math.pow(Math.tan((45 - p / 2) * D), 2); };
  PK.Kp = function (p) { return Math.pow(Math.tan((45 + p / 2) * D), 2); };
  PK.pa = function (s, c, p) { var k = PK.Ka(p); return Math.max(0, k * s - 2 * c * Math.sqrt(k)); };
  PK.pp = function (s, c, p) { var k = PK.Kp(p); return k * Math.max(0, s) + 2 * c * Math.sqrt(k); };
  PK.strutK = function (E, A, Ls, Lh) { return E * A / (Ls * Lh); };

  /* Giải hệ đối xứng dạng băng: A[i][j-i], j = i..i+bw. Cholesky LDLt */
  function bandSolve(A, b, bw) {
    var n = b.length, i, j, k, x = b.slice();
    for (i = 0; i < n; i++) {
      var p = A[i][0]; if (!(p > 1e-14)) return null;
      for (j = 1; j <= bw && i + j < n; j++) {
        var f = A[i][j] / p; if (!f) continue;
        for (k = j; k <= bw && i + k < n; k++) A[i + j][k - j] -= f * A[i][k];
        x[i + j] -= f * x[i];
      }
    }
    for (i = n - 1; i >= 0; i--) { for (j = 1; j <= bw && i + j < n; j++) x[i] -= A[i][j] * x[i + j]; x[i] /= A[i][0]; }
    return x;
  }
  PK.bandSolve = bandSolve;

  PK.wall = function (o) {
    var n = Math.max(8, Math.round(o.L / (o.dz || 0.5))), dz = o.L / n, EI = o.EI, nn = n + 1, i, q = o.q || 0;
    var w = new Array(2 * nn).fill(0), inst = {}, out = [], gwl = o.gwl === undefined ? 1e3 : o.gwl;
    var a = 12 * EI / Math.pow(dz, 3), b = 6 * EI / dz / dz, c = 4 * EI / dz, d = 2 * EI / dz;
    var KE = [[a, b, -a, b], [b, c, -b, d], [-a, -b, a, -b], [b, d, -b, c]];
    o.stages.forEach(function (S) {
      var H = S.exc || 0, gwf = S.gwf === undefined ? Math.max(H, gwl) : S.gwf, N = [], ks = {}, w0 = w.slice();
      var hb = Math.max(0, o.L - gwl), hf = Math.max(0, o.L - gwf);
      var toe = o.seep && hb + hf > 0 && hb > 0 && hf > 0 ? 2 * PK.GW * hb * hf / (hb + hf) : null;
      (S.struts || []).forEach(function (t) { var k = Math.round(t.z / dz); if (!inst[t.z]) inst[t.z] = w0[2 * k]; ks[k] = { k: t.k, w0: inst[t.z], N0: t.N0 || 0, z: t.z }; });
      Object.keys(inst).forEach(function (z) { if (!(S.struts || []).some(function (t) { return String(t.z) === z; })) delete inst[z]; });
      for (i = 0; i < nn; i++) {
        var z = i * dz, B = PK.stress(o.layers, gwl, z, q), l = o.layers[B.layer], tr = (i === 0 || i === n ? 0.5 : 1) * dz;
        var ub = toe === null ? Math.max(0, z - gwl) * PK.GW : (hb ? toe * Math.max(0, z - gwl) / hb : 0);
        var sb = Math.max(0, B.sv - ub), K0 = l.K0 === undefined ? PK.K0(l.phi) : l.K0, e = { tr: tr, kh: l.kh, ub: ub, uf: 0, f: false };
        e.pb0 = K0 * sb; e.pba = PK.pa(sb, l.c, l.phi); e.pbp = PK.pp(sb, l.c, l.phi);
        var fr = i > 0 && Math.abs(z - H) < 1e-9 ? 0.5 : (z > H ? 1 : 0); if (H === 0) fr = 1;
        if (fr) {
          var svT = PK.stress(o.layers, gwf, z, 0).sv - PK.stress(o.layers, gwf, H, 0).sv;
          var uf = toe === null ? Math.max(0, z - gwf) * PK.GW : (hf ? toe * Math.max(0, z - gwf) / hf : 0);
          if (gwf < H) svT += (H - gwf) * PK.GW;
          var sf = Math.max(0, svT + (H === 0 ? q : 0) - uf); e.f = true; e.fr = fr; e.uf = uf; e.pf0 = K0 * sf; e.pfa = PK.pa(sf, l.c, l.phi); e.pfp = PK.pp(sf, l.c, l.phi);
        }
        N.push(e);
      }
      function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
      function pres(e, wi) { return { b: clamp(e.pb0 - e.kh * wi, e.pba, e.pbp), f: e.f ? clamp(e.pf0 + e.kh * wi, e.pfa, e.pfp) : 0 }; }
      function resid(x) {
        var R = new Array(2 * nn).fill(0), j, p, r;
        for (j = 0; j < n; j++) for (p = 0; p < 4; p++) for (r = 0; r < 4; r++) R[2 * j + p] -= KE[p][r] * x[2 * j + r];
        for (j = 0; j < nn; j++) { var e = N[j], P = pres(e, x[2 * j]); R[2 * j] += e.tr * (P.b + e.ub - (e.f ? e.fr * (P.f + e.uf) : 0)); if (ks[j]) R[2 * j] -= ks[j].N0 + ks[j].k * (x[2 * j] - ks[j].w0); }
        return R;
      }
      function nrm(R) { var s = 0; R.forEach(function (v, j) { s += j % 2 ? v * v / dz / dz : v * v; }); return Math.sqrt(s); }
      var R = resid(w), e0 = nrm(R), ok = false, it, scale = N.reduce(function (s, e) { return s + e.tr * (e.pb0 + e.ub); }, 1);
      for (it = 0; it < 300; it++) {
        if (e0 < 1e-7 * scale) { ok = true; break; }
        var A = []; for (i = 0; i < 2 * nn; i++) A.push([0, 0, 0, 0]);
        for (var j = 0; j < n; j++) for (var p = 0; p < 4; p++) for (var r = p; r < 4; r++) A[2 * j + p][r - p] += KE[p][r];
        for (j = 0; j < nn; j++) {
          var e = N[j], vb = e.pb0 - e.kh * w[2 * j], vf = e.f ? e.pf0 + e.kh * w[2 * j] : 0, t = 1e-5 * e.kh * e.tr;
          if (vb > e.pba && vb < e.pbp) t += e.kh * e.tr; if (e.f && vf > e.pfa && vf < e.pfp) t += e.kh * e.tr * e.fr;
          if (ks[j]) t += ks[j].k; A[2 * j][0] += t;
        }
        var dx = bandSolve(A, R, 3); if (!dx) break;
        var s = 1, x, R2, e1;
        for (var h = 0; h < 12; h++) { x = w.map(function (v, m) { return v + s * dx[m]; }); R2 = resid(x); e1 = nrm(R2); if (e1 < e0 * (1 - 1e-4 * s)) break; s /= 2; }
        w = x; R = R2; e0 = e1; if (Math.abs(w[0]) > 5 || Math.abs(w[2 * n]) > 5) break;
      }
      if (!ok && e0 < 1e-4 * scale) ok = true;
      var res = { name: S.name || '', exc: H, gwf: gwf, ok: ok, it: it, z: [], w: [], M: [], Q: [], pb: [], pf: [], ub: [], uf: [], N: [] }, Q = 0, M = [], V = [];
      for (j = 0; j < nn; j++) {
        var y = j < n ? [w[2 * j], w[2 * j + 1], w[2 * j + 2], w[2 * j + 3]] : [w[2 * j - 2], w[2 * j - 1], w[2 * j], w[2 * j + 1]], row = j < n ? 1 : 3, mm = 0, vv = 0;
        for (r = 0; r < 4; r++) { mm += KE[row][r] * y[r]; vv += KE[0][r] * y[r]; }
        M.push(j < n ? mm : -mm); V.push(vv);
      }
      for (j = 0; j < nn; j++) { var P = pres(N[j], w[2 * j]); res.z.push(j * dz); res.w.push(w[2 * j]); res.M.push(M[j]); res.Q.push(-V[j]); res.pb.push(P.b); res.pf.push(P.f); res.ub.push(N[j].ub); res.uf.push(N[j].uf); }
      Object.keys(ks).forEach(function (k) { res.N.push({ z: ks[k].z, N: ks[k].N0 + ks[k].k * (w[2 * k] - ks[k].w0) }); });
      res.N.sort(function (x, y) { return x.z - y.z; });
      res.wmax = Math.max.apply(null, res.w); res.Mmax = Math.max.apply(null, res.M); res.Mmin = Math.min.apply(null, res.M);
      out.push(res);
    });
    return out;
  };

  PK.txMC = function (s, s3) {
    var sn = Math.sin(s.phi * D), cs = Math.cos(s.phi * D), sp = Math.sin((s.psi || 0) * D), qf = (2 * s.c * cs + 2 * s3 * sn) / (1 - sn), ey = qf / s.E;
    return { qf: qf, ey: ey, at: function (e) { var el = Math.min(e, ey), pl = Math.max(0, e - ey); return { q: s.E * el, ev: (1 - 2 * s.nu) * el - 2 * sp / (1 - sp) * pl }; } };
  };
  PK.txHS = function (s, s3) {
    var sn = Math.sin(s.phi * D), cs = Math.cos(s.phi * D), pr = s.pref || 100, f = Math.pow((s.c * cs + s3 * sn) / (s.c * cs + pr * sn), s.m), Rf = s.Rf || 0.9;
    var E50 = s.E50ref * f, Eur = (s.Eurref || 3 * s.E50ref) * f, qf = (2 * s.c * cs + 2 * s3 * sn) / (1 - sn), qa = qf / Rf, Ei = 2 * E50 / (2 - Rf);
    return { E50: E50, Eur: Eur, Ei: Ei, qf: qf, qa: qa, eps: function (q) { return q >= qf ? Infinity : q / (1 - q / qa) / Ei; }, q: function (e) { return Math.min(qf, e * Ei / (1 + e * Ei / qa)); } };
  };

  PK.consUz = function (Z, Tv) { if (Tv <= 0) return 1; var s = 0; for (var m = 0; m < 200; m++) { var M = Math.PI * (2 * m + 1) / 2, t = Math.exp(-M * M * Tv); s += 2 / M * Math.sin(M * Z) * t; if (t < 1e-12) break; } return s; };
  PK.consU = function (Tv) { if (Tv <= 0) return 0; if (Tv < 1e-3) return Math.sqrt(4 * Tv / Math.PI); var s = 0; for (var m = 0; m < 400; m++) { var M = Math.PI * (2 * m + 1) / 2, t = Math.exp(-M * M * Tv); s += 2 / (M * M) * t; if (t < 1e-14) break; } return 1 - s; };

  PK.seep = function (o) {
    var d = o.d || 1, nl = Math.max(2, Math.round(o.B2 / d)), nr = Math.max(3, Math.round(o.R / d)), nz = Math.round(o.T / d), je = Math.round(o.dh / d), jt = Math.round(o.toe / d);
    /* tâm ô: cột 0..nl-1 trong hố, nl..nl+nr-1 ngoài; hàng j có tâm ở (j+.5)d. Biên trên: cột áp cho trước ở mặt ô (độ dẫn 2) */
    var nx = nl + nr, idx = [], h = [], i, j, n = 0, map = [];
    for (j = 0; j < nz; j++) { idx.push([]); for (i = 0; i < nx; i++) idx[j].push(i < nl && j < je ? -1 : 1); }
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) if (idx[j][i] > 0) { idx[j][i] = n++; map.push([j, i]); }
    var bw = nx + 1, A = [], b = new Array(n).fill(0);
    for (i = 0; i < n; i++) A.push(new Array(bw + 1).fill(0));
    function link(p, q) { if (p < 0 || q < 0) return; var a = Math.min(p, q), c = Math.max(p, q); A[a][0] += 1; A[c][0] += 1; A[a][c - a] -= 1; }
    map.forEach(function (m, p) {
      var j = m[0], i = m[1];
      if (i + 1 < nx && !(i === nl - 1 && j < jt)) link(p, idx[j][i + 1]);
      if (j + 1 < nz) link(p, idx[j + 1][i]);
      if (i >= nl && j === 0) A[p][0] += 2;
      if (i < nl && j === je) { A[p][0] += 2; b[p] += 2 * -o.dh; }
    });
    var x = bandSolve(A, b, bw), qo = 0, qi = 0;
    for (j = 0; j < nz; j++) { h.push([]); for (i = 0; i < nx; i++) h[j].push(idx[j][i] < 0 ? null : x[idx[j][i]]); }
    for (i = nl; i < nx; i++) qi += 2 * (0 - h[0][i]); for (i = 0; i < nl; i++) qo += 2 * (h[je][i] + o.dh);
    var ht = jt < nz ? (h[Math.min(nz - 1, jt)][nl - 1] + h[Math.min(nz - 1, jt)][nl] + h[jt - 1][nl - 1] + h[jt - 1][nl]) / 4 : null;
    return { h: h, xs: h[0].map(function (_, i) { return (i + 0.5) * d; }), zs: h.map(function (_, j) { return (j + 0.5) * d; }), iw: nl, je: je, jt: jt, d: d, qk: qo, qin: qi, hToe: ht, iExit: (ht + o.dh) / (o.toe - o.dh) };
  };

  /* Bishop đơn giản, nền đồng nhất (mái + nền cùng loại đất), gốc ở chân mái */
  PK.bishop = function (o) {
    var H = o.H, tb = Math.tan(o.beta * D), Lm = H / tb, R = o.R, n = o.n || 40, ru = o.ru || 0, tp = Math.tan(o.phi * D);
    function ys(x) { return x <= 0 ? 0 : (x >= Lm ? H : x * tb); }
    function yc(x) { return o.yc - Math.sqrt(Math.max(0, R * R - (x - o.xc) * (x - o.xc))); }
    var xs = [], N = 400, a = o.xc - R, b = o.xc + R, i, pr = null;
    if (o.yc <= H) return null;
    for (i = 0; i <= N; i++) { var x = a + (b - a) * i / N, g = ys(x) - yc(x); if (pr !== null && (g > 0) !== (pr > 0)) { var lo = a + (b - a) * (i - 1) / N, hi = x; for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if ((ys(m) - yc(m) > 0) === (pr > 0)) lo = m; else hi = m; } xs.push((lo + hi) / 2); } pr = g; }
    if (xs.length < 2) return null;
    var x0 = xs[0], x1 = xs[xs.length - 1], dx = (x1 - x0) / n, sl = [], drv = 0;
    if (x1 <= 0.02 * Lm || ys(x1) - ys(x0) < 0.2 * H) return null;
    for (i = 0; i < n; i++) { var xm = x0 + (i + 0.5) * dx, hh = ys(xm) - yc(xm); if (hh <= 0) continue; var sa = (xm - o.xc) / R, W = o.g * hh * dx; drv += W * sa; sl.push([W, sa, Math.sqrt(1 - sa * sa)]); }
    if (drv <= 0) return null;
    var F = 1; for (k = 0; k < 100; k++) { var s = 0, bad = false; sl.forEach(function (t) { var ma = t[2] + t[1] * tp / F; if (ma < 0.1) { ma = 0.1; bad = true; } s += (o.c * dx + t[0] * (1 - ru) * tp) / ma; }); var F2 = s / drv; if (Math.abs(F2 - F) < 1e-6) { F = F2; break; } F = F2; }
    return bad ? null : F;
  };
  PK.bishopMin = function (o) {
    var best = { F: Infinity }, H = o.H, Lm = H / Math.tan(o.beta * D), st = [H / 4, H / 4, H / 4], c0 = null, pass;
    function tr(xc, yc, R) { var F = PK.bishop({ H: H, beta: o.beta, c: o.c, phi: o.phi, g: o.g, ru: o.ru, xc: xc, yc: yc, R: R, n: 30 }); if (F && F < best.F) best = { F: F, xc: xc, yc: yc, R: R }; }
    for (var i = -2; i <= 8; i++) for (var j = 1; j <= 12; j++) for (var k = -2; k <= 6; k++) { var xc = Lm * 0.5 + i * H / 4 - H / 4, yc = H + j * H / 5; tr(xc, yc, Math.max(yc - H * 0.95, Math.hypot(xc, yc) + k * H / 8)); }
    for (pass = 0; pass < 7; pass++) { var B = best, s = H / 8 / Math.pow(2, pass); for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) for (k = -2; k <= 2; k++) tr(B.xc + i * s, B.yc + j * s, B.R + k * s); }
    return best;
  };

  PK.fe = function (o) {
    var nx = o.nx, ny = o.ny, six = o.type === 6, sx = six ? 2 * nx : nx, sy = six ? 2 * ny : ny, nid = function (i, j) { return i * (sy + 1) + j; };
    var nodes = [], els = [], i, j, f = o.E / ((1 + o.nu) * (1 - 2 * o.nu)), Dm = [[f * (1 - o.nu), f * o.nu, 0], [f * o.nu, f * (1 - o.nu), 0], [0, 0, f * (1 - 2 * o.nu) / 2]];
    var grade = o.grade || 1;
    function gx(t) { return o.W * Math.pow(t, grade); } function gy(t) { return o.H * Math.pow(t, grade); }
    function mid(g, k, n) { if (!six) return g(k / n); return k % 2 ? (g((k - 1) / n) + g((k + 1) / n)) / 2 : g(k / n); }
    for (i = 0; i <= sx; i++) for (j = 0; j <= sy; j++) nodes.push([mid(gx, i, sx), mid(gy, j, sy)]); /* y = độ sâu */
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
      if (six) { var a = 2 * i, b = 2 * j; els.push([nid(a, b), nid(a + 2, b), nid(a, b + 2), nid(a + 1, b), nid(a + 1, b + 1), nid(a, b + 1)]); els.push([nid(a + 2, b + 2), nid(a, b + 2), nid(a + 2, b), nid(a + 1, b + 2), nid(a + 1, b + 1), nid(a + 2, b + 1)]); }
      else { els.push([nid(i, j), nid(i + 1, j), nid(i, j + 1)]); els.push([nid(i + 1, j + 1), nid(i, j + 1), nid(i + 1, j)]); }
    }
    var nd = 2 * nodes.length, bw = 2 * ((six ? 2 : 1) * (sy + 1) + (six ? 2 : 1)) + 1, A = [], F = new Array(nd).fill(0);
    for (i = 0; i < nd; i++) A.push(new Float64Array(bw + 1));
    var gp = six ? [[1 / 6, 1 / 6, 1 / 6], [2 / 3, 1 / 6, 1 / 6], [1 / 6, 2 / 3, 1 / 6]] : [[1 / 3, 1 / 3, 1 / 2]];
    els.forEach(function (e) {
      gp.forEach(function (g) {
        var r = g[0], s = g[1], t = 1 - r - s, dr = six ? [1 - 4 * t, 4 * r - 1, 0, 4 * (t - r), 4 * s, -4 * s] : [-1, 1, 0], ds = six ? [1 - 4 * t, 0, 4 * s - 1, -4 * r, 4 * r, 4 * (t - s)] : [-1, 0, 1];
        var J = [0, 0, 0, 0]; e.forEach(function (n, k) { J[0] += dr[k] * nodes[n][0]; J[1] += dr[k] * nodes[n][1]; J[2] += ds[k] * nodes[n][0]; J[3] += ds[k] * nodes[n][1]; });
        var det = J[0] * J[3] - J[1] * J[2], wt = g[2] * Math.abs(det), bx = [], by = [];
        e.forEach(function (n, k) { bx.push((J[3] * dr[k] - J[1] * ds[k]) / det); by.push((-J[2] * dr[k] + J[0] * ds[k]) / det); });
        e.forEach(function (p, a) { e.forEach(function (q, b) {
          var kk = [[bx[a] * Dm[0][0] * bx[b] + by[a] * Dm[2][2] * by[b], bx[a] * Dm[0][1] * by[b] + by[a] * Dm[2][2] * bx[b]], [by[a] * Dm[0][1] * bx[b] + bx[a] * Dm[2][2] * by[b], by[a] * Dm[1][1] * by[b] + bx[a] * Dm[2][2] * bx[b]]];
          for (var c = 0; c < 2; c++) for (var h = 0; h < 2; h++) { var I = 2 * p + c, K = 2 * q + h; if (K >= I) A[I][K - I] += wt * kk[c][h]; }
        }); });
      });
    });
    /* tải mặt: tích phân theo từng cạnh trên, cho phép mép tải nằm giữa cạnh */
    for (i = 0; i < nx; i++) {
      var ids = six ? [nid(2 * i, 0), nid(2 * i + 1, 0), nid(2 * i + 2, 0)] : [nid(i, 0), nid(i + 1, 0)], xa = nodes[ids[0]][0], xb = nodes[ids[ids.length - 1]][0], e1 = Math.min(xb, o.bq);
      if (e1 <= xa) continue;
      [[-0.7745966692, 5 / 9], [0, 8 / 9], [0.7745966692, 5 / 9]].forEach(function (g) { var x = (xa + e1) / 2 + g[0] * (e1 - xa) / 2, z = (x - xa) / (xb - xa), w = g[1] * (e1 - xa) / 2 * o.q, N = six ? [(1 - z) * (1 - 2 * z), 4 * z * (1 - z), z * (2 * z - 1)] : [1 - z, z]; ids.forEach(function (n, k) { F[2 * n + 1] += w * N[k]; }); });
    }
    nodes.forEach(function (p, n) { var ii = Math.floor(n / (sy + 1)), jj = n % (sy + 1); if (ii === 0 || ii === sx || jj === sy) A[2 * n][0] += 1e15; if (jj === sy) A[2 * n + 1][0] += 1e15; });
    var u = bandSolve(A, F, bw), xs = [], w = [];
    for (i = 0; i <= sx; i++) { xs.push(nodes[nid(i, 0)][0]); w.push(u[2 * nid(i, 0) + 1]); }
    return { wmax: Math.max.apply(null, w), w: w, xs: xs, ndof: nd, nel: els.length, nodes: nodes, els: els, u: u };
  };

  PK.peck = function (o) {
    if (o.type === 'sand') return { p: 0.65 * PK.Ka(o.phi) * o.g * o.H, zt: 0, zb: o.H };
    if (o.type === 'soft') return { p: Math.max(0.3 * o.g * o.H, o.g * o.H * (1 - (o.m || 1) * 4 * o.su / (o.g * o.H))), zt: 0.25 * o.H, zb: o.H };
    return { p: (o.k || 0.3) * o.g * o.H, zt: 0.25 * o.H, zb: 0.75 * o.H };
  };
  function sec(EA, EI) { return { EA: EA, EI: EI, d: Math.sqrt(12 * EI / EA) }; }
  PK.sec = {
    wall: function (t, E) { return sec(E * t, E * t * t * t / 12); },
    piles: function (d, s, E) { return sec(E * Math.PI * d * d / 4 / s, E * Math.PI * Math.pow(d, 4) / 64 / s); },
    sheet: function (A, I, E) { return sec((E || 2.1e8) * A * 1e-4, (E || 2.1e8) * I * 1e-8); }
  };

  var PAL = [['#d8c9a8', '#6b5d40'], ['#b9c7a5', '#4c5a3c'], ['#e6d58c', '#75682e'], ['#d7b79a', '#6d4f38'], ['#bcc4d6', '#465069'], ['#cfb0bf', '#664755'], ['#c9d9d3', '#3f5a52']];
  PK.col = function (C, i) { return PAL[i % PAL.length][C.dark ? 1 : 0]; };
  PK.layers = function (K, o) {
    var C = K.C(), top = 0;
    o.layers.forEach(function (l, i) { var bot = i === o.layers.length - 1 ? o.zmax : Math.min(o.zmax, top + l.h); if (bot > top) K.el('rect', { x: o.x, y: o.y0 + top * o.s, width: o.w, height: (bot - top) * o.s, fill: PK.col(C, i), stroke: C.border }); top = bot; });
  };
  PK.water = function (K, x1, x2, y, o) { var C = K.C(), x = (o && o.xt) || x1 + 18; K.line(x1, y, x2, y, { stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '8 5' }); K.poly([[x - 8, y - 14], [x + 8, y - 14], [x, y - 1]], { fill: 'none', stroke: C.blue, 'stroke-width': 2 }); };
})();
