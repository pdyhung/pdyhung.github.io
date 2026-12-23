/* Hoạt hình ch10 bài 6: Ax chạy trên C(A), phần dư ngắn nhất khi vuông góc. */
GeoAnim.register('ch10_binh_phuong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-6.5, -2], a = [2, 1], b = [3, 4];
    function P(c) { return [O[0] + c[0], O[1] + c[1]]; }
    var x = S.value(0.6);
    function ax() { return [x.s.v * a[0], x.s.v * a[1]]; }
    function e(t) { return Math.pow(b[0] - t * a[0], 2) + Math.pow(b[1] - t * a[1], 2); }
    var ln = S.segment(P([-1.4, -0.7]), P([6.4, 3.2]), { color: K.blue, width: 2 }), lC = S.tex(P([6, 2.45]), 'C(A)', { color: K.blue });
    var ab = S.arrow(O, P(b), { color: K.purple, width: 5 }), lb = S.tex(P([2.6, 4.3]), '\\vec b', { color: K.purple });
    var av = S.arrow(O, function () { return P(ax()); }, { color: K.green, width: 7 });
    var lv = S.tex(function () { var c = ax(); return P([c[0] + 0.2, c[1] - 0.6]); }, 'A\\vec x', { color: K.green, size: 0.95 });
    var res = S.segment(function () { return P(ax()); }, P(b), { color: K.red, width: 4 });
    var rt = S.angle(P(b), P([4, 2]), P([6, 3]), { r: 0.45, right: true, color: K.yellow });
    var f1 = S.tex([4.2, 3.9], 'A = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix},\\ \\vec b = \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}', { size: 0.95 });
    var f2 = S.tex([4.2, 2.2], function () { return 'x = ' + S.fmt(x.s.v, 2) + ',\\quad \\|\\vec b - A x\\|^2 = ' + S.fmt(e(x.s.v), 2); }, { color: K.red, size: 0.95 });
    // Đồ thị sai số: trục ngang X = 2 + x, trục đứng Y = -4 + e/8
    var gx = S.segment([2, -4], [6.6, -4], { color: K.grey, width: 1.5 }), gy = S.segment([2, -4], [2, 0.9], { color: K.grey, width: 1.5 });
    var lgx = S.tex([6.85, -4], 'x', { color: K.muted, size: 0.9 }), lgy = S.tex([2.3, 0.95], 'e(x)', { color: K.muted, size: 0.85, anchor: 'left' });
    var gr = S.graph(function (X) { return -4 + e(X - 2) / 8; }, 2.02, 6, { color: K.red, width: 3 });
    var mk = S.point(function () { return [2 + x.s.v, -4 + e(x.s.v) / 8]; }, { color: K.yellow, r: 7 });
    var f3 = S.tex([-4.2, -3.5], 'A^T(\\vec b - A\\hat x) = 0', { color: K.yellow, size: 1.05 });
    var f4 = S.tex([-4.2, -4.5], '10 - 5\\hat x = 0 \\;\\Rightarrow\\; \\hat x = 2', { color: K.green, size: 1 });

    S.step('Cột của $A$ sinh ra đường thẳng $C(A)$. Vectơ $\\vec b$ không nằm trên đó nên $Ax = b$ vô nghiệm.', [S.create(ln), S.write(lC, { delay: 0.4 }), S.create(ab, { delay: 0.8 }), S.write(lb, { delay: 1.2 }), S.write(f1, { delay: 1.2 })]);
    S.step('Thử một giá trị $x$: được điểm $Ax$ trên $C(A)$. Đoạn đỏ là phần dư $\\vec b - Ax$.', [S.create(av), S.write(lv, { delay: 0.5 }), S.create(res, { delay: 0.8 }), S.write(f2, { delay: 1.2 })]);
    S.step('Vẽ bình phương độ dài phần dư theo $x$: ta được một parabol.', [S.create([gx, gy]), S.write([lgx, lgy], { delay: 0.4 }), S.create(gr, { delay: 0.8, dur: 1.4 }), S.fadeIn(mk, { delay: 2 })]);
    S.step('Cho $x$ chạy: điểm trên parabol đi xuống rồi đi lên.', [S.set(x, { v: 3.6 }, { dur: 2.6 }), S.set(x, { v: 1 }, { delay: 3, dur: 1.8 })]);
    S.step('Đáy parabol ứng với lúc phần dư <b>vuông góc</b> với $C(A)$, tức $A\\hat x$ là hình chiếu của $\\vec b$.', [S.set(x, { v: 2 }, { dur: 1.6 }), S.create(rt, { delay: 1.7 })], { wait: 0.6 });
    S.step('Vuông góc với các cột nghĩa là $A^T(\\vec b - A\\hat x) = 0$: phương trình chuẩn $A^TA\\hat x = A^T\\vec b$.', [S.write(f3), S.write(f4, { delay: 1.2 }), S.indicate(mk, { delay: 2.2 })], { wait: 1 });
  }
});
