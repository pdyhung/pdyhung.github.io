/* Hoạt hình ch05: bài toán thực tế - đo chiều cao cột cờ bằng góc nâng, góc hạ so le trong */
GeoAnim.register('ch05_bai_toan_thuc_te', {
  bbox: [-9.5, 7.2, 11.5, -4.6],
  build: function (S, K) {
    var k = 0.27, d = 30, e = 1.6, alD = 40;
    var tanA = Math.tan(alD * Math.PI / 180), xDist = d * tanA, H = e + xDist;
    var gy = -3.2, xp = -7.6, xq = xp + d * k;
    var eyeY = gy + e * k, topY = gy + H * k;
    var ground = S.segment([-9, gy], [3.6, gy], { color: K.grey, width: 3 });
    var stick = S.segment([xp, gy], [xp, eyeY], { color: K.white, width: 5 });
    var eye = S.point([xp, eyeY], { color: K.white, r: 6 });
    var pole = S.segment([xq, gy], [xq, topY], { color: K.orange, width: 6 });
    var flag = S.polygon([[xq, topY], [xq + 0.9, topY - 0.25], [xq, topY - 0.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.6, width: 2 });
    var pD = S.point([xq, eyeY]), pT = S.point([xq, topY]), pE = S.point([xp, eyeY]);
    var hor = S.segment(pE, pD, { color: K.white, dash: 8, width: 2 });
    var sight = S.segment(pE, pT, { color: K.yellow, width: 3.5 });
    var opp = S.segment(pD, pT, { color: K.blue, width: 5 });
    var rt = S.angle(pE, pD, pT, { right: true, r: 0.35, color: K.white, width: 2 });
    var alpha = S.angle(pD, pE, pT, { r: 1.4, color: K.purple, label: '\\alpha', fill: K.purple, fillOpacity: 0.3 });
    var dimL = S.arrow([xp + 0.1, gy - 0.45], [xq - 0.1, gy - 0.45], { color: K.green, width: 2.5 });
    var dimR = S.arrow([xq - 0.1, gy - 0.45], [xp + 0.1, gy - 0.45], { color: K.green, width: 2.5 });
    var l30 = S.tex([(xp + xq) / 2, gy - 0.95], '30\\text{ m}', { color: K.green });
    var lE = S.tex([xp - 0.1, eyeY + 0.95], '1{,}6\\text{ m}', { color: K.white, size: 0.8 });
    var lH = S.tex([xq + 1.7, (gy + topY) / 2 - 1.2], 'H = ?', { color: K.orange });
    var lx = S.tex([xq - 0.7, (eyeY + topY) / 2], 'x', { color: K.blue });
    var lxv = S.tex([xq - 1.4, (eyeY + topY) / 2], 'x \\approx ' + S.fmt(xDist, 1), { color: K.blue, size: 0.85 });
    var hz = S.segment([xp, topY], pT, { color: K.white, dash: 8, width: 2 });
    var beta = S.angle([xp, topY], pT, pE, { r: 1.4, color: K.teal, label: '\\beta', fill: K.teal, fillOpacity: 0.3 });
    var px = 7.0;
    var r1 = S.tex([px, 5.2], '\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}} = \\dfrac{x}{30}', { color: K.purple, size: 0.95 });
    var r2 = S.tex([px, 3.6], 'x = 30\\tan 40^\\circ \\approx ' + S.fmt(xDist, 1) + '\\text{ m}', { color: K.blue, size: 0.95 });
    var r3 = S.tex([px, 2.0], 'H = 1{,}6 + ' + S.fmt(xDist, 1) + ' \\approx ' + S.fmt(H, 1) + '\\text{ m}', { color: K.orange, size: 1.05 });
    var r4 = S.tex([px, 0.4], '\\beta = \\alpha = 40^\\circ \\;(\\text{so le trong})', { color: K.teal, size: 0.9 });
    var r5 = S.tex([px, -1.2], 'H = e + d\\tan\\alpha', { color: K.yellow, size: 1.1 });
    var r6 = S.tex([px, -2.6], 'd = \\dfrac{h}{\\tan\\beta}', { color: K.yellow, size: 1.1 });

    S.step('Bạn học sinh đứng cách chân cột cờ $30$ m, mắt cao $1{,}6$ m so với mặt đất. Cột cờ cao $H$ bao nhiêu?',
      [S.create(ground), S.create(stick, { delay: 0.3 }), S.create(eye, { delay: 0.6 }), S.create(pole, { delay: 0.6 }), S.create(flag, { delay: 1.4 }),
       S.create([dimL, dimR], { delay: 1.2 }), S.write([l30, lE, lH], { delay: 1.6 })]);
    S.step('Ngước nhìn đỉnh cột: tia nhìn hợp với đường nằm ngang qua mắt <b>góc nâng</b> $\\alpha = 40^\\circ$.',
      [S.create(hor), S.create(sight, { delay: 0.6 }), S.create(alpha, { delay: 1.2 })]);
    S.step('Tạo tam giác vuông: vuông tại điểm cùng độ cao với mắt. Cạnh kề góc $\\alpha$ là $30$ m, cạnh đối là đoạn $x$ phía trên tầm mắt.',
      [S.create(opp), S.create(rt, { delay: 0.5 }), S.write(lx, { delay: 0.7 }), S.fadeOut(lH, { dur: 0.3 }), S.write(r1, { delay: 1 })]);
    S.step('Từ $\\tan\\alpha = \\dfrac{x}{30}$ suy ra $x = 30\\tan 40^\\circ \\approx ' + S.fmt(xDist, 1) + '$ m.',
      [S.retex(lx, '\\hphantom{x}', { dur: 0.01 }), S.write(lxv, { delay: 0.1 }), S.write(r2, { delay: 0.4 })]);
    S.step('Cộng thêm chiều cao của mắt: $H = 1{,}6 + ' + S.fmt(xDist, 1) + ' \\approx ' + S.fmt(H, 1) + '$ m. Đừng quên bước này!',
      [S.indicate(stick, { dur: 1 }), S.fadeIn(lH, { delay: 0.3 }), S.retex(lH, 'H \\approx ' + S.fmt(H, 1) + '\\text{ m}', { delay: 0.6 }), S.write(r3, { delay: 0.6 }), S.indicate(pole, { delay: 1.2 })]);
    S.step('Nếu đứng trên đỉnh cột nhìn xuống mắt bạn, <b>góc hạ</b> $\\beta$ bằng góc nâng $\\alpha$ (hai góc so le trong).',
      [S.create(hz), S.create(beta, { delay: 0.7 }), S.write(r4, { delay: 1 }), S.indicate([alpha, beta], { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> đo chiều cao khi biết khoảng cách nằm ngang dùng $\\tan$; từ độ cao $h$ nhìn xuống với góc hạ $\\beta$ thì khoảng cách là $d = \\dfrac{h}{\\tan\\beta}$.',
      [S.write(r5, { delay: 0.3 }), S.write(r6, { delay: 1 }), S.indicate([r5, r6], { delay: 2 })], { wait: 1.5 });
  }
});
