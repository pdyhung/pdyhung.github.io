/* Hoạt hình ch02 bài 1: cường độ SLS (tiêu chuẩn) và ULS (tính toán) của bê tông B20 và thép CB400-V */
GeoAnim.register('ch02_vat_lieu', {
  bbox: [-0.5, 10, 17.5, -2.2],
  build: function (S, K) {
    var Rbs = 15, Rb = 11.5, Rsn = 400, Rs = 350, Es = 200000;
    var gb = Rbs / Rb, gs = Rsn / Rs;
    var cs = 0.4, ss = 6 / 400, epsY = Rs / Es * 1000;
    function bar(x0, x1, h, c) { return S.polygon([[x0, 0], [x1, 0], [x1, h], [x0, h]], { color: c, fill: c, fillOpacity: 0.45, width: 2.5 }); }
    var base = S.segment([0.3, 0], [16.5, 0], { color: K.grey, width: 2 });
    var tB = S.tex([4.15, 8.4], '\\text{B20}', { color: K.white, size: 1.2 });
    var tS = S.tex([12.7, 8.4], '\\text{CB400-V}', { color: K.white, size: 1.2 });
    var b1 = bar(1.5, 3.5, Rbs * cs, K.blue), b2 = bar(4.8, 6.8, Rb * cs, K.orange);
    var b3 = bar(10.2, 12.2, Rsn * ss, K.blue), b4 = bar(13.2, 15.2, Rs * ss, K.orange);
    var l1 = S.tex([2.5, -0.8], 'R_{b,ser}', { color: K.blue, size: 0.9 });
    var l2 = S.tex([5.8, -0.8], 'R_b', { color: K.orange, size: 0.9 });
    var l3 = S.tex([11.2, -0.8], 'R_{sn}', { color: K.blue, size: 0.9 });
    var l4 = S.tex([14.2, -0.8], 'R_s', { color: K.orange, size: 0.9 });
    var v1 = S.tex([2.5, Rbs * cs + 0.55], '15', { color: K.blue, size: 0.95 });
    var v2 = S.tex([5.8, Rb * cs + 0.55], '11{,}5', { color: K.orange, size: 0.95 });
    var v3 = S.tex([11.2, Rsn * ss + 0.55], '400', { color: K.blue, size: 0.95 });
    var v4 = S.tex([14.2, Rs * ss - 0.55], '350', { color: K.orange, size: 0.95 });
    var u1 = S.text([2.5, -1.6], 'SLS (MPa)', { color: K.blue, size: 0.8 });
    var u2 = S.text([5.8, -1.6], 'ULS (MPa)', { color: K.orange, size: 0.8 });
    var d1 = S.segment([3.5, Rbs * cs], [7.6, Rbs * cs], { color: K.yellow, dash: 7, width: 2 });
    var a1 = S.arrow([7.3, Rbs * cs], [7.3, Rb * cs], { color: K.yellow, width: 2.5 });
    var g1 = S.tex([7.6, 5.3], '\\div\\gamma_b', { color: K.yellow, size: 0.85, anchor: 'left' });
    var g1v = S.tex([4.15, 7.5], '\\gamma_b = 15/11{,}5 \\approx ' + S.fmt(gb, 2).replace(/{,}3$/, '{,}30'), { color: K.yellow, size: 0.8 });
    var d2 = S.segment([12.2, Rsn * ss], [16.0, Rsn * ss], { color: K.yellow, dash: 7, width: 2 });
    var a2 = S.arrow([15.8, Rsn * ss], [15.8, Rs * ss], { color: K.yellow, width: 2.5 });
    var g2 = S.tex([16.0, 5.6], '\\div 1{,}15', { color: K.yellow, size: 0.7, anchor: 'left' });
    var g2v = S.tex([12.7, 7.5], 'R_s = 400/1{,}15 = ' + S.fmt(Rsn / 1.15, 1) + '\\approx 350', { color: K.yellow, size: 0.8 });
    /* biểu đồ ứng suất - biến dạng của thép */
    var ox = 1.5, kx = 4, ky = 5 / Rs;
    var axX = S.arrow([ox, 0], [14, 0], { color: K.grey, width: 2 });
    var axY = S.arrow([ox, 0], [ox, 7], { color: K.grey, width: 2 });
    var curve = S.polyline([[ox, 0], [ox + epsY * kx, Rs * ky], [ox + 3 * kx, Rs * ky]], { color: K.green, width: 4 });
    var dh = S.segment([ox, Rs * ky], [ox + epsY * kx, Rs * ky], { color: K.orange, dash: 7, width: 2 });
    var dv = S.segment([ox + epsY * kx, Rs * ky], [ox + epsY * kx, 0], { color: K.orange, dash: 7, width: 2 });
    var pY = S.point([ox + epsY * kx, Rs * ky], { color: K.yellow, r: 6 });
    var tsig = S.tex([ox, 7.5], '\\sigma\\ (\\text{MPa})', { color: K.text, size: 0.85 });
    var teps = S.tex([14.5, 0], '\\varepsilon', { color: K.text, size: 0.9 });
    var tRs = S.tex([ox - 0.2, Rs * ky], 'R_s = 350', { color: K.orange, size: 0.85, anchor: 'right' });
    var tEs = S.tex([3.0, 3.4], 'E_s = 200\\,000\\ \\text{MPa}', { color: K.green, size: 0.8, anchor: 'left' });
    var tEp = S.tex([ox + epsY * kx, -0.9], '\\varepsilon_{s,el} = ' + S.fmt(epsY, 2) + '\\,\\text{‰}', { color: K.orange, size: 0.85 });
    var tFl = S.text([10.5, 5.7], 'chảy dẻo', { color: K.green, size: 0.85 });
    var s1 = S.tex([8.5, 7.2], '\\text{SLS: } R_{b,ser}\\ \\to\\ \\text{nhập ETABS}', { color: K.blue, size: 1 });
    var s2 = S.tex([8.5, 5.4], 'R_b = R_{b,ser}/\\gamma_b\\ \\to\\ \\text{tính thép (ULS)}', { color: K.orange, size: 1 });
    var s3 = S.tex([8.5, 3.4], 'R_s = R_{sn}/\\gamma_s,\\quad \\gamma_s = 1{,}15', { color: K.yellow, size: 1 });

    S.step('Bê tông <b>B20</b>: cường độ <b>tiêu chuẩn</b> $R_{b,ser} = 15$ MPa. Đây là giá trị ở trạng thái giới hạn thứ hai (SLS), chưa có hệ số an toàn.',
      [S.create(base), S.write(tB), S.create(b1, { dur: 1.2 }), S.write(l1, { delay: 0.6 }), S.write(v1, { delay: 1 }), S.fadeIn(u1, { delay: 1 })]);
    S.step('Để tính khả năng chịu lực (ULS) người ta chia cho hệ số an toàn: cường độ <b>tính toán</b> $R_b = 11{,}5$ MPa, thấp hơn.',
      [S.create(b2, { dur: 1.2 }), S.write(l2, { delay: 0.6 }), S.write(v2, { delay: 1 }), S.fadeIn(u2, { delay: 1 })]);
    S.step('Tỉ số hai cột chính là hệ số an toàn của bê tông: $\\gamma_b = 15 / 11{,}5 \\approx 1{,}30$.',
      [S.create(d1), S.create(a1, { delay: 0.4 }), S.write(g1, { delay: 0.8 }), S.write(g1v, { delay: 1.2 })]);
    S.step('Cốt thép <b>CB400-V</b> cũng có hai mức: $R_{sn} = 400$ MPa (tiêu chuẩn) và $R_s = 400/1{,}15 \\approx 350$ MPa (tính toán).',
      [S.write(tS), S.create(b3), S.write(l3, { delay: 0.5 }), S.write(v3, { delay: 0.8 }), S.create(b4, { delay: 1.2 }), S.write(l4, { delay: 1.7 }), S.write(v4, { delay: 2 }),
        S.create(d2, { delay: 2.4 }), S.create(a2, { delay: 2.8 }), S.write(g2, { delay: 3.1 }), S.write(g2v, { delay: 3.4 })], { wait: 1 });
    S.step('Với thép, $R_s$ là ứng suất khi chảy: $\\varepsilon_{s,el} = R_s / E_s = 350 / 200\\,000 = 1{,}75\\,\\text{‰}$. Sau đó thép chảy dẻo, ứng suất không tăng nữa.',
      [S.fadeOut([b1, b2, b3, b4, l1, l2, l3, l4, v1, v2, v3, v4, u1, u2, d1, a1, g1, g1v, d2, a2, g2, g2v, tB, tS, base], { dur: 0.6 }),
        S.create(axX, { delay: 0.7 }), S.create(axY, { delay: 0.7 }), S.write(tsig, { delay: 1 }), S.write(teps, { delay: 1 }),
        S.create(curve, { delay: 1.2, dur: 2 }), S.write(tEs, { delay: 1.6 }), S.create(dh, { delay: 3 }), S.create(dv, { delay: 3 }), S.create(pY, { delay: 3.2 }),
        S.write(tRs, { delay: 3.2 }), S.write(tEp, { delay: 3.4 }), S.fadeIn(tFl, { delay: 3.6 })], { wait: 1 });
    S.step('Nhớ: <b>nhập vào ETABS cường độ SLS</b>; khi tính thép phần mềm tự chia hệ số an toàn để ra cường độ ULS.',
      [S.fadeOut([axX, axY, curve, dh, dv, pY, tsig, teps, tRs, tEs, tEp, tFl], { dur: 0.6 }),
        S.write(s1, { delay: 0.8 }), S.write(s2, { delay: 1.8 }), S.write(s3, { delay: 2.8 }), S.indicate(s1, { delay: 3.6 })], { wait: 1.5 });
  }
});
