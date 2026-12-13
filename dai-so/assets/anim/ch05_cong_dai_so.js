/* Hoạt hình ch05 bài 3: cộng đại số — cộng hai phương trình vế với vế để khử y */
GeoAnim.register('ch05_cong_dai_so', {
  bbox: [-3, 8, 13, -2], axes: 'numbers',
  build: function (S, K) {
    var a1 = 3, b1 = 2, c1 = 12, a2 = 5, b2 = -2, c2 = 4;     // 3x + 2y = 12 ; 5x - 2y = 4
    var X = (c1 + c2) / (a1 + a2), Y = (c1 - a1 * X) / b1;    // 8x = 16 => x = 2, y = 3
    var f1 = function (x) { return (c1 - a1 * x) / b1; };
    var f2 = function (x) { return (a2 * x - c2) / (-b2); };
    var L1 = S.graph(f1, -1, 4.9, { color: K.blue, width: 3 });
    var L2 = S.graph(f2, 0.2, 4.4, { color: K.green, width: 3 });
    var e1 = S.tex([9.5, 7.2], '3x + 2y = 12', { color: K.blue, size: 1.1 });
    var e2 = S.tex([9.5, 6.1], '5x - 2y = 4', { color: K.green, size: 1.1 });
    var bar = S.segment([7.6, 5.4], [11.4, 5.4], { color: K.white, width: 2 });
    var e3 = S.tex([9.5, 4.6], '8x \\;=\\; 16', { color: K.yellow, size: 1.15 });
    var hint = S.tex([9.5, 3.6], '(+2y) + (-2y) = 0', { color: K.red, size: 0.95 });
    var e4 = S.tex([9.5, 2.7], 'x = ' + X, { color: K.yellow, size: 1.15 });
    var e5 = S.tex([9.5, 1.8], '3\\cdot ' + X + ' + 2y = 12 \\Rightarrow y = ' + Y, { color: K.yellow, size: 0.95 });
    var V = S.segment([X, -1.8], [X, 7.8], { color: K.yellow, width: 3 });
    var I = S.point([X, Y], { color: K.yellow, r: 7 });
    var Il = S.tex([X + 1.5, Y + 0.3], '(' + X + ';\\,' + Y + ')', { color: K.yellow, size: 1.05 });
    var chk = S.tex([9.5, 0.9], '5\\cdot ' + X + ' - 2\\cdot ' + Y + ' = ' + (a2 * X + b2 * Y) + '\\ \\checkmark', { color: K.green, size: 0.95 });

    S.step('Hệ $3x + 2y = 12$ và $5x - 2y = 4$. Hai đường thẳng cắt nhau; ta muốn tìm giao điểm bằng đại số.',
      [S.create(L1, { dur: 1.3 }), S.create(L2, { dur: 1.3, delay: 0.4 }), S.write(e1, { delay: 0.3 }), S.write(e2, { delay: 0.8 })]);
    S.step('Nhìn hệ số của $y$: $+2$ và $-2$ là hai số <b>đối nhau</b>. Nếu cộng hai vế, $y$ sẽ biến mất.',
      [S.indicate(e1), S.indicate(e2, { delay: 0.5 }), S.write(hint, { delay: 1 })]);
    S.step('<b>Cộng vế với vế:</b> $(3x + 5x) + (2y - 2y) = 12 + 4$, được $8x = 16$.',
      [S.create(bar), S.write(e3, { delay: 0.6 })]);
    S.step('Phương trình mới $8x = 16$ là đường <b>thẳng đứng</b>. Nó đi qua đúng giao điểm của hai đường thẳng cũ.',
      [S.create(V, { dur: 1.5 }), S.create(I, { delay: 1.3 })]);
    S.step('Giải $8x = 16$ được $x = ' + X + '$. Thế vào phương trình đầu: $3 \\cdot ' + X + ' + 2y = 12$, nên $y = ' + Y + '$.',
      [S.write(e4), S.write(e5, { delay: 0.9 }), S.write(Il, { delay: 1.5 })]);
    S.step('Thử lại với phương trình thứ hai: $5 \\cdot ' + X + ' - 2 \\cdot ' + Y + ' = ' + (a2 * X + b2 * Y) + '$, đúng như đề bài.',
      [S.write(chk), S.indicate(I, { delay: 0.5 })]);
    S.step('<b>Tóm tắt:</b> làm cho hệ số một ẩn bằng nhau hoặc đối nhau, cộng (hoặc trừ) vế với vế để khử ẩn đó, giải ẩn còn lại rồi thế ngược.',
      [S.indicate(e3, { dur: 1.2 }), S.indicate(Il, { delay: 0.4 })], { wait: 1.5 });
  }
});
