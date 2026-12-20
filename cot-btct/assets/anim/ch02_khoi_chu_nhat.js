/* Hoạt hình ch02 bài 3: tiết diện phẳng → biến dạng tuyến tính → ứng suất bê tông thực (parabol – chữ nhật) → khối chữ nhật quy đổi; lực trong thép; so sánh ACI */
GeoAnim.register('ch02_khoi_chu_nhat', {
  bbox: [-8, 4.6, 8, -4.6],
  build: function (S, K) {
    var yT = 3, yB = -3, H = yT - yB, c = 2.5, yN = yT - c;
    // tiết diện
    var sx0 = -7.4, sx1 = -5.4;
    var sec = S.polygon([[sx0, yB], [sx1, yB], [sx1, yT], [sx0, yT]], { color: K.white, fill: K.grey, fillOpacity: 0.15, width: 2 });
    var comp = S.polygon([[sx0, yN], [sx1, yN], [sx1, yT], [sx0, yT]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 0 });
    var bars = [S.circle([sx0 + 0.4, yT - 0.5], 0.14, { color: K.yellow, fill: K.yellow, fillOpacity: 1, width: 1 }), S.circle([sx1 - 0.4, yT - 0.5], 0.14, { color: K.yellow, fill: K.yellow, fillOpacity: 1, width: 1 }),
      S.circle([sx0 + 0.4, yB + 0.5], 0.14, { color: K.yellow, fill: K.yellow, fillOpacity: 1, width: 1 }), S.circle([sx1 - 0.4, yB + 0.5], 0.14, { color: K.yellow, fill: K.yellow, fillOpacity: 1, width: 1 })];
    var na = S.segment([sx0 - 0.3, yN], [6.8, yN], { color: K.purple, width: 1.8, dash: 6 });
    var lna = S.tex([sx0 - 0.15, yN - 0.35], '\\text{TTH}', { color: K.purple, size: 0.6 });
    var dimc = S.segment([sx1 + 0.35, yT], [sx1 + 0.35, yN], { color: K.purple, width: 2 });
    var lc = S.tex([sx1 + 0.7, (yT + yN) / 2], 'c', { color: K.purple, size: 0.8 });
    // biến dạng
    var ex = -3.0, ku = 1.0;
    var eAx = S.segment([ex, yT + 0.2], [ex, yB - 0.2], { color: K.grey, width: 1.5 });
    var eTop = ku, eBot = ku * (c - H) / c;
    var strain = S.polygon([[ex, yT], [ex + eTop, yT], [ex + eBot, yB], [ex, yB]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var leu = S.tex([ex + eTop + 0.2, yT + 0.35], '\\varepsilon_{b2} = 0{,}0035', { color: K.teal, size: 0.65 });
    var les = S.tex([ex + eBot - 0.1, yB - 0.4], '\\varepsilon_s', { color: K.teal, size: 0.7 });
    var lsim = S.tex([ex + 0.2, -4.1], '\\varepsilon_s = \\varepsilon_{b2}\\,\\dfrac{h_0 - c}{c}', { color: K.white, size: 0.7 });
    var xT1 = S.segment([sx0, yN - 0.2], [sx1, yB + 0.2], { color: K.red, width: 2 }), xT2 = S.segment([sx1, yN - 0.2], [sx0, yB + 0.2], { color: K.red, width: 2 });
    var lten = S.tex([(sx0 + sx1) / 2, -3.6], '\\text{bỏ qua bê tông chịu kéo}', { color: K.red, size: 0.6 });
    // ứng suất bê tông
    var qx = 0.6, kq = 2.2;
    var qAx = S.segment([qx, yT + 0.2], [qx, yN - 0.4], { color: K.grey, width: 1.5 });
    function f(e) { return e <= 0.002 ? 1 - Math.pow(1 - e / 0.002, 2) : 1; }
    var cur = [[qx, yN]];
    for (var i = 0; i <= 50; i++) { var u = i / 50, e = 0.0035 * u, y = yN + c * u; cur.push([qx + kq * f(e), y]); }
    cur.push([qx, yT]);
    var real = S.polygon(cur, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var blkPts = [[qx, yT - 0.8 * c], [qx + kq, yT - 0.8 * c], [qx + kq, yT], [qx, yT]];
    var blk = S.polygon(blkPts, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var blkA = S.polygon([[qx, yT - 0.85 * c], [qx + kq * 0.85, yT - 0.85 * c], [qx + kq * 0.85, yT], [qx, yT]], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 3, show: false });
    var lRb = S.tex([qx + kq, yT + 0.35], 'R_b', { color: K.orange, size: 0.75 });
    var lx = S.tex([qx + kq + 0.75, yT - 0.4 * c], 'x = 0{,}8c', { color: K.orange, size: 0.7 });
    var Cr = S.arrow([qx + kq + 2.2, yT - 0.416 * c], [qx + kq + 0.15, yT - 0.416 * c], { color: K.blue, width: 3 });
    var Cb = S.arrow([qx + kq + 2.2, yT - 0.4 * c - 0.02], [qx + kq + 0.15, yT - 0.4 * c - 0.02], { color: K.orange, width: 3 });
    var lC = S.tex([qx + kq + 2.75, yT - 0.4 * c], 'C', { color: K.orange, size: 0.8 });
    // lực trong thép
    var Ts = S.arrow([qx - 1.6, yB + 0.5], [qx - 0.05, yB + 0.5], { color: K.red, width: 3.5 });
    var lTs = S.tex([qx - 0.6, yB + 0.95], 'R_s A_s', { color: K.red, size: 0.7 });
    var Cs = S.arrow([qx - 0.05, yT - 0.5], [qx - 1.45, yT - 0.5], { color: K.yellow, width: 3 });
    var lCs = S.tex([qx - 0.9, yT - 0.05], 'R_{sc} A\'_s', { color: K.yellow, size: 0.65 });
    var eqT = S.tex([3.4, -1.6], 'C = R_b\\, b\\, x', { color: K.orange, size: 0.8 });
    var eqT2 = S.tex([3.4, -2.5], 'N = R_b b x + R_{sc}A\'_s - R_s A_s', { color: K.white, size: 0.7 });
    var eqA = S.tex([3.4, -3.4], '\\text{ACI: } 0{,}85f\'_c \\text{ trên } a = \\beta_1 c,\\ \\varepsilon_{cu} = 0{,}003', { color: K.orange, size: 0.7 });

    S.step('Tiết diện cột chịu nén lệch tâm: phần trên bị nén, phần dưới bị kéo. Đường nét đứt là trục trung hoà, cách mép nén một đoạn $c$.',
      [S.create(sec), S.create(bars, { delay: 0.3 }), S.create(comp, { delay: 0.6 }), S.create(na, { delay: 0.8 }), S.write([lna, lc], { delay: 1.0 }), S.create(dimc, { delay: 1.0 })], { wait: 0.4 });
    S.step('Giả thiết tiết diện phẳng: biến dạng thay đổi tuyến tính theo chiều cao. Mép nén đạt biến dạng cực hạn 0,0035, biến dạng của thép suy ra từ hai tam giác đồng dạng.',
      [S.create(eAx), S.create(strain, { delay: 0.3 }), S.write([leu, les], { delay: 0.9 }), S.write(lsim, { delay: 1.3 })], { wait: 0.5 });
    S.step('Bê tông dưới trục trung hoà bị nứt, sức chịu kéo của nó được bỏ qua. Toàn bộ lực kéo do cốt thép nhận.',
      [S.create([xT1, xT2]), S.write(lten, { delay: 0.5 })], { wait: 0.3 });
    S.step('Ứng suất trong bê tông vùng nén đi theo đường cong ứng suất – biến dạng: tăng dần từ trục trung hoà, đạt $R_b$ khi biến dạng tới 0,002 rồi giữ phẳng tới mép nén.',
      [S.fadeOut([xT1, xT2, lten, lsim]), S.create(qAx), S.create(real, { delay: 0.3 }), S.create(Cr, { delay: 1.2 })], { wait: 0.5 });
    S.step('Thay phân bố cong bằng khối chữ nhật cường độ $R_b$ trên chiều cao $x = 0{,}8c$. Hợp lực chỉ chênh khoảng một phần trăm, điểm đặt gần như trùng nhau, nên tính tay rất gọn.',
      [S.create(blk), S.write([lRb, lx], { delay: 0.6 }), S.fadeOut(Cr, { delay: 0.8 }), S.create(Cb, { delay: 1.0 }), S.write(lC, { delay: 1.3 }), S.write(eqT, { delay: 1.5 })], { wait: 0.6 });
    S.step('Thép chịu kéo ở xa trục trung hoà đã chảy, cho lực $R_s A_s$; thép chịu nén cho lực $R_{sc} A\'_s$. Ba lực này cân bằng với lực dọc $N$.',
      [S.create(Ts), S.write(lTs, { delay: 0.4 }), S.create(Cs, { delay: 0.6 }), S.write(lCs, { delay: 0.9 }), S.write(eqT2, { delay: 1.2 })], { wait: 0.6 });
    S.step('ACI 318-19 làm tương tự với biến dạng cực hạn 0,003 và khối ứng suất $0{,}85 f\'_c$ trên chiều cao $a = \\beta_1 c$.',
      [S.fadeOut([blk, lRb, lx]), S.fadeIn(blkA, { delay: 0.3 }), S.retex(leu, '\\varepsilon_{cu} = 0{,}003', { delay: 0.3 }), S.write(eqA, { delay: 0.8 })], { wait: 1.2 });
  }
});
