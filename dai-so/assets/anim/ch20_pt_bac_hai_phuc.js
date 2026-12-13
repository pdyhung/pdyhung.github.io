/* Hoạt hình ch20 bài 6: x^2 + 2x + c = 0: khi Delta < 0 nghiệm phức liên hợp, Vi-ét */
GeoAnim.register('ch20_pt_bac_hai_phuc', {
  bbox: [-8, 8, 8, -4], axes: 'numbers', grid: true,
  build: function (S, K) {
    var cv = S.value(5);
    var f = function (x) { return x * x + 2 * x + cv.s.v; };
    var lx = S.tex([7.4, -0.6], 'x', { color: K.muted, size: 0.9, show: true });
    var gr = S.graph(f, -3.3, 1.3, { color: K.blue, width: 3.5 });
    var tf = S.tex([4.6, 6.9], function () { return 'y = x^2 + 2x + ' + S.fmt(cv.s.v, 1); }, { color: K.blue, size: 1, anchor: 'left' });
    var td = S.tex([4.6, 5.6], function () { var d = 4 - 4 * cv.s.v; return '\\Delta = 4 - 4c = ' + S.fmt(d, 1); }, { color: function () { return cv.s.v > 1.001 ? K.red : K.green; }, size: 1, anchor: 'left' });
    var tn = S.tex([4.6, 4.4], function () { var d = 4 - 4 * cv.s.v; return d < -0.01 ? '\\text{không cắt trục }Ox' : (d < 0.01 ? '\\text{nghiệm kép}' : '\\text{hai nghiệm thực}'); }, { color: K.text, size: 0.85, anchor: 'left' });
    var rA = S.point(function () { var d = 4 - 4 * cv.s.v; return [-1 + Math.sqrt(Math.max(d, 0)) / 2 * 1, 0]; }, { color: K.yellow, r: 6, visible: function () { return cv.s.v < 1.01; } });
    var rB = S.point(function () { var d = 4 - 4 * cv.s.v; return [-1 - Math.sqrt(Math.max(d, 0)) / 2 * 1, 0]; }, { color: K.yellow, r: 6, visible: function () { return cv.s.v < 0.99; } });
    var lRe = S.tex([7.3, -0.6], '\\text{Re}', { color: K.muted, size: 0.8 });
    var lIm = S.tex([0.6, 7.5], '\\text{Im}', { color: K.muted, size: 0.8 });
    var z1 = S.point([-1, 2], { color: K.yellow, r: 7, label: 'z_1 = -1 + 2i', labelDir: [0.3, 0.4] });
    var z2 = S.point([-1, -2], { color: K.yellow, r: 7, label: 'z_2 = -1 - 2i', labelDir: [0.3, -0.5] });
    var sy = S.segment([-1, 2], [-1, -2], { color: K.pink, dash: 7, width: 2.5 });
    var tx = S.tex([2.6, 3.6], 'x^2 + 2x + 5 = 0', { color: K.blue, size: 1, anchor: 'left' });
    var tr = S.tex([2.6, 2.4], '\\Delta = -16,\\ \\sqrt{\\Delta} = 4i', { color: K.red, size: 1, anchor: 'left' });
    var tz = S.tex([2.6, 1.2], 'x = \\dfrac{-2 \\pm 4i}{2} = -1 \\pm 2i', { color: K.yellow, size: 1, anchor: 'left' });
    var tv1 = S.tex([2.6, -0.3], 'z_1 + z_2 = -2 = -\\tfrac{b}{a}', { color: K.green, size: 0.95, anchor: 'left' });
    var tv2 = S.tex([2.6, -1.4], 'z_1 z_2 = 1 + 4 = 5 = \\tfrac{c}{a}', { color: K.orange, size: 0.95, anchor: 'left' });
    var fin = S.tex([2.6, -2.7], '\\Delta<0:\\ \\text{hai nghiệm phức liên hợp}', { color: K.yellow, size: 0.9, anchor: 'left' });

    S.step('Giải $x^2 + 2x + 5 = 0$: tìm chỗ parabola $y = x^2 + 2x + 5$ cắt trục hoành. Đỉnh ở độ cao $4$ nên đồ thị <b>không chạm</b> trục.',
      [S.create(gr, { dur: 1.5 }), S.write([tf, td, tn], { delay: 1 })]);
    S.step('Hạ parabola xuống (giảm $c$): tới $c = 1$ thì chạm trục — $\\Delta = 0$, nghiệm kép $x = -1$.',
      [S.set(cv, { v: 1, dur: 3, ease: 'inOut' }), S.create(rA, { delay: 3 })]);
    S.step('Hạ tiếp tới $c = -3$: $\\Delta > 0$, hai nghiệm thực $-3$ và $1$.',
      [S.set(cv, { v: -3, dur: 3, ease: 'inOut' }), S.create(rB, { delay: 3 })]);
    S.step('Trở lại $c = 5$: $\\Delta = 4 - 20 = -16 < 0$. Trên tập số thực phương trình vô nghiệm...',
      [S.set(cv, { v: 5, dur: 3, ease: 'inOut' }), S.write(tx, { delay: 2.8 }), S.write(tr, { delay: 3.4 })]);
    S.step('...nhưng trong số phức, $\\sqrt{-16} = 4i$ nên $x = \\dfrac{-2 \\pm 4i}{2} = -1 \\pm 2i$. Hai nghiệm là hai điểm trong <b>mặt phẳng phức</b>.',
      [S.fadeOut([gr, tf, td, tn, lx, rA, rB], { dur: 0.6 }), S.fadeIn([lRe, lIm], { delay: 0.5 }), S.create([z1, z2], { delay: 0.8 }), S.write(tz, { delay: 1.4 })]);
    S.step('Hai nghiệm <b>đối xứng qua trục thực</b>: chúng là hai số phức liên hợp.',
      [S.create(sy), S.indicate([z1, z2], { delay: 0.6 })]);
    S.step('Hệ thức Vi-ét vẫn đúng: tổng $= -2 = -\\dfrac ba$, tích $= 5 = \\dfrac ca$ (tích $= (-1)^2 + 2^2$).',
      [S.write(tv1), S.write(tv2, { delay: 1 })]);
    S.step('<b>Tổng kết:</b> khi $\\Delta < 0$ phương trình bậc hai hệ số thực có hai nghiệm phức liên hợp $\\dfrac{-b \\pm i\\sqrt{-\\Delta}}{2a}$; Vi-ét vẫn dùng được.',
      [S.write(fin), S.indicate(tz, { delay: 0.6 })], { wait: 1.5 });
  }
});
