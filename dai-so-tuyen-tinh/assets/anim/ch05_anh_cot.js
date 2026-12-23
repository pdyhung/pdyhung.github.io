/* Hoạt hình ch05 bài 4: mọi Ax nằm trong span của các cột. */
GeoAnim.register('ch05_anh_cot', {
  bbox: [-7, 5.6, 11, -5.6], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], a1 = [2, 1], bx = S.value(1), by = S.value(0.5), mo = S.value(0);
    var dots = [];
    for (var i = -2; i <= 2; i++) for (var j = -2; j <= 2; j++) (function (i, j) {
      dots.push(S.point(function () { var t = mo.s.v; return [(1 - t) * i + t * (i * a1[0] + j * bx.s.v), (1 - t) * j + t * (i * a1[1] + j * by.s.v)]; }, { color: K.purple, r: 5 }));
    })(i, j);
    var v1 = S.arrow(O, a1, { color: K.blue, width: 5 });
    var v2 = S.arrow(O, function () { return [bx.s.v, by.s.v]; }, { color: K.orange, width: 8 });
    var mat = S.tex([8, 0.8], function () { return 'A = \\begin{bmatrix}{\\color{#6aa8ff}2}&{\\color{#ff9b4a}' + S.fmt(bx.s.v, 1) + '}\\\\{\\color{#6aa8ff}1}&{\\color{#ff9b4a}' + S.fmt(by.s.v, 1) + '}\\end{bmatrix}'; });
    var eq = S.tex([8, -0.8], 'A\\vec x = x_1\\vec a_1 + x_2\\vec a_2', { size: 1 });
    var line = S.line(O, a1, { color: K.green, width: 3 });
    var cl = S.tex([8, -2.2], 'C(A) = \\operatorname{span}(\\vec a_1)', { color: K.green, size: 1 });
    var yes = S.point([4, 2], { color: K.yellow, r: 8 }), ly = S.tex([4.5, 1.2], '\\vec b', { color: K.yellow });
    var no = S.point([1, 3], { color: K.red, r: 8 }), ln = S.tex([0.3, 3], '\\vec c', { color: K.red });
    var tb = S.tex([7.4, -3.7], '\\vec b = 2\\vec a_1 \\in C(A),\\quad \\vec c \\notin C(A)', { size: 0.9 });
    var fin = S.tex([8, -3.6], 'C(A) = \\mathbb{R}^2', { color: K.yellow, size: 1.2 });

    S.step('Mỗi chấm tím là một vectơ đầu vào $\\vec x$. Ma trận $A$ có hai cột cùng phương.', [S.lag(dots.map(function (d) { return S.create(d, { dur: 0.3 }); }), 0.04), S.create([v1, v2], { delay: 1 }), S.write(mat, { delay: 1 })]);
    S.step('Đưa từng chấm tới vị trí $A\\vec x$. Tất cả dồn lên <b>một đường thẳng</b>.', [S.write(eq), S.set(mo, { v: 1 }, { delay: 0.6, dur: 2.4 })]);
    S.step('Đường thẳng đó là span của các cột: gọi là <b>không gian cột</b> $C(A)$.', [S.create(line, { dur: 1.2 }), S.write(cl, { delay: 0.8 })]);
    S.step('$A\\vec x = \\vec b$ giải được khi $\\vec b$ nằm trên đường này. Điểm $\\vec c$ thì không chấm nào tới được.', [S.create(yes), S.write(ly), S.create(no, { delay: 0.8 }), S.write(ln, { delay: 1 }), S.write(tb, { delay: 1.4 })]);
    S.step('Đổi cột cam cho nó <b>lệch phương</b>: các chấm tỏa ra khắp mặt phẳng.', [S.fadeOut([line, cl, tb]), S.set(bx, { v: -0.5 }, { delay: 0.4, dur: 2 }), S.set(by, { v: 1.5 }, { delay: 0.4, dur: 2 })]);
    S.step('Hai cột độc lập trong $\\mathbb{R}^2$ sinh ra cả mặt phẳng, nên giờ $\\vec c$ cũng thuộc $C(A)$.', [S.write(fin), S.indicate(no, { delay: 0.8 })], { wait: 1 });
  }
});
