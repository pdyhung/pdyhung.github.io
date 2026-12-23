/* Hoạt hình ch06 bài 7: hình chiếu vuông góc lên đường thẳng. */
GeoAnim.register('ch06_chieu', {
  bbox: [-3, 6, 11, -3], axes: true, grid: false,
  build: function (S, K) {
    var v = [2, 1], h = S.value(0), x0 = [3, 4];
    var mx = S.value(3), my = S.value(4);
    function X() { return [mx.s.v, my.s.v]; }
    function c() { return (mx.s.v * v[0] + my.s.v * v[1]) / 5; }
    function P() { return [c() * v[0], c() * v[1]]; }
    var L = S.segment([-3, -1.5], [5.4, 2.7], { color: K.grey, width: 2.5 });
    var lL = S.tex([5.7, 2.55], 'L', { color: K.grey });
    var V = S.arrow([0, 0], v, { color: K.blue, width: 6 }), lv = S.tex([2.1, 0.55], '\\vec v', { color: K.blue });
    var Xa = S.arrow([0, 0], X, { color: K.purple, width: 5 }), lx = S.tex(function () { return 2 * my.s.v - mx.s.v < 0 ? [mx.s.v + 0.4, my.s.v - 0.35] : [mx.s.v - 0.35, my.s.v + 0.3]; }, '\\vec x', { color: K.purple });
    var Pa = S.arrow([0, 0], P, { color: K.green, width: 7 });
    var lp = S.tex(function () { var p = P(); return 2 * my.s.v - mx.s.v < 0 ? [p[0] - 0.7, p[1] + 0.8] : [p[0] + 0.6, p[1] - 0.55]; }, '\\operatorname{proj}_L\\vec x', { color: K.green, size: 0.85 });
    var res = S.segment(X, P, { color: K.red, width: 3, dash: 6 });
    var ang = S.angle(X, P, [0, 0], { right: true, color: K.red, r: 0.35 });
    var e1 = S.tex([7.8, 4.8], '\\operatorname{proj}_L\\vec x = c\\,\\vec v', { color: K.green });
    var e2 = S.tex([7.8, 3.6], '(\\vec x - c\\vec v)\\cdot\\vec v = 0', { color: K.red });
    var e3 = S.tex([7.8, 2.2], 'c = \\dfrac{\\vec x\\cdot\\vec v}{\\vec v\\cdot\\vec v}', { color: K.yellow });
    var e4 = S.tex([7.8, 0.6], function () { return 'c = \\dfrac{' + S.fmt(c() * 5, 1) + '}{5} = ' + S.fmt(c(), 2); }, { color: K.white });
    var e5 = S.tex([7.8, -1.2], 'A = \\dfrac{1}{5}\\begin{bmatrix} 4 & 2 \\\\ 2 & 1 \\end{bmatrix}', { color: K.teal });
    S.step('Đường thẳng $L$ qua gốc, chỉ phương $\\vec v = (2;\\ 1)$, và một vectơ $\\vec x = (3;\\ 4)$ nằm ngoài $L$.', [S.create(L), S.write(lL), S.create(V, { delay: 0.5 }), S.write(lv, { delay: 0.8 }), S.create(Xa, { delay: 1.3 }), S.write(lx, { delay: 1.6 })]);
    S.step('Chiếu đèn <b>vuông góc</b> với $L$: bóng của $\\vec x$ trên $L$ là hình chiếu.', [S.create(res), S.create(Pa, { delay: 1 }), S.create(ang, { delay: 1.6 }), S.write(lp, { delay: 1.6 })]);
    S.step('Hình chiếu nằm trên $L$ nên là một bội $c\\,\\vec v$. Phần dư màu đỏ phải vuông góc với $\\vec v$.', [S.write(e1), S.write(e2, { delay: 1.2 })]);
    S.step('Giải ra: $c = \\dfrac{\\vec x\\cdot\\vec v}{\\vec v\\cdot\\vec v}$. Ở đây $c = 10 : 5 = 2$, hình chiếu là $(4;\\ 2)$.', [S.write(e3), S.write(e4, { delay: 1.2 })]);
    S.step('Di chuyển $\\vec x$: bóng trượt theo, góc vuông không bao giờ mất.', [S.set(mx, { v: -1 }, { dur: 2 }), S.set(my, { v: 3 }, { dur: 2 }), S.set(mx, { v: 4 }, { delay: 2.3, dur: 2.2 }), S.set(my, { v: 1 }, { delay: 2.3, dur: 2.2 })], { wait: 0.5 });
    S.step('Phép chiếu tuyến tính, nên viết được thành ma trận $A = \\hat u\\,\\hat u^T$.', [S.set(mx, { v: 3 }, { dur: 1 }), S.set(my, { v: 4 }, { dur: 1 }), S.write(e5, { delay: 0.8 }), S.indicate(e5, { delay: 1.8 })], { wait: 1 });
  }
});
