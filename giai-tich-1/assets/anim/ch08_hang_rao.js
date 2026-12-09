/* Hoạt hình ch08 bài 4: hàng rào sát sông, 60 m lưới, A(x) = x(60 − 2x), cực đại tại x = 15 */
GeoAnim.register('ch08_hang_rao', {
  bbox: [-8, 7.75, 8, -2.75],
  build: function (S, K) {
    var A = function (x) { return x * (60 - 2 * x); };
    var X = S.value(5);
    var L = function () { return 60 - 2 * X.s.v; };
    var u = 4;   // 1 đơn vị hình = 4 m
    var river = S.polygon([[-8, 0], [8, 0], [8, -2.75], [-8, -2.75]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.3 });
    var bank = S.segment([-8, 0], [8, 0], { color: K.blue, width: 3 });
    var rl = S.tex([-6.8, -0.6], '\\text{sông}', { color: K.blue, size: 0.9 });
    var rect = S.polygon(function () { return [[-L() / 2 / u, 0], [-L() / 2 / u, X.s.v / u], [L() / 2 / u, X.s.v / u], [L() / 2 / u, 0]]; }, { color: K.green, width: 3.5, fill: K.green, fillOpacity: 0.3 });
    var xl = S.tex(function () { return [-L() / 2 / u - 0.8, X.s.v / 2 / u]; }, function () { return 'x = ' + S.fmt(X.s.v, 0); }, { color: K.orange, size: 0.8, visible: function () { return X.s.v > 1.2; } });
    var ll = S.tex(function () { return [0, X.s.v / u + 0.5]; }, function () { return '60 - 2x = ' + S.fmt(L(), 0); }, { color: K.purple, size: 0.8 });
    var af = S.tex([0, -1.1], function () { var x = X.s.v; return 'A = x(60 - 2x) = ' + S.fmt(x, 0) + ' \\cdot ' + S.fmt(60 - 2 * x, 0) + ' = ' + S.fmt(A(x), 0) + '\\ \\text{m}^2'; }, { color: K.yellow, size: 0.95 });
    var d1 = S.tex([-7.5, 6.3], 'A(x) = 60x - 2x^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var d2 = S.tex([-7.5, 5.3], 'A\'(x) = 60 - 4x = 0 \\Rightarrow x = 15', { color: K.yellow, size: 0.9, anchor: 'left' });
    var d3 = S.tex([-7.5, 4.3], 'A\'\'(x) = -4 < 0 \\Rightarrow \\text{cực đại}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var d4 = S.tex([0, -2.1], '\\text{cạnh dài } 30 = 2 \\times 15,\\quad A_{\\max} = ' + A(15) + '\\ \\text{m}^2', { color: K.green, size: 0.9 });

    S.step('Ta có $60\\ \\text{m}$ lưới để rào một mảnh đất hình chữ nhật sát bờ sông. Cạnh giáp sông không cần rào, nên chỉ rào ba cạnh.',
      [S.fadeIn(river), S.create(bank, { dur: 1 }), S.fadeIn(rl, { delay: 0.6 })]);
    S.step('Gọi $x$ là độ dài hai cạnh vuông góc với bờ. Còn lại cho cạnh song song với bờ là $60 - 2x$. Thử $x = 5$.',
      [S.create(rect, { dur: 1.2 }), S.fadeIn([xl, ll], { delay: 0.8 }), S.fadeIn(af, { delay: 1.2 })]);
    S.step('Diện tích là $A(x) = x(60 - 2x)$. Với $x = 5$ thì $A = 250\\ \\text{m}^2$. Tăng $x$ dần: mảnh đất cao lên nhưng hẹp lại.',
      [S.set(X, { v: 25, dur: 6, ease: 'linear', delay: 0.5 })]);
    S.step('Diện tích tăng rồi giảm: $A(10) = 400$, $A(15) = 450$, $A(20) = 400$, $A(25) = 250$. Ta đoán cực đại ở quanh $x = 15$.',
      [S.set(X, { v: 15, dur: 2.5, ease: 'inOut' })]);
    S.step('Chứng minh bằng đạo hàm: $A(x) = 60x - 2x^2$, $A\'(x) = 60 - 4x = 0$ cho $x = 15$.',
      [S.write(d1), S.write(d2, { delay: 1 })]);
    S.step('Vì $A\'\'(x) = -4 < 0$ nên $A$ đạt cực đại tại $x = 15$, và đây là giá trị lớn nhất trên $(0;\\,30)$.',
      [S.write(d3)]);
    S.step('Kết luận: rào cạnh vuông góc $15\\ \\text{m}$, cạnh song song $30\\ \\text{m}$ (dài gấp đôi rộng), diện tích lớn nhất $' + A(15) + '\\ \\text{m}^2$.',
      [S.write(d4), S.indicate(rect, { color: K.yellow, delay: 0.8 })], { wait: 1.5 });
  }
});
