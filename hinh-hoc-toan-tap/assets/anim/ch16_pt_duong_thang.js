/* Hoạt hình ch16 b4: phương trình đường thẳng, đường vuông góc, chân đường vuông góc, khoảng cách */
GeoAnim.register('ch16_pt_duong_thang', {
  bbox: [-6.5, 7.2, 15, -4.3], grid: true, gridStep: 1, axes: true,
  build: function (S, K) {
    var a = 2, b = -1, x0 = -2, y0 = 3;
    var a1 = -1 / a, b1 = y0 - a1 * x0;
    var xH = (b1 - b) / (a - a1), yH = a * xH + b;
    var MH = Math.hypot(xH - x0, yH - y0);
    var MH2 = Math.abs(a * x0 - y0 + b) / Math.sqrt(a * a + 1);
    if (Math.abs(MH - MH2) > 1e-9) throw new Error('sai khoảng cách');
    var F = function (x) { return S.fmt(x, 2); };
    var tx = S.value(-1);
    var d = S.segment([-1.4, a * -1.4 + b], [3.6, a * 3.6 + b], { color: K.blue, width: 4 });
    var dl = S.tex([3.9, 5.5], 'd:\\ y = 2x - 1', { color: K.blue, anchor: 'left', size: 0.9 });
    var M = S.point([x0, y0], { color: K.yellow, r: 6, label: 'M(-2;3)', labelDir: [0.3, 0.7] });
    var Dp = S.point(function () { return [tx.s.v, a * tx.s.v + b]; }, { color: K.orange, r: 5, label: 'D', labelDir: [0.5, -0.5] });
    var MD = S.segment(M, Dp, { color: K.pink, width: 3 });
    var px = 6.0;
    var rD = S.tex([px, 5.6], function () { return 'MD = ' + F(Math.hypot(tx.s.v - x0, a * tx.s.v + b - y0)); }, { color: K.pink, anchor: 'left' });
    var d1 = S.segment([-4, a1 * -4 + b1], [4, a1 * 4 + b1], { color: K.purple, width: 4 });
    var d1l = S.tex([-4.1, 4.6], "d_1", { color: K.purple });
    var r2 = S.tex([px, 4.3], 'a_1 = -\\dfrac{1}{a} = -\\dfrac{1}{2}', { color: K.purple, anchor: 'left', size: 0.95 });
    var r3 = S.tex([px, 2.8], 'y - 3 = -\\dfrac{1}{2}(x + 2) \\Rightarrow y = -\\dfrac{1}{2}x + 2', { color: K.purple, anchor: 'left', size: 0.78 });
    var H = S.point([xH, yH], { color: K.yellow, r: 6, label: 'H', labelDir: [0.5, -0.55] });
    var Hu = S.point([xH + 1 / Math.sqrt(5), yH + 2 / Math.sqrt(5)]);
    var right = S.angle(M, H, Hu, { r: 0.45, right: true, color: K.white });
    var r4 = S.tex([px, 1.3], '2x - 1 = -\\dfrac{1}{2}x + 2 \\Rightarrow x_H = ' + F(xH), { color: K.white, anchor: 'left', size: 0.78 });
    var r5 = S.tex([px, -0.1], 'y_H = 2 \\cdot ' + F(xH) + ' - 1 = ' + F(yH), { color: K.white, anchor: 'left', size: 0.78 });
    var sMH = S.segment(M, H, { color: K.yellow, width: 5 });
    var r6 = S.tex([px, -1.5], 'MH = \\sqrt{(' + F(xH) + ' + 2)^2 + (' + F(yH) + ' - 3)^2} \\approx ' + F(MH), { color: K.yellow, anchor: 'left', size: 0.78 });
    var r7 = S.tex([px, -3.0], 'MH = \\dfrac{|a x_0 - y_0 + b|}{\\sqrt{a^2 + 1}} = \\dfrac{8}{\\sqrt{5}} \\approx ' + F(MH2), { color: K.orange, anchor: 'left', size: 0.78 });
    var p2 = S.segment([-3.8, a * -3.8 + y0 - a * x0], [-0.3, a * -0.3 + y0 - a * x0], { color: K.green, width: 4 });
    var p2l = S.tex([-0.1, 6.4], "d_2 \\parallel d", { color: K.green, anchor: 'left', size: 0.9 });
    var r8 = S.tex([px, 4.3], 'a_2 = a = 2:\\ y = 2(x + 2) + 3 = 2x + 7', { color: K.green, anchor: 'left', size: 0.78 });
    var fin = S.tex([px, 5.6], 'y - y_0 = a_1 (x - x_0)', { color: K.white, anchor: 'left', size: 1.05 });

    S.step('Bình ở $M(-2;3)$ muốn làm lối đi ngắn nhất ra con đường $d: y = 2x - 1$. Nên đi theo hướng nào?',
      [S.create(d, { dur: 1.4 }), S.write(dl, { delay: 1 }), S.create(M, { delay: 0.6 })]);
    S.step('Thử cho điểm $D$ chạy trên đường: độ dài $MD$ lúc tăng lúc giảm, và nhỏ nhất ở gần $D(1{,}2;\\,1{,}4)$, nơi $MD$ trông vuông góc với $d$.',
      [S.create(Dp), S.create(MD, { delay: 0.2 }), S.write(rD, { delay: 0.4 }), S.set(tx, { v: 3 }, { dur: 2.4, delay: 0.8 }), S.set(tx, { v: xH }, { dur: 2.4, delay: 3.4 })], { wait: 0.8 });
    S.step('Viết đường vuông góc $d_1$ qua $M$. Đường $d$ có $a = 2$ nên $a_1 = -\\frac{1}{a} = -\\frac{1}{2}$; thay $M$ vào $y - y_0 = a_1(x - x_0)$.',
      [S.fadeOut([rD], {}), S.create(d1, { delay: 0.4, dur: 1.4 }), S.write(d1l, { delay: 1.2 }), S.write(r2, { delay: 0.8 }), S.write(r3, { delay: 1.8, dur: 1.8 })], { wait: 0.6 });
    S.step('Chân đường vuông góc $H$ là giao điểm của $d$ và $d_1$: giải $2x - 1 = -\\frac{1}{2}x + 2$.',
      [S.fadeOut([Dp, MD]), S.create(H, { delay: 0.5 }), S.create(right, { delay: 1 }), S.write(r4, { delay: 0.6 }), S.write(r5, { delay: 1.6 })], { wait: 0.6 });
    S.step('Khoảng cách từ $M$ đến $d$ chính là độ dài $MH$. Công thức nhanh $\\dfrac{|a x_0 - y_0 + b|}{\\sqrt{a^2+1}}$ cho cùng kết quả.',
      [S.create(sMH, { dur: 1.3 }), S.write(r6, { delay: 0.8 }), S.write(r7, { delay: 1.8 }), S.indicate(sMH, { delay: 2.5 })], { wait: 0.6 });
    S.step('Muốn đường qua $M$ <b>song song</b> với $d$ thì giữ nguyên $a_2 = a = 2$: $y = 2(x+2) + 3 = 2x + 7$.',
      [S.fadeOut([r2, r3, r4, r5]), S.create(p2, { delay: 0.5, dur: 1.4 }), S.write(p2l, { delay: 1.4 }), S.write(r8, { delay: 1 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> đường qua $M$ với hệ số góc $a_1$ là $y - y_0 = a_1(x - x_0)$; song song thì $a_1 = a$, vuông góc thì $a_1 = -\\frac{1}{a}$.',
      [S.write(fin), S.indicate(fin, { delay: 1.2 }), S.indicate(d1, { delay: 0.6 })], { wait: 1.2 });
  }
});
