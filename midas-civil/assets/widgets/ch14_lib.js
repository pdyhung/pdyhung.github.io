/* ch14_lib.js — Thư viện bản mặt cầu cho Chương 14 (KHÔNG phải widget). Nạp sau mk: widgets: ['mk','ch14_lib','ch14_xxx']
   MK.dk.strip(o)      → dải bản 1 m rộng, dầm liên tục trên các dầm chủ (MK.fem). o = { S, nsp (số nhịp giữa các dầm), ov (hẫng mỗi bên, m), loads: [{x, P}] (kN, x tính từ mép bản trái), q (kN/m, xuống), dx (bước lưới, m) }
                          trả về { pos: [M dương lớn nhất mỗi nhịp], neg: [M tại mỗi gối (âm = căng thớ trên)], R: [phản lực mỗi dầm], Mpos, Mneg (lớn nhất theo trị tuyệt đối) }
   MK.dk.envelope(o)   → quét vị trí trục xe (hai bánh cách nhau g) dọc dải: { xs, pos[], neg[], best: {xPos, Mpos, xNeg, Mneg} }
   MK.dk.width(S)      → bề rộng dải tương đương AASHTO (m): { pos, neg } (bản BTCT đổ tại chỗ, dải vuông góc với dòng xe)
   MK.dk.plate(o)      → bản kê 4 cạnh (Navier): o = { a, b, h (m), E (kN/m²), nu, patches: [{x, y, u, v, p}] (p: áp lực kN/m², u theo x, v theo y), M, N (số số hạng) } → { at(x, y) → {w, Mxx, Myy, Mxy} } (w đo bằng m, hướng xuống; M kN·m/m, Mxx > 0: căng thớ dưới)
   MK.dk.wa(Mx, My, Mxy)→ mô men thiết kế Wood–Armer: { bx, by, tx, ty } (bx, by: lớp dưới theo x, y, ≥ 0; tx, ty: lớp trên, ≥ 0 là độ lớn mô men âm)
   MK.dk.as(Mu, o)     → cốt thép chịu uốn trên 1 m bề rộng: o = { h, cover (m), dia (mm), fc, fy (MPa), phi } → { d, As (mm²/m), Asmin, Asreq, a, space (mm) }
   MK.dk.mesh(a, b, nx, ny, o) → số nút, phần tử, kích thước, tỉ số cạnh của lưới chữ nhật */
(function () {
  'use strict';
  var MK = window.MK, dk = MK.dk = {};
  dk.width = function (S) { var s = S * 1000; return { pos: (660 + 0.55 * s) / 1000, neg: (1220 + 0.25 * s) / 1000 }; };
  dk.strip = function (o) {
    var S = o.S, n = o.nsp, ov = o.ov || 0, dx = o.dx || 0.1, q = o.q || 0, xs = [], i, k, W = S * n + 2 * ov;
    var cnt = Math.max(2, Math.round(S / dx)), ocnt = ov > 0 ? Math.max(1, Math.round(ov / dx)) : 0;
    for (i = 0; i <= ocnt; i++) xs.push(ov * i / (ocnt || 1));
    for (k = 0; k < n; k++) for (i = 1; i <= cnt; i++) xs.push(ov + k * S + S * i / cnt);
    for (i = 1; i <= ocnt; i++) xs.push(ov + n * S + ov * i / ocnt);
    (o.loads || []).forEach(function (l) { if (l.x >= 0 && l.x <= W) xs.push(l.x); });
    xs.sort(function (a, b) { return a - b; });
    xs = xs.filter(function (x, j) { return j === 0 || x - xs[j - 1] > 1e-7; });
    var idx = function (x) { var b = 0; xs.forEach(function (v, j) { if (Math.abs(v - x) < Math.abs(xs[b] - x)) b = j; }); return b; };
    var m = { nodes: xs.map(function (x) { return [x, 0]; }), elems: [], sup: [], nodal: [] };
    for (i = 0; i + 1 < xs.length; i++) m.elems.push({ n: [i, i + 1], E: 2.5e7, A: 0.2, I: 0.2 * 0.2 * 0.2 / 12, loads: q ? [{ t: 'dist', dir: 'gz', w1: -q, w2: -q }] : [] });
    var sn = []; for (k = 0; k <= n; k++) { sn.push(idx(ov + k * S)); m.sup.push(k === 0 ? { node: sn[k], ux: 1, uz: 1 } : { node: sn[k], uz: 1 }); }
    (o.loads || []).forEach(function (l) { if (l.x < 0 || l.x > W) return; m.nodal.push({ node: idx(l.x), Fz: -l.P }); });
    var s = MK.fem.solve(m), pos = [], neg = [], R = [], e;
    var Mat = function (j) { return j === 0 ? s.at(0, 0).M : s.at(j - 1, s.L[j - 1]).M; };
    for (k = 0; k < n; k++) {
      var mx = -1e99; for (e = sn[k]; e < sn[k + 1]; e++) { for (i = 0; i <= 4; i++) { var v = s.at(e, s.L[e] * i / 4).M; if (v > mx) mx = v; } }
      pos.push(mx);
    }
    for (k = 0; k <= n; k++) { neg.push(Mat(sn[k])); R.push(s.R[sn[k]][1]); }
    return { pos: pos, neg: neg, R: R, Mpos: Math.max.apply(null, pos), Mneg: Math.min.apply(null, neg), Mint: Math.min.apply(null, neg.slice(1, n)), W: W, model: m, sol: s, xs: xs, sn: sn };
  };
  dk.axle = function (c, g, P, W, xmin) {
    var out = [], a = c - g / 2, b = c + g / 2;
    if (a >= xmin - 1e-9 && a <= W - xmin + 1e-9) out.push({ x: a, P: P });
    if (g > 0 && b >= xmin - 1e-9 && b <= W - xmin + 1e-9) out.push({ x: b, P: P });
    return out;
  };
  dk.envelope = function (o) {
    var g = o.g === undefined ? 1.8 : o.g, ov = o.ov || 0, W = o.S * o.nsp + 2 * ov, xmin = o.xmin === undefined ? 0.6 : o.xmin, step = o.step || 0.1, out = { xs: [], pos: [], neg: [], best: { Mpos: -1e99, Mneg: 1e99 } }, c;
    for (c = 0; c <= W + 1e-9; c = Math.round((c + step) * 1e6) / 1e6) {
      var loads = dk.axle(c, g, o.P, W, xmin); if (!loads.length) continue;
      var r = dk.strip({ S: o.S, nsp: o.nsp, ov: ov, loads: loads, q: 0, dx: o.dx || 0.2 });
      out.xs.push(c); out.pos.push(r.Mpos); out.neg.push(r.Mint);
      if (r.Mpos > out.best.Mpos) { out.best.Mpos = r.Mpos; out.best.xPos = c; }
      if (r.Mint < out.best.Mneg) { out.best.Mneg = r.Mint; out.best.xNeg = c; }
    }
    return out;
  };
  dk.plate = function (o) {
    var a = o.a, b = o.b, nu = o.nu === undefined ? 0.2 : o.nu, h = o.h, E = o.E, D = E * h * h * h / (12 * (1 - nu * nu));
    var M = o.M || 30, N = o.N || 120, PI = Math.PI, terms = [], m, n;
    (o.patches || []).forEach(function (pt) {
      for (m = 1; m <= M; m++) for (n = 1; n <= N; n++) {
        var qmn = 16 * pt.p / (PI * PI * m * n) * Math.sin(m * PI * pt.x / a) * Math.sin(n * PI * pt.y / b) * Math.sin(m * PI * pt.u / (2 * a)) * Math.sin(n * PI * pt.v / (2 * b));
        if (qmn === 0) continue;
        var al = m * PI / a, be = n * PI / b, den = Math.pow(al * al + be * be, 2);
        terms.push([al, be, qmn / (D * den)]);
      }
    });
    return { D: D, at: function (x, y) {
      var w = 0, mx = 0, my = 0, mxy = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i], sx = Math.sin(t[0] * x), sy = Math.sin(t[1] * y), W = t[2];
        w += W * sx * sy; mx += W * D * (t[0] * t[0] + nu * t[1] * t[1]) * sx * sy; my += W * D * (t[1] * t[1] + nu * t[0] * t[0]) * sx * sy;
        mxy += -D * (1 - nu) * W * t[0] * t[1] * Math.cos(t[0] * x) * Math.cos(t[1] * y);
      }
      return { w: w, Mxx: mx, Myy: my, Mxy: mxy };
    } };
  };
  dk.wa = function (Mx, My, Mxy) {
    var t = Math.abs(Mxy), bx = Mx + t, by = My + t, tx = Mx - t, ty = My - t;
    if (bx < 0) { bx = 0; by = My + (Mx !== 0 ? Mxy * Mxy / Math.abs(Mx) : 0); }
    if (by < 0) { by = 0; bx = Mx + (My !== 0 ? Mxy * Mxy / Math.abs(My) : 0); }
    if (tx > 0) { tx = 0; ty = My - (Mx !== 0 ? Mxy * Mxy / Math.abs(Mx) : 0); }
    if (ty > 0) { ty = 0; tx = Mx - (My !== 0 ? Mxy * Mxy / Math.abs(My) : 0); }
    return { bx: Math.max(bx, 0), by: Math.max(by, 0), tx: Math.max(-tx, 0), ty: Math.max(-ty, 0) };
  };
  dk.as = function (Mu, o) {
    var phi = o.phi || 0.9, b = 1000, d = (o.h - o.cover) * 1000 - o.dia / 2, fc = o.fc, fy = o.fy;
    var fr = 0.63 * Math.sqrt(fc), Mcr = fr * b * Math.pow(o.h * 1000, 2) / 6 / 1e6;
    var Mreq = Math.max(Mu, Math.min(1.2 * Mcr, 1.33 * Mu));
    function A(M) { var k = 2 * M * 1e6 / (phi * 0.85 * fc * b * d * d); if (k >= 1) return NaN; return 0.85 * fc * b * d / fy * (1 - Math.sqrt(1 - k)); }
    var Au = A(Mu), Ar = A(Mreq), Ab = Math.PI * o.dia * o.dia / 4;
    var space = Ar > 0 ? Math.min(Math.floor(Ab * 1000 / Ar / 25) * 25, Math.floor(Math.min(1.5 * o.h * 1000, 450) / 25) * 25) : NaN;
    return { d: d, As: Au, Asreq: Ar, Mcr: Mcr, Mreq: Mreq, a: Ar * fy / (0.85 * fc * b), space: space, Ab: Ab };
  };
  dk.mesh = function (a, b, nx, ny) {
    var dx = a / nx, dy = b / ny, ar = Math.max(dx, dy) / Math.min(dx, dy);
    return { nodes: (nx + 1) * (ny + 1), elems: nx * ny, dx: dx, dy: dy, ar: ar, dof: 6 * (nx + 1) * (ny + 1) };
  };
})();
