/* xo.js — Thư viện bình thành mỏng và xoắn (trình duyệt: window.XO, nạp SAU 'co','vl'; Node: require('../hinh_xo').XO). KHÔNG sửa khi viết chương.
   ĐƠN VỊ: N, mm, MPa, rad. T tính bằng N·mm (1 kN·m = 1e6 N·mm); G, E tính bằng MPa; góc trả về bằng RAD (XO.deg đổi sang độ).
   DẤU XOẮN: trục x hướng sang PHẢI dọc trục. Mômen ngoài M > 0 khi vectơ hướng theo +x (bàn tay phải; nhìn từ phía trước, mặt trước của trục đi XUỐNG).
     Mômen xoắn nội lực T > 0 khi vectơ trên mặt cắt hướng ra khỏi phần đang xét. T(x) = tổng M bên phải mặt cắt. Góc xoắn φ > 0 cùng chiều M > 0.
   BÌNH (p áp suất dư, D đường kính, t chiều dày):
     XO.binhTru(p, D, t) → {sv: vòng pD/2t, sd: dọc pD/4t, tp: τmax trong mặt phẳng pD/8t, tabs: τmax tuyệt đối pD/4t, tiso: D/t}
     XO.binhCau(p, D, t) → {s: pD/4t, tp: 0, tabs: pD/8t, tiso}
     XO.lame(p, ri, ro, r) → {st: vòng, sr: hướng kính, sd: dọc (đầu bịt)} lời giải thành dày, chỉ có áp suất trong
     XO.bienDangTru(p, D, t, E, nu) → {ev, ed, dD, eV} (eV = 2εv + εd: biến dạng thể tích chứa)     XO.bienDangCau(…) → {e, dD, eV}
     XO.phanToBinh(p, D, t) → s = {x: sd, y: sv, xy: 0} cho VL.* (x dọc trục, y theo chu vi)
   XOẮN ĐÀN HỒI: XO.J(D, d) = π(D⁴ − d⁴)/32   XO.W(D, d) = J/(D/2)   XO.tau(T, r, J)   XO.phi(T, L, G, J)   XO.congSuat(kW, vòng/phút) → T (N·mm)
     XO.dSolid(T, tau) → đường kính trục đặc cần thiết
     XO.truc({doan: [{L, D, d, G}], M: [M0, …, Mn] mômen ngoài tại các NÚT 0..n (kể cả nút ngàm: để 0, tự tính), ngam: 'trai' | 'phai' | 'hai' | null})
       → {T: [T từng đoạn], tau: [τmax từng đoạn], dphi: [góc từng đoạn = φ nút phải − φ nút trái], phi: [φ các nút], R: {trai, phai} phản lực (đại số), J: […]}
       ngam 'hai': siêu tĩnh hai đầu ngàm. ngam null: trục tự do, M phải tự cân bằng, φ tính so với nút 0.
   ĐÀN DẺO LÍ TƯỞNG: XO.lop(k, [{ri, ro, G, ty}]) k = φ/L (rad/mm) → {T: tổng, Ti: [từng lớp], ry: [bán kính bắt đầu chảy từng lớp]}
     XO.dd(R, ty, Ri) → {Ty: chảy đầu tiên, Tp: dẻo hoàn toàn, k: Tp/Ty}   XO.Try(R, ry, ty, Ri) → {T, Te, Tp} khi lõi đàn hồi tới ry
     XO.ryTuT(R, T, ty) → ry của trục ĐẶC khi T > Ty     XO.kTuT(T, lop) → k ứng với T (chia đôi)     XO.tauLop(k, lop, r) → ứng suất tại r
   TIẾT DIỆN KHÁC: XO.chuNhat(a, b) (a ≥ b) → {al, be}: τmax = T/(al·a·b²), φ' = T/(G·be·a·b³)
     XO.ongKin(T, Am, t) → τ = T/(2 Am t)      XO.JKin(Am, [[s, t], …]) = 4Am²/Σ(s/t)      XO.JHo([[b, t], …]) = Σ b t³/3
   HÌNH (mảng nét như CO.shape; dùng cho CO.draw, CO.anim, F.shape). Trục nằm ngang, phối cảnh nhẹ, nhìn thấy mặt đầu bên PHẢI:
     XO.pt(x, r, a, o) → điểm trên mặt trụ bán kính r tại hoành độ x, góc a (độ; 90 = trên cùng, 0 = phía trước, −90 = dưới). o: {y: cao độ tâm, e: độ dẹt elip 0,28}
     XO.shape.tru(x0, x1, r, o) → {vien: nét thấy, khuat: nét khuất, mat: elip mặt phải, than: đa giác tô thân}
     XO.shape.sinh(x0, x1, r, a, f, o): đường sinh ban đầu ở góc a, sau khi xoắn: tại x mặt cắt đã quay f(x) độ (dương theo quy ước)
     XO.shape.vong(x, r, o, khuat): nửa vòng trước (hoặc sau) của mặt cắt tại x
     XO.shape.mm(x, r, dau, o): mũi tên cong quanh trục tại x (dau > 0: mặt trước đi xuống)
     XO.shape.capsule(c, L, R): bình trụ đầu bán cầu nhìn ngang (L phần trụ)
     XO.shape.tt(c, R, r, a, tau, k): mũi tên ứng suất tiếp trên mặt cắt ngang tâm c tại bán kính r góc a; tau có dấu (dương ngược chiều kim đồng hồ), dài k·|tau|
   3D (trình duyệt): XO.tru3(S, g, {L, R, Ri, f: φ(y) độ, color, op, sinh: 12, vong: 8}) trục dọc theo +y (sang phải) từ −L/2 tới L/2, có lưới đường sinh bị xoắn. */
(function (root) {
  'use strict';
  var XO = {}, D2 = Math.PI / 180, CO = root && root.CO ? root.CO : (typeof require !== 'undefined' ? require('./co.js') : null), pi = Math.PI;
  XO.deg = function (r) { return r / D2; }; XO.rad = function (d) { return d * D2; };
  /* ---------- Bình ---------- */
  XO.binhTru = function (p, D, t) { var s = p * D / t; return { sv: s / 2, sd: s / 4, tp: s / 8, tabs: s / 4, tiso: D / t }; };
  XO.binhCau = function (p, D, t) { var s = p * D / t; return { s: s / 4, tp: 0, tabs: s / 8, tiso: D / t }; };
  XO.phanToBinh = function (p, D, t) { var b = XO.binhTru(p, D, t); return { x: b.sd, y: b.sv, xy: 0 }; };
  XO.lame = function (p, ri, ro, r) { var k = p * ri * ri / (ro * ro - ri * ri), q = ro * ro / (r * r); return { st: k * (1 + q), sr: k * (1 - q), sd: k }; };
  XO.bienDangTru = function (p, D, t, E, nu) { var s = p * D / t, ev = s / (4 * E) * (2 - nu), ed = s / (4 * E) * (1 - 2 * nu); return { ev: ev, ed: ed, dD: ev * D, eV: 2 * ev + ed }; };
  XO.bienDangCau = function (p, D, t, E, nu) { var e = p * D / (4 * t * E) * (1 - nu); return { e: e, dD: e * D, eV: 3 * e }; };
  /* ---------- Xoắn đàn hồi ---------- */
  XO.J = function (D, d) { d = d || 0; return pi / 32 * (Math.pow(D, 4) - Math.pow(d, 4)); };
  XO.W = function (D, d) { return XO.J(D, d) / (D / 2); };
  XO.tau = function (T, r, J) { return T * r / J; };
  XO.phi = function (T, L, G, J) { return T * L / (G * J); };
  XO.congSuat = function (kW, n) { return kW * 1e6 / (2 * pi * n / 60); };
  XO.dSolid = function (T, tau) { return Math.cbrt(16 * Math.abs(T) / (pi * tau)); };
  XO.truc = function (o) {
    var d = o.doan, n = d.length, M = o.M.slice(), i, s, J = d.map(function (q) { return XO.J(q.D, q.d); }), f = d.map(function (q, i) { return q.L / (q.G * J[i]); }), R = {};
    var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
    if (o.ngam === 'trai') { M[0] = 0; R.trai = -sum(M); M[0] = R.trai; }
    else if (o.ngam === 'phai') { M[n] = 0; R.phai = -sum(M); M[n] = R.phai; }
    else if (o.ngam === 'hai') { // T_i = X + (tổng M các nút trong bên phải đoạn i), X = phản lực phải
      M[0] = 0; M[n] = 0; var a = 0, b = 0, t = 0;
      for (i = n - 1; i >= 0; i--) { t += M[i + 1]; a += f[i] * t; b += f[i]; }
      R.phai = -a / b; M[n] = R.phai; R.trai = -sum(M); M[0] = R.trai;
    }
    var T = []; s = 0; for (i = n - 1; i >= 0; i--) { s += M[i + 1]; T[i] = s; }
    var dp = T.map(function (x, i) { return x * f[i]; }), phi = [0]; dp.forEach(function (x, i) { phi.push(phi[i] + x); });
    if (o.ngam === 'phai') { var e = phi[n]; phi = phi.map(function (x) { return x - e; }); }
    return { T: T, tau: T.map(function (x, i) { return Math.abs(x) * d[i].D / 2 / J[i]; }), dphi: dp, phi: phi, R: R, J: J, M: M };
  };
  /* ---------- Đàn dẻo ---------- */
  XO.lop = function (k, L) {
    var ry = [], Ti = L.map(function (q) {
      var gy = q.ty / q.G, r = k > 0 ? gy / k : Infinity, a = Math.min(Math.max(r, q.ri), q.ro); ry.push(r);
      return pi / 2 * q.G * k * (Math.pow(a, 4) - Math.pow(q.ri, 4)) + 2 * pi / 3 * q.ty * (Math.pow(q.ro, 3) - Math.pow(a, 3));
    });
    return { T: Ti.reduce(function (x, y) { return x + y; }, 0), Ti: Ti, ry: ry };
  };
  XO.dd = function (R, ty, Ri) { Ri = Ri || 0; var Ty = ty * XO.J(2 * R, 2 * Ri) / R, Tp = 2 * pi / 3 * ty * (R * R * R - Ri * Ri * Ri); return { Ty: Ty, Tp: Tp, k: Tp / Ty }; };
  XO.Try = function (R, ry, ty, Ri) { Ri = Ri || 0; var Te = pi / 2 * ty / ry * (Math.pow(ry, 4) - Math.pow(Ri, 4)), Tp = 2 * pi / 3 * ty * (R * R * R - ry * ry * ry); return { T: Te + Tp, Te: Te, Tp: Tp }; };
  XO.ryTuT = function (R, T, ty) { return Math.cbrt(Math.max(0, 4 * R * R * R - 6 * T / (pi * ty))); };
  XO.kTuT = function (T, L) { var a = 0, b = 1e-7, i, m; for (i = 0; i < 60 && XO.lop(b, L).T < T; i++) b *= 2; for (i = 0; i < 80; i++) { m = (a + b) / 2; if (XO.lop(m, L).T < T) a = m; else b = m; } return (a + b) / 2; };
  XO.tauLop = function (k, L, r) { for (var i = 0; i < L.length; i++) if (r >= L[i].ri - 1e-12 && r <= L[i].ro + 1e-12) return Math.min(L[i].ty, L[i].G * k * r); return 0; };
  /* ---------- Tiết diện khác ---------- */
  XO.chuNhat = function (a, b) {
    if (a < b) { var c = a; a = b; b = c; } var s = 0, q = 0, n, z;
    for (n = 1; n < 60; n += 2) { z = n * pi * a / (2 * b); s += Math.tanh(z) / Math.pow(n, 5); q += z > 700 ? 0 : 1 / (n * n * Math.cosh(z)); }
    var be = (1 - 192 * b / (Math.pow(pi, 5) * a) * s) / 3, m = 1 - 8 / (pi * pi) * q; return { al: be / m, be: be };
  };
  XO.ongKin = function (T, Am, t) { return T / (2 * Am * t); };
  XO.JKin = function (Am, L) { return 4 * Am * Am / L.reduce(function (s, q) { return s + q[0] / q[1]; }, 0); };
  XO.JHo = function (L) { return L.reduce(function (s, q) { return s + q[0] * Math.pow(q[1], 3) / 3; }, 0); };
  /* ---------- Hình ---------- */
  XO.shape = {};
  XO.pt = function (x, r, a, o) { o = o || {}; var e = o.e == null ? 0.28 : o.e; return [x - e * r * Math.cos(a * D2), (o.y || 0) + r * Math.sin(a * D2)]; };
  var cung = function (x, r, a0, a1, o) { var p = [], n = Math.max(8, Math.ceil(Math.abs(a1 - a0) / 5)); for (var i = 0; i <= n; i++) p.push(XO.pt(x, r, a0 + (a1 - a0) * i / n, o)); return p; };
  XO.shape.vong = function (x, r, o, khuat) { return [khuat ? cung(x, r, 90, 270, o) : cung(x, r, -90, 90, o)]; };
  XO.shape.tru = function (x0, x1, r, o) {
    var y = (o && o.y) || 0, tr = cung(x0, r, -90, 90, o), mat = cung(x1, r, 0, 360, o);
    return { vien: [tr, [[x0, y + r], [x1, y + r]], [[x0, y - r], [x1, y - r]], mat], khuat: [cung(x0, r, 90, 270, o)], mat: [mat], than: [tr.concat([[x1, y + r]], cung(x1, r, 90, 270, o).slice(1, -1), [[x1, y - r], tr[0]])] };
  };
  XO.shape.sinh = function (x0, x1, r, a, f, o) {
    var L = [], c = [], i, n = 48; for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, g = a - (f ? f(x) : 0), h = ((g + 90) % 360 + 360) % 360; if (h <= 180) c.push(XO.pt(x, r, g, o)); else if (c.length) { L.push(c); c = []; } }
    if (c.length > 1) L.push(c); return L;
  };
  XO.shape.mm = function (x, r, dau, o) { var c = cung(x, r, 125, -115, o); if (dau < 0) c.reverse(); var e = c[c.length - 1], b = c[c.length - 3]; return [c].concat(CO.shape.head(e, CO.sub(e, b), 0.32 * r)); };
  XO.shape.capsule = function (c, L, R) { var p = [], i; for (i = 0; i <= 36; i++) { var a = (-90 + 5 * i) * D2; p.push([c[0] + L / 2 + R * Math.cos(a), c[1] + R * Math.sin(a)]); } for (i = 0; i <= 36; i++) { var b = (90 + 5 * i) * D2; p.push([c[0] - L / 2 + R * Math.cos(b), c[1] + R * Math.sin(b)]); } p.push(p[0]); return [p]; };
  XO.shape.tt = function (c, R, r, a, tau, k) { var u = [Math.cos(a * D2), Math.sin(a * D2)], l = k * tau, p = CO.add(c, CO.mul(r, u)), q = CO.add(p, CO.mul(l, [-u[1], u[0]])); if (Math.abs(l) < 1e-3 * R) return []; return [[p, q]].concat(CO.shape.head(q, CO.sub(q, p), Math.min(0.13 * R, Math.abs(l) * 0.5))); };
  /* ---------- 3D ---------- */
  if (typeof document !== 'undefined') XO.tru3 = function (S, g, o) {
    var T = S.T, f = o.f || function () { return 0; }, L = o.L, R = o.R, ny = 40, na = 48, i, j, v = [], ix = [];
    var P = function (y, r, a) { var b = (a - f(y)) * D2; return CO.p3([r * Math.cos(b), y, r * Math.sin(b)]); }; // a = 90: trên cùng; +φ: mặt trước đi xuống
    var mat = S.mat(o.color || 0x8899aa, o.op == null ? 0.55 : o.op);
    var than = function (r) { v = []; ix = []; for (i = 0; i <= ny; i++) for (j = 0; j <= na; j++) v.push.apply(v, P(-L / 2 + L * i / ny, r, 360 * j / na)); for (i = 0; i < ny; i++) for (j = 0; j < na; j++) { var a = i * (na + 1) + j, b = a + na + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
      var q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(v, 3)); q.setIndex(ix); q.computeVertexNormals(); g.add(new T.Mesh(q, mat)); };
    than(R); if (o.Ri) than(o.Ri);
    [-L / 2, L / 2].forEach(function (y) { var q = new T.BufferGeometry(), w = [], z = []; for (j = 0; j <= na; j++) { w.push.apply(w, P(y, o.Ri || 0, 360 * j / na)); w.push.apply(w, P(y, R, 360 * j / na)); } for (j = 0; j < na; j++) z.push(2 * j, 2 * j + 1, 2 * j + 2, 2 * j + 1, 2 * j + 3, 2 * j + 2); q.setAttribute('position', new T.Float32BufferAttribute(w, 3)); q.setIndex(z); q.computeVertexNormals(); g.add(new T.Mesh(q, mat)); });
    var net = function (pts, c) { var q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([].concat.apply([], pts), 3)); g.add(new T.Line(q, new T.LineBasicMaterial({ color: c, transparent: true, opacity: 0.75 }))); };
    var ns = o.sinh == null ? 12 : o.sinh, nv = o.vong == null ? 8 : o.vong, p;
    for (j = 0; j < ns; j++) { p = []; for (i = 0; i <= ny; i++) p.push(P(-L / 2 + L * i / ny, R * 1.004, 360 * j / ns)); net(p, j ? 0x55657a : 0xe04545); }
    for (i = 0; i <= nv; i++) { p = []; for (j = 0; j <= na; j++) p.push(P(-L / 2 + L * i / nv, R * 1.004, 360 * j / na)); net(p, 0x55657a); }
    return { P: function (y, r, a) { var b = (a - f(y)) * D2; return [r * Math.cos(b), y, r * Math.sin(b)]; } };
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = XO; else root.XO = XO;
})(typeof window !== 'undefined' ? window : this);
