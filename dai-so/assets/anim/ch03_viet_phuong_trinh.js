/* Hoạt hình ch03 bài 3: viết phương trình đường thẳng qua A(1;4), B(3;10) ở ba dạng */
GeoAnim.register('ch03_viet_phuong_trinh', {
  bbox: [-5, 13, 13, -2], axes: 'numbers',
  build: function (S, K) {
    var A = [1, 4], B = [3, 10];
    var m = (B[1] - A[1]) / (B[0] - A[0]), b0 = A[1] - m * A[0];
    var line = S.line([0, b0], [4, 4 * m + b0], { color: K.blue, width: 3 });
    var pA = S.point(A, { color: K.yellow, r: 6, label: 'A(1;4)', labelDir: [0.4, -0.9] });
    var pB = S.point(B, { color: K.yellow, r: 6, label: 'B(3;10)', labelDir: [-2.4, 0.2] });
    var C = [B[0], A[1]];
    var dx = S.segment(A, C, { color: K.orange, width: 3 });
    var dy = S.segment(C, B, { color: K.pink, width: 3 });
    var tx = S.tex([2, 3.1], '\\Delta x = ' + (B[0] - A[0]), { color: K.orange, size: 0.85 });
    var ty = S.tex([4.1, 7], '\\Delta y = ' + (B[1] - A[1]), { color: K.pink, size: 0.85, anchor: 'left' });
    var e1 = S.tex([9, 11.5], 'a = \\dfrac{10 - 4}{3 - 1} = ' + m, { color: K.pink, size: 1 });
    var e2 = S.tex([9, 9.7], 'y - 4 = ' + m + '(x - 1)', { color: K.green, size: 1 });
    var e3 = S.tex([9, 8.2], 'y = ' + m + 'x + ' + b0, { color: K.blue, size: 1.1 });
    var pb = S.point([0, b0], { color: K.purple, r: 6, label: 'b = ' + b0, labelDir: [-1.9, 0.3] });
    var e4 = S.tex([9, 6.4], '3 \\cdot 3 + 1 = ' + (m * B[0] + b0) + ' \\ \\checkmark', { color: K.green, size: 0.95 });
    var e5 = S.tex([9, 4.6], '3x - y = -1', { color: K.yellow, size: 1.1 });
    var e6 = S.tex([9, 3.2], '-\\dfrac{A}{B} = -\\dfrac{3}{-1} = ' + m, { color: K.yellow, size: 0.9 });

    S.step('Cho hai điểm $A(1;4)$ và $B(3;10)$. Ta muốn viết phương trình đường thẳng đi qua cả hai.', [S.fadeIn([pA, pB], { dur: 0.8 })]);
    S.step('Từ $A$ sang $B$: <b>chạy</b> $\\Delta x = 2$, <b>lên</b> $\\Delta y = 6$. Hệ số góc $a = \\dfrac{6}{2} = 3$.',
      [S.create(dx), S.create(dy, { delay: 0.8 }), S.write(tx, { delay: 0.4 }), S.write(ty, { delay: 1.2 }), S.write(e1, { delay: 1.8 })]);
    S.step('Đường thẳng qua $A$ có hệ số góc $3$: <b>dạng điểm – hệ số góc</b> $y - y_1 = a(x - x_1)$ cho $y - 4 = 3(x - 1)$.',
      [S.create(line, { dur: 1.6 }), S.write(e2, { delay: 1 })]);
    S.step('Khai triển: $y - 4 = 3x - 3$, tức $y = 3x + 1$. Đó là <b>dạng hệ số góc</b>, tung độ gốc $b = 1$ chính là điểm tím.',
      [S.fadeOut([dx, dy, tx, ty], { dur: 0.5 }), S.write(e3, { delay: 0.4 }), S.fadeIn(pb, { delay: 1.2 })]);
    S.step('Kiểm tra bằng điểm $B$: $3 \\cdot 3 + 1 = 10$. Đúng! Dùng $A$ hay $B$ đều ra cùng một đường thẳng.',
      [S.write(e4), S.indicate(pB, { delay: 0.6 })]);
    S.step('Chuyển vế được <b>dạng tổng quát</b> $3x - y = -1$. Hệ số góc đọc từ dạng này là $-\\dfrac{A}{B} = 3$.',
      [S.write(e5), S.write(e6, { delay: 1.2 })]);
    S.step('<b>Một đường thẳng, ba dạng:</b> $y - 4 = 3(x - 1)$, $y = 3x + 1$, $3x - y = -1$. Dạng nào cũng cho cùng hệ số góc $3$.',
      [S.indicate([e2, e3, e5], { dur: 1.2 }), S.indicate(line, { delay: 0.3 })], { wait: 1.5 });
  }
});
