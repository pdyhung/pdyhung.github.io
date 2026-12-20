/* kct-steel.js — Số liệu và hàm tính dùng chung cho sách Kết cấu thép – Cấu kiện cơ bản.
   Đơn vị: chiều dài mm (tiết diện) hoặc cm khi ghi rõ, ứng suất MPa (= N/mm²), lực kN, mômen kN·m.
   Số liệu theo TCVN 5575:2012 (cùng hệ với TCXDVN 338:2005 mà giáo trình gốc dùng). TCVN 5575:2024 đã thay thế
   TCVN 5575:2012: khi thiết kế thật, tra tiêu chuẩn hiện hành.

   var S = GeoWidget.Steel;
   S.E = 2.1e5, S.G = 0.81e5 (MPa), S.gM = 1.05
   S.grade('CCT38', t) → {name, fy, fu, f, fv, fc}   (t: chiều dày mm, mặc định ≤ 20)
   S.phi(lam, f, E)   hệ số uốn dọc φ của cấu kiện nén đúng tâm (công thức TCVN 5575:2012, mục 7.3.2)
   S.lamBar(lam, f)   độ mảnh quy ước λ̄ = λ √(f/E)
   S.phiB(o)          hệ số φ_b ổn định tổng thể dầm I đối xứng, gối tựa đơn giản: o = {Iy, Ix, It, h, l0, f, load:'udl'|'P', flange:'top'|'bot'}
                      (mm, mm⁴) → {alpha, psi, phi1, phib}
   S.weld(fwun, fu, f) → {fwf, fws, bf, bs, betaFw}  (que hàn tay: βf = 0,7; βs = 1,0)
   S.ELECTRODES       [[tên, fwun, fwf]]
   S.BOLTS            {lớp: {fub, fvb, ftb}}  (bulông thường, độ chính xác B)
   S.fcb(fu)          cường độ ép mặt của bulông độ chính xác B, C: fu(0,6 + 340 fu/E)
   S.I(name)          thép I cán nóng (GOST 8239-89) → {h,b,tw,tf,A(cm²),Ix,Iy(cm⁴),Wx,Sx(cm³),ix,iy(cm),m(kg/m)}
   S.IBEAMS           danh sách tên
   S.builtI(hw, tw, bf, tf)  tiết diện chữ I tổ hợp hàn (mm) → {h, A, Ix, Iy, Wx, Sx, Sf, ix, iy, It} (mm, mm², mm⁴, mm³)
   S.box(...)         xem dưới
*/
(function () {
  'use strict';
  var GW = window.GeoWidget || (window.GeoWidget = {});
  var S = GW.Steel = {};
  S.E = 2.1e5; S.G = 0.81e5; S.gM = 1.05; S.rho = 7850;

  // Thép cacbon TCVN 5709:2009, chiều dày t ≤ 20 mm / 20 < t ≤ 40 mm / 40 < t ≤ 100 mm: [fy, f] ; fu
  var GR = {
    CCT34: { fu: 340, t: [[20, 220, 210], [40, 210, 200], [100, 200, 190]] },
    CCT38: { fu: 380, t: [[20, 240, 230], [40, 230, 220], [100, 220, 210]] },
    CCT42: { fu: 420, t: [[20, 260, 245], [40, 250, 240], [100, 240, 230]] }
  };
  S.GRADES = Object.keys(GR);
  S.grade = function (name, t) {
    var g = GR[name] || GR.CCT38; t = t || 10;
    var row = g.t[0];
    for (var i = 0; i < g.t.length; i++) { row = g.t[i]; if (t <= g.t[i][0]) break; }
    var f = row[2];
    return { name: name, fy: row[1], fu: g.fu, f: f, fv: Math.round(0.58 * f), fc: Math.round(g.fu / S.gM) };
  };

  S.lamBar = function (lam, f, E) { return lam * Math.sqrt(f / (E || S.E)); };
  // TCVN 5575:2012 công thức (8): φ theo λ̄
  S.phi = function (lam, f, E) {
    E = E || S.E;
    var lb = S.lamBar(lam, f, E), r = f / E, p;
    if (lb <= 2.5) p = 1 - (0.073 - 5.53 * r) * lb * Math.sqrt(lb);
    else if (lb <= 4.5) p = 1.47 - 13.0 * r - (0.371 - 27.3 * r) * lb + (0.0275 - 5.53 * r) * lb * lb;
    else p = 332 / (lb * lb * (51 - lb));
    return Math.min(1, p);
  };

  // φ_b dầm I hai trục đối xứng, gối tựa khớp hai đầu, không có giằng trung gian (phụ lục E TCVN 5575:2012, bảng E.1)
  S.phiB = function (o) {
    var E = o.E || S.E;
    var alpha = 1.54 * (o.It / o.Iy) * Math.pow(o.l0 / o.h, 2);
    var top = (o.flange || 'top') === 'top', P = o.load === 'P', psi;
    if (alpha <= 40) psi = P ? (top ? 1.75 + 0.09 * alpha : 5.05 + 0.09 * alpha) : (top ? 1.6 + 0.08 * alpha : 3.8 + 0.08 * alpha);
    else psi = P ? (top ? 3.3 + 0.053 * alpha - 4.5e-5 * alpha * alpha : 6.6 + 0.053 * alpha - 4.5e-5 * alpha * alpha)
                 : (top ? 3.15 + 0.04 * alpha - 2.7e-5 * alpha * alpha : 5.35 + 0.04 * alpha - 2.7e-5 * alpha * alpha);
    var phi1 = psi * (o.Iy / o.Ix) * Math.pow(o.h / o.l0, 2) * E / o.f;
    var phib = phi1 <= 0.85 ? phi1 : Math.min(1, 0.68 + 0.21 * phi1);
    return { alpha: alpha, psi: psi, phi1: phi1, phib: phib };
  };

  // Que hàn (hàn tay): tên, fwun (MPa), fwf (MPa)
  S.ELECTRODES = [['N42', 410, 180], ['N46', 450, 200], ['N50', 490, 215]];
  S.weld = function (fwf, fu, opts) {
    opts = opts || {};
    var bf = opts.bf || 0.7, bs = opts.bs || 1.0, fws = 0.45 * fu;
    return { fwf: fwf, fws: fws, bf: bf, bs: bs, betaFw: Math.min(bf * fwf, bs * fws), gov: bf * fwf <= bs * fws ? 'kim loại đường hàn' : 'biên nóng chảy' };
  };

  // Bulông thường độ chính xác B (MPa): cường độ kéo đứt tiêu chuẩn fub, chịu cắt fvb, chịu kéo ftb
  S.BOLTS = {
    '4.6': { fub: 400, fvb: 150, ftb: 170 }, '4.8': { fub: 400, fvb: 160, ftb: 160 },
    '5.6': { fub: 500, fvb: 190, ftb: 210 }, '5.8': { fub: 500, fvb: 200, ftb: 200 },
    '6.6': { fub: 600, fvb: 230, ftb: 250 }, '8.8': { fub: 800, fvb: 320, ftb: 400 }, '10.9': { fub: 1000, fvb: 400, ftb: 500 }
  };
  S.fcb = function (fu, E) { return fu * (0.6 + 340 * fu / (E || S.E)); };
  // Diện tích thực (giảm yếu do ren) của bulông Abn (mm²) theo đường kính d (mm)
  S.ABN = { 12: 84.3, 14: 115, 16: 157, 18: 192, 20: 245, 22: 303, 24: 352, 27: 459, 30: 561 };

  // Thép I cán nóng GOST 8239-89: h, b, tw, tf (mm), A (cm²), Ix (cm⁴), Wx (cm³), Sx (cm³), ix (cm), Iy (cm⁴), iy (cm), m (kg/m)
  var IT = {
    I10: [100, 55, 4.5, 7.2, 12.0, 198, 39.7, 23.0, 4.06, 17.9, 1.22, 9.46],
    I12: [120, 64, 4.8, 7.3, 14.7, 350, 58.4, 33.7, 4.88, 27.9, 1.38, 11.5],
    I14: [140, 73, 4.9, 7.5, 17.4, 572, 81.7, 46.8, 5.73, 41.9, 1.55, 13.7],
    I16: [160, 81, 5.0, 7.8, 20.2, 873, 109, 62.3, 6.57, 58.6, 1.70, 15.9],
    I18: [180, 90, 5.1, 8.1, 23.4, 1290, 143, 81.4, 7.42, 82.6, 1.88, 18.4],
    I20: [200, 100, 5.2, 8.4, 26.8, 1840, 184, 104, 8.28, 115, 2.07, 21.0],
    I22: [220, 110, 5.4, 8.7, 30.6, 2550, 232, 131, 9.13, 157, 2.27, 24.0],
    I24: [240, 115, 5.6, 9.5, 34.8, 3460, 289, 163, 9.97, 198, 2.37, 27.3],
    I27: [270, 125, 6.0, 9.8, 40.2, 5010, 371, 210, 11.2, 260, 2.54, 31.5],
    I30: [300, 135, 6.5, 10.2, 46.5, 7080, 472, 268, 12.3, 337, 2.69, 36.5],
    I33: [330, 140, 7.0, 11.2, 53.8, 9840, 597, 339, 13.5, 419, 2.79, 42.2],
    I36: [360, 145, 7.5, 12.3, 61.9, 13380, 743, 423, 14.7, 516, 2.89, 48.6],
    I40: [400, 155, 8.3, 13.0, 72.6, 19062, 953, 545, 16.2, 667, 3.03, 57.0],
    I45: [450, 160, 9.0, 14.2, 84.7, 27696, 1231, 708, 18.1, 808, 3.09, 66.5],
    I50: [500, 170, 10.0, 15.2, 100, 39727, 1589, 919, 19.9, 1043, 3.23, 78.5]
  };
  S.IBEAMS = Object.keys(IT);
  S.I = function (name) {
    var a = IT[name]; if (!a) return null;
    return { name: name, h: a[0], b: a[1], tw: a[2], tf: a[3], A: a[4], Ix: a[5], Wx: a[6], Sx: a[7], ix: a[8], Iy: a[9], iy: a[10], m: a[11] };
  };

  // Tiết diện I tổ hợp hàn đối xứng (mm): bụng hw × tw, hai cánh bf × tf
  S.builtI = function (hw, tw, bf, tf) {
    var h = hw + 2 * tf, A = hw * tw + 2 * bf * tf;
    var Ix = tw * Math.pow(hw, 3) / 12 + 2 * (bf * Math.pow(tf, 3) / 12 + bf * tf * Math.pow((hw + tf) / 2, 2));
    var Iy = hw * Math.pow(tw, 3) / 12 + 2 * tf * Math.pow(bf, 3) / 12;
    var Sf = bf * tf * (hw + tf) / 2;                       // mômen tĩnh của một cánh đối với trục x
    var Sx = Sf + tw * hw * hw / 8;                        // mômen tĩnh nửa tiết diện
    var It = (hw * Math.pow(tw, 3) + 2 * bf * Math.pow(tf, 3)) / 3 * 1.2;   // hệ số 1,2 cho tiết diện I tổ hợp hàn
    return { h: h, A: A, Ix: Ix, Iy: Iy, Wx: Ix / (h / 2), Sx: Sx, Sf: Sf, ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A), It: It };
  };

  // Ống tròn D × t (mm) và hộp vuông/chữ nhật B × H × t (mm)
  S.tube = function (D, t) {
    var d = D - 2 * t, A = Math.PI * (D * D - d * d) / 4, I = Math.PI * (Math.pow(D, 4) - Math.pow(d, 4)) / 64;
    return { A: A, I: I, W: I / (D / 2), i: Math.sqrt(I / A) };
  };
  S.box = function (B, H, t) {
    var A = B * H - (B - 2 * t) * (H - 2 * t);
    var Ix = (B * Math.pow(H, 3) - (B - 2 * t) * Math.pow(H - 2 * t, 3)) / 12;
    var Iy = (H * Math.pow(B, 3) - (H - 2 * t) * Math.pow(B - 2 * t, 3)) / 12;
    return { A: A, Ix: Ix, Iy: Iy, Wx: Ix / (H / 2), Wy: Iy / (B / 2), ix: Math.sqrt(Ix / A), iy: Math.sqrt(Iy / A) };
  };
  // Thép góc đều cạnh b × t (mm), bỏ qua góc lượn: A, trọng tâm z0, I trục song song cạnh, imin xấp xỉ
  S.angle = function (b, t) {
    var A = t * (2 * b - t);
    var z0 = (b * t * t / 2 + (b - t) * t * (t + (b - t) / 2)) / A;
    var I = b * Math.pow(t, 3) / 3 + t * Math.pow(b - t, 3) / 12 + t * (b - t) * Math.pow(t + (b - t) / 2, 2) - A * z0 * z0;  // quanh trục qua trọng tâm // cạnh
    // trục chính: Iu (lớn) và Iv (nhỏ); tích quán tính
    var Ixy = 0;
    var a1 = { A: b * t, x: b / 2, y: t / 2 }, a2 = { A: (b - t) * t, x: t / 2, y: t + (b - t) / 2 };
    Ixy = a1.A * (a1.x - z0) * (a1.y - z0) + a2.A * (a2.x - z0) * (a2.y - z0);
    var Iu = I + Math.abs(Ixy), Iv = I - Math.abs(Ixy);
    return { A: A, z0: z0, Ix: I, Iu: Iu, Iv: Iv, ix: Math.sqrt(I / A), imin: Math.sqrt(Iv / A) };
  };
})();
