/* Hoạt hình ch13 bài 9: sơ đồ Horner, định lý Bézout và ứng viên nghiệm hữu tỉ của 2x³−3x²−3x+2 */
GeoAnim.register('ch13_horner', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var coef = [2, -3, -3, 2], a = 2, n = coef.length;
    var P = function (x) { return ((coef[0] * x + coef[1]) * x + coef[2]) * x + coef[3]; };
    var res = [coef[0]], prod = [null];
    for (var i = 1; i < n; i++) { prod.push(a * res[i - 1]); res.push(coef[i] + prod[i]); }
    var xs = coef.map(function (c, i) { return -2.4 + 2.4 * i; });
    var yC = 3.6, yP = 2.5, yR = 1.4;
    var title = S.tex([0, 4.6], 'P(x) = 2x^3 - 3x^2 - 3x + 2', { color: K.white, size: 1.2 });
    var nest = S.tex([0, 4.6], 'P(x) = ((2x - 3)x - 3)x + 2', { color: K.teal, size: 1.2 });
    var vline = S.segment([-3.8, 4], [-3.8, 0.9], { color: K.muted, width: 2 });
    var hline = S.segment([-4.6, yR + 0.55], [5, yR + 0.55], { color: K.muted, width: 2 });
    var abox = S.tex([-5.6, yC], 'a = ' + a, { color: K.orange, size: 1.2 });
    var cT = coef.map(function (c, i) { return S.tex([xs[i], yC], String(c), { color: K.blue, size: 1.25 }); });
    var pT = [null], rT = [], arr = [null];
    for (var j = 0; j < n; j++) {
      rT.push(S.tex([xs[j], yR], String(res[j]), { color: j === n - 1 ? K.yellow : K.green, size: 1.25 }));
      if (j > 0) {
        pT.push(S.tex([xs[j], yP], String(prod[j]), { color: K.orange, size: 1.1 }));
        arr.push(S.arrow([xs[j - 1] + 0.3, yR + 0.4], [xs[j] - 0.35, yP - 0.3], { color: K.orange, width: 2 }));
      }
    }
    var bez = S.tex([0.8, 0], 'P(2) = ' + P(2) + '\\ \\Rightarrow\\ (x-2)\\mid P(x)', { color: K.yellow, size: 1.2 });
    var qq = S.tex([0.8, -0.9], 'P(x) = (x-2)(2x^2 + x - 1)', { color: K.green, size: 1.15 });
    // rational root candidates
    var cand = [-2, -1, -0.5, 0.5, 1, 2];
    var cl = ['-2', '-1', '-\\tfrac12', '\\tfrac12', '1', '2'];
    var NX = 2.4, NY = -2.9;
    var line = S.arrow([-6.2, NY], [6.2, NY], { color: K.grey, width: 1.5 });
    var cd = cand.map(function (c, i) { return S.point([NX * c, NY], { color: K.muted, r: 7, label: cl[i], labelDir: [0, -0.75] }); });
    var ct = S.tex([0, -1.4], '\\dfrac{p}{q}:\\ p\\mid 2,\\ q\\mid 2\\ \\Rightarrow\\ \\pm1,\\ \\pm2,\\ \\pm\\tfrac12', { color: K.orange, size: 1.05 });
    var roots = cand.filter(function (c) { return Math.abs(P(c)) < 1e-9; });
    var fin = S.tex([0, -4.4], 'P(x) = (x-2)(2x-1)(x+1)', { color: K.yellow, size: 1.3 });

    S.step('Muốn tính $P(2)$ của $P(x)=2x^3-3x^2-3x+2$ cho gọn, viết lại $P(x)=((2x-3)x-3)x+2$: chỉ còn <b>nhân rồi cộng</b>.',
      [S.write(title), S.fadeOut(title, { delay: 1.8, dur: 0.4 }), S.write(nest, { delay: 2 })], { wait: 0.6 });
    S.step('Đó là <b>sơ đồ Horner</b>. Viết hàng hệ số $2,-3,-3,2$ và $a=2$.',
      [S.lag(cT.map(function (c) { return S.fadeIn(c, { shift: [0, 0.3] }); }), 0.25), S.create(abox, { delay: 0.8 }), S.create(vline, { delay: 0.8 }), S.create(hline, { delay: 1 })]);
    S.step('Hạ hệ số đầu: $' + res[0] + '$.',
      [S.fadeIn(rT[0], { shift: [0, 0.8] })]);
    for (var k = 1; k < n; k++) {
      (function (k) {
        var what = k < n - 1 ? 'hệ số của thương' : '<b>số dư</b>';
        S.step('Nhân $' + res[k - 1] + '\\cdot' + a + ' = ' + prod[k] + '$, cộng $' + coef[k] + '$ được $' + res[k] + '$ — ' + what + '.',
          [S.create(arr[k]), S.fadeIn(pT[k], { delay: 0.6, shift: [0, 0.3] }), S.fadeIn(rT[k], { delay: 1.3, shift: [0, 0.3] })]);
      })(k);
    }
    S.step('Số dư bằng $0$: theo <b>định lý Bézout</b>, $P(2)=0$ nên $x-2$ là nhân tử, thương $2x^2+x-1$.',
      [S.indicate(rT[3], { color: K.yellow }), S.write(bez, { delay: 0.5 }), S.write(qq, { delay: 1.8 })]);
    S.step('Còn nghiệm hữu tỉ khác? Nếu $\\dfrac pq$ là nghiệm thì $p$ là ước của $2$ và $q$ là ước của $2$: chỉ có sáu ứng viên.',
      [S.fadeOut([title, nest].concat(cT, rT, pT.slice(1), arr.slice(1), [abox, vline, hline, bez, qq]), { dur: 0.6 }), S.create(line, { delay: 0.7 }), S.lag(cd.map(function (c) { return S.create(c); }), 0.3, 1), S.write(ct, { delay: 0.8 })], { wait: 0.8 });
    S.step('Thử từng ứng viên bằng Horner: số nào cho $P=0$ sẽ sáng xanh — đó là <b>nghiệm</b>. Ở đây $2,\\ \\tfrac12,\\ -1$.',
      [S.lag(cand.map(function (c, i) {
        return S.set(cd[i], { color: Math.abs(P(c)) < 1e-9 ? K.green : K.red, dur: 0.4 });
      }), 0.7, 0.2)]);
    S.step('Ba nghiệm hữu tỉ cho phân tích $P(x)=(x-2)(2x-1)(x+1)$. <b>Tóm lại:</b> liệt kê $\\pm\\dfrac pq$, thử bằng Horner, tìm được nghiệm thì chia để hạ bậc.',
      [S.write(fin), S.indicate(cd.filter(function (c, i) { return Math.abs(P(cand[i])) < 1e-9; }), { delay: 0.6 })], { wait: 1.2 });
  }
});
