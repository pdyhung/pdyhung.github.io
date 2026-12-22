/* sacs-offshore.js — Số liệu và hàm tính dùng chung cho sách SACS – Phân tích kết cấu offshore và lifting.
   Đơn vị: kích thước tiết diện mm, chiều dài m, ứng suất MPa (= N/mm²), lực kN, khối lượng t, g = 9,81 m/s².
   Tự nạp trong mọi trang có widget. Không sửa tệp này; hàm riêng của chương viết trong chNN__lib.js.

   var O = GeoWidget.Off;
   O.E = 200000 MPa, O.G = 77000 MPa, O.g = 9.81, O.rhoW = 1.025 (t/m³ nước biển), O.rhoS = 7.85 (t/m³ thép), O.rhoA = 1.225e-3 (t/m³ không khí)
   O.STEELS        {S355: 345, S275: 265, API2H50: 345}  giới hạn chảy Fy (MPa) dùng trong ví dụ
   O.tube(D, t)    ống tròn (mm) → {D, t, d, A (mm²), I (mm⁴), S (mm³, = I/(D/2)), Z (mm³, dẻo), r (mm), J (mm⁴), Dt, m (kg/m)}

   API RP 2A-WSD (21st ed., mục 3.2 và 3.3), Fy MPa, E MPa:
   O.api.Ft(Fy)              kéo cho phép 0,6 Fy
   O.api.Fv(Fy)              cắt cho phép 0,4 Fy
   O.api.local(D, t, Fy)     mất ổn định cục bộ khi nén dọc trục → {Fxe, Fxc, Fyeff}
                             Fxe = 2·C·E·t/D (C = 0,3); Fxc = Fy nếu D/t ≤ 60, ngược lại Fy[1,64 − 0,23(D/t)^0,25] ≤ Fxe
   O.api.Fa(KLr, Fy)         nén cho phép (công thức cột AISC dùng trong API): → {Fa, Cc, FS}
                             KL/r < Cc: Fa = [1 − (KL/r)²/(2Cc²)]Fy / FS, FS = 5/3 + 3(KL/r)/(8Cc) − (KL/r)³/(8Cc³); KL/r ≥ Cc: Fa = 12π²E/(23(KL/r)²)
                             Cc = √(2π²E/Fy). Với D/t > 60 dùng Fyeff = min(Fxe, Fxc) thay Fy.
   O.api.Fb(D, t, Fy)        uốn cho phép theo D/t: 0,75 Fy (D/t ≤ 10340/Fy); [0,84 − 1,74 Fy D/(E t)]Fy (≤ 20680/Fy); [0,72 − 0,58 Fy D/(E t)]Fy (≤ 300)
   O.api.Fe(KLr)             ứng suất Euler chia hệ số an toàn F'e = 12π²E/(23(KL/r)²)
   O.api.uc(o)               tỉ số sử dụng nén/kéo – uốn. o = {D, t, Fy, L (m), K, N (kN, nén dương, kéo âm), My, Mz (kN·m), Cm = 0.85, inc = 1 (1.333 khi có tải môi trường cực hạn)}
                             → {fa, fb, Fa, Fb, Fe, KLr, uc, uc1, uc2, mode}  (mode: 'tension' | 'axial-small' | 'comb')
   Sóng Airy (lý thuyết tuyến tính), z đo từ mặt nước tĩnh, âm xuống dưới (m):
   O.wave.k(T, d)            số sóng k (rad/m) giải ω² = g k tanh(k d)
   O.wave.L(T, d)            chiều dài sóng 2π/k
   O.wave.kin(H, T, d, z, th) → {u, a, eta}   vận tốc ngang (m/s), gia tốc ngang (m/s²), cao độ mặt sóng (m) tại pha th (rad)
   O.morison(D, u, a, Cd, Cm, rho) lực trên một mét dài (kN/m), D (m), rho t/m³ (mặc định 1,025)
                             → {fD, fM, f} với fD = ½ρCdD u|u|, fM = ρ Cm (πD²/4) a
   Nâng (giá trị minh họa ở dạng bảng thường gặp; khi thiết kế tra tiêu chuẩn marine operations bản hiện hành):
   O.lift.daf(W, where)      where: 'offshore' | 'inshore' | 'onshore'; W tấn → DAF
   O.lift.slingForce(V, ang) lực sling từ thành phần đứng V và góc sling so với phương ngang (độ)
   O.lift.split4(W, xg, yg, Lx, Ly) phân phối tải đứng lên 4 điểm nâng ở các góc hình chữ nhật Lx × Ly (gốc ở góc 1, trọng tâm (xg, yg)),
                             giả thiết bố trí đối xứng tĩnh định hoá (hai cặp sling chéo cứng như nhau) → [V1, V2, V3, V4] theo thứ tự (0,0),(Lx,0),(Lx,Ly),(0,Ly)
*/
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});
  var O = GW.Off = {};
  O.E = 200000; O.G = 77000; O.g = 9.81; O.rhoW = 1.025; O.rhoS = 7.85; O.rhoA = 1.225e-3;
  O.STEELS = { S355: 345, S275: 265, API2H50: 345 };

  O.tube = function (D, t) {
    var d = D - 2 * t, PI = Math.PI;
    var A = PI / 4 * (D * D - d * d), I = PI / 64 * (Math.pow(D, 4) - Math.pow(d, 4));
    return { D: D, t: t, d: d, A: A, I: I, S: I / (D / 2), Z: (Math.pow(D, 3) - Math.pow(d, 3)) / 6,
      r: Math.sqrt(I / A), J: 2 * I, Dt: D / t, m: A * 1e-6 * 7850 };
  };

  var api = O.api = {};
  api.Ft = function (Fy) { return 0.6 * Fy; };
  api.Fv = function (Fy) { return 0.4 * Fy; };
  api.local = function (D, t, Fy) {
    var Dt = D / t, Fxe = 2 * 0.3 * O.E * t / D, Fxc;
    if (Dt <= 60) Fxc = Fy; else Fxc = Math.min(Fy * (1.64 - 0.23 * Math.pow(Dt, 0.25)), Fxe);
    return { Fxe: Fxe, Fxc: Fxc, Fyeff: Dt <= 60 ? Fy : Math.min(Fxe, Fxc) };
  };
  api.Fa = function (KLr, Fy) {
    var Cc = Math.sqrt(2 * Math.PI * Math.PI * O.E / Fy);
    if (KLr < Cc) {
      var x = KLr / Cc, FS = 5 / 3 + 3 * x / 8 - x * x * x / 8;
      return { Fa: (1 - x * x / 2) * Fy / FS, Cc: Cc, FS: FS };
    }
    return { Fa: 12 * Math.PI * Math.PI * O.E / (23 * KLr * KLr), Cc: Cc, FS: 23 / 12 };
  };
  api.Fb = function (D, t, Fy) {
    var Dt = D / t, k = Fy * D / (O.E * t);
    if (Dt <= 10340 / Fy) return 0.75 * Fy;
    if (Dt <= 20680 / Fy) return (0.84 - 1.74 * k) * Fy;
    return (0.72 - 0.58 * k) * Fy;
  };
  api.Fe = function (KLr) { return 12 * Math.PI * Math.PI * O.E / (23 * KLr * KLr); };
  api.uc = function (o) {
    var s = O.tube(o.D, o.t), inc = o.inc || 1, Cm = o.Cm == null ? 0.85 : o.Cm, K = o.K == null ? 1 : o.K;
    var KLr = K * o.L * 1000 / s.r;
    var fa = Math.abs(o.N) * 1000 / s.A;
    var fb = Math.sqrt(Math.pow(o.My || 0, 2) + Math.pow(o.Mz || 0, 2)) * 1e6 / s.S;
    var Fy = o.Fy, loc = api.local(o.D, o.t, Fy);
    var Fb = api.Fb(o.D, o.t, Fy) * inc, Fe = api.Fe(KLr) * inc;
    var r = { fa: fa, fb: fb, Fb: Fb, Fe: Fe, KLr: KLr, Fyeff: loc.Fyeff };
    if (o.N < 0) { // kéo
      r.Fa = api.Ft(Fy) * inc; r.uc1 = fa / r.Fa + fb / Fb; r.uc2 = r.uc1; r.uc = r.uc1; r.mode = 'tension'; return r;
    }
    r.Fa = api.Fa(KLr, loc.Fyeff).Fa * inc;
    if (fa / r.Fa <= 0.15) { r.uc1 = fa / r.Fa + fb / Fb; r.uc2 = r.uc1; r.uc = r.uc1; r.mode = 'axial-small'; return r; }
    r.uc1 = fa / r.Fa + Cm * fb / ((1 - fa / Fe) * Fb);
    r.uc2 = fa / (0.6 * Fy * inc) + fb / Fb;
    r.uc = Math.max(r.uc1, r.uc2); r.mode = 'comb';
    if (fa >= Fe) r.uc = Infinity;
    return r;
  };

  var wave = O.wave = {};
  wave.k = function (T, d) {
    var w = 2 * Math.PI / T, k = w * w / O.g;
    for (var i = 0; i < 100; i++) { var kn = w * w / (O.g * Math.tanh(k * d)); if (Math.abs(kn - k) < 1e-12) break; k = kn; }
    return k;
  };
  wave.L = function (T, d) { return 2 * Math.PI / wave.k(T, d); };
  wave.kin = function (H, T, d, z, th) {
    var k = wave.k(T, d), w = 2 * Math.PI / T, f = Math.cosh(k * (z + d)) / Math.sinh(k * d);
    return { u: (H / 2) * w * f * Math.cos(th), a: (H / 2) * w * w * f * Math.sin(th), eta: (H / 2) * Math.cos(th), k: k };
  };
  O.morison = function (D, u, a, Cd, Cm, rho) {
    rho = rho || O.rhoW;
    var fD = 0.5 * rho * Cd * D * u * Math.abs(u), fM = rho * Cm * Math.PI * D * D / 4 * a;
    return { fD: fD, fM: fM, f: fD + fM };
  };

  var lift = O.lift = {};
  lift.daf = function (W, where) {
    var T = { offshore: [1.30, 1.20, 1.15, 1.10], inshore: [1.15, 1.10, 1.05, 1.05], onshore: [1.00, 1.00, 1.00, 1.00] }[where || 'offshore'];
    return W <= 100 ? T[0] : W <= 1000 ? T[1] : W <= 2500 ? T[2] : T[3];
  };
  lift.slingForce = function (V, ang) { return V / Math.sin(ang * Math.PI / 180); };
  lift.split4 = function (W, xg, yg, Lx, Ly) {
    // phân phối song tuyến (bilinear): đúng cho hệ tĩnh định hoá khi hai đường chéo cùng chia tải
    var a = xg / Lx, b = yg / Ly;
    return [W * (1 - a) * (1 - b), W * a * (1 - b), W * a * b, W * (1 - a) * b];
  };
})();
