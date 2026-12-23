/* Hoạt hình ch03 bài 4: mặt phẳng = tập các điểm X sao cho n·(X − P₀) = 0. */
GeoAnim.register('ch03_phap_tuyen', {
  bbox: [-5.5, 5, 10.5, -4], axes: false, grid: false,
  build: function (S, K) {
    var O2 = [0, 0];
    function pr(p) { return [p[1] - 0.55 * p[0], p[2] - 0.4 * p[0]]; }   // phép chiếu xiên: x hướng về phía người xem
    var P0 = [0, 0, 0], u = S.value(2), v = S.value(1.5);
    var X = function () { return pr([u.s.v, v.s.v, 0]); };
    var plane = S.polygon([pr([-3, -3, 0]), pr([3, -3, 0]), pr([3, 3, 0]), pr([-3, 3, 0])], { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 2 });
    var p0 = S.point(pr(P0), { color: K.white, label: 'P_0', labelDir: [-0.55, 0.3] });
    var n = S.arrow(pr(P0), pr([0, 0, 3.4]), { color: K.purple, width: 5 }), ln = S.tex([0.45, 3.2], '\\vec n', { color: K.purple });
    var px = S.point(X, { color: K.yellow, label: 'X' });
    var w = S.arrow(pr(P0), X, { color: K.green, width: 4 });
    var ra = S.tex([7.2, 3.9], '\\vec n\\cdot(\\vec x - \\vec p_0) = 0', { color: K.yellow, size: 1.05 });
    var f2 = S.tex([7.2, 2.4], '\\vec n = \\begin{bmatrix}A\\\\B\\\\C\\end{bmatrix},\\ P_0(x_0; y_0; z_0)', { size: 0.85 });
    var f3 = S.tex([4, -2.7], 'A(x-x_0) + B(y-y_0) + C(z-z_0) = 0', { size: 0.95 });
    var f4 = S.tex([4, -3.5], 'Ax + By + Cz = D', { color: K.yellow, size: 1.15 });

    S.step('Một mặt phẳng trong $\\mathbb{R}^3$, và một điểm $P_0$ nằm trên nó.', [S.fadeIn(plane), S.create(p0, { delay: 0.8 })]);
    S.step('Dựng vectơ $\\vec n$ <b>vuông góc</b> với mặt phẳng: <b>vectơ pháp tuyến</b>.', [S.create(n), S.write(ln, { delay: 0.6 })]);
    S.step('Lấy một điểm $X$ bất kỳ trên mặt phẳng và nối $P_0X$.', [S.create(px), S.create(w, { delay: 0.5 })]);
    S.step('Cho $X$ chạy khắp mặt phẳng: $\\overrightarrow{P_0X}$ luôn vuông góc với $\\vec n$.', [S.set(u, { v: -2 }, { dur: 1.4 }), S.set(v, { v: 2 }, { dur: 1.4 }), S.set(u, { v: 1.5 }, { delay: 1.5, dur: 1.4 }), S.set(v, { v: -2.2 }, { delay: 1.5, dur: 1.4 })]);
    S.step('Vuông góc nghĩa là tích vô hướng bằng $0$.', [S.write(ra), S.indicate([n, w], { delay: 1 })]);
    S.step('Viết $\\vec n$ và $P_0$ theo thành phần rồi khai triển.', [S.write(f2), S.write(f3, { delay: 0.8 })]);
    S.step('Gom hằng số sang một vế: ba hệ số của $x, y, z$ chính là $\\vec n$.', [S.write(f4), S.indicate(n, { delay: 0.8 })], { wait: 1 });
  }
});
