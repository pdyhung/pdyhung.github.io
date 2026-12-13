/* Hoạt hình ch08 bài 2: hàm hợp — đầu ra của máy g là đầu vào của máy f; đổi thứ tự thì kết quả khác */
GeoAnim.register('ch08_ham_hop', {
  bbox: [-8, 5.5, 8, -4.5],
  build: function (S, K) {
    var f = function (x) { return 2 * x + 1; }, g = function (x) { return x * x; };
    var x0 = 3, a1 = g(x0), r1 = f(a1), a2 = f(x0), r2 = g(a2);   // 9, 19 ; 7, 49
    function box(x, y, color) { return S.polygon([[x - 1.6, y - 1], [x + 1.6, y - 1], [x + 1.6, y + 1], [x - 1.6, y + 1]], { color: color, fill: color, fillOpacity: 0.12, width: 3 }); }
    var Y1 = 2.6, Y2 = -2.6;
    var bg = box(-2.9, Y1, K.green), bf = box(2.9, Y1, K.blue);
    var tg = S.tex([-2.9, Y1], 'g(x) = x^2', { color: K.green, size: 0.95 });
    var tf = S.tex([2.9, Y1], 'f(x) = 2x + 1', { color: K.blue, size: 0.95 });
    var ar1 = S.arrow([-6.5, Y1], [-4.6, Y1], { color: K.muted, width: 2.5 });
    var ar2 = S.arrow([-1.2, Y1], [1.1, Y1], { color: K.muted, width: 2.5 });
    var ar3 = S.arrow([4.6, Y1], [6.5, Y1], { color: K.muted, width: 2.5 });
    var in1 = S.tex([-7.2, Y1], S.fmt(x0, 0), { color: K.white, size: 1.3 });
    var mid1 = S.tex([0, Y1 + 0.75], S.fmt(a1, 0), { color: K.orange, size: 1.3 });
    var out1 = S.tex([7.2, Y1], S.fmt(r1, 0), { color: K.yellow, size: 1.3 });
    var c1 = S.tex([0, 4.75], 'f(g(3)) = f(' + a1 + ') = 2\\cdot ' + a1 + ' + 1 = ' + r1, { color: K.yellow, size: 1 });

    var bf2 = box(-2.9, Y2, K.blue), bg2 = box(2.9, Y2, K.green);
    var tf2 = S.tex([-2.9, Y2], 'f(x) = 2x + 1', { color: K.blue, size: 0.95 });
    var tg2 = S.tex([2.9, Y2], 'g(x) = x^2', { color: K.green, size: 0.95 });
    var ar4 = S.arrow([-6.5, Y2], [-4.6, Y2], { color: K.muted, width: 2.5 });
    var ar5 = S.arrow([-1.2, Y2], [1.1, Y2], { color: K.muted, width: 2.5 });
    var ar6 = S.arrow([4.6, Y2], [6.5, Y2], { color: K.muted, width: 2.5 });
    var in2 = S.tex([-7.2, Y2], S.fmt(x0, 0), { color: K.white, size: 1.3 });
    var mid2 = S.tex([0, Y2 - 0.75], S.fmt(a2, 0), { color: K.orange, size: 1.3 });
    var out2 = S.tex([7.2, Y2], S.fmt(r2, 0), { color: K.red, size: 1.3 });
    var c2 = S.tex([0, -4.15], 'g(f(3)) = g(' + a2 + ') = ' + a2 + '^2 = ' + r2, { color: K.red, size: 1 });

    var q = S.tex([0, 0.0], 'f(g(x)) = 2x^2 + 1 \\qquad g(f(x)) = (2x + 1)^2', { size: 1 });
    var ne = S.tex([0, 0.0], '(f\\circ g)(x) \\ne (g\\circ f)(x)', { color: K.yellow, size: 1.2 });

    S.step('Hãy hình dung hai chiếc máy nối tiếp nhau. Máy $g$ bình phương số đưa vào; máy $f$ nhân đôi rồi cộng $1$. Ta đưa số $3$ vào.',
      [S.create([bg, bf]), S.write([tg, tf], { delay: 0.5 }), S.fadeIn([ar1, ar2, ar3], { delay: 0.8 }), S.fadeIn(in1, { delay: 1 })]);
    S.step('Số $3$ chui vào máy $g$ và đi ra là $g(3) = 3^2 = 9$.',
      [S.move(in1, [-4.9, Y1], { dur: 1 }), S.fadeOut(in1, { delay: 1, dur: 0.3 }), S.fadeIn(mid1, { delay: 1.1, shift: [-0.5, 0] })]);
    S.step('Đầu ra $9$ của $g$ trở thành <b>đầu vào</b> của $f$: $f(9) = 2 \\cdot 9 + 1 = 19$.',
      [S.fadeIn(out1, { delay: 1, shift: [-0.5, 0] }), S.write(c1, { delay: 1.4 })], { wait: 1 });
    S.step('Cả dây chuyền gọi là <b>hàm hợp</b> $f \\circ g$, viết $(f \\circ g)(x) = f\\bigl(g(x)\\bigr)$: làm hàm <b>trong</b> $g$ trước, rồi hàm ngoài $f$.',
      [S.indicate([bg, tg]), S.indicate([bf, tf], { delay: 0.8 })]);
    S.step('Bây giờ đổi thứ tự: cho $3$ qua máy $f$ trước rồi mới qua máy $g$.',
      [S.create([bf2, bg2]), S.write([tf2, tg2], { delay: 0.5 }), S.fadeIn([ar4, ar5, ar6, in2], { delay: 0.8 })]);
    S.step('$f(3) = 7$, rồi $g(7) = 49$. Kết quả <b>khác hẳn</b> lần trước ($19$)!',
      [S.move(in2, [-4.9, Y2], { dur: 1 }), S.fadeOut(in2, { delay: 1, dur: 0.3 }), S.fadeIn(mid2, { delay: 1.1, shift: [-0.5, 0] }), S.fadeIn(out2, { delay: 2, shift: [-0.5, 0] }), S.write(c2, { delay: 2.3 })], { wait: 1 });
    S.step('Làm cho mọi $x$: $f(g(x)) = 2x^2 + 1$ còn $g(f(x)) = (2x + 1)^2$. Hai công thức khác nhau.',
      [S.write(q)]);
    S.step('Tóm lại: hàm hợp là đầu ra của hàm này làm đầu vào của hàm kia, và nói chung $f \\circ g \\ne g \\circ f$ — <b>thứ tự rất quan trọng</b>.',
      [S.fadeOut(q, { dur: 0.4 }), S.write(ne, { delay: 0.5 }), S.indicate(ne, { delay: 1.5 })], { wait: 1.5 });
  }
});
