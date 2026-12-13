/* Hoạt hình ch13 bài 5: x²−2x+5 vô nghiệm thực, nghiệm phức 1±2i liên hợp; x²+9=(x+3i)(x−3i) */
GeoAnim.register('ch13_so_phuc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-3, 0], u = 1.3, ky = 2.2;
    var P = function (x) { return x * x - 2 * x + 5; };
    var sx = function (x) { return O[0] + u * x; };
    var xax = S.arrow([-7.6, 0], [2.4, 0], { color: K.grey, width: 1.5 });
    var yax = S.arrow([O[0], -4.6], [O[0], 4.7], { color: K.grey, width: 1.5 });
    var xlab = S.tex([2.4, -0.45], 'x', { color: K.grey, size: 0.9 });
    var gr = S.graph(function (X) { return P((X - O[0]) / u) / ky; }, sx(-1), sx(3.2), { color: K.blue, width: 3 });
    var ft = S.tex([4.6, 3.6], 'y = x^2 - 2x + 5', { color: K.blue, size: 1.1 });
    var vtx = S.point([sx(1), P(1) / ky], { color: K.orange, r: 5, label: '(1;4)', labelDir: [0.9, 0.2] });
    var D = 4 - 20;
    var dl = S.tex([4.6, 2.2], '\\Delta = (-2)^2 - 4\\cdot 1\\cdot 5 = ' + D, { color: K.yellow, size: 1 });
    var nrt = S.text([4.6, 1.1], 'không cắt trục hoành', { color: K.text });
    // complex plane
    var rl = S.tex([2.4, -0.45], '\\text{Re}', { color: K.grey, size: 0.8 });
    var il = S.tex([O[0] + 0.7, 4.6], '\\text{Im}', { color: K.grey, size: 0.8 });
    var z1 = S.point([sx(1), 2 * u], { color: K.green, r: 7, label: '1+2i', labelDir: [1, 0.3] });
    var z2 = S.point([sx(1), -2 * u], { color: K.green, r: 7, label: '1-2i', labelDir: [1, -0.3] });
    var mir = S.segment([sx(1), 2 * u], [sx(1), -2 * u], { color: K.green, dash: 6, width: 2 });
    var rt = S.tex([4.6, 3.4], 'x = \\dfrac{2 \\pm \\sqrt{-16}}{2} = 1 \\pm 2i', { color: K.green, size: 1.1 });
    var vi = S.tex([4.6, 1.5], '\\text{tổng} = 2,\\quad \\text{tích} = 1^2 + 2^2 = 5', { color: K.yellow, size: 0.95 });
    var fa = S.tex([4.6, 0.2], 'x^2-2x+5 = (x-1-2i)(x-1+2i)', { color: K.white, size: 0.95 });
    var w1 = S.point([O[0], 3 * u], { color: K.orange, r: 7, label: '3i', labelDir: [-0.8, 0.2] });
    var w2 = S.point([O[0], -3 * u], { color: K.orange, r: 7, label: '-3i', labelDir: [0.7, -0.3] });
    var sq = S.tex([4.6, -1.6], 'x^2 + 9 = (x+3i)(x-3i)', { color: K.orange, size: 1.15 });
    var sq2 = S.tex([4.6, -2.8], '(a+bi)(a-bi) = a^2 + b^2', { color: K.yellow, size: 1.05 });

    S.step('Xét $y=x^2-2x+5$. Đỉnh $(1;4)$ nằm phía trên trục hoành, parabol quay lên: đồ thị <b>không cắt trục hoành</b>.',
      [S.create(xax), S.create(yax), S.fadeIn(xlab), S.create(gr, { dur: 1.8, delay: 0.3 }), S.write(ft, { delay: 0.8 }), S.create(vtx, { delay: 2 }), S.fadeIn(nrt, { delay: 2.2 })]);
    S.step('Phương trình $x^2-2x+5=0$ có $\\Delta=' + D + '<0$: không có nghiệm thực. Nhưng nếu cho phép $\\sqrt{-1}=i$ thì sao?',
      [S.write(dl)]);
    S.step('Mở rộng sang <b>mặt phẳng phức</b>: trục hoành thành trục thực, trục tung là trục ảo. $\\sqrt{-16}=4i$ nên $x=1\\pm2i$.',
      [S.fadeOut([gr, ft, vtx, nrt, dl, xlab], { dur: 0.6 }), S.fadeIn([rl, il], { delay: 0.6 }), S.create(z1, { delay: 1 }), S.create(z2, { delay: 1.4 }), S.write(rt, { delay: 1 })]);
    S.step('Hai nghiệm là <b>liên hợp</b>: đối xứng nhau qua trục thực. Tổng $=2$, tích $=(1+2i)(1-2i)=1^2+2^2=5$ — đúng hệ thức Viète.',
      [S.create(mir), S.write(vi, { delay: 0.8 }), S.indicate([z1, z2], { delay: 0.5 })]);
    S.step('Nên đa thức phân tích được: $x^2-2x+5=(x-1-2i)(x-1+2i)$.',
      [S.write(fa)]);
    S.step('Tổng hai bình phương cũng thế. $x^2+9$ có nghiệm $\\pm3i$ trên trục ảo: $x^2+9=(x+3i)(x-3i)$.',
      [S.fadeOut([rt, vi, fa], { dur: 0.5 }), S.create(w1, { delay: 0.5 }), S.create(w2, { delay: 0.9 }), S.write(sq, { delay: 0.7 })]);
    S.step('Chìa khóa: tích của hai số liên hợp luôn là số thực $a^2+b^2$.',
      [S.write(sq2), S.indicate(sq2, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> $\\Delta<0$ cho hai nghiệm phức liên hợp $\\dfrac{-b}{2a}\\pm\\dfrac{\\sqrt{-\\Delta}}{2a}i$; trên số phức mọi tam thức đều phân tích được.',
      [S.indicate([z1, z2, w1, w2])], { wait: 1.2 });
  }
});
