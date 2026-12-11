/* Hoạt hình ch02 bài 6: (3x+1)/((x−1)(x+2)) = (4/3)/(x−1) + (5/3)/(x+2) */
GeoAnim.register('ch02_phan_thuc_don_gian', {
  bbox: [-1.5, 4.2, 8.2, -1.6], axes: false,
  build: function (S, K) {
    var r1 = 1, r2 = -2, al = 3, be = 1;
    var A = (al * r1 + be) / (r1 - r2), B = (al * r2 + be) / (r2 - r1);
    if (Math.abs(A - 4 / 3) > 1e-9 || Math.abs(B - 5 / 3) > 1e-9) throw new Error('A, B sai');
    var f = function (x) { return (al * x + be) / ((x - r1) * (x - r2)); }, fa = function (x) { return A / (x - r1); }, fb = function (x) { return B / (x - r2); };
    var tx = S.value(2), X = function () { return tx.s.v; };
    var ax = S.arrow([-0.5, 0], [7.8, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -1.0], [0, 3.9], { color: K.muted, width: 1.5 });
    var va = S.line([1, -1.6], [1, 4.2], { color: K.muted, width: 1.5, dash: 8 });
    var gf = S.graph(f, 1.5, 7.5, { color: K.blue, width: 3.5 });
    var tf = S.tex([3.4, 3.7], 'f(x) = \\dfrac{3x+1}{(x-1)(x+2)}', { color: K.blue, size: 0.85, anchor: 'left' });
    var q = S.tex([-1.3, -1.25], '\\int \\dfrac{3x+1}{(x-1)(x+2)}\\,dx = \\;?', { color: K.blue, size: 0.9, anchor: 'left' });
    var ide = S.tex([-1.3, -1.25], '\\dfrac{3x+1}{(x-1)(x+2)} = \\dfrac{A}{x-1} + \\dfrac{B}{x+2}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var ab = S.tex([-1.3, -1.25], 'A = \\dfrac{3\\cdot 1+1}{1+2} = \\dfrac43,\\qquad B = \\dfrac{3\\cdot(-2)+1}{-2-1} = \\dfrac53', { color: K.yellow, size: 0.9, anchor: 'left' });
    var ga = S.graph(fa, 1.5, 7.5, { color: K.orange, width: 2.5 }), gb = S.graph(fb, 1.5, 7.5, { color: K.green, width: 2.5 });
    var ta = S.tex([2.0, 2.6], '\\dfrac{4/3}{x-1}', { color: K.orange, size: 0.8, anchor: 'left' }), tb = S.tex([5.0, -0.55], '\\dfrac{5/3}{x+2}', { color: K.green, size: 0.8, anchor: 'left' });
    var s1 = S.segment(function () { return [X(), 0]; }, function () { return [X(), fa(X())]; }, { color: K.orange, width: 5 });
    var s2 = S.segment(function () { return [X(), fa(X())]; }, function () { return [X(), f(X())]; }, { color: K.green, width: 5 });
    var dot = S.point(function () { return [X(), f(X())]; }, { color: K.blue, r: 6 });
    var rd = S.tex([-1.3, -0.7], function () { return 'x = ' + S.fmt(X(), 1) + ':\\quad f(x) = ' + S.fmt(f(X()), 3) + ' = ' + S.fmt(fa(X()), 3) + ' + ' + S.fmt(fb(X()), 3); }, { color: K.white, size: 0.8, anchor: 'left' });
    var fin = S.tex([-1.3, -1.25], '\\int f\\,dx = \\dfrac43\\ln|x-1| + \\dfrac53\\ln|x+2| + C', { color: K.yellow, size: 0.95, anchor: 'left' });
    S.step('Cần tính $\\int \\dfrac{3x+1}{(x-1)(x+2)}\\,dx$. Mẫu là một tích nên chưa có quy tắc trực tiếp.',
      [S.create([ax, ay], { dur: 0.8 }), S.create(va, { delay: 0.3 }), S.create(gf, { delay: 0.5, dur: 1.4 }), S.fadeIn(tf, { delay: 1.2 }), S.write(q, { delay: 1.2 })]);
    S.step('Ý tưởng: <b>tách</b> phân thức thành tổng hai phân thức có mẫu đơn giản, mỗi mẫu một nhân tử.',
      [S.fadeOut(q, { dur: 0.3 }), S.write(ide, { delay: 0.3 })]);
    S.step('Tìm $A$ bằng cách "che" nhân tử $x-1$ rồi thế $x = 1$; tìm $B$ bằng cách che $x+2$ rồi thế $x = -2$.',
      [S.fadeOut(ide, { dur: 0.3 }), S.write(ab, { delay: 0.3 })]);
    S.step('Hai phân thức thành phần: đường cam $\\dfrac{4/3}{x-1}$ và đường xanh lá $\\dfrac{5/3}{x+2}$.',
      [S.fadeOut(ab, { dur: 0.3 }), S.create([ga, gb], { delay: 0.3, dur: 1.2 }), S.fadeIn([ta, tb], { delay: 1 })]);
    S.step('Tại mỗi $x$, <b>chiều cao</b> hai đoạn cam và xanh lá xếp chồng đúng bằng giá trị $f(x)$: tổng hai phân thức trùng với đồ thị ban đầu.',
      [S.fadeIn([s1, s2, dot, rd], { delay: 0.3 }), S.set(tx, { v: 6 }, { dur: 2.5, delay: 0.8 }), S.set(tx, { v: 3 }, { dur: 2, delay: 3.5 })]);
    S.step('Mỗi phần có dạng $\\dfrac{c}{x-r}$ nên nguyên hàm là $c\\ln|x-r|$.',
      [S.write(fin, { delay: 0.3 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
