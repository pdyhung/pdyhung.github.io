/* Hoạt hình ch10 bài 3: nghiệm ngắn nhất của x + 2y = 5 nằm trong không gian dòng. */
GeoAnim.register('ch10_nghiem_ngan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-5, -2];
    function P(a) { return [O[0] + a[0], O[1] + a[1]]; }
    var y0 = S.value(0.2);                                   // tung độ của nghiệm đang chạy
    function x() { return [5 - 2 * y0.s.v, y0.s.v]; }
    var axX = S.segment(P([-2.8, 0]), P([6.4, 0]), { color: K.grey, width: 1 }), axY = S.segment(P([0, -2.6]), P([0, 6]), { color: K.grey, width: 1 });
    var o = S.tex(P([-0.35, -0.4]), 'O', { color: K.muted, size: 0.9 });
    var sol = S.segment(P([-2.6, 3.8]), P([6.4, -0.7]), { color: K.orange, width: 4 });
    var lsol = S.tex(P([5.2, 0.8]), 'x + 2y = 5', { color: K.orange, size: 1 });
    var X = S.point(function () { return P(x()); }, { color: K.purple, r: 7 });
    var ax = S.arrow(O, function () { return P(x()); }, { color: K.purple, width: 4 });
    var len = S.tex([4.3, 3.6], function () { var a = x(); return '\\|\\vec x\\| = ' + S.fmt(Math.hypot(a[0], a[1]), 2); }, { color: K.purple, size: 1.15 });
    var row = S.segment(P([-1.3, -2.6]), P([3, 6]), { color: K.blue, width: 3 });
    var lrow = S.tex(P([2.9, 4.7]), 'C(A^T)', { color: K.blue });
    var nul = S.segment(P([-2.8, 1.4]), P([4.8, -2.4]), { color: K.green, width: 2, dash: 7 });
    var lnul = S.tex(P([-2.1, 1.7]), 'N(A)', { color: K.green });
    var r0 = S.arrow(O, P([1, 2]), { color: K.blue, width: 6 });
    var lr = S.tex(P([0.35, 1.75]), '\\vec r_0', { color: K.blue });
    var R0 = S.point(P([1, 2]), { color: K.yellow, r: 7 });
    var rt = S.angle(P([0, 0]), P([1, 2]), P([3, 1]), { r: 0.4, right: true, color: K.yellow });
    var nv = S.arrow(P([1, 2]), function () { return P(x()); }, { color: K.green, width: 5 });
    var f1 = S.tex([4.3, 2.3], 'A = \\begin{bmatrix} 1 & 2 \\end{bmatrix},\\ \\vec b = 5', { size: 0.95 });
    var f2 = S.tex([4.3, 0.8], '\\vec r_0 = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix},\\quad \\|\\vec r_0\\| = \\sqrt5 \\approx 2{,}24', { color: K.yellow, size: 0.95 });
    var f3 = S.tex([4.3, -0.9], '\\vec x = \\vec r_0 + \\vec n,\\quad \\vec n \\in N(A)', { size: 1 });
    var f4 = S.tex([4.3, -2.4], '\\|\\vec x\\|^2 = \\|\\vec r_0\\|^2 + \\|\\vec n\\|^2', { color: K.teal, size: 1.05 });

    S.step('Phương trình $x + 2y = 5$ có vô số nghiệm, xếp thành một đường thẳng.', [S.create([axX, axY]), S.write(o, { delay: 0.5 }), S.create(sol, { delay: 0.6 }), S.write(lsol, { delay: 1.2 }), S.write(f1, { delay: 1.4 })]);
    S.step('Mỗi nghiệm là một vectơ $\\vec x$. Trượt nghiệm dọc đường thẳng, độ dài của nó thay đổi. Chỗ nào ngắn nhất?', [S.create(ax), S.fadeIn(X), S.write(len, { delay: 0.5 }), S.set(y0, { v: 3 }, { delay: 1.2, dur: 2.2 }), S.set(y0, { v: 0.8 }, { delay: 3.6, dur: 1.6 })]);
    S.step('Không gian dòng là đường thẳng qua $(1; 2)$. Còn $N(A)$ vuông góc với nó và song song với đường nghiệm.', [S.create(row), S.write(lrow, { delay: 0.6 }), S.create(nul, { delay: 1 }), S.write(lnul, { delay: 1.6 })]);
    S.step('Điểm gần gốc nhất là chỗ đường vuông góc từ $O$ chạm đường nghiệm: nó nằm trong không gian dòng.', [S.set(y0, { v: 2 }, { dur: 1.6 }), S.create(r0, { delay: 1.5 }), S.fadeIn(R0, { delay: 1.6 }), S.write(lr, { delay: 1.8 }), S.create(rt, { delay: 2.1 }), S.write(f2, { delay: 2.3 })]);
    S.step('Mọi nghiệm khác bằng $\\vec r_0$ cộng một vectơ $\\vec n$ chạy dọc đường nghiệm.', [S.set(y0, { v: 0.4 }, { dur: 1.4 }), S.create(nv, { delay: 1.4 }), S.write(f3, { delay: 1.8 })]);
    S.step('Vì $\\vec r_0 \\perp \\vec n$, theo Pythagore nghiệm nào có $\\vec n \\neq \\vec 0$ cũng dài hơn $\\vec r_0$.', [S.write(f4), S.set(y0, { v: 3.4 }, { delay: 1, dur: 2 }), S.set(y0, { v: 3 }, { delay: 3.2, dur: 1.4 }), S.indicate(r0, { delay: 4.6 })], { wait: 1 });
  }
});
