/* Hoạt hình ch10 bài 4: tổng Riemann của f(x) = x² trên [0; 3] tiến tới F(3) − F(0) = 9 */
GeoAnim.register('ch10_dinh_ly', {
  bbox: [-4, 10.5, 12.5, -1.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x; };
    var F = function (x) { return x * x * x / 3; };
    var left = function (n) { var h = 3 / n, s = 0, i; for (i = 0; i < n; i++) s += f(i * h) * h; return s; };
    var bars = function (n) { var h = 3 / n, p = [], i; for (i = 0; i < n; i++) { p.push([i * h, 0], [i * h, f(i * h)], [(i + 1) * h, f(i * h)], [(i + 1) * h, 0]); } return p; };
    var gr = S.graph(f, 0, 3.15, { color: K.blue, width: 3 });
    var lf = S.tex([3.4, 9.0], 'f(x) = x^2', { color: K.blue, size: 0.9, anchor: 'left' });
    var reg = S.polygon((function () { var p = [], i, x; for (i = 0; i <= 30; i++) { x = 3 * i / 30; p.push([x, f(x)]); } p.push([3, 0], [0, 0]); return p; })(), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 });
    var q = S.tex([5.2, 7.2], '\\int_0^3 x^2\\,dx = \\;?', { color: K.green, size: 1, anchor: 'left' });
    var b3 = S.polygon(bars(3), { color: K.orange, width: 1.5, fill: K.orange, fillOpacity: 0.35 });
    var b6 = S.polygon(bars(6), { color: K.orange, width: 1.5, fill: K.orange, fillOpacity: 0.35 });
    var b24 = S.polygon(bars(24), { color: K.orange, width: 1, fill: K.orange, fillOpacity: 0.35 });
    var s3 = S.tex([5.2, 5.5], 'S_3 = ' + S.fmt(left(3), 3), { color: K.orange, size: 0.95, anchor: 'left' });
    var s6 = S.tex([5.2, 4.4], 'S_6 = ' + S.fmt(left(6), 3), { color: K.orange, size: 0.95, anchor: 'left' });
    var s24 = S.tex([5.2, 3.3], 'S_{24} = ' + S.fmt(left(24), 3), { color: K.orange, size: 0.95, anchor: 'left' });
    var guess = S.tex([5.2, 2.0], '\\text{dường như } S_n \\to 9', { color: K.yellow, size: 0.95, anchor: 'left' });
    var ft = S.tex([5.2, 7.2], "F(x) = \\dfrac{x^3}{3}\\ \\Rightarrow\\ F'(x) = x^2", { color: K.purple, size: 0.95, anchor: 'left' });
    var calc = S.tex([5.2, 5.4], 'F(3) - F(0) = 9 - 0 = ' + S.fmt(F(3) - F(0), 0), { color: K.yellow, size: 1.05, anchor: 'left' });
    var thm = S.tex([5.2, 3.6], '\\int_a^b f(x)\\,dx = F(b) - F(a)', { color: K.yellow, size: 1.05, anchor: 'left' });
    S.step('Muốn biết diện tích dưới parabol $y = x^2$ trên $[0;3]$, tức $\\int_0^3 x^2\\,dx$, ta bắt đầu bằng cách xấp xỉ.',
      [S.create(gr, { dur: 1.2 }), S.fadeIn(lf, { delay: 0.8 }), S.fadeIn(reg, { delay: 1 }), S.write(q, { delay: 1.4 })]);
    S.step('Chia $[0;3]$ thành $3$ hình chữ nhật (lấy chiều cao ở đầu mút trái): tổng diện tích $S_3 = ' + S.fmt(left(3), 3) + '$, còn thiếu nhiều.',
      [S.fadeIn(b3, { dur: 0.8 }), S.write(s3, { delay: 0.6 })]);
    S.step('Chia $6$ phần: $S_6 = ' + S.fmt(left(6), 3) + '$. Gần $9$ hơn một chút.',
      [S.fadeOut(b3, { dur: 0.4 }), S.fadeIn(b6, { delay: 0.3 }), S.write(s6, { delay: 0.8 })]);
    S.step('Chia $24$ phần: $S_{24} = ' + S.fmt(left(24), 3) + '$. Các tổng dần tiến tới $9$, nhưng tính bằng cách này rất vất vả.',
      [S.fadeOut(b6, { dur: 0.4 }), S.fadeIn(b24, { delay: 0.3 }), S.write(s24, { delay: 0.8 }), S.write(guess, { delay: 1.8 })]);
    S.step('Cách nhanh hơn: tìm hàm $F$ có đạo hàm bằng $f$. Vì $(x^3/3)\' = x^2$ nên $F(x) = \\dfrac{x^3}{3}$.',
      [S.fadeOut([q, s3, s6, s24, guess], { dur: 0.4 }), S.write(ft, { delay: 0.5 })]);
    S.step('Chỉ cần trừ hai giá trị: $F(3) - F(0) = 9 - 0 = 9$. Đúng bằng giá trị mà các tổng Riemann tiến tới.',
      [S.write(calc, { delay: 0.3 }), S.indicate(reg, { delay: 1 })]);
    S.step('<b>Định lý cơ bản của giải tích (phần 2):</b> nếu $F$ là một nguyên hàm của $f$ trên $[a;b]$ thì $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
      [S.write(thm, { delay: 0.2 }), S.indicate(thm, { delay: 1.5 })], { wait: 1.5 });
  }
});
