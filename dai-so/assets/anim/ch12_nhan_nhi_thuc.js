/* Hoạt hình ch12 bài 3: nhân hai nhị thức bằng mô hình diện tích và ba hằng đẳng thức đầu */
GeoAnim.register('ch12_nhan_nhi_thuc', {
  bbox: [-2, 7.5, 14, -3.5],
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    var X = 3, u = 0.8, a = 3, b = 2;
    var s = a + b, pr = a * b;
    var p1 = R(0, 0, X, X, K.blue), p2 = R(X, 0, X + a * u, X, K.green), p3 = R(0, X, X, X + b * u, K.green), p4 = R(X, X, X + a * u, X + b * u, K.yellow);
    var outline = S.polygon([[0, 0], [X + a * u, 0], [X + a * u, X + b * u], [0, X + b * u]], { color: K.white, width: 3 });
    var t1 = S.tex([X / 2, X / 2], 'x^2', { color: K.white, size: 1.1 });
    var t2 = S.tex([X + a * u / 2, X / 2], a + 'x', { color: K.white, size: 1 });
    var t3 = S.tex([X / 2, X + b * u / 2], b + 'x', { color: K.white, size: 1 });
    var t4 = S.tex([X + a * u / 2, X + b * u / 2], String(pr), { color: K.white, size: 1 });
    var lb1 = S.tex([X / 2, -0.55], 'x', { color: K.blue }), lb2 = S.tex([X + a * u / 2, -0.55], String(a), { color: K.green });
    var ll1 = S.tex([-0.6, X / 2], 'x', { color: K.blue }), ll2 = S.tex([-0.6, X + b * u / 2], String(b), { color: K.green });
    var f1 = S.tex([10, 5.6], '(x + ' + a + ')(x + ' + b + ')', { size: 1.1 });
    var f2 = S.tex([10, 4.3], '= x^2 + ' + a + 'x + ' + b + 'x + ' + pr, { size: 1.1 });
    var f3 = S.tex([10, 3], '= x^2 + ' + s + 'x + ' + pr, { size: 1.2, color: K.yellow });
    // bình phương của một tổng
    var A = 3, B = 1.5;
    var q1 = R(0, 0, A, A, K.blue, 0.5), q2 = R(A, 0, A + B, A, K.green, 0.5), q3 = R(0, A, A, A + B, K.green, 0.5), q4 = R(A, A, A + B, A + B, K.yellow, 0.5);
    var m1 = S.tex([A / 2, A / 2], 'a^2', { size: 1.2 }), m2 = S.tex([A + B / 2, A / 2], 'ab'), m3 = S.tex([A / 2, A + B / 2], 'ab'), m4 = S.tex([A + B / 2, A + B / 2], 'b^2', { size: 0.9 });
    var n1 = S.tex([A / 2, -0.55], 'a', { color: K.blue }), n2 = S.tex([A + B / 2, -0.55], 'b', { color: K.green });
    var o1 = S.tex([-0.6, A / 2], 'a', { color: K.blue }), o2 = S.tex([-0.6, A + B / 2], 'b', { color: K.green });
    var g1 = S.tex([10, 5], '(a + b)^2 = a^2 + 2ab + b^2', { size: 1.15, color: K.yellow });
    var g1b = S.tex([10, 3.7], '\\text{Hai hình } ab \\text{ bằng nhau}', { size: 0.9 });
    var h1 = S.tex([10, 5], 'A^2 - B^2', { size: 1.3, color: K.yellow });
    var L1 = S.tex([-1.1, A / 2 + 0.2], 'A - B', { color: K.blue, size: 0.9 }), L2 = S.tex([3, -0.6], 'A + B', { color: K.green, size: 0.9 });
    var AB = (A + B), Bq = B;
    var h2 = S.tex([10, 3.7], 'A^2 - B^2 = (A - B)(A + B)', { size: 1.15, color: K.yellow });
    var h3 = S.tex([10, 2.3], S.fmt(AB * AB, 2) + ' - ' + S.fmt(Bq * Bq, 2) + ' = ' + (AB - Bq) + ' \\cdot ' + (AB + Bq), { size: 0.95 });
    var e1 = S.tex([10, 6.2], '(A + B)^2 = A^2 + 2AB + B^2', { size: 0.95, color: K.blue });
    var e2 = S.tex([10, 5.0], '(A - B)^2 = A^2 - 2AB + B^2', { size: 0.95, color: K.green });
    var e3 = S.tex([10, 3.8], 'A^2 - B^2 = (A - B)(A + B)', { size: 0.95, color: K.yellow });
    S.step('Nhân $(x + ' + a + ')(x + ' + b + ')$: coi nó là diện tích hình chữ nhật dài $x + ' + a + '$, rộng $x + ' + b + '$.',
      [S.create(outline, { dur: 1.4 }), S.write(lb1, { delay: 0.8 }), S.write(lb2, { delay: 0.9 }), S.write(ll1, { delay: 1 }), S.write(ll2, { delay: 1.1 })]);
    S.step('Chia thành <b>bốn ô</b>: mỗi hạng tử của nhị thức này nhân với từng hạng tử của nhị thức kia.',
      [S.lag([S.fadeIn(p1), S.fadeIn(p2), S.fadeIn(p3), S.fadeIn(p4)], 0.3), S.lag([S.write(t1), S.write(t2), S.write(t3), S.write(t4)], 0.3, 1)]);
    S.step('Cộng bốn ô rồi gộp hai hạng tử $x$: $' + a + 'x + ' + b + 'x = ' + s + 'x$. Hệ số giữa là tổng $' + a + ' + ' + b + '$, hằng số là tích $' + a + ' \\cdot ' + b + '$.',
      [S.write(f1), S.write(f2, { delay: 0.9 }), S.write(f3, { delay: 1.8 })]);
    S.step('Bây giờ nhân hai nhị thức giống hệt nhau: hình vuông cạnh $a + b$ chia thành bốn phần.',
      [S.fadeOut([outline, p1, p2, p3, p4, t1, t2, t3, t4, lb1, lb2, ll1, ll2, f1, f2, f3], { dur: 0.6 }),
       S.lag([S.fadeIn(q1), S.fadeIn(q2), S.fadeIn(q3), S.fadeIn(q4)], 0.25, 0.8), S.lag([S.write(m1), S.write(m2), S.write(m3), S.write(m4), S.write(n1), S.write(n2), S.write(o1), S.write(o2)], 0.1, 1.6)]);
    S.step('Diện tích: $a^2 + ab + ab + b^2$. Đó là <b>bình phương của một tổng</b>.',
      [S.write(g1), S.indicate([q2, q3], { delay: 0.8 }), S.write(g1b, { delay: 1 })]);
    S.step('Muốn có <b>hiệu hai bình phương</b>: lấy hình vuông cạnh $A$ rồi cắt bỏ góc vuông cạnh $B$ (diện tích $B^2$).',
      [S.fadeOut([g1, g1b, m1, m2, m3, m4, n1, n2, o1, o2], { dur: 0.5 }), S.fadeOut(q4, { delay: 0.6 }), S.write(h1, { delay: 1 })]);
    S.step('Cắt dải phía trên rồi ghép sang bên phải: được hình chữ nhật rộng $A + B$, cao $A - B$.',
      [S.transform(q3, [[A + B, 0], [A + 2 * B, 0], [A + 2 * B, A], [A + B, A]], { dur: 2 }), S.write(L1, { delay: 2 }), S.write(L2, { delay: 2.1 }), S.write(h2, { delay: 2.4 })]);
    S.step('Kiểm tra: $' + S.fmt(AB * AB, 2) + ' - ' + S.fmt(Bq * Bq, 2) + ' = ' + S.fmt((AB - Bq) * (AB + Bq), 2) + '$ và $' + (AB - Bq) + ' \\cdot ' + (AB + Bq) + ' = ' + S.fmt((AB - Bq) * (AB + Bq), 2) + '$ — hai cách tính cùng diện tích.',
      [S.write(h3)]);
    S.step('<b>Tóm lại:</b> ba hằng đẳng thức đầu — bình phương tổng, bình phương hiệu, hiệu hai bình phương.',
      [S.fadeOut([h1, h2, h3], { dur: 0.4 }), S.write(e1, { delay: 0.5 }), S.write(e2, { delay: 1.2 }), S.write(e3, { delay: 1.9 }), S.indicate(e3, { delay: 2.8 })], { wait: 1.5 });
  }
});
