/* Hoạt hình ch08 bài 9: so sánh hai hàm bậc hai (giao điểm Ox, giá trị cực trị, giao điểm) và phép toán a ⊕ b = 2a − b² */
GeoAnim.register('ch08_so_sanh_phep_toan', {
  bbox: [-3, 6, 8, -3], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x - 6 * x + 8; };
    var g = function (x) { return -(x + 1) * (x - 3); };
    var xi1 = 2 - Math.sqrt(6) / 2, xi2 = 2 + Math.sqrt(6) / 2;   // 2x² − 8x + 5 = 0
    var F = S.graph(f, 0.6, 5, { color: K.blue, width: 3.5 });
    var Gr = S.graph(g, -1.6, 3.6, { color: K.orange, width: 3.5 });
    var tf = S.tex([3.9, 5.3], 'f(x) = x^2 - 6x + 8', { color: K.blue, anchor: 'left', size: 0.8 });
    var tg = S.tex([3.9, 4.5], 'g(x) = -x^2 + 2x + 3', { color: K.orange, anchor: 'left', size: 0.8 });
    var f1 = S.point([2, 0], { color: K.blue, r: 6, label: '2', labelDir: [-0.1, -0.55] });
    var f2 = S.point([4, 0], { color: K.blue, r: 6, label: '4', labelDir: [0.1, -0.55] });
    var g1 = S.point([-1, 0], { color: K.orange, r: 6, label: '-1', labelDir: [-0.1, -0.55] });
    var g2 = S.point([3, 0], { color: K.orange, r: 6, label: '3', labelDir: [0.4, 0.4] });
    var df = S.tex([3.9, 3.6], 'f:\\; 4 - 2 = ' + (4 - 2), { color: K.blue, anchor: 'left', size: 0.9 });
    var dg = S.tex([3.9, 2.9], 'g:\\; 3 - (-1) = ' + (3 + 1), { color: K.orange, anchor: 'left', size: 0.9 });
    var Vf = S.point([3, f(3)], { color: K.blue, r: 7, label: '\\min = ' + f(3), labelDir: [1.1, -0.4] });
    var Vg = S.point([1, g(1)], { color: K.orange, r: 7, label: '\\max = ' + g(1), labelDir: [-1.3, 0.3] });
    var X1 = S.point([xi1, f(xi1)], { color: K.yellow, r: 7 });
    var X2 = S.point([xi2, f(xi2)], { color: K.yellow, r: 7 });
    var xt = S.tex([4.3, -2.0], 'x = 2 \\pm \\dfrac{\\sqrt{6}}{2}', { color: K.yellow, anchor: 'left', size: 0.85 });
    var gr = [F, Gr, tf, tg, f1, f2, g1, g2, df, dg, Vf, Vg, X1, X2, xt];
    var op = function (a, b) { return 2 * a - b * b; };
    var def = S.tex([4.5, 4.5], 'a \\oplus b = 2a - b^2', { color: K.yellow, size: 1.4 });
    var r1 = S.tex([4.5, 2.3], '3 \\oplus 2 = 2\\cdot 3 - 2^2 = ' + op(3, 2), { color: K.green, size: 1.15 });
    var r2 = S.tex([4.5, 0.9], '2 \\oplus 3 = 2\\cdot 2 - 3^2 = ' + op(2, 3), { color: K.red, size: 1.15 });
    var ne = S.tex([4.5, -1.2], '3 \\oplus 2 \\ne 2 \\oplus 3', { color: K.yellow, size: 1.3 });

    S.step('So sánh hai hàm bậc hai. Hàm $f(x) = x^2 - 6x + 8$ cho bằng công thức: đồ thị là parabol xanh, mở lên.',
      [S.write(tf), S.create(F, { dur: 1.8, delay: 0.5 })]);
    S.step('Giao điểm với Ox: $x^2 - 6x + 8 = (x-2)(x-4) = 0$, nên $x = 2$ và $x = 4$, cách nhau $' + (4 - 2) + '$.',
      [S.create([f1, f2], { dur: 0.5 }), S.write(df, { delay: 0.6 })]);
    S.step('Hàm $g$ cho bằng đồ thị: parabol cam mở xuống, cắt Ox tại $x = -1$ và $x = 3$. Công thức tương ứng là $g(x) = -(x+1)(x-3)$.',
      [S.create(Gr, { dur: 1.8 }), S.write(tg, { delay: 1 })]);
    S.step('Hai giao điểm của $g$ cách nhau $3 - (-1) = ' + (3 + 1) + '$, xa hơn $f$; còn $f$ có giao điểm ở bên phải hơn ($4 > 3$).',
      [S.create([g1, g2], { dur: 0.5 }), S.write(dg, { delay: 0.6 })]);
    S.step('Đỉnh: $f$ có giá trị <b>nhỏ nhất</b> $f(3) = ' + f(3) + '$ (mở lên), $g$ có giá trị <b>lớn nhất</b> $g(1) = ' + g(1) + '$ (mở xuống).',
      [S.create([Vf, Vg], { dur: 0.6 }), S.indicate([Vf, Vg], { delay: 0.8 })]);
    S.step('Giải $f(x) = g(x)$: $2x^2 - 8x + 5 = 0$ cho $x \\approx ' + xi1.toFixed(2).replace('.', ',') + '$ và $x \\approx ' + xi2.toFixed(2).replace('.', ',') + '$: hai đồ thị cắt nhau tại hai điểm vàng.',
      [S.create([X1, X2], { dur: 0.6 }), S.write(xt, { delay: 0.5 })], { wait: 1 });
    S.step('Bây giờ là phép toán tự định nghĩa: $a \\oplus b = 2a - b^2$, nghĩa là “nhân đôi số thứ nhất rồi trừ bình phương số thứ hai”.',
      [S.fadeOut(gr, { dur: 0.6 }), S.write(def, { delay: 0.7 })]);
    S.step('Thay đúng chỗ: $3 \\oplus 2 = ' + op(3, 2) + '$ nhưng $2 \\oplus 3 = ' + op(2, 3) + '$. Thứ tự quan trọng: phép toán này <b>không giao hoán</b>.',
      [S.write(r1), S.write(r2, { delay: 1.4 }), S.write(ne, { delay: 2.8 }), S.indicate(ne, { delay: 4 })], { wait: 1.5 });
  }
});
