/* Hoạt hình ch07 bài 5: hai hình thang ghép thành hình bình hành; S = (a + c)h/2; hình ghép: chia hoặc bổ sung */
GeoAnim.register('ch07_hinh_thang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 8, c = 4, h = 3;
    var A = [-7, -1], B = [1, -1], C = [-1, 2], D = [-5, 2];
    var M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    var Dp = [B[0] + C[0] - D[0], B[1] + C[1] - D[1]], Ap = [B[0] + C[0] - A[0], B[1] + C[1] - A[1]];
    var trap = S.polygon([A, B, C, D], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var la = S.tex([-3, -1.6], 'a = ' + a, { color: K.blue, size: 1.05 });
    var lc = S.tex([-3, 2.6], 'c = ' + c, { color: K.purple, size: 1.05 });
    var hs = S.segment(D, [D[0], -1], { color: K.green, dash: 8, width: 3 });
    var ang = S.angle(B, [D[0], -1], D, { right: true, r: 0.4, color: K.green });
    var lh = S.tex([D[0] + 0.9, 1.3], 'h = ' + h, { color: K.green, size: 1.05 });
    var cp = S.polygon([A, B, C, D], { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 3 });
    var par = S.polygon([A, Dp, Ap, D], { color: K.yellow, width: 4 });
    var br = S.segment([-7, -2.3], [Dp[0], -2.3], { color: K.yellow, width: 3 });
    var lac = S.tex([-1, -2.9], 'a + c = ' + (a + c), { color: K.yellow, size: 1.05 });
    var e1 = S.tex([-1, -3.8], '(a + c) \\cdot h = ' + (a + c) + ' \\cdot ' + h + ' = ' + ((a + c) * h), { size: 1.2 });
    var e2 = S.tex([-1, 4.0], 'S = \\frac{(a + c) \\cdot h}{2} = ' + ((a + c) * h / 2), { size: 1.4, color: K.yellow });
    var mid = S.segment([(A[0] + D[0]) / 2, 0.5], [(B[0] + C[0]) / 2, 0.5], { color: K.orange, width: 5 });
    var lm = S.tex([-1.6, -0.1], 'm = \\frac{a + c}{2} = ' + ((a + c) / 2), { color: K.orange, size: 1.05 });
    var e3 = S.tex([-1, -3.8], 'S = m \\cdot h = ' + ((a + c) / 2) + ' \\cdot ' + h + ' = ' + ((a + c) * h / 2), { size: 1.3, color: K.yellow });
    var L = [[-7, -3], [1, -3], [1, 0], [-3, 0], [-3, 3], [-7, 3]];
    var Lf = S.polygon(L, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.1 });
    var r1 = S.polygon([[-7, -3], [1, -3], [1, 0], [-7, 0]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2 });
    var r2 = S.polygon([[-7, 0], [-3, 0], [-3, 3], [-7, 3]], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 2 });
    var n1 = S.tex([-3, -1.5], '8 \\cdot 3 = 24', { color: K.blue, size: 1.05 });
    var n2 = S.tex([-5, 1.5], '4 \\cdot 3 = 12', { color: K.green, size: 1.05 });
    var f1 = S.tex([2.6, 0.8], 'S = 24 + 12 = 36', { size: 1.2, color: K.yellow, anchor: 'left' });
    var big = S.polygon([[-7, -3], [1, -3], [1, 3], [-7, 3]], { color: K.orange, dash: 8, width: 3 });
    var notch = S.polygon([[-3, 0], [1, 0], [1, 3], [-3, 3]], { color: K.red, fill: K.red, fillOpacity: 0.3, dash: 8, width: 2 });
    var nb = S.tex([-5, 1.5], '8 \\cdot 6 = 48', { color: K.orange, size: 1.05 });
    var nn = S.tex([-1, 1.5], '4 \\cdot 3 = 12', { color: K.red, size: 1.05 });
    var f2 = S.tex([2.6, -1.0], 'S = 48 - 12 = 36', { size: 1.2, color: K.yellow, anchor: 'left' });

    S.step('Một <b>hình thang</b> có đáy lớn $a = ' + a + '$, đáy nhỏ $c = ' + c + '$.',
      [S.create(trap, { dur: 1.3 }), S.write(la, { delay: 0.9 }), S.write(lc, { delay: 1.1 })]);
    S.step('Khoảng cách giữa hai đáy là chiều cao $h = ' + h + '$.',
      [S.create(hs), S.create(ang, { delay: 0.6 }), S.write(lh, { delay: 0.8 })]);
    S.step('Lấy một bản sao, <b>xoay nửa vòng</b> quanh trung điểm của cạnh bên $BC$ rồi ghép vào.',
      [S.create(cp, { dur: 0.6 }), S.rotate(cp, 180, M, { delay: 0.8, dur: 2.2 }), S.create(par, { delay: 3.1 })], { wait: 0.5 });
    S.step('Ta được hình bình hành có đáy $a + c = ' + (a + c) + '$ và cao $h = ' + h + '$, diện tích $' + ((a + c) * h) + '$. Hình thang chỉ bằng <b>một nửa</b>.',
      [S.create(br), S.write(lac, { delay: 0.4 }), S.write(e1, { delay: 1 }), S.write(e2, { delay: 2 })], { wait: 0.8 });
    S.step('Cách nhớ khác: đường trung bình $m = \\frac{a + c}{2} = ' + ((a + c) / 2) + '$ nên $S = m \\cdot h$.',
      [S.fadeOut([cp, par, br, lac, e1], { dur: 0.6 }), S.create(mid, { delay: 0.7 }), S.write(lm, { delay: 1 }), S.write(e3, { delay: 1.5 })]);
    S.step('<b>Hình ghép</b>: cách 1 là <b>chia</b> thành các hình quen thuộc rồi cộng diện tích.',
      [S.fadeOut([trap, la, lc, hs, ang, lh, mid, lm, e2, e3], { dur: 0.6 }), S.create(Lf, { delay: 0.7 }), S.fadeIn([r1, r2], { delay: 1.5 }),
       S.write(n1, { delay: 2 }), S.write(n2, { delay: 2.2 }), S.write(f1, { delay: 2.8 })], { wait: 0.6 });
    S.step('Cách 2 là <b>bổ sung</b> thành hình lớn (chữ nhật) rồi <b>trừ</b> phần thêm vào.',
      [S.fadeOut([r1, r2, n1, n2, f1, Lf], { dur: 0.6 }), S.create(big, { delay: 0.7 }), S.fadeIn(notch, { delay: 1.4 }),
       S.write(nb, { delay: 1.8 }), S.write(nn, { delay: 2 }), S.write(f2, { delay: 2.6 })], { wait: 0.6 });
    S.step('<b>Tóm lại:</b> hình thang $S = \\frac{(a + c) h}{2}$; hình ghép: chia rồi cộng, hoặc bổ sung rồi trừ — hai cách cho cùng kết quả $36$.',
      [S.indicate(f2, { dur: 1.2 }), S.indicate(big, { dur: 1.2 })], { wait: 1.5 });
  }
});
