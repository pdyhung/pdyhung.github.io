/* cot-lib.js — Thư viện tính cột bê tông cốt thép theo TCVN 5574:2018 và ACI 318-19 (dùng chung cho mọi widget và để tự kiểm đáp số).
   Không phụ thuộc JSXGraph. Chạy được trong node: global.window = {}; require('./cot-lib.js'); var L = window.CotLib;

   ĐƠN VỊ: kích thước tiết diện mm, ứng suất MPa, lực kN, mômen kN·m, chiều dài cột m (riêng hàm nào ghi khác).
   TOẠ ĐỘ tiết diện: gốc tại trọng tâm tiết diện bê tông nguyên; x theo cạnh b (ngang), y theo cạnh h (đứng).
   Quy ước nội lực: N > 0 là NÉN. Mx > 0 khi thớ y > 0 bị nén (uốn quanh trục x, mặt phẳng uốn chứa cạnh h);
   My > 0 khi thớ x > 0 bị nén (uốn quanh trục y). Mômen lấy quanh trọng tâm tiết diện.

   VẬT LIỆU (mat):
     TCVN: L.tcvnMat('B25','CB400-V', {gb1:1})  → {code:'tcvn', Rb, Rbt, Eb, Rs, Rsc, Es, eu:0.0035, beta:0.8, fc:Rb}
     ACI : L.aciMat(28, 420, {tie:'tied'|'spiral'}) → {code:'aci', fc, fy, Es, Ec, beta1, eu:0.003, tie}
   TIẾT DIỆN (sec):
     L.rect({b:300, h:500, a:40, nb:3, nh:3, d:20})   cốt thép đều theo chu vi: nb thanh trên cạnh b (kể cả góc), nh thanh trên cạnh h (kể cả góc);
                                                       a = khoảng cách từ mép đến TÂM thanh. Hoặc {b,h,bars:[[x,y,d],…]} tự đặt.
     L.rect({b:300,h:500,a:40, top:[3,20], bot:[3,20]})  hai lớp: As' (phía y+) và As (phía y−), mỗi lớp [số thanh, đường kính] (có thể thêm lớp giữa mid:[2,16]).
     L.circle({D:500, a:50, n:8, d:20})
     L.poly([[x,y],…], [[x,y,d],…])                    đa giác bất kỳ (ngược chiều kim đồng hồ), ví dụ chữ L.
     sec có: poly, bars[{x,y,d,A}], Ag (mm²), As (tổng thép, mm²), Ix, Iy (mm⁴ của bê tông), Isx, Isy (mm⁴ của thép quanh trọng tâm), b, h.
   TƯƠNG THÍCH BIẾN DẠNG (cả hai tiêu chuẩn): mặt phẳng biến dạng, bê tông vùng nén thay bằng khối chữ nhật
     TCVN: ứng suất Rb trên chiều cao x = 0,8·c (c: chiều cao vùng nén thực), εb,ult = 0,0035; thép σ = Es·ε, |σ| ≤ Rs (kéo), ≤ Rsc (nén).
           Hệ số 0,8 và 0,0035 cho đúng ξR = 0,8/(1 + εs,el/0,0035) của TCVN 5574:2018. Không trừ phần bê tông bị thép chiếm chỗ (như công thức của tiêu chuẩn).
     ACI : ứng suất 0,85f'c trên a = β1·c, εcu = 0,003, thép đàn dẻo ±fy, có trừ bê tông bị thép chiếm chỗ trong vùng nén.
   HƯỚNG trục trung hoà: góc th (độ) là hướng của véc tơ đơn vị chỉ về thớ bị nén nhiều nhất: th = 90 → nén phía y+ (uốn Mx>0),
     th = 0 → nén phía x+ (My>0), th = 270 → Mx<0.
*/
(function () {
  'use strict';
  var L = {};
  var PI = Math.PI;

  /* ---------------- VẬT LIỆU ---------------- */
  // TCVN 5574:2018, Bảng 7 (Rb, Rbt — cường độ tính toán TTGH I, MPa) và Bảng 10 (Eb, MPa)
  L.TCVN_BT = {
    B15: { Rb: 8.5, Rbt: 0.75, Eb: 24000, Rbn: 11.0 }, B20: { Rb: 11.5, Rbt: 0.90, Eb: 27500, Rbn: 15.0 },
    B25: { Rb: 14.5, Rbt: 1.05, Eb: 30000, Rbn: 18.5 }, B30: { Rb: 17.0, Rbt: 1.15, Eb: 32500, Rbn: 22.0 },
    B35: { Rb: 19.5, Rbt: 1.30, Eb: 34500, Rbn: 25.5 }, B40: { Rb: 22.0, Rbt: 1.40, Eb: 36000, Rbn: 29.0 },
    B45: { Rb: 25.0, Rbt: 1.50, Eb: 37000, Rbn: 32.0 }, B50: { Rb: 27.5, Rbt: 1.60, Eb: 38000, Rbn: 36.0 },
    B55: { Rb: 30.0, Rbt: 1.70, Eb: 39000, Rbn: 39.5 }, B60: { Rb: 33.0, Rbt: 1.80, Eb: 39500, Rbn: 43.0 }
  };
  // TCVN 5574:2018, Bảng 13: Rs, Rsc (MPa); Es = 200 000 MPa
  L.TCVN_THEP = {
    'CB240-T': { Rs: 210, Rsc: 210, Rsn: 240 }, 'CB300-V': { Rs: 260, Rsc: 260, Rsn: 300 },
    'CB400-V': { Rs: 350, Rsc: 350, Rsn: 400 }, 'CB500-V': { Rs: 435, Rsc: 400, Rsn: 500 }
  };
  L.tcvnMat = function (B, thep, o) {
    o = o || {};
    var c = L.TCVN_BT[B] || L.TCVN_BT.B25, s = L.TCVN_THEP[thep] || L.TCVN_THEP['CB400-V'], g = o.gb1 || 1;
    return { code: 'tcvn', B: B, thep: thep, Rb: c.Rb * g, Rbt: c.Rbt * g, Eb: c.Eb, Rs: s.Rs, Rsc: s.Rsc, Es: 200000,
      eu: 0.0035, beta: 0.8, fc: c.Rb * g, gb1: g };
  };
  // ACI 318-19: β1 (Bảng 22.2.2.4.3), Ec = 4700√f'c (19.2.2.1, bê tông thường), Es = 200 000 MPa
  L.beta1 = function (fc) { return fc <= 28 ? 0.85 : fc >= 55 ? 0.65 : 0.85 - 0.05 * (fc - 28) / 7; };
  L.aciMat = function (fc, fy, o) {
    o = o || {};
    return { code: 'aci', fc: fc, fy: fy, Es: 200000, Ec: 4700 * Math.sqrt(fc), beta1: L.beta1(fc), eu: 0.003,
      beta: L.beta1(fc), tie: o.tie || 'tied' };
  };
  L.barArea = function (d) { return PI * d * d / 4; };
  L.xiR = function (mat) { var es = (mat.Rs || mat.fy) / mat.Es; return mat.code === 'aci' ? 0.003 / (0.003 + es) : 0.8 / (1 + es / 0.0035); };

  /* ---------------- TIẾT DIỆN ---------------- */
  function props(sec) {
    var p = sec.poly, A = 0, cx = 0, cy = 0, Ixx = 0, Iyy = 0;
    for (var i = 0; i < p.length; i++) {
      var a = p[i], b = p[(i + 1) % p.length], cr = a[0] * b[1] - b[0] * a[1];
      A += cr; cx += (a[0] + b[0]) * cr; cy += (a[1] + b[1]) * cr;
      Ixx += (a[1] * a[1] + a[1] * b[1] + b[1] * b[1]) * cr; Iyy += (a[0] * a[0] + a[0] * b[0] + b[0] * b[0]) * cr;
    }
    A /= 2; cx /= 6 * A; cy /= 6 * A; Ixx = Ixx / 12 - A * cy * cy; Iyy = Iyy / 12 - A * cx * cx;
    sec.Ag = Math.abs(A); sec.Ix = Math.abs(Ixx); sec.Iy = Math.abs(Iyy);
    // dời gốc về trọng tâm
    if (Math.abs(cx) > 1e-9 || Math.abs(cy) > 1e-9) {
      sec.poly = p.map(function (q) { return [q[0] - cx, q[1] - cy]; });
      sec.bars.forEach(function (r) { r.x -= cx; r.y -= cy; });
    }
    sec.As = 0; sec.Isx = 0; sec.Isy = 0;
    sec.bars.forEach(function (r) { r.A = r.A || L.barArea(r.d); sec.As += r.A; sec.Isx += r.A * r.y * r.y; sec.Isy += r.A * r.x * r.x; });
    var xs = sec.poly.map(function (q) { return q[0]; }), ys = sec.poly.map(function (q) { return q[1]; });
    sec.b = sec.b || Math.max.apply(null, xs) - Math.min.apply(null, xs);
    sec.h = sec.h || Math.max.apply(null, ys) - Math.min.apply(null, ys);
    sec.mu = sec.As / sec.Ag;
    return sec;
  }
  L.poly = function (poly, bars, extra) {
    var s = Object.assign({ type: 'poly', poly: poly.map(function (q) { return [q[0], q[1]]; }),
      bars: (bars || []).map(function (r) { return Array.isArray(r) ? { x: r[0], y: r[1], d: r[2], A: r[3] } : Object.assign({}, r); }) }, extra || {});
    return props(s);
  };
  L.rect = function (o) {
    var b = o.b, h = o.h, a = o.a != null ? o.a : 40, bars = [];
    if (o.bars) bars = o.bars;
    else if (o.top || o.bot) {
      var lay = function (spec, y) {
        if (!spec || !spec[0]) return;
        var n = spec[0], d = spec[1];
        for (var i = 0; i < n; i++) bars.push([n === 1 ? 0 : -b / 2 + a + (b - 2 * a) * i / (n - 1), y, d]);
      };
      lay(o.top, h / 2 - a); lay(o.bot, -h / 2 + a); if (o.mid) lay(o.mid, 0);
    } else {
      var nb = Math.max(2, o.nb || 2), nh = Math.max(2, o.nh || 2), d = o.d || 20, dc = o.dc || d;
      var xb = b / 2 - a, yh = h / 2 - a, i;
      for (i = 0; i < nb; i++) { var x = -xb + 2 * xb * i / (nb - 1); bars.push([x, yh, (i === 0 || i === nb - 1) ? dc : d]); bars.push([x, -yh, (i === 0 || i === nb - 1) ? dc : d]); }
      for (i = 1; i < nh - 1; i++) { var y = -yh + 2 * yh * i / (nh - 1); bars.push([xb, y, d]); bars.push([-xb, y, d]); }
    }
    var s = L.poly([[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, h / 2], [-b / 2, h / 2]], bars, { type: 'rect', b: b, h: h, a: a });
    return s;
  };
  L.circle = function (o) {
    var D = o.D, a = o.a != null ? o.a : 50, n = o.n || 8, d = o.d || 20, m = o.seg || 72, poly = [], bars = [], i;
    for (i = 0; i < m; i++) { var t = 2 * PI * i / m; poly.push([D / 2 * Math.cos(t), D / 2 * Math.sin(t)]); }
    var rs = D / 2 - a;
    for (i = 0; i < n; i++) { var u = PI / 2 + 2 * PI * i / n; bars.push([rs * Math.cos(u), rs * Math.sin(u), d]); }
    var s = L.poly(poly, bars, { type: 'circle', D: D, a: a, b: D, h: D });
    s.Ag = PI * D * D / 4; s.Ix = s.Iy = PI * Math.pow(D, 4) / 64; // giá trị đúng của hình tròn
    s.mu = s.As / s.Ag;
    return s;
  };

  /* ---------------- HÌNH HỌC: cắt đa giác bởi nửa mặt phẳng s(x,y) ≥ smin ---------------- */
  function clip(poly, nx, ny, lim) { // giữ phần có nx·x + ny·y ≥ lim
    var out = [];
    for (var i = 0; i < poly.length; i++) {
      var P = poly[i], Q = poly[(i + 1) % poly.length];
      var sp = P[0] * nx + P[1] * ny - lim, sq = Q[0] * nx + Q[1] * ny - lim;
      if (sp >= 0) out.push(P);
      if ((sp >= 0) !== (sq >= 0)) { var t = sp / (sp - sq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  function areaCen(p) {
    if (p.length < 3) return { A: 0, x: 0, y: 0 };
    var A = 0, cx = 0, cy = 0;
    for (var i = 0; i < p.length; i++) {
      var a = p[i], b = p[(i + 1) % p.length], cr = a[0] * b[1] - b[0] * a[1];
      A += cr; cx += (a[0] + b[0]) * cr; cy += (a[1] + b[1]) * cr;
    }
    A /= 2; if (Math.abs(A) < 1e-9) return { A: 0, x: 0, y: 0 };
    return { A: Math.abs(A), x: cx / (6 * A), y: cy / (6 * A) };
  }
  L.clip = clip; L.areaCen = areaCen;

  /* ---------------- TRẠNG THÁI BIẾN DẠNG ----------------
     th: góc (độ) của hướng về thớ nén nhiều nhất; c: chiều cao vùng nén thực đo từ thớ nén biên (mm), c ≤ 0 → kéo hoàn toàn. */
  L.dir = function (th) { var r = th * PI / 180; return [Math.cos(r), Math.sin(r)]; };
  L.state = function (sec, mat, th, c) {
    var n = L.dir(th), nx = n[0], ny = n[1];
    var smax = -Infinity, smin = Infinity;
    sec.poly.forEach(function (q) { var s = q[0] * nx + q[1] * ny; smax = Math.max(smax, s); smin = Math.min(smin, s); });
    var depth = smax - smin, aci = mat.code === 'aci';
    var fcb = aci ? 0.85 * mat.fc : mat.Rb, beta = aci ? mat.beta1 : 0.8;
    var fyT = aci ? mat.fy : mat.Rs, fyC = aci ? mat.fy : mat.Rsc, Es = mat.Es, eu = mat.eu;
    var N = 0, Mx = 0, My = 0, res = { th: th, c: c, bars: [], depth: depth, smax: smax };
    // bê tông
    var a = c > 0 ? Math.min(beta * c, depth) : 0, conc = { A: 0, x: 0, y: 0, F: 0, poly: [] };
    if (a > 0) {
      var pc = clip(sec.poly, nx, ny, smax - a), ac = areaCen(pc);
      conc = { A: ac.A, x: ac.x, y: ac.y, F: fcb * ac.A / 1000, poly: pc };
      N += conc.F; Mx += conc.F * ac.y / 1000; My += conc.F * ac.x / 1000;
    }
    res.a = a; res.conc = conc;
    // thép
    var epsMin = Infinity, epsMax = -Infinity;
    sec.bars.forEach(function (r) {
      var t = smax - (r.x * nx + r.y * ny), eps;
      eps = c > 0 ? eu * (c - t) / c : -1; // c ≤ 0: kéo hoàn toàn (chảy dẻo)
      var sig = Math.max(-fyT, Math.min(fyC, Es * eps));
      var f = sig * r.A;
      if (aci && a > 0 && t <= a) f -= fcb * r.A; // trừ bê tông bị chiếm chỗ
      f /= 1000;
      N += f; Mx += f * r.y / 1000; My += f * r.x / 1000;
      epsMin = Math.min(epsMin, eps); epsMax = Math.max(epsMax, eps);
      res.bars.push({ x: r.x, y: r.y, d: r.d, A: r.A, t: t, eps: eps, sig: sig, F: f });
    });
    res.N = N; res.Mx = Mx; res.My = My;
    res.M = Mx * ny + My * nx; // mômen theo phương uốn của th (dương khi nén phía th)
    res.epsT = -epsMin; // biến dạng kéo của thanh thép chịu kéo nhiều nhất (dương = kéo)
    res.dt = sec.bars.length ? Math.max.apply(null, res.bars.map(function (b) { return b.t; })) : depth;
    if (aci) { res.phi = L.aciPhi(res.epsT, mat); }
    else res.phi = 1;
    return res;
  };
  /* Hệ số giảm cường độ φ của ACI 318-19 (Bảng 21.2.2): εty = fy/Es; kiểm soát nén khi εt ≤ εty, kiểm soát kéo khi εt ≥ εty + 0,003 */
  L.aciPhi = function (epsT, mat) {
    var ety = mat.fy / mat.Es, pc = mat.tie === 'spiral' ? 0.75 : 0.65;
    if (epsT <= ety) return pc;
    if (epsT >= ety + 0.003) return 0.9;
    return pc + (0.9 - pc) * (epsT - ety) / 0.003;
  };
  /* Sức chịu nén đúng tâm danh nghĩa của tiết diện ngắn (kN):
     TCVN: N0 = Rb·Ab + Rsc·As (Ab: diện tích bê tông nguyên — như công thức tiêu chuẩn)
     ACI : Po = 0,85 f'c (Ag − Ast) + fy·Ast;  Pn,max = 0,80 Po (đai thường) hoặc 0,85 Po (đai xoắn) */
  L.N0 = function (sec, mat) {
    if (mat.code === 'aci') return (0.85 * mat.fc * (sec.Ag - sec.As) + mat.fy * sec.As) / 1000;
    return (mat.Rb * sec.Ag + mat.Rsc * sec.As) / 1000;
  };
  L.Nt = function (sec, mat) { return -(mat.code === 'aci' ? mat.fy : mat.Rs) * sec.As / 1000; }; // kéo đúng tâm (âm)
  L.PnMax = function (sec, mat) { return (mat.tie === 'spiral' ? 0.85 : 0.80) * L.N0(sec, mat); };

  /* ---------------- BIỂU ĐỒ TƯƠNG TÁC ----------------
     L.curve(sec, mat, th, {design:true, n:80}) → [{c, N, M, Mx, My, phi, epsT}] từ kéo đúng tâm tới nén đúng tâm, M theo phương th.
     design=true (chỉ ACI): nhân φ và chặn trên φ·Pn,max. Với TCVN, design không đổi gì (cường độ tính toán đã có hệ số). */
  L.curve = function (sec, mat, th, o) {
    o = o || {};
    var n = o.n || 90, depth = L.state(sec, mat, th, 1).depth, pts = [], aci = mat.code === 'aci', des = aci && o.design;
    var Nt = L.Nt(sec, mat);
    pts.push({ c: 0, N: des ? 0.9 * Nt : Nt, M: 0, Mx: 0, My: 0, phi: aci ? 0.9 : 1, epsT: 1 });
    for (var i = 1; i <= n; i++) {
      var u = i / n, c = depth * (0.02 + 1.6 * Math.pow(u, 1.6)); // dày ở vùng c nhỏ
      var s = L.state(sec, mat, th, c), k = des ? s.phi : 1;
      pts.push({ c: c, N: s.N * k, M: s.M * k, Mx: s.Mx * k, My: s.My * k, phi: s.phi, epsT: s.epsT });
    }
    var big = L.state(sec, mat, th, depth * 50), kk = des ? big.phi : 1;
    pts.push({ c: depth * 50, N: big.N * kk, M: big.M * kk, Mx: big.Mx * kk, My: big.My * kk, phi: big.phi, epsT: big.epsT });
    if (aci) { // chặn Pn,max (danh nghĩa: 0,80Po; thiết kế: φ·0,80Po)
      var cap = L.PnMax(sec, mat) * (des ? (mat.tie === 'spiral' ? 0.75 : 0.65) : 1), out = [];
      for (var j = 0; j < pts.length; j++) {
        var p = pts[j];
        if (p.N <= cap) { out.push(p); continue; }
        var q = out[out.length - 1];
        if (q && q.N < cap) { var t = (cap - q.N) / (p.N - q.N); out.push({ c: q.c + t * (p.c - q.c), N: cap, M: q.M + t * (p.M - q.M), Mx: q.Mx + t * (p.Mx - q.Mx), My: q.My + t * (p.My - q.My), phi: p.phi, epsT: p.epsT, capped: true }); }
        out.push({ c: p.c, N: cap, M: 0, Mx: 0, My: 0, phi: p.phi, capped: true, end: true });
        break;
      }
      pts = out;
    }
    return pts;
  };
  /* Biểu đồ đối xứng đủ hai phía (M âm và dương) quanh trục x (th = 90/270) hoặc y (th = 0/180): trả về [{N, M}] khép kín */
  L.diagram = function (sec, mat, axis, o) {
    var th = axis === 'y' ? 0 : 90, a = L.curve(sec, mat, th, o), b = L.curve(sec, mat, th + 180, o);
    var pos = a.map(function (p) { return { N: p.N, M: p.M, phi: p.phi, c: p.c, epsT: p.epsT }; });
    var neg = b.map(function (p) { return { N: p.N, M: -p.M, phi: p.phi, c: p.c, epsT: p.epsT }; }).reverse();
    return pos.concat(neg);
  };
  /* Điểm cân bằng (balanced): thép chịu kéo biên đạt chảy đúng lúc bê tông đạt biến dạng cực hạn */
  L.balanced = function (sec, mat, th, o) {
    var s0 = L.state(sec, mat, th, 1), dt = s0.dt, ey = (mat.code === 'aci' ? mat.fy : mat.Rs) / mat.Es;
    var c = mat.eu / (mat.eu + ey) * dt, s = L.state(sec, mat, th, c), k = (o && o.design && mat.code === 'aci') ? s.phi : 1;
    return { c: c, N: s.N * k, M: s.M * k, Mx: s.Mx * k, My: s.My * k, phi: s.phi };
  };
  /* Tìm c sao cho N(c) = N (đơn điệu tăng theo c). Trả về trạng thái hoặc null nếu N ngoài miền. */
  L.solveC = function (sec, mat, th, N, o) {
    var des = o && o.design && mat.code === 'aci';
    var f = function (c) { var s = L.state(sec, mat, th, c); return (des ? s.phi : 1) * s.N - N; };
    var depth = L.state(sec, mat, th, 1).depth, lo = 1e-6 * depth, hi = depth * 50;
    if (f(lo) > 0 || f(hi) < 0) return null;
    for (var i = 0; i < 80; i++) { var m = 0.5 * (lo + hi); if (f(m) > 0) hi = m; else lo = m; }
    var s = L.state(sec, mat, th, 0.5 * (lo + hi)); s.k = des ? s.phi : 1; return s;
  };
  /* Đường đồng mức Mx–My tại lực dọc N (mặt tương tác cắt ngang). nTh góc trục trung hoà. → [{Mx, My, th}] */
  L.contour = function (sec, mat, N, o) {
    o = o || {};
    var nTh = o.nTh || 72, pts = [];
    var cap = mat.code === 'aci' ? L.PnMax(sec, mat) * (o.design ? (mat.tie === 'spiral' ? 0.75 : 0.65) : 1) : L.N0(sec, mat);
    if (N > cap + 1e-9) return [];
    for (var i = 0; i < nTh; i++) {
      var th = 360 * i / nTh, s = L.solveC(sec, mat, th, N, o);
      if (s) pts.push({ Mx: s.Mx * s.k, My: s.My * s.k, th: th, c: s.c, phi: s.phi });
    }
    return pts;
  };
  /* Kiểm tra (N, Mx, My): hệ số sử dụng k = |M| / |M_khả năng| theo tia cùng phương mômen, ở cùng lực dọc N.
     → {k, Mcap, ok, contour}. k > 1: không đạt. Nếu N vượt sức chịu nén lớn nhất → k = N/Nmax (≥ 1). */
  L.check = function (sec, mat, N, Mx, My, o) {
    o = o || {};
    var des = mat.code === 'aci' && o.design !== false;
    var oo = { design: des, nTh: o.nTh || 96 };
    var Nmax = mat.code === 'aci' ? L.PnMax(sec, mat) * (des ? (mat.tie === 'spiral' ? 0.75 : 0.65) : 1) : L.N0(sec, mat);
    var Nmin = L.Nt(sec, mat) * (des ? 0.9 : 1);
    if (N >= Nmax) return { k: N / Nmax, Mcap: 0, ok: false, Nmax: Nmax, contour: [] };
    if (N <= Nmin) return { k: N / Nmin, Mcap: 0, ok: false, Nmax: Nmax, contour: [] };
    var ct = L.contour(sec, mat, N, oo), Mm = Math.hypot(Mx, My);
    var M0 = Math.min.apply(null, ct.map(function (p) { return Math.hypot(p.Mx, p.My); }));
    if (Mm < 1e-9) return { k: 0, Mcap: M0, ok: true, Nmax: Nmax, contour: ct, note: 'M = 0' };
    var ux = Mx / Mm, uy = My / Mm, best = null;
    for (var i = 0; i < ct.length; i++) {
      var P = ct[i], Q = ct[(i + 1) % ct.length];
      // giao tia t·(ux,uy) với đoạn P→Q
      var ex = Q.Mx - P.Mx, ey = Q.My - P.My, den = ux * ey - uy * ex;
      if (Math.abs(den) < 1e-12) continue;
      var t = (P.Mx * ey - P.My * ex) / den, s = (P.Mx * uy - P.My * ux) / den;
      if (t > 0 && s >= -1e-9 && s <= 1 + 1e-9 && (!best || t < best)) best = t;
    }
    if (!best) best = M0;
    return { k: Mm / best, Mcap: best, ok: Mm <= best, Nmax: Nmax, contour: ct };
  };
  /* Khả năng chịu mômen một phương tại lực dọc N: th = 90 (Mx) hoặc 0 (My) */
  L.Mcap = function (sec, mat, N, th, o) {
    var s = L.solveC(sec, mat, th == null ? 90 : th, N, o); return s ? s.M * s.k : null;
  };

  /* ---------------- TCVN 5574:2018 — TÍNH TAY ---------------- */
  L.tcvn = {};
  // Độ lệch tâm ngẫu nhiên (TCVN 5574:2018): ea ≥ max(l/600, h/30, 10 mm). l, h (mm) → mm
  L.tcvn.ea = function (l, h) { return Math.max(l / 600, h / 30, 10); };
  // Kết cấu siêu tĩnh: e0 = max(M/N, ea); tĩnh định: e0 = M/N + ea. M kN·m, N kN → mm
  L.tcvn.e0 = function (M, N, ea, sieuTinh) { var e1 = Math.abs(M) / N * 1000; return sieuTinh === false ? e1 + ea : Math.max(e1, ea); };
  // Hệ số φ cho cột nén đúng tâm tiết diện chữ nhật, cốt thép đối xứng, l0 ≤ 20h (bảng của tiêu chuẩn, nội suy tuyến tính)
  L.tcvn.phiTable = [[6, 0.92], [10, 0.9], [15, 0.83], [20, 0.7]];
  L.tcvn.phi = function (l0h) {
    var T = L.tcvn.phiTable; if (l0h <= T[0][0]) return T[0][1];
    for (var i = 1; i < T.length; i++) if (l0h <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (l0h - T[i - 1][0]) / (T[i][0] - T[i - 1][0]);
    return NaN; // ngoài phạm vi bảng (l0 > 20h)
  };
  // Lực tới hạn quy ước và hệ số η (ảnh hưởng uốn dọc):
  // D = kb·Eb·I + ks·Es·Is; kb = 0,15/(φL(0,3 + δe)); ks = 0,7; δe = e0/h kẹp trong [0,15; 1,5]; φL = 1 + M1L/M1 ≤ 2.
  // Ncr = π²D/l0²; η = 1/(1 − N/Ncr). Đầu vào: o = {sec|b,h,Is, mat, l0 (m), e0 (mm), phiL, axis:'x'|'y'}
  L.tcvn.Ncr = function (o) {
    var sec = o.sec, mat = o.mat, axis = o.axis || 'x';
    var h = axis === 'y' ? sec.b : sec.h, I = axis === 'y' ? sec.Iy : sec.Ix, Is = axis === 'y' ? sec.Isy : sec.Isx;
    var de = Math.min(1.5, Math.max(0.15, o.e0 / h)), phiL = Math.min(2, Math.max(1, o.phiL || 1));
    var kb = 0.15 / (phiL * (0.3 + de)), D = kb * mat.Eb * I + 0.7 * mat.Es * Is; // N·mm²
    var l0 = o.l0 * 1000, Ncr = PI * PI * D / (l0 * l0) / 1000; // kN
    return { de: de, phiL: phiL, kb: kb, ks: 0.7, D: D, Dk: D / 1e9, Ncr: Ncr, I: I, Is: Is };
  };
  L.tcvn.eta = function (N, Ncr) { return N >= Ncr ? Infinity : 1 / (1 - N / Ncr); };
  // Hệ số độ mảnh λ = l0/i, i = √(I/A). l0 m → λ
  L.tcvn.lambda = function (sec, l0, axis) { var I = axis === 'y' ? sec.Iy : sec.Ix; return l0 * 1000 / Math.sqrt(I / sec.Ag); };
  // ứng suất trong thép As khi lệch tâm bé (ξ > ξR): σs = (2(1 − ξ)/(1 − ξR) − 1)·Rs, kẹp −Rsc ≤ σs ≤ Rs
  L.tcvn.sigmaS = function (xi, xiR, mat) { var s = (2 * (1 - xi) / (1 - xiR) - 1) * mat.Rs; return Math.max(-mat.Rsc, Math.min(mat.Rs, s)); };
  /* Kiểm tra tiết diện chữ nhật nén lệch tâm phẳng (TCVN 5574:2018, phương pháp nội lực giới hạn):
     o = {N (kN), e (mm: khoảng cách từ N tới trọng tâm As = η·e0 + h/2 − a), b, h, a, a2 (a'), As, As2 (mm²), mat}
     N = Rb·b·x + Rsc·As' − σs·As ;  N·e ≤ Rb·b·x(h0 − x/2) + Rsc·As'(h0 − a') */
  L.tcvn.checkRect = function (o) {
    var m = o.mat, b = o.b, h = o.h, a = o.a, a2 = o.a2 != null ? o.a2 : a, h0 = h - a, xiR = L.xiR(m), N = o.N * 1000;
    var As = o.As, As2 = o.As2 != null ? o.As2 : o.As;
    var x = (N - m.Rsc * As2 + m.Rs * As) / (m.Rb * b), cas = 'lớn', sig = m.Rs;
    if (x > xiR * h0) { // lệch tâm bé: N = Rb b x + Rsc As' − σs(x) As, σs tuyến tính theo x → giải trực tiếp, rồi kẹp
      cas = 'bé';
      // σs = Rs(2(1 − x/h0)/(1 − ξR) − 1) = A0 − A1·x
      var A0 = m.Rs * (2 / (1 - xiR) - 1), A1 = 2 * m.Rs / ((1 - xiR) * h0);
      x = (N - m.Rsc * As2 + A0 * As) / (m.Rb * b + A1 * As);
      sig = L.tcvn.sigmaS(x / h0, xiR, m);
      x = (N - m.Rsc * As2 + sig * As) / (m.Rb * b);
      if (x > h) x = h;
    }
    var xu = x, Mu, alt = false;
    if (cas === 'lớn' && x < 2 * a2) { // vùng nén quá nhỏ: lấy mômen quanh trọng tâm As'
      alt = true; Mu = m.Rs * As * (h0 - a2); // so với N·(e − h0 + a')
      var lhs = N * (o.e - h0 + a2);
      return { x: x, xiR: xiR, xR: xiR * h0, cas: cas, sig: sig, alt: true, Ne: lhs / 1e6, Mu: Mu / 1e6, ok: lhs <= Mu + 1e-6, k: lhs / Mu };
    }
    xu = Math.max(0, Math.min(x, h));
    Mu = m.Rb * b * xu * (h0 - xu / 2) + m.Rsc * As2 * (h0 - a2);
    var Ne = N * o.e;
    return { x: x, xiR: xiR, xR: xiR * h0, cas: cas, sig: sig, alt: false, Ne: Ne / 1e6, Mu: Mu / 1e6, ok: Ne <= Mu + 1e-6, k: Ne / Mu };
  };
  /* Tính cốt thép đối xứng As = As' cho tiết diện chữ nhật nén lệch tâm phẳng (bài toán thiết kế, TCVN 5574:2018).
     o = {N (kN), e0 (mm, đã gồm ea), eta, b, h, a, mat}. → {e, x1, xR, cas, x, As (mỗi phía, mm²), mu (%) tổng}
     Lệch tâm lớn (x1 = N/(Rb b) ≤ ξR h0): nếu x1 ≥ 2a': As = (N e − Rb b x1(h0 − x1/2))/(Rsc(h0 − a'));
                                        nếu x1 < 2a': As = N(e − h0 + a')/(Rs(h0 − a')).
     Lệch tâm bé: giải đồng thời hai phương trình cân bằng với σs theo ξ (giải số bằng chia đôi theo x). */
  L.tcvn.designSym = function (o) {
    var m = o.mat, b = o.b, h = o.h, a = o.a, h0 = h - a, za = h0 - a, xiR = L.xiR(m), N = o.N * 1000;
    var eta = o.eta || 1, e = eta * o.e0 + h / 2 - a, x1 = N / (m.Rb * b), r = { e: e, x1: x1, xR: xiR * h0, xiR: xiR, h0: h0, eta: eta };
    if (x1 <= xiR * h0) {
      r.cas = 'lớn'; r.x = x1;
      if (x1 >= 2 * a) r.As = (N * e - m.Rb * b * x1 * (h0 - x1 / 2)) / (m.Rsc * za);
      else { r.As = N * (e - h0 + a) / (m.Rs * za); r.alt = true; }
    } else {
      r.cas = 'bé';
      var AsOf = function (x) { return (N * e - m.Rb * b * x * (h0 - x / 2)) / (m.Rsc * za); };
      var g = function (x) { var As = AsOf(x), sg = L.tcvn.sigmaS(x / h0, xiR, m); return m.Rb * b * x + m.Rsc * As - sg * As - N; };
      var lo = xiR * h0, hi = h;
      if (g(lo) > 0) { r.x = lo; }
      else if (g(hi) < 0) { r.x = hi; }
      else { for (var i = 0; i < 80; i++) { var mm = 0.5 * (lo + hi); if (g(mm) > 0) hi = mm; else lo = mm; } r.x = 0.5 * (lo + hi); }
      r.As = AsOf(r.x); r.sig = L.tcvn.sigmaS(r.x / h0, xiR, m);
    }
    r.AsRaw = r.As; if (r.As < 0) r.As = 0;
    r.mu = 2 * r.As / (b * h0) * 100; // % (theo b·h0, thói quen ở VN)
    r.mut = 2 * r.As / (b * h) * 100;
    return r;
  };
  // Hàm lượng cốt thép dọc tối thiểu của MỖI phía (As hoặc As') theo độ mảnh (TCVN 5574:2018, 10.3.6): 0,1% khi λ ≤ 17; 0,25% khi λ ≥ 87; nội suy
  L.tcvn.muMin = function (lam) { if (lam <= 17) return 0.1; if (lam >= 87) return 0.25; return 0.1 + 0.15 * (lam - 17) / 70; };

  /* Phương pháp gần đúng đổi lệch tâm xiên về lệch tâm phẳng tương đương (dùng phổ biến ở Việt Nam cho tiết diện chữ nhật,
     cốt thép đặt đều theo chu vi; không phải điều khoản của TCVN — nên kiểm lại bằng mặt tương tác).
     o = {N, Mx1, My1 (đã nhân η), Cx (cạnh song song trục x, mm), Cy (cạnh song song trục y), a, mat}
     So Mx1/Cy và My1/Cx: phương nào lớn hơn là phương chính (h), cạnh kia là b.
     x1 = N/(Rb·b); m0 = 1 − 0,6·x1/h0 nếu x1 ≤ h0, m0 = 0,4 nếu x1 > h0; M = M1 + m0·M2·h/b. */
  L.tcvn.equivUni = function (o) {
    var m = o.mat, N = o.N, Mx = Math.abs(o.Mx1), My = Math.abs(o.My1), r = {};
    // Mx uốn trong mặt phẳng chứa cạnh Cy (cạnh song song trục y) → chiều cao tiết diện theo Mx là Cy
    if (Mx / o.Cy >= My / o.Cx) { r.h = o.Cy; r.b = o.Cx; r.M1 = Mx; r.M2 = My; r.dir = 'x'; }
    else { r.h = o.Cx; r.b = o.Cy; r.M1 = My; r.M2 = Mx; r.dir = 'y'; }
    var h0 = r.h - o.a; r.h0 = h0; r.x1 = N * 1000 / (m.Rb * r.b);
    r.m0 = r.x1 <= h0 ? 1 - 0.6 * r.x1 / h0 : 0.4;
    r.M = r.M1 + r.m0 * r.M2 * r.h / r.b;
    return r;
  };

  /* ---------------- ACI 318-19 — TÍNH TAY ---------------- */
  L.aci = {};
  // Mômen tối thiểu (6.6.4.5.4): M2,min = Pu(15 + 0,03h), h mm → kN·m
  L.aci.M2min = function (Pu, h) { return Pu * (15 + 0.03 * h) / 1000; };
  // Giới hạn độ mảnh bỏ qua hiệu ứng bậc hai (6.2.5.1): không giằng ngang (sway) klu/r ≤ 22; có giằng: ≤ 34 + 12(M1/M2) và ≤ 40.
  // M1/M2 âm khi cột uốn cong một chiều (single curvature).
  L.aci.slenderLimit = function (sway, M1M2) { return sway ? 22 : Math.min(40, 34 + 12 * (M1M2 || 0)); };
  // Cm = 0,6 − 0,4·M1/M2 (6.6.4.5.3, không có tải ngang giữa hai đầu). Quy ước ACI 318-19: M1/M2 ÂM khi cột uốn cong một chiều,
  // DƯƠNG khi uốn cong hai chiều (giống slenderLimit).
  L.aci.Cm = function (M1M2) { return 0.6 - 0.4 * M1M2; };
  /* (EI)eff (6.6.4.4.4): cách 'a' 0,4EcIg/(1+βdns); 'b' (0,2EcIg + Es·Ise)/(1+βdns). Ec MPa, Ig, Ise mm⁴ → N·mm² */
  L.aci.EIeff = function (o) {
    var bd = o.bdns || 0;
    if (o.method === 'b') return (0.2 * o.Ec * o.Ig + o.Es * o.Ise) / (1 + bd);
    return 0.4 * o.Ec * o.Ig / (1 + bd);
  };
  // Pc = π²(EI)eff/(k·lu)², lu m → kN
  L.aci.Pc = function (EI, k, lu) { var l = k * lu * 1000; return PI * PI * EI / (l * l) / 1000; };
  // δ = Cm/(1 − Pu/(0,75Pc)) ≥ 1 (khung giằng); δs = 1/(1 − ΣPu/(0,75ΣPc)) ≥ 1 (khung không giằng)
  L.aci.delta = function (Cm, Pu, Pc) { var d = 1 - Pu / (0.75 * Pc); return d <= 0 ? Infinity : Math.max(1, Cm / d); };
  L.aci.deltaS = function (sumPu, sumPc) { var d = 1 - sumPu / (0.75 * sumPc); return d <= 0 ? Infinity : Math.max(1, 1 / d); };
  // Bresler (tải trọng nghịch đảo): 1/Pni = 1/Pnx + 1/Pny − 1/Po (hợp lý khi Pn ≥ 0,1 f'c Ag)
  L.bresler = function (Pnx, Pny, Po) { return 1 / (1 / Pnx + 1 / Pny - 1 / Po); };
  // Hàm lượng cốt dọc ACI (10.6.1.1): 0,01Ag ≤ Ast ≤ 0,08Ag
  L.aci.rhoLimits = [0.01, 0.08];
  // Đai xoắn: ρs ≥ 0,45(Ag/Ach − 1) f'c/fyt (25.7.3.3)
  L.aci.rhoSpiral = function (Ag, Ach, fc, fyt) { return 0.45 * (Ag / Ach - 1) * fc / fyt; };
  // Khoảng cách đai ngang (25.7.2.1): ≤ min(16 db, 48 dtie, cạnh nhỏ nhất)
  L.aci.tieSpacing = function (db, dtie, bmin) { return Math.min(16 * db, 48 * dtie, bmin); };

  /* ---------------- TIỆN ÍCH ---------------- */
  L.fmt = function (x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 2 : d;
    var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    if (s === '-0' || /^-0[.,]0*$/.test(s)) s = s.slice(1);
    var parts = s.split('.'), ip = parts[0], neg = ip[0] === '-';
    if (neg) ip = ip.slice(1);
    ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
    return (neg ? '−' : '') + ip + (parts[1] ? ',' + parts[1] : '');
  };
  L.barsText = function (sec) {
    var cnt = {}; sec.bars.forEach(function (b) { cnt[b.d] = (cnt[b.d] || 0) + 1; });
    return Object.keys(cnt).sort(function (a, b) { return b - a; }).map(function (d) { return cnt[d] + 'Φ' + d; }).join(' + ');
  };

  (typeof window !== 'undefined' ? window : globalThis).CotLib = L;
})();
