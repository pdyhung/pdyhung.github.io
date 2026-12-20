/* ch15_tinh.js — Hàm tính dùng chung của chương 15 (KHÔNG phải widget). Nạp sau mk, pk: widgets: ['mk', 'pk', 'ch15_tinh', 'ch15_xxx'].
   Trong Node (tools/src/ch15.js) tệp này được nạp bằng vm cùng PK, nên đáp số trong bài khớp widget.
   CH15.N(phi) → {Nq, Nc, Ng}: Nq = e^(π·tanφ)·tan²(45°+φ/2); Nc = (Nq − 1)/tanφ (φ = 0: π + 2); Nγ = 2(Nq + 1)·tanφ (Vesic).
   CH15.qu({B, Df, c, phi, g, shape: 'bang'|'vuong'|'tron'}) → {N, q, tc, tq, tg, qu}: công thức Terzaghi, hệ số hình dạng 1,3 / 0,8 (vuông) / 0,6 (tròn).
   CH15.cv(k, Eoed); CH15.Uh(t, ch, De, dw); CH15.U(t, o); CH15.Ustaged(t, o) — cố kết thẳng đứng + bấc thấm.
   CH15.gauss({D, z0, K, VL}) → {A, i, Smax, S(x)};  CH15.dong({E, nu, g, fmax, H, xi, f1, f2}) → {Vs, Vp, lam, dx, fn, alpha, beta, xi(f)}. */
(function () {
  'use strict';
  var C = window.CH15 = {}, D = Math.PI / 180;
  C.N = function (phi) {
    var t = Math.tan(phi * D), Nq = Math.exp(Math.PI * t) * Math.pow(Math.tan((45 + phi / 2) * D), 2);
    return { Nq: Nq, Nc: phi > 0 ? (Nq - 1) / t : Math.PI + 2, Ng: 2 * (Nq + 1) * t };
  };
  C.qu = function (o) {
    var N = C.N(o.phi), q = o.g * o.Df, sc = o.shape === 'bang' ? 1 : 1.3, sg = o.shape === 'bang' ? 1 : (o.shape === 'vuong' ? 0.8 : 0.6);
    var tc = sc * o.c * N.Nc, tq = q * N.Nq, tg = 0.5 * sg * o.g * o.B * N.Ng;
    return { N: N, q: q, tc: tc, tq: tq, tg: tg, qu: tc + tq + tg };
  };
  C.cv = function (k, Eoed) { return k * Eoed / 10; };
  /* bấc thấm (Barron–Hansbo, bỏ vùng vấy bẩn): s = khoảng cách, tam giác De = 1,05 s; dw = đường kính tương đương của bấc; kh/kv = 2 */
  C.Uh = function (t, ch, s, dw) {
    if (!(s > 0)) return 0;
    var De = 1.05 * s, n = Math.max(De / dw, 1.5), mu = Math.log(n) - 0.75;
    return 1 - Math.exp(-8 * ch * t / (De * De) / mu);
  };
  C.dw = function (a, b) { return 2 * (a + b) / Math.PI; };
  C.U = function (t, o) {
    if (t <= 0) return 0;
    var Hd = o.two ? o.H / 2 : o.H, cv = C.cv(o.k, o.Eoed), Uv = PK.consU(cv * t / (Hd * Hd)), Uh = C.Uh(t, 2 * cv, o.s, o.dw || 0.066);
    return 1 - (1 - Uv) * (1 - Uh);
  };
  /* đắp tuyến tính trong tc ngày: cộng tác dụng của 24 gia số nhỏ, mỗi gia số có U riêng tính từ lúc đắp */
  C.Ustaged = function (t, o) {
    var n = 24, s = 0, i, ti;
    if (!(o.tc > 0)) return C.U(t, o);
    for (i = 0; i < n; i++) { ti = o.tc * (i + 0.5) / n; if (t > ti) s += C.U(t - ti, o); }
    return s / n;
  };
  /* lún một chiều cộng từng lớp dưới tâm móng băng nửa rộng b (plane strain), E_oed của biến dạng phẳng */
  C.Eoed = function (E, nu) { return E * (1 - nu) / ((1 + nu) * (1 - 2 * nu)); };
  C.s1d = function (q, b, E, nu, H) {
    var n = 400, dz = H / n, s = 0, i, z, a, Eo = C.Eoed(E, nu);
    for (i = 0; i < n; i++) { z = (i + 0.5) * dz; a = Math.atan(b / z); s += q / Math.PI * (2 * a + Math.sin(2 * a)) / Eo * dz; }
    return s;
  };
  /* ô nhập số: giá trị vô lý bị chặn VÀ được báo lại (st._clamp), không kẹp âm thầm */
  C.inputs = function (ui, st, g, specs, draw) {
    st._clamp = {};
    specs.forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) {
        if (!isFinite(v)) { st._clamp[a[0]] = a[1] + ': không phải số, giữ ' + st[a[0]]; draw(); return; }
        var w = Math.min(a[3], Math.max(a[2], v)); st._clamp[a[0]] = w !== v ? a[1] + ': đang dùng ' + w : null; st[a[0]] = w; draw();
      } }, g);
    });
  };
  C.clampMsg = function (st) { var a = Object.keys(st._clamp).map(function (k) { return st._clamp[k]; }).filter(Boolean); return a.length ? a.join('; ') : 'hợp lệ'; };
  C.load = function (t, tc) { return tc > 0 ? Math.min(1, Math.max(0, t / tc)) : 1; };
  C.gauss = function (o) {
    var A = Math.PI * o.D * o.D / 4, i = o.K * o.z0, Smax = o.VL * A / (i * Math.sqrt(2 * Math.PI));
    return { A: A, i: i, Smax: Smax, S: function (x) { return Smax * Math.exp(-x * x / (2 * i * i)); } };
  };
  C.dong = function (o) {
    var G = o.E / (2 * (1 + o.nu)), rho = o.g / 9.81, Eo = o.E * (1 - o.nu) / ((1 + o.nu) * (1 - 2 * o.nu)), Vs = Math.sqrt(G / rho), Vp = Math.sqrt(Eo / rho), lam = Vs / o.fmax;
    var w1 = 2 * Math.PI * o.f1, w2 = 2 * Math.PI * o.f2, al = 2 * o.xi * w1 * w2 / (w1 + w2), be = 2 * o.xi / (w1 + w2);
    return { G: G, rho: rho, Eoed: Eo, Vs: Vs, Vp: Vp, lam: lam, dx: lam / 8, fn: Vs / (4 * o.H), alpha: al, beta: be, xi: function (f) { var w = 2 * Math.PI * f; return al / (2 * w) + be * w / 2; } };
  };
})();
