/* Hoạt hình ch06 bài 5: đường thẳng qua M song song / vuông góc với d, chân đường vuông góc, khoảng cách */
GeoAnim.register('ch06_pt_duong_thang', {
  bbox: [-5, 8, 16, -5], axes: 'numbers',
  build: function (S, K) {
    var M = [-2, 3];
    var a = 2, b = -1;                       // d: y = 2x - 1
    var a1 = -1 / a, b1 = M[1] - a1 * M[0];  // vuông góc: y = -x/2 + 2
    var b2 = M[1] - a * M[0];                // song song: y = 2x + 7
    var hx = (b1 - b) / (a - a1), hy = a * hx + b;   // chân H
    var H = [hx, hy];
    var MH = Math.hypot(M[0] - hx, M[1] - hy), MH2 = Math.abs(a * M[0] - M[1] + b) / Math.sqrt(a * a + 1);
    if (Math.abs(MH - MH2) > 1e-9) throw new Error('khoảng cách không khớp');
    var d = S.segment([-1.5, -4], [4, 7], { color: K.blue, width: 3.5 });
    var dT = S.tex([4.7, 6.6], 'd:\\ y = 2x - 1', { color: K.blue, size: 0.9, anchor: 'left' });
    var pM = S.point(M, { color: K.white, r: 6, label: 'M', labelDir: [-0.7, 0.3] });
    var par = S.segment([-5, a * -5 + b2], [-0.2, a * -0.2 + b2], { color: K.teal, width: 3.5 });
    var parT = S.tex([8, 5.8], 'd_1 \\parallel d:\\ a_1 = 2', { color: K.teal, size: 0.9, anchor: 'left' });
    var parT2 = S.tex([8, 4.9], 'b_1 = 3 - 2\\cdot(-2) = 7', { color: K.teal, size: 0.9, anchor: 'left' });
    var parT3 = S.tex([8, 4.0], 'y = 2x + 7', { color: K.teal, size: 0.95, anchor: 'left' });
    var perp = S.segment([-5, a1 * -5 + b1], [6, a1 * 6 + b1], { color: K.orange, width: 3.5 });
    var pT1 = S.tex([8, 6.5], 'd_2 \\perp d:\\ a_2 = -\\dfrac{1}{2}', { color: K.orange, size: 0.9, anchor: 'left' });
    var pT2 = S.tex([8, 5.4], 'y - 3 = -\\dfrac{1}{2}(x + 2)', { color: K.orange, size: 0.9, anchor: 'left' });
    var pT3 = S.tex([8, 4.4], 'y = -\\dfrac{1}{2}x + 2', { color: K.orange, size: 0.95, anchor: 'left' });
    var pH = S.point(H, { color: K.yellow, r: 6, label: 'H', labelDir: [0.35, -0.6] });
    var rt = S.angle(M, H, [H[0] + 1, H[1] + 2], { right: true, r: 0.45, color: K.white, width: 2 });
    var hT = S.tex([8, 2.9], '2x - 1 = -\\tfrac{1}{2}x + 2\\ \\Rightarrow\\ x = ' + S.fmt(hx, 1), { color: K.yellow, size: 0.85, anchor: 'left' });
    var hT2 = S.tex([8, 2.0], 'H(' + S.fmt(hx, 1) + ';\\ ' + S.fmt(hy, 1) + ')', { color: K.yellow, size: 1, anchor: 'left' });
    var q = S.value(4);
    var pQ = S.point(function () { return [q.s.v, a * q.s.v + b]; }, { color: K.red, r: 6, label: 'Q', labelDir: [0.4, -0.5] });
    var mq = S.segment(pM, pQ, { color: K.red, width: 2.5, dash: 6 });
    var mqT = S.tex([8, 0.9], function () { return 'MQ = ' + S.fmt(Math.hypot(M[0] - q.s.v, M[1] - (a * q.s.v + b)), 2); }, { color: K.red, size: 0.95, anchor: 'left' });
    var mh = S.segment(M, H, { color: K.yellow, width: 4 });
    var fT = S.tex([7, -1.7], 'MH = \\dfrac{|2\\cdot(-2) - 3 - 1|}{\\sqrt{2^2 + 1}} = \\dfrac{8}{\\sqrt{5}} \\approx ' + S.fmt(MH, 2), { color: K.yellow, size: 0.8, anchor: 'left' });
    var sT = S.tex([7, -3.0], '\\text{song song: } a_1 = a', { color: K.teal, size: 0.9, anchor: 'left' });
    var sT2 = S.tex([7, -3.9], '\\text{vuông góc: } a_2 = -\\dfrac{1}{a}', { color: K.orange, size: 0.9, anchor: 'left' });

    S.step('Con đường $d: y = 2x - 1$, nhà Bình ở $M(-2; 3)$. Tìm đường đi ngắn nhất từ $M$ ra đường.',
      [S.create(d, { dur: 1.5 }), S.write(dT, { delay: 0.8 }), S.fadeIn(pM, { delay: 1 })]);
    S.step('Trước hết, đường song song với $d$ qua $M$: giữ hệ số góc $2$, thay tọa độ $M$ để tìm $b_1 = 7$.',
      [S.create(par, { dur: 1.2 }), S.write([parT, parT2, parT3], { delay: 0.8 }), S.lag([], 0)]);
    S.step('Đường vuông góc có hệ số góc $-\\dfrac{1}{2}$ (lật ngược, đổi dấu). Dạng điểm – hệ số góc: $y - y_0 = a(x - x_0)$.',
      [S.fadeOut([par, parT, parT2, parT3]), S.create(perp, { dur: 1.5, delay: 0.5 }), S.write([pT1, pT2, pT3], { delay: 1.2 })]);
    S.step('Đường vuông góc cắt $d$ tại <b>chân đường vuông góc</b> $H$: giải $2x - 1 = -\\tfrac{1}{2}x + 2$.',
      [S.fadeIn([pH, rt], { delay: 0.4 }), S.write([hT, hT2], { delay: 0.8 })]);
    S.step('Vì sao đó là đường ngắn nhất? Cho điểm $Q$ chạy dọc $d$: khoảng cách $MQ$ nhỏ nhất đúng khi $Q$ trùng $H$.',
      [S.fadeOut([pT1, pT2, pT3, hT]), S.fadeIn([pQ, mq, mqT], { delay: 0.6 }), S.set(q, { v: -1.5, dur: 2, delay: 1 }), S.set(q, { v: 3, dur: 1.5, delay: 3.2 }), S.set(q, { v: hx, dur: 1.2, delay: 4.9 })], { wait: 0.5 });
    S.step('Khoảng cách từ $M$ đến $d$ là $MH = \\sqrt{3{,}2^2 + 1{,}6^2} \\approx 3{,}58$, trùng với công thức tính nhanh $\\dfrac{|ax_0 - y_0 + b|}{\\sqrt{a^2 + 1}}$.',
      [S.fadeOut([pQ, mq, mqT]), S.create(mh, { delay: 0.4 }), S.write(fT, { delay: 1 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> qua $M$ song song với $d$ giữ hệ số góc $a$; vuông góc dùng $-\\dfrac{1}{a}$; rồi thay tọa độ $M$.',
      [S.fadeOut([hT2, perp]), S.write([sT, sT2]), S.indicate(mh, { delay: 1 })], { wait: 1.5 });
  }
});
