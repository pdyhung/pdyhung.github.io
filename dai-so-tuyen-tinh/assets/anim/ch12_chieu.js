/* Hoạt hình ch12 bài 2: chiếu x = (1; 3; 2,5) lên mặt phẳng nằm ngang V có cơ sở trực chuẩn (0,6; 0,8; 0), (−0,8; 0,6; 0). */
GeoAnim.register('ch12_chieu', {
  bbox: [-5.2, 5.2, 10.4, -4.2], axes: false, grid: false,
  build: function (S, K) {
    function pr(x, y, z) { return [1.35 * (y - 0.5 * x), 1.35 * (z - 0.38 * x)]; }
    function P(v) { return pr(v[0], v[1], v[2]); }
    function add(a, b, k) { return [a[0] + k * b[0], a[1] + b[1] * k, a[2] + b[2] * k]; }
    var u1 = [0.6, 0.8, 0], u2 = [-0.8, 0.6, 0], x = [1, 3, 2.5];
    var c1 = x[0] * u1[0] + x[1] * u1[1], c2 = x[0] * u2[0] + x[1] * u2[1];
    var a = add([0, 0, 0], u1, c1), p = add(a, u2, c2);
    var O = pr(0, 0, 0);
    var plane = S.polygon([pr(-2, -1.6, 0), pr(3.4, -1.6, 0), pr(3.4, 4, 0), pr(-2, 4, 0)], { color: K.teal, width: 1.5, fillOpacity: 0.16, fill: K.teal });
    var tv = S.tex(pr(3, 3.6, 0), 'V', { color: K.teal, size: 1.3 });
    var e1 = S.arrow(O, P(u1), { color: K.blue, width: 5 }), e2 = S.arrow(O, P(u2), { color: K.orange, width: 5 });
    var t1 = S.tex([P(u1)[0] - 0.1, P(u1)[1] - 0.5], '\\hat u_1', { color: K.blue });
    var t2 = S.tex([P(u2)[0] + 0.1, P(u2)[1] + 0.45], '\\hat u_2', { color: K.orange });
    var vx = S.arrow(O, P(x), { color: K.purple, width: 5 }), tx = S.tex([P(x)[0], P(x)[1] + 0.45], '\\vec x', { color: K.purple, size: 1.2 });
    var s1 = S.arrow(O, P(a), { color: K.blue, width: 7 }), s2 = S.arrow(P(a), P(p), { color: K.orange, width: 6 });
    var vp = S.arrow(O, P(p), { color: K.green, width: 5 });
    var tp = S.tex([P(p)[0] + 0.55, P(p)[1] - 0.25], '\\vec p', { color: K.green, size: 1.2 });
    var res = S.arrow(P(p), P(x), { color: K.red, width: 4 });
    var tr = S.tex([P(p)[0] + 0.8, (P(p)[1] + P(x)[1]) / 2], '\\vec x-\\vec p', { color: K.red });
    var n = Math.hypot(p[0], p[1]), h = 0.45, q = add(p, [p[0] / n, p[1] / n, 0], -h);
    var sq = S.polyline([P(q), P(add(q, [0, 0, 1], h)), P(add(p, [0, 0, 1], h))], { color: K.white, width: 2 });
    var f1 = S.tex([7.2, 3.9], 'c_1=\\vec x\\cdot\\hat u_1=' + S.fmt(c1, 2), { color: K.blue });
    var f2 = S.tex([7.2, 2.8], 'c_2=\\vec x\\cdot\\hat u_2=' + S.fmt(c2, 2), { color: K.orange });
    var f3 = S.tex([7.2, 1.3], '\\vec p=c_1\\hat u_1+c_2\\hat u_2', { color: K.green });
    var f4 = S.tex([7.2, -0.2], '\\vec p=QQ^T\\vec x', { color: K.yellow, size: 1.35 });
    var f5 = S.tex([7.2, -1.4], 'Q=\\begin{bmatrix}\\hat u_1 & \\hat u_2\\end{bmatrix}', { color: K.text });

    S.step('Mặt phẳng $V$ có một cơ sở trực chuẩn $\\hat u_1, \\hat u_2$. Vectơ $\\vec x$ nằm <b>ngoài</b> $V$.',
      [S.create(plane), S.write(tv, { delay: 0.6 }), S.create([e1, e2], { delay: 1 }), S.write([t1, t2], { delay: 1.4 }), S.create(vx, { delay: 1.8 }), S.write(tx, { delay: 2.2 })]);
    S.step('Đo “phần $\\vec x$ đi theo $\\hat u_1$”: tích vô hướng $c_1 = \\vec x\\cdot\\hat u_1$.',
      [S.create(s1, { dur: 1.2 }), S.write(f1, { delay: 0.6 })]);
    S.step('Làm y hệt với $\\hat u_2$, rồi nối đuôi. Hai hướng vuông góc nên chúng không “tính trùng” nhau.',
      [S.create(s2, { dur: 1.2 }), S.write(f2, { delay: 0.6 })]);
    S.step('Tổng hai thành phần là <b>hình chiếu</b> $\\vec p$ của $\\vec x$ lên $V$.',
      [S.create(vp), S.write(tp, { delay: 0.6 }), S.write(f3, { delay: 0.9 })]);
    S.step('Kiểm tra: phần dư $\\vec x - \\vec p$ (đỏ) vuông góc với cả mặt phẳng.',
      [S.create(res), S.write(tr, { delay: 0.6 }), S.create(sq, { delay: 1 })]);
    S.step('Đặt $\\hat u_1, \\hat u_2$ làm cột của ma trận $Q$. Cả quá trình gói vào <b>một</b> phép nhân: $\\vec p = QQ^T\\vec x$.',
      [S.write(f4), S.write(f5, { delay: 1 }), S.indicate(f4, { delay: 2 })], { wait: 1 });
  }
});
