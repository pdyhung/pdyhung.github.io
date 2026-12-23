/* Hoạt hình ch09 bài 3: bốn không gian con của A = [[1,2],[3,6]], miền vào bên trái, miền ra bên phải. */
GeoAnim.register('ch09_bon_kg', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = [-4, -0.3], Rt = [4, -0.3], kl = 2, kr = 0.8;
    function pl(x, y) { return [L[0] + kl * x, L[1] + kl * y]; }
    function pr(x, y) { return [Rt[0] + kr * x, Rt[1] + kr * y]; }
    function axes(O) { return [S.segment([O[0] - 3.4, O[1]], [O[0] + 3.4, O[1]], { color: K.grey, width: 1 }), S.segment([O[0], O[1] - 3.4], [O[0], O[1] + 3.4], { color: K.grey, width: 1 })]; }
    function line(O, d, color) { var n = Math.hypot(d[0], d[1]), x = d[0] / n * 3.4, y = d[1] / n * 3.4; return S.segment([O[0] - x, O[1] - y], [O[0] + x, O[1] + y], { color: color, width: 4 }); }
    var ax = axes(L).concat(axes(Rt));
    var h1 = S.tex([-4, 4.4], '\\text{miền vào } \\mathbb{R}^2', { size: 1.1 }), h2 = S.tex([4, 4.4], '\\text{miền ra } \\mathbb{R}^2', { size: 1.1 });
    var row = line(L, [1, 2], K.blue), nul = line(L, [-2, 1], K.orange), col = line(Rt, [1, 3], K.green), left = line(Rt, [-3, 1], K.pink);
    var trow = S.tex([-2.7, 3.15], 'C(A^T)', { color: K.blue }), tnul = S.tex([-6.7, 1.9], 'N(A)', { color: K.orange });
    var tcol = S.tex([6, 2.8], 'C(A)', { color: K.green }), tleft = S.tex([1.4, 1.4], 'N(A^T)', { color: K.pink });
    var mat = S.tex([0, 3.2], 'A=\\begin{bmatrix}1&2\\\\3&6\\end{bmatrix}', { size: 1.1 });
    var t = S.value(0);
    function x() { return [0.2 - 2 * t.s.v, 0.4 + t.s.v]; }
    var xr = S.arrow(L, pl(0.2, 0.4), { color: K.blue, width: 6 });
    var xn = S.arrow(pl(0.2, 0.4), function () { var p = x(); return pl(p[0], p[1]); }, { color: K.orange, width: 4 });
    var vx = S.arrow(L, function () { var p = x(); return pl(p[0], p[1]); }, { color: K.yellow, width: 4 });
    var tx = S.tex(function () { var p = x(), q = pl(p[0], p[1]); return [q[0], q[1] + 0.45]; }, '\\vec x', { color: K.yellow });
    var ax1 = S.arrow(Rt, pr(1, 3), { color: K.yellow, width: 5 }), tax = S.tex([pr(1, 3)[0] + 0.7, pr(1, 3)[1]], 'A\\vec x', { color: K.yellow });
    var sum = S.tex([0, -4.4], '\\dim C(A^T) + \\dim N(A) = 1 + 1 = 2 = n', { color: K.white });
    S.step('Ma trận $A$ đưa vectơ $\\vec x$ ở miền vào thành $A\\vec x$ ở miền ra. Dòng thứ hai gấp $3$ lần dòng thứ nhất, nên hạng bằng $1$.',
      [S.create(ax), S.write(h1), S.write(h2), S.write(mat, { delay: 0.6 })]);
    S.step('<b>Không gian dòng</b> $C(A^T)$: mọi bội của dòng $(1;\\ 2)$. Đó là một đường thẳng ở miền vào.', [S.create(row), S.write(trow, { delay: 0.8 })]);
    S.step('<b>Không gian nghiệm</b> $N(A)$: các $\\vec x$ có $x_1 + 2x_2 = 0$. Nó vuông góc với không gian dòng.', [S.create(nul), S.write(tnul, { delay: 0.8 })]);
    S.step('Ở miền ra: <b>không gian cột</b> $C(A)$ là đường thẳng theo $(1;\\ 3)$.', [S.create(col), S.write(tcol, { delay: 0.8 })]);
    S.step('<b>Không gian nghiệm trái</b> $N(A^T)$: các $\\vec y$ có $y_1 + 3y_2 = 0$. Nó vuông góc với $C(A)$.', [S.create(left), S.write(tleft, { delay: 0.8 })]);
    S.step('Tách $\\vec x$ thành một phần trong không gian dòng (xanh dương) cộng một phần trong $N(A)$ (cam).',
      [S.set(t, { v: 0.6 }, { dur: 0.1 }), S.create(xr, { delay: 0.2 }), S.create(xn, { delay: 1 }), S.create(vx, { delay: 1.8 }), S.fadeIn(tx, { delay: 2.4 }), S.create(ax1, { delay: 2.8 }), S.write(tax, { delay: 3.4 })]);
    S.step('Đổi phần trong $N(A)$: $\\vec x$ chạy đi, nhưng $A\\vec x$ <b>đứng yên</b>, vì phần cam bị biến thành $\\vec 0$.',
      [S.set(t, { v: -0.6 }, { dur: 2.5 }), S.set(t, { v: 0.4 }, { delay: 2.8, dur: 2 }), S.indicate(ax1, { delay: 1.5 })], { wait: 0.6 });
    S.step('Ở mỗi miền, hai số chiều cộng lại đúng bằng số chiều của miền đó.', [S.write(sum), S.indicate(sum, { delay: 1.4 })], { wait: 1 });
  }
});
