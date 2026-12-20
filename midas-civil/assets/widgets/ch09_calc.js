/* ch09_calc.js — Công thức dùng chung của Chương 9 (KHÔNG phải widget): cáp parabol, mất mát ứng suất,
   từ biến - co ngót (CEB-FIP), ứng suất theo giai đoạn, độ vồng. Nạp sau mk: widgets: ['mk', 'ch09_calc', 'ch09_xxx'].
   Dùng được trong Node (xem tools/src/ch09.js). Đơn vị: kN, m, kPa (1 MPa = 1000 kPa) trừ khi ghi khác. */
(function (root) {
  'use strict';
  var X = {};
  /* Dữ liệu dầm mẫu của chương: dầm giản đơn L = 30 m, hộp/chữ I đặc trưng A, I; bản mặt cầu đổ sau */
  X.D = { L: 30, A: 0.60, I: 0.24, yb: 0.90, H: 1.60, E: 3.3e7, g: 15, bs: 2.5, ts: 0.20, dw: 4,
    Ep: 1.95e8, nStr: 24, aStr: 140e-6, fpu: 1860e3, ratio: 0.75, mu: 0.2, k: 0.0007, dset: 6, N: 2,
    e0: 0, em: 0.75, RH: 70, h0: 150, fck: 40, t0: 7, relax: 0.025 };
  X.Aps = function (p) { return p.nStr * p.aStr; };
  X.Pj = function (p) { return p.ratio * p.fpu * X.Aps(p); };

  /* --- Hình học cáp parabol: độ lệch tâm e (m, dương = dưới trọng tâm) tại x --- */
  X.e = function (p, x) { return p.e0 + 4 * (p.em - p.e0) * x * (p.L - x) / (p.L * p.L); };
  X.slope = function (p, x) { return 4 * (p.em - p.e0) * (p.L - 2 * x) / (p.L * p.L); };   // de/dx
  X.alpha = function (p, x) { return 8 * (p.em - p.e0) * x / (p.L * p.L); };                // góc đổi hướng từ đầu cáp đến x (rad)
  X.arc = function (p) { var n = 400, s = 0, i, a, b; for (i = 0; i < n; i++) { a = X.slope(p, p.L * i / n); b = X.slope(p, p.L * (i + 1) / n); s += 0.5 * (Math.sqrt(1 + a * a) + Math.sqrt(1 + b * b)) * p.L / n; } return s; };
  X.weq = function (p, P) { return 8 * P * (p.em - p.e0) / (p.L * p.L); };

  /* --- Mất mát tức thời --- */
  X.lam = function (p) { return p.mu * 8 * (p.em - p.e0) / (p.L * p.L) + p.k; };            // hệ số mũ ma sát trên 1 m
  X.fric = function (p, d) { return X.Pj(p) * Math.exp(-X.lam(p) * d); };                    // d: khoảng cách đến đầu kích
  /* tụt neo: both = kéo hai đầu. Trả về {xs, dP0, over, prof(d)} */
  X.slip = function (p, both) {
    var Lh = both ? p.L / 2 : p.L, lam = X.lam(p), Pj = X.Pj(p), EA = p.Ep * X.Aps(p), D = p.dset / 1000;
    function F(d) { return Pj * Math.exp(-lam * d); }
    function need(xs) { var n = 300, s = 0, i, d1, d2, f1, f2; for (i = 0; i < n; i++) { d1 = xs * i / n; d2 = xs * (i + 1) / n; f1 = F(d1) - F(2 * xs - d1); f2 = F(d2) - F(2 * xs - d2); s += 0.5 * (f1 + f2) * xs / n; } return s; }
    if (need(Lh) < D * EA) {
      var s = (Pj - F(Lh)) / Lh, dP = (D * EA + s * Lh * Lh) / Lh;
      return { xs: Lh, dP0: dP, over: true, prof: function (d) { return Math.min(F(d), Pj - dP + s * d); } };
    }
    var lo = 0, hi = Lh, i, mid;
    for (i = 0; i < 60; i++) { mid = (lo + hi) / 2; if (need(mid) < D * EA) lo = mid; else hi = mid; }
    var xs = (lo + hi) / 2;
    return { xs: xs, dP0: Pj - F(2 * xs), over: false, prof: function (d) { return d >= xs ? F(d) : F(2 * xs - d); } };
  };
  X.sec = function (p) { return { A: p.A, I: p.I, yb: p.yb, yt: p.H - p.yb }; };
  X.comp = function (p) {
    var As = p.bs * p.ts, yc = p.H + p.ts / 2, A2 = p.A + As, yb2 = (p.A * p.yb + As * yc) / A2;
    var I2 = p.I + p.A * Math.pow(yb2 - p.yb, 2) + p.bs * Math.pow(p.ts, 3) / 12 + As * Math.pow(yc - yb2, 2);
    return { A: A2, I: I2, yb: yb2, yt: p.H + p.ts - yb2 };
  };
  X.Mg = function (p, q) { return q * p.L * p.L / 8; };
  /* ứng suất (kPa, nén âm) do lực nén P lệch tâm e dưới trọng tâm và mô men uốn dương M (căng thớ dưới), tại thớ y (m, hướng lên từ trọng tâm) */
  X.sP = function (s, P, e, y) { return -P / s.A + P * e * y / s.I; };
  X.sM = function (s, M, y) { return -M * y / s.I; };
  /* mất mát tại giữa nhịp (kN) */
  X.immediate = function (p, both) {
    var sl = X.slip(p, both), d = p.L / 2, Pf = X.fric(p, d), Ps = sl.prof(d), s = X.sec(p), e = p.em;
    var Aps = X.Aps(p), Eci = p.E;
    var Pc = Ps;                                           // trước co ngắn đàn hồi
    var sg = Pc / s.A + Pc * e * e / s.I - X.Mg(p, p.g) * e / s.I;   // ứng suất bê tông tại trọng tâm cáp (kPa)
    var dES = (p.N - 1) / (2 * p.N) * (p.Ep / Eci) * sg * Aps;
    return { Pj: X.Pj(p), Pfric: Pf, dFric: X.Pj(p) - Pf, dSlip: Ps - Pf, dES: dES, sigcgp: sg, Pi: Pc - dES, xs: sl.xs, over: sl.over };
  };
  /* --- Từ biến, co ngót, cường độ theo thời gian: CEB-FIP (Model Code 1990), t tính bằng ngày --- */
  X.fcm = function (fck) { return fck + 8; };
  X.bcc = function (t, s) { return t <= 0 ? 0 : Math.exp(s * (1 - Math.sqrt(28 / t))); };
  X.fcmt = function (fck, t, s) { return X.fcm(fck) * X.bcc(t, s === undefined ? 0.25 : s); };
  X.phi = function (t, t0, RH, h, fck) {
    var fcm = X.fcm(fck), phiRH = 1 + (1 - RH / 100) / (0.1 * Math.pow(h, 1 / 3)), bf = 5.3 / Math.sqrt(fcm / 10), bt0 = 1 / (0.1 + Math.pow(t0, 0.2));
    var bH = Math.min(1500, 150 * (1 + Math.pow(1.2 * RH / 100, 18)) * h / 100 + 250), dt = Math.max(t - t0, 0);
    return phiRH * bf * bt0 * Math.pow(dt / (bH + dt), 0.3);
  };
  X.esh = function (t, ts, RH, h, fck) {
    var fcm = X.fcm(fck), e0 = (160 + 10 * 5 * (9 - fcm / 10)) * 1e-6, bRH = -1.55 * (1 - Math.pow(RH / 100, 3)), dt = Math.max(t - ts, 0);
    return e0 * bRH * Math.sqrt(dt / (0.035 * h * h + dt));       // âm = co ngắn
  };
  /* mất mát dài hạn (kN) từ Pi (sau tức thời) */
  X.longterm = function (p, Pi) {
    var s = X.sec(p), e = p.em, Aps = X.Aps(p), T = 36500;
    var sg = Pi / s.A + Pi * e * e / s.I - (X.Mg(p, p.g + p.bs * p.ts * 25)) * e / s.I;
    var ph = X.phi(T, p.t0, p.RH, p.h0, p.fck), sh = -X.esh(T, 3, p.RH, p.h0, p.fck);
    var dSh = p.Ep * sh * Aps, dCr = (p.Ep / p.E) * ph * Math.max(sg, 0) * Aps, dRe = p.relax * Pi / Aps * Aps;
    return { dSh: dSh, dCr: dCr, dRe: dRe, phi: ph, esh: sh, total: dSh + dCr + dRe, Pe: Pi - dSh - dCr - dRe };
  };
  /* --- Ứng suất giữa nhịp sau giai đoạn k (1..7), kPa: top = thớ trên dầm, bot = thớ dưới dầm, slab = thớ trên bản --- */
  X.stages = [
    { n: 1, name: 'CS1 Đúc dầm trên bệ', t0: 0, t1: 7 },
    { n: 2, name: 'CS2 Căng cáp', t0: 7, t1: 8 },
    { n: 3, name: 'CS3 Cẩu lắp lên gối', t0: 8, t1: 60 },
    { n: 4, name: 'CS4 Đổ bản mặt cầu', t0: 60, t1: 67 },
    { n: 5, name: 'CS5 Bản đủ cường độ, liên hợp', t0: 67, t1: 90 },
    { n: 6, name: 'CS6 Lớp phủ, lan can', t0: 90, t1: 100 },
    { n: 7, name: 'CS7 Khai thác dài hạn (10 000 ngày)', t0: 100, t1: 10000 }
  ];
  X.stress = function (p, Pi, Pe, k) {
    var g = X.sec(p), c = X.comp(p), top = 0, bot = 0, slab = 0, ytg = g.yt, ybg = g.yb;
    var Mgd = X.Mg(p, p.g), Mdk = X.Mg(p, p.bs * p.ts * 25), Mdw = X.Mg(p, p.dw);
    if (k >= 2) { top += X.sP(g, Pi, p.em, ytg) + X.sM(g, Mgd, ytg); bot += X.sP(g, Pi, p.em, -ybg) + X.sM(g, Mgd, -ybg); }
    if (k >= 4) { top += X.sM(g, Mdk, ytg); bot += X.sM(g, Mdk, -ybg); }
    if (k >= 6) { top += X.sM(c, Mdw, p.H - c.yb); bot += X.sM(c, Mdw, -c.yb); slab += X.sM(c, Mdw, c.yt); }
    if (k >= 7) {
      var dP = Pi - Pe, ec = c.yb - (g.yb - p.em);
      top += X.sP(c, -dP, ec, p.H - c.yb); bot += X.sP(c, -dP, ec, -c.yb); slab += X.sP(c, -dP, ec, c.yt);
    }
    return { top: top, bot: bot, slab: slab };
  };
  /* --- Độ vồng giữa nhịp (m, dương = lên) do lực P (kN) cáp parabol; EI = E·I --- */
  X.upP = function (p, P) { var EI = p.E * p.I; return P * (5 * (p.em - p.e0) * p.L * p.L / 48 + p.e0 * p.L * p.L / 8) / EI; };
  X.dnQ = function (p, q, I) { return 5 * q * Math.pow(p.L, 4) / (384 * p.E * (I || p.I)); };
  root.CH09 = X;
})(typeof window !== 'undefined' ? window : globalThis);
