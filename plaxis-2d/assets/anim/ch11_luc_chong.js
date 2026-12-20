/* STAMP: 25.5|1082|-600|-33,263,380,267|877 */
/* Lực chống: kN/m → kN/thanh (bước chống), độ mảnh và Euler. Số: DA1 tầng 3, H400, Iy = 22 400 cm4. */
GeoAnim.register('ch11_luc_chong', {
  bbox: [-8, 3.5, 8, -6.5],
  build: function (S, K) {
    function F2(x, d) { return x.toFixed(d).replace('.', ','); }
    var N = 380, Ls = 5, Np = N * Ls, E = 2.1e8, I = 22400e-8, A = 218.7e-4, r = Math.sqrt(I / A), B = 32;
    function Pcr(L) { return Math.PI * Math.PI * E * I / (L * L); }
    var wL = S.segment([-6, 2.8], [-6, 0.2], { color: K.grey, width: 8 }), wR = S.segment([6, 2.8], [6, 0.2], { color: K.grey, width: 8 });
    var st = S.segment([-6, 1.5], [6, 1.5], { color: K.red, width: 5 });
    var tel = S.text([0, 3.15], 'Mặt cắt: tường – thanh chống – tường', { color: K.muted });
    var ar = [0.8, 1.5, 2.2].map(function (y) { return S.arrow([-7.6, y], [-6.15, y], { color: K.yellow, width: 3 }); });
    var tn = S.tex([-6.1, 3.0], 'N=' + S.fmt(N, 0) + '\\ \\mathrm{kN/m}', { color: K.yellow, size: 1 });
    var pw1 = S.segment([-6, -1.2], [6, -1.2], { color: K.grey, width: 6 }), pw2 = S.segment([-6, -4.4], [6, -4.4], { color: K.grey, width: 6 });
    var ps = [-4.5, -1.5, 1.5, 4.5].map(function (x) { return S.segment([x, -1.2], [x, -4.4], { color: K.red, width: 4 }); });
    var band = S.polygon([[-3.0, -1.2], [0, -1.2], [0, -4.4], [-3.0, -4.4]], { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.18 });
    var tpl = S.text([0, -0.6], 'Mặt bằng: các thanh cách nhau ' + Ls + ' m', { color: K.muted });
    var tNp = S.tex([0, -5.4], 'N_{thanh}=' + S.fmt(N, 0) + '\\times ' + Ls + '=' + S.fmt(Np, 0) + '\\ \\mathrm{kN}', { color: K.yellow, size: 1.05 });
    var bow = S.polyline(function () { var p = [], n = 30, i; for (i = 0; i <= n; i++) { var x = -6 + 12 * i / n; p.push([x, 1.5 + 0.9 * Math.sin(Math.PI * i / n)]); } return p; }, { color: K.orange, width: 4 });
    var t32 = S.tex([0, 3.1], 'L=' + B + '\\ \\mathrm{m}:\\ \\lambda=' + S.fmt(B / r, 0) + ',\\ P_{cr}=' + S.fmt(Pcr(B), 0) + '\\ \\mathrm{kN}\\ \\lt\\ ' + S.fmt(Np, 0), { color: K.orange, size: 1 });
    var kp = [-2, 2].map(function (x) { return S.segment([x, 1.5], [x, -0.35], { color: K.teal, width: 5 }); });
    var bows = S.polyline(function () { var p = [], n = 80, i; for (i = 0; i <= n; i++) { var x = -6 + 12 * i / n, s = Math.sin(Math.PI * (x + 6) / 4); p.push([x, 1.5 + 0.22 * Math.abs(s)]); } return p; }, { color: K.green, width: 4 });
    var t8 = S.tex([0, 3.1], 'L=8\\ \\mathrm{m}:\\ \\lambda=' + S.fmt(8 / r, 0) + ',\\ P_{cr}=' + S.fmt(Pcr(8), 0) + '\\ \\mathrm{kN}', { color: K.green, size: 1 });
    var tEu = S.tex([0, -4.3], '\\lambda\\lt\\lambda_c=94\\ \\Rightarrow\\ \\text{Euler lạc quan, kiểm theo tiêu chuẩn thép}', { color: K.yellow, size: 0.95 });
    var gap = S.segment([-6, 1.5], [-5.4, 1.5], { color: K.purple, width: 4, dash: 6 }), tg = S.tex([0, -5.4], 'N_1=-33\\ \\mathrm{kN/m}\\ \\Rightarrow\\ \\text{thanh muốn rời tường}', { color: K.purple, size: 0.95 });
    S.step('Thanh chống nối hai tường vây. Mô hình phẳng chỉ xét một lát dày 1 m.', [S.create([wL, wR]), S.create(st, { delay: 0.4 }), S.write(tel, { delay: 0.6 })]);
    S.step('Kết quả PLAXIS là lực <b>trên mỗi mét</b> bề rộng tường: ' + F2(N, 0) + ' kN/m ở tầng 3.', [S.lag(ar.map(function (a) { return S.create(a); }), 0.2), S.write(tn, { delay: 0.6 })]);
    S.step('Nhìn từ trên xuống: thực tế các thanh chỉ có ở những vị trí cách nhau ' + Ls + ' m.', [S.fadeOut([wL, wR, st, ar[0], ar[1], ar[2], tn, tel]), S.create([pw1, pw2], { delay: 0.5 }), S.lag(ps.map(function (s) { return S.create(s); }), 0.2, 0.8), S.write(tpl, { delay: 1 })]);
    S.step('Mỗi thanh gánh phần của ' + Ls + ' m tường, nên nhân kN/m với bước chống.', [S.fadeIn(band), S.write(tNp, { delay: 0.5 })]);
    S.step('Thanh dài ' + B + ' m không có giằng giữa: độ mảnh quá lớn, lực Euler chỉ ' + F2(Pcr(B), 0) + ' kN. Thanh sẽ cong và mất ổn định.', [S.fadeOut([pw1, pw2, band, tNp, tpl].concat(ps)), S.show([wL, wR, st]), S.fadeIn([wL, wR, st]), S.show(bow), S.write(t32, { delay: 0.5 })]);
    S.step('Thêm cột chống giữa và giằng ngang cách nhau 8 m: chiều dài tính toán giảm, lực Euler tăng ' + F2(Pcr(8) / Pcr(B), 0) + ' lần.', [S.fadeOut([bow, t32]), S.create(kp), S.show(bows), S.write(t8, { delay: 0.6 })]);
    S.step('Nhưng độ mảnh còn nhỏ hơn giá trị phân ranh, nên Euler lạc quan. Đây chỉ là kiểm tra sơ bộ.', [S.write(tEu), S.indicate(tEu, { delay: 0.8 })]);
    S.step('Tầng 1 ở giai đoạn cuối có lực âm: điểm chống lùi ra xa hố, thanh chỉ chịu nén sẽ hở khe khỏi tường.', [S.create(gap), S.write(tg, { delay: 0.5 }), S.indicate(gap, { delay: 0.6 })], { wait: 1 });
  }
});
