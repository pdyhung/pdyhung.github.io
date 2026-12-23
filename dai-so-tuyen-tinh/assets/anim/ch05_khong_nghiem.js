/* Hoạt hình ch05 bài 2: nghiệm của Ax = 0 lập thành đường thẳng qua gốc, đóng kín với cộng và nhân. */
GeoAnim.register('ch05_khong_nghiem', {
  bbox: [-6, 4.5, 10, -4.5], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0];
    var eq = S.tex([6.6, 3.4], '\\begin{bmatrix}1&2\\\\2&4\\end{bmatrix}\\begin{bmatrix}x_1\\\\x_2\\end{bmatrix} = \\begin{bmatrix}0\\\\0\\end{bmatrix}', { size: 1 });
    var one = S.tex([6.6, 1.7], 'x_1 + 2x_2 = 0', { color: K.yellow, size: 1.1 });
    var sols = [[-4, 2], [-2, 1], [0, 0], [2, -1], [4, -2]];
    var pts = sols.map(function (q) { return S.point(q, { color: K.green, r: 6 }); });
    var bad = S.point([2, 2], { color: K.red, r: 6 }), tb = S.tex([2, 2.7], '(2;\\,2):\\ 6 \\ne 0', { color: K.red, size: 0.85 });
    var line = S.line([-2, 1], [2, -1], { color: K.green, width: 2 });
    var u = S.arrow(O, [-2, 1], { color: K.blue, width: 5 }), v = S.arrow([-2, 1], [-4, 2], { color: K.orange, width: 5 });
    var lu = S.tex([-1.2, 1.3], '\\vec u', { color: K.blue }), lv = S.tex([-3.3, 2.3], '\\vec v', { color: K.orange });
    var sum = S.tex([6.6, 0.1], 'A(\\vec u + \\vec v) = A\\vec u + A\\vec v = \\vec 0', { size: 0.9 });
    var c = S.value(1);
    var w = S.arrow(O, function () { return [-2 * c.s.v, c.s.v]; }, { color: K.purple, width: 7 });
    var tc = S.tex([6.6, -1.5], function () { return 'c = ' + S.fmt(c.s.v, 1) + ':\\ c\\vec u = \\begin{bmatrix}' + S.fmt(-2 * c.s.v, 1) + '\\\\' + S.fmt(c.s.v, 1) + '\\end{bmatrix}'; }, { color: K.purple, size: 0.95 });
    var fin = S.tex([-3, -3], 'N(A) = \\operatorname{span}\\left(\\begin{bmatrix}-2\\\\1\\end{bmatrix}\\right)', { color: K.yellow, size: 1 });

    S.step('Ta tìm <b>mọi</b> vectơ $\\vec x$ mà ma trận $A$ biến thành $\\vec 0$.', [S.write(eq)]);
    S.step('Hai phương trình thực chất chỉ là một: $x_1 + 2x_2 = 0$.', [S.write(one)]);
    S.step('Vài nghiệm hiện ra. Còn điểm $(2;\\,2)$ cho $2 + 4 = 6$, không phải nghiệm.', [S.lag(pts.map(function (p) { return S.create(p); }), 0.3), S.create(bad, { delay: 2 }), S.write(tb, { delay: 2.2 })]);
    S.step('Tất cả nghiệm nằm trên một <b>đường thẳng qua gốc</b>.', [S.fadeOut([bad, tb]), S.create(line, { dur: 1.4, delay: 0.3 })]);
    S.step('Cộng hai nghiệm $\\vec u$, $\\vec v$: vẫn nằm trên đường thẳng ấy, vì $A\\vec 0 + A\\vec 0$ vẫn là $\\vec 0$.', [S.fadeOut(pts), S.create(u), S.write(lu, { delay: 0.5 }), S.create(v, { delay: 1 }), S.write(lv, { delay: 1.5 }), S.write(sum, { delay: 1.8 })]);
    S.step('Nhân một nghiệm với số $c$ bất kỳ, ngọn vectơ vẫn trượt trên đường thẳng.', [S.fadeOut([u, v, lu, lv, sum]), S.create(w, { delay: 0.3 }), S.write(tc, { delay: 0.5 }), S.set(c, { v: 2 }, { delay: 1.2, dur: 1.2 }), S.set(c, { v: -2 }, { delay: 2.8, dur: 2 })]);
    S.step('Chứa $\\vec 0$, đóng với phép cộng và phép nhân: tập nghiệm là một <b>không gian con</b>, gọi là $N(A)$.', [S.write(fin), S.indicate(line, { delay: 1 })], { wait: 1 });
  }
});
