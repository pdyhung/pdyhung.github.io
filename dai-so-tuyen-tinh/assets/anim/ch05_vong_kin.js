/* Hoạt hình ch05 bài 3: tổ hợp các cột quay về O được hay không. */
GeoAnim.register('ch05_vong_kin', {
  bbox: [-5, 5.5, 11, -3.5], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], a1 = [3, 1], x1 = S.value(1), x2 = S.value(1), bx = S.value(1), by = S.value(2);
    var p = function () { return [x1.s.v * a1[0], x1.s.v * a1[1]]; };
    var q = function () { var t = p(); return [t[0] + x2.s.v * bx.s.v, t[1] + x2.s.v * by.s.v]; };
    var off = function (pt) { return function () { var t = pt(); return [t[0] - 0.12, t[1] + 0.36]; }; };
    var w1 = S.arrow(O, p, { color: K.blue, width: 5 });
    var w2 = S.arrow(off(p), off(q), { color: K.orange, width: 5 });
    var end = S.point(q, { color: K.yellow, r: 7 });
    var c1 = S.tex([8, 4.3], '\\vec a_1 = \\begin{bmatrix}3\\\\1\\end{bmatrix}', { color: K.blue });
    var c2 = S.tex([8, 2.6], function () { return '\\vec a_2 = \\begin{bmatrix}' + S.fmt(bx.s.v, 1) + '\\\\' + S.fmt(by.s.v, 1) + '\\end{bmatrix}'; }, { color: K.orange });
    var eq = S.tex([8, 0.8], function () { var t = q(); return S.fmt(x1.s.v, 1) + '\\,\\vec a_1 + ' + '(' + S.fmt(x2.s.v, 1) + ')\\,\\vec a_2 = \\begin{bmatrix}' + S.fmt(t[0], 1) + '\\\\' + S.fmt(t[1], 1) + '\\end{bmatrix}'; }, { color: K.yellow, size: 0.95 });
    var indep = S.tex([8, -1.2], 'N(A) = \\{\\vec 0\\}', { color: K.green, size: 1.1 });
    var dep = S.tex([8, -1.2], 'A\\begin{bmatrix}1\\\\2\\end{bmatrix} = \\vec 0', { color: K.red, size: 1.1 });
    var fin = S.tex([4, -2.8], 'N(A) = \\{\\vec 0\\} \\iff \\text{các cột độc lập}', { color: K.yellow, size: 1 });

    S.step('$A\\vec x$ là một hành trình: đi $x_1$ lần cột xanh, rồi $x_2$ lần cột cam. $A\\vec x = \\vec 0$ nghĩa là <b>quay về gốc</b>.', [S.create(w1), S.write(c1), S.create(w2, { delay: 0.8 }), S.write(c2, { delay: 0.8 }), S.create(end, { delay: 1.4 }), S.write(eq, { delay: 1.4 })]);
    S.step('Hai cột không cùng phương. Đổi $x_1$, $x_2$ thế nào thì cũng khó mà về đúng gốc...', [S.set(x1, { v: -1 }, { dur: 1.2 }), S.set(x2, { v: 1.5 }, { delay: 1.2, dur: 1.2 }), S.set(x1, { v: 0.5 }, { delay: 2.6, dur: 1.2 })]);
    S.step('Chỉ có cách đứng yên: $x_1 = x_2 = 0$. Không gian nghiệm chỉ gồm vectơ không.', [S.set([x1, x2], { v: 0 }, { dur: 1.6 }), S.write(indep, { delay: 1.4 })]);
    S.step('Bây giờ xoay cột cam cho nó <b>cùng phương</b> với cột xanh: $\\vec a_2 = (-1{,}5;\\,-0{,}5)$.', [S.fadeOut(indep), S.set([x1, x2], { v: 1 }, { dur: 0.8 }), S.set(bx, { v: -1.5 }, { delay: 0.9, dur: 1.6 }), S.set(by, { v: -0.5 }, { delay: 0.9, dur: 1.6 })]);
    S.step('Với $x_1 = 1$, $x_2 = 2$: đi ra rồi đi ngược về đúng gốc. Có nghiệm khác không!', [S.set(x2, { v: 2 }, { dur: 1.4 }), S.write(dep, { delay: 1.4 }), S.indicate(end, { delay: 1.8 })]);
    S.step('Mọi bội của nghiệm ấy cũng đưa ta về gốc: cả một đường thẳng nghiệm.', [S.set(x1, { v: 2 }, { dur: 1.4 }), S.set(x2, { v: 4 }, { dur: 1.4 }), S.set(x1, { v: -0.8 }, { delay: 1.8, dur: 1.6 }), S.set(x2, { v: -1.6 }, { delay: 1.8, dur: 1.6 })]);
    S.step('Kết luận: cột độc lập tuyến tính khi và chỉ khi phương trình $A\\vec x = \\vec 0$ chỉ có nghiệm $\\vec 0$.', [S.write(fin), S.indicate(fin, { delay: 1.2 })], { wait: 1 });
  }
});
