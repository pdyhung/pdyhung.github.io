/* Hoạt hình ch10 bài 1: tìm mọi vectơ vuông góc với một đường thẳng, rồi nối với N(A). */
GeoAnim.register('ch10_phan_bu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-4, -0.6], v = [2, 1];
    function P(a) { return [O[0] + a[0], O[1] + a[1]]; }
    var th = S.value(55), k = S.value(1), u = [-1, 2];
    function x() { var t = th.s.v * Math.PI / 180, L = Math.sqrt(5); return [L * Math.cos(t) * k.s.v, L * Math.sin(t) * k.s.v]; }
    var lnV = S.segment(P([-3.4, -1.7]), P([4.4, 2.2]), { color: K.blue, width: 2 });
    var lV = S.tex(P([2.6, 0.7]), 'V', { color: K.blue, size: 1.1 });
    var av = S.arrow(P([0, 0]), P(v), { color: K.blue, width: 5 });
    var lv = S.tex(P([1.5, 0.2]), '\\vec v', { color: K.blue });
    var ax = S.arrow(P([0, 0]), function () { return P(x()); }, { color: K.purple, width: 5 });
    var lx = S.tex(function () { var a = x(), n = Math.hypot(a[0], a[1]) || 1; return P([a[0] - 0.45 * a[1] / n, a[1] + 0.45 * a[0] / n]); }, '\\vec x', { color: K.purple });
    var dt = S.tex([3.8, 3.6], function () { var a = x(); return '\\vec x\\cdot\\vec v = ' + S.fmt(2 * a[0] + a[1], 2); }, { color: K.yellow, size: 1.15 });
    var rt = S.angle(P(v), P([0, 0]), P(u), { r: 0.45, right: true, color: K.yellow });
    var lnW = S.segment(P([1.6, -3.2]), P([-2.4, 4.8]), { color: K.green, width: 3 });
    var lW = S.tex(P([-2.1, 3.1]), 'V^{\\perp}', { color: K.green, size: 1.1 });
    var f1 = S.tex([3.8, 2.3], 'V^{\\perp} = \\{\\vec x : \\vec x\\cdot\\vec v = 0\\}', { color: K.green, size: 0.95 });
    var f2 = S.tex([3.8, 0.9], 'A = \\begin{bmatrix} 2 & 1 \\end{bmatrix},\\quad A\\vec x = 2x_1 + x_2', { size: 0.95 });
    var f3 = S.tex([3.8, -0.5], 'A\\vec x = \\vec 0 \\iff \\vec x \\perp \\text{mọi dòng của } A', { size: 0.9 });
    var f4 = S.tex([3.8, -2.2], 'N(A) = C(A^T)^{\\perp}', { color: K.yellow, size: 1.35 });
    var f5 = S.tex([3.8, -3.8], 'N(A^T) = C(A)^{\\perp}', { color: K.teal, size: 1.1 });

    S.step('Cho đường thẳng $V$ sinh bởi vectơ $\\vec v = (2; 1)$.', [S.create(lnV), S.write(lV, { delay: 0.5 }), S.create(av, { delay: 0.8 }), S.write(lv, { delay: 1.2 })]);
    S.step('Lấy một vectơ $\\vec x$ và xem tích vô hướng $\\vec x\\cdot\\vec v$. Khi $\\vec x$ quay, con số này đổi theo.', [S.create(ax), S.write(lx, { delay: 0.5 }), S.write(dt, { delay: 0.8 }), S.set(th, { v: 20 }, { delay: 1.8, dur: 1.4 }), S.set(th, { v: 80 }, { delay: 3.4, dur: 1.4 })]);
    S.step('Đúng lúc $\\vec x \\perp \\vec v$, tích vô hướng bằng $0$.', [S.set(th, { v: 116.565 }, { dur: 1.6 }), S.create(rt, { delay: 1.7 })], { wait: 0.6 });
    S.step('Kéo dài hay đảo chiều $\\vec x$, nó vẫn vuông góc. Tất cả các vectơ ấy lấp đầy đường thẳng $V^{\\perp}$.', [S.create(lnW), S.write(lW, { delay: 0.6 }), S.set(k, { v: 1.6 }, { delay: 0.8, dur: 1 }), S.set(k, { v: -0.9 }, { delay: 2, dur: 1.4 }), S.set(k, { v: 1 }, { delay: 3.6, dur: 1 }), S.write(f1, { delay: 1 })]);
    S.step('Đặt $\\vec v$ làm dòng của ma trận $A$: điều kiện vuông góc chính là $A\\vec x = 0$.', [S.write(f2), S.indicate(av, { delay: 0.8 })]);
    S.step('Ma trận nhiều dòng cũng vậy: $A\\vec x = \\vec 0$ nghĩa là $\\vec x$ vuông góc với <b>mọi</b> dòng.', [S.write(f3)]);
    S.step('Vậy không gian nghiệm là phần bù trực giao của không gian dòng. Đổi $A$ thành $A^T$, ta được thêm một hệ thức.', [S.write(f4), S.write(f5, { delay: 1.2 }), S.indicate(f4, { delay: 2.4 })], { wait: 1 });
  }
});
