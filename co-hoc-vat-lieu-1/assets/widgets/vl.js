/* vl.js — Thư viện cơ học vật liệu dùng chung (trình duyệt: window.VL, nạp SAU 'co'; Node: require('../hinh_vl').VL).
   KHÔNG sửa khi viết chương. Góc tính bằng ĐỘ, dương ngược chiều kim đồng hồ.
   Ứng suất phẳng s = {x, y, xy}: kéo dương; τxy dương khi trên mặt +x hướng theo +y.
   Biến dạng phẳng e = {x, y, g}: g = γxy (góc trượt ĐẦY ĐỦ, dương khi góc vuông giữa +x và +y nhỏ lại).
   VL.rot(s, th) → {x, y, xy} trên hệ trục xoay th        VL.rotE(e, th) → {x, y, g}
   VL.chinh(s)  → {C, R, s1, s2, t1 (góc trục x → pháp tuyến mặt có s1, trong (−90; 90]), t2, tmax (= R), ts (góc mặt có τ = +R), tabs (τ lớn nhất kể cả ngoài mặt phẳng, σ3 = 0)}
   VL.chinhE(e) → {C, R, e1, e2, t1, t2, gmax (= 2R), ts}
   VL.hoa([θa, θb, θc], [εa, εb, εc]) → e
   VL.G(E, nu)   VL.hooke(E, nu, {x, y, z, dT, al}) → {x, y, z} biến dạng   VL.ungSuatPhang(E, nu, {x, y, g}) → {x, y, xy, ez}
   VL.eig3(M 3×3 đối xứng) → [s1 ≥ s2 ≥ s3]
   VL.nghieng(P, A, th) → {s, t}: thanh kéo, th = góc giữa pháp tuyến mặt cắt và trục thanh; t = (P/A)·sinθcosθ (độ lớn)
   VL.gian(P, L, E, A) → PL/(EA)
   VL.Klo(d, w): hệ số tập trung ứng suất (theo tiết diện THỰC còn lại) của tấm rộng w có lỗ tròn d ở giữa, chịu kéo
   VL.Kvai(D, d, r): tấm chịu kéo thu hẹp từ D xuống d với bán kính lượn r (theo tiết diện nhỏ; 0,1 ≤ h/r ≤ 20)
   VL.vatlieu: bảng số liệu tham khảo {ten, E (GPa), nu, sy, su (MPa), al (1e-6/°C), rho}
   VL.cong.<thep|nhom|gang|betong|caosu>(e) → ứng suất (MPa) theo biến dạng e; đường cong minh họa, không phải số liệu thiết kế
   HÌNH: VL.shape.phanTo(c, a, th, s, o) → {box, nut, sig, tau}: khối phân tố cạnh 2a xoay th, mũi tên theo ĐÚNG chiều thật.
     s là ứng suất trên HỆ TRỤC GỐC x, y (hàm tự xoay); o: {L: chiều dài mũi tên σ (mặc định a), k: nếu có thì chiều dài = k·|σ|, kẹp trong [0,25a; 1,6a], sig, tau: false để ẩn}
     box: [đa giác]; sig, tau: các nét (dùng với CO.draw, F.shape, CO.anim).
   VL.shape.mohr(s) → {C, R, X: [σx, τxy], Y: [σy, −τxy]} tọa độ (σ; τ). Trục τ dương hướng XUỐNG: khi vẽ lấy tung độ = −τ.
   VL.shape.meo(c, a, e, k) → [[…]]: hình vuông cạnh 2a biến dạng theo e phóng đại k lần (đối xứng qua đường chéo) */
(function (root) {
  'use strict';
  var VL = {}, D = Math.PI / 180, CO = root && root.CO ? root.CO : (typeof require !== 'undefined' ? require('./co.js') : null);
  function chuan(a) { while (a > 90 + 1e-9) a -= 180; while (a <= -90 + 1e-9) a += 180; return a; }
  VL.chuan = chuan;
  VL.rot = function (s, th) {
    var c = (s.x + s.y) / 2, d = (s.x - s.y) / 2, C = Math.cos(2 * th * D), S = Math.sin(2 * th * D);
    return { x: c + d * C + s.xy * S, y: c - d * C - s.xy * S, xy: -d * S + s.xy * C };
  };
  VL.chinh = function (s) {
    var C = (s.x + s.y) / 2, d = (s.x - s.y) / 2, R = Math.sqrt(d * d + s.xy * s.xy), t1 = R < 1e-12 ? 0 : chuan(Math.atan2(s.xy, d) / D / 2);
    var a = C + R, b = C - R;
    return { C: C, R: R, s1: a, s2: b, t1: t1, t2: chuan(t1 + 90), tmax: R, ts: chuan(t1 - 45), tabs: (Math.max(a, 0) - Math.min(b, 0)) / 2 };
  };
  VL.rotE = function (e, th) { var r = VL.rot({ x: e.x, y: e.y, xy: e.g / 2 }, th); return { x: r.x, y: r.y, g: 2 * r.xy }; };
  VL.chinhE = function (e) { var r = VL.chinh({ x: e.x, y: e.y, xy: e.g / 2 }); return { C: r.C, R: r.R, e1: r.s1, e2: r.s2, t1: r.t1, t2: r.t2, gmax: 2 * r.R, ts: r.ts }; };
  VL.hoa = function (t, m) {
    var k = CO.solve(t.map(function (a) { var c = Math.cos(a * D), s = Math.sin(a * D); return [c * c, s * s, s * c]; }), m);
    return k ? { x: k[0], y: k[1], g: k[2] } : null;
  };
  VL.G = function (E, nu) { return E / (2 * (1 + nu)); };
  VL.hooke = function (E, nu, s) {
    var x = s.x || 0, y = s.y || 0, z = s.z || 0, T = (s.al || 0) * (s.dT || 0);
    return { x: (x - nu * (y + z)) / E + T, y: (y - nu * (x + z)) / E + T, z: (z - nu * (x + y)) / E + T };
  };
  VL.ungSuatPhang = function (E, nu, e) {
    var k = E / (1 - nu * nu), x = k * (e.x + nu * e.y), y = k * (e.y + nu * e.x);
    return { x: x, y: y, xy: VL.G(E, nu) * (e.g || 0), ez: -nu * (x + y) / E };
  };
  VL.eig3 = function (A) {
    var q = (A[0][0] + A[1][1] + A[2][2]) / 3, p1 = A[0][1] * A[0][1] + A[0][2] * A[0][2] + A[1][2] * A[1][2];
    var p = Math.sqrt((Math.pow(A[0][0] - q, 2) + Math.pow(A[1][1] - q, 2) + Math.pow(A[2][2] - q, 2) + 2 * p1) / 6);
    if (p < 1e-12) return [q, q, q];
    var B = A.map(function (r, i) { return r.map(function (v, j) { return (v - (i === j ? q : 0)) / p; }); });
    var dt = B[0][0] * (B[1][1] * B[2][2] - B[1][2] * B[2][1]) - B[0][1] * (B[1][0] * B[2][2] - B[1][2] * B[2][0]) + B[0][2] * (B[1][0] * B[2][1] - B[1][1] * B[2][0]);
    var f = Math.acos(Math.max(-1, Math.min(1, dt / 2))) / 3, a = q + 2 * p * Math.cos(f), c = q + 2 * p * Math.cos(f + 2 * Math.PI / 3);
    return [a, 3 * q - a - c, c];
  };
  VL.nghieng = function (P, A, th) { var c = Math.cos(th * D), s = Math.sin(th * D); return { s: P / A * c * c, t: P / A * s * c }; };
  VL.gian = function (P, L, E, A) { return P * L / (E * A); };
  VL.Klo = function (d, w) { var x = d / w; return 3 - 3.14 * x + 3.667 * x * x - 1.527 * x * x * x; };
  VL.Kvai = function (D1, d, r) {
    var h = (D1 - d) / 2, t = h / r, q = Math.sqrt(t), x = 2 * h / D1;
    if (h <= 0) return 1;
    var c = t <= 2 ? [1.006 + 1.008 * q - 0.044 * t, -0.115 - 0.584 * q + 0.315 * t, 0.245 - 1.006 * q - 0.257 * t, -0.135 + 0.582 * q - 0.017 * t]
      : [1.020 + 1.009 * q - 0.048 * t, -0.065 - 0.165 * q - 0.007 * t, -3.459 + 1.266 * q - 0.016 * t, 3.505 - 2.109 * q + 0.069 * t];
    return Math.max(1, c[0] + c[1] * x + c[2] * x * x + c[3] * x * x * x);
  };
  VL.vatlieu = {
    thep: { ten: 'Thép kết cấu', E: 200, nu: 0.3, sy: 250, su: 400, al: 12, rho: 7850 },
    cb300: { ten: 'Cốt thép CB300-V', E: 200, nu: 0.3, sy: 300, su: 450, al: 12, rho: 7850 },
    cb400: { ten: 'Cốt thép CB400-V', E: 200, nu: 0.3, sy: 400, su: 570, al: 12, rho: 7850 },
    nhom: { ten: 'Nhôm hợp kim 6061-T6', E: 69, nu: 0.33, sy: 276, su: 310, al: 23.6, rho: 2700 },
    dong: { ten: 'Đồng', E: 117, nu: 0.34, sy: 70, su: 220, al: 17, rho: 8960 },
    dongthau: { ten: 'Đồng thau', E: 105, nu: 0.34, sy: 200, su: 400, al: 20, rho: 8500 },
    gang: { ten: 'Gang xám', E: 100, nu: 0.25, sy: null, su: 170, al: 11, rho: 7200 },
    betong: { ten: 'Bê tông (nén)', E: 30, nu: 0.2, sy: null, su: 30, al: 10, rho: 2400 }
  };
  VL.cong = {
    thep: function (e) { // dẻo: đàn hồi, thềm chảy, tái bền tới 400 MPa ở 20%, thắt tới 26%
      if (e < 0) return -VL.cong.thep(-e); var ey = 250 / 200000;
      if (e <= ey) return 200000 * e; if (e <= 0.015) return 250;
      if (e <= 0.2) { var u = (0.2 - e) / 0.185; return 400 - 150 * Math.pow(u, 3); }
      if (e <= 0.26) { var v = (e - 0.2) / 0.06; return 400 - 90 * v * v; } return NaN;
    },
    nhom: function (e) { // Ramberg–Osgood: 0,2% dư ở 276 MPa; đứt ở 12%
      if (e < 0) return -VL.cong.nhom(-e); if (e > 0.12) return NaN; var a = 0, b = 400, i, m;
      for (i = 0; i < 50; i++) { m = (a + b) / 2; if (m / 69000 + 0.002 * Math.pow(m / 276, 30) < e) a = m; else b = m; } return a;
    },
    gang: function (e) { return e < 0 ? NaN : e > 0.006 ? NaN : 170 * (1 - Math.pow(1 - e / 0.006, 100000 * 0.006 / 170)); },
    betong: function (e) { return e < 0 ? NaN : e <= 0.002 ? 30 * (2 * e / 0.002 - Math.pow(e / 0.002, 2)) : e <= 0.0035 ? 30 : NaN; }, // nén
    caosu: function (e) { return e < 0 || e > 5 ? NaN : 0.5 * ((1 + e) - 1 / Math.pow(1 + e, 2)) + 0.012 * Math.pow(e, 4); }
  };
  VL.shape = {};
  VL.shape.phanTo = function (c, a, th, s, o) {
    o = o || {}; var r = VL.rot(s, th), n = [Math.cos(th * D), Math.sin(th * D)], t = [-n[1], n[0]], g = 0.16 * a, h = 0.3 * a;
    var P = function (u, v) { return [c[0] + u * n[0] + v * t[0], c[1] + u * n[1] + v * t[1]]; };
    var L = function (v) { return o.k ? Math.max(0.25 * a, Math.min(1.6 * a, o.k * Math.abs(v))) : (o.L || a); };
    var mt = function (p, q) { return [[p, q]].concat(CO.shape.head(q, CO.sub(q, p), h)); }, sig = [], tau = [];
    var eps = 1e-6 * Math.max(1e-9, Math.abs(r.x), Math.abs(r.y), Math.abs(r.xy));
    if (o.sig !== false) [[r.x, 0], [r.y, 1]].forEach(function (q) {
      if (Math.abs(q[0]) <= eps) return; var l = L(q[0]);
      [1, -1].forEach(function (d) { var u0 = d * (a + g), u1 = d * (a + g + l), p = q[1] ? P(0, u0) : P(u0, 0), z = q[1] ? P(0, u1) : P(u1, 0); sig = sig.concat(q[0] > 0 ? mt(p, z) : mt(z, p)); });
    });
    if (o.tau !== false && Math.abs(r.xy) > eps) { var k = (r.xy > 0 ? 1 : -1) * 0.72 * a, w = a + 0.6 * g;
      [1, -1].forEach(function (d) { tau = tau.concat(mt(P(d * w, -d * k), P(d * w, d * k)), mt(P(-d * k, d * w), P(d * k, d * w))); }); }
    return { box: [[P(-a, -a), P(a, -a), P(a, a), P(-a, a), P(-a, -a)]], sig: sig, tau: tau, r: r, P: P };
  };
  VL.shape.mohr = function (s) { var p = VL.chinh(s); return { C: p.C, R: p.R, X: [s.x, s.xy], Y: [s.y, -s.xy] }; };
  VL.shape.meo = function (c, a, e, k) {
    k = k || 1; var u = function (x, y) { return [c[0] + x + k * (e.x * x + e.g / 2 * y), c[1] + y + k * (e.g / 2 * x + e.y * y)]; };
    return [[u(-a, -a), u(a, -a), u(a, a), u(-a, a), u(-a, -a)]];
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = VL; else root.VL = VL;
})(typeof window !== 'undefined' ? window : this);
