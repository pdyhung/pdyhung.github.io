/* Hoạt hình ch02 bài 2: 3x + 5 = 20 — gỡ từng lớp theo thứ tự ngược bằng mô hình thanh */
GeoAnim.register('ch02_nhan_chia', {
  bbox: [-2, 6, 14, -4],
  build: function (S, K) {
    var a = 3, b = 5, c = 20, x = (c - b) / a, u = 0.6, i;
    function rect(x0, x1, y0, y1, col) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: col, fill: col, fillOpacity: 0.35, width: 3 }); }
    var xs = [], xl = [];
    for (i = 0; i < a; i++) {
      xs.push(rect(i * x * u, (i + 1) * x * u, 1.2, 2.6, K.blue));
      xl.push(S.tex([(i + 0.5) * x * u, 1.9], 'x', { color: K.blue, size: 1.2 }));
    }
    var bb = rect(a * x * u, c * u, 1.2, 2.6, K.orange);
    var bl = S.tex([(a * x * u) + b * u / 2, 1.9], String(b), { color: K.orange, size: 1.2 });
    var br = S.segment([0, 0.5], [c * u, 0.5], { color: K.yellow, width: 3 });
    var br0 = S.segment([0, 0.3], [0, 0.7], { color: K.yellow, width: 3 });
    var br1 = S.segment([c * u, 0.3], [c * u, 0.7], { color: K.yellow, width: 3 });
    var tot = S.tex([c * u / 2, -0.3], String(c), { color: K.yellow, size: 1.2 });
    var eq = S.tex([c * u / 2, 4.6], a + 'x + ' + b + ' = ' + c, { size: 1.6, color: K.white });
    var chk = S.tex([c * u / 2, -2.4], a + ' \\cdot ' + x + ' + ' + b + ' = ' + (a * x + b) + ' \\;\\checkmark', { color: K.green, size: 1.1 });
    var rule = S.tex([c * u / 2, -2.4], 'ax + b = c \\;\\Rightarrow\\; x = \\dfrac{c - b}{a}', { color: K.yellow, size: 1.3 });

    S.step('Một số nhân với $3$ rồi cộng $5$ thì được $20$: $3x + 5 = 20$. Thanh dài $20$ gồm ba khối $x$ bằng nhau và một khối $5$.',
      [S.write(eq), S.lag(S.create(xs), 0.3, 0.8), S.write(xl, { delay: 1.2 }), S.create(bb, { delay: 1.8 }), S.write(bl, { delay: 2.2 }),
       S.create([br, br0, br1], { delay: 2.6 }), S.write(tot, { delay: 3 })]);
    S.step('Ta “gói” $x$ theo thứ tự: nhân với $3$ trước, cộng $5$ sau. Muốn gỡ, làm <b>ngược lại</b>: bỏ $5$ trước.',
      [S.indicate(bb, { dur: 1.2 })]);
    S.step('Trừ $' + b + '$ ở cả hai vế: khối $5$ biến mất, tổng còn $' + c + ' - ' + b + ' = ' + (c - b) + '$. Ta có $' + a + 'x = ' + (c - b) + '$.',
      [S.fadeOut([bb, bl], { shift: [0, 1], dur: 1 }), S.transform(br, [[0, 0.5], [(c - b) * u, 0.5]], { delay: 0.6 }), S.transform(br1, [[(c - b) * u, 0.3], [(c - b) * u, 0.7]], { delay: 0.6 }),
       S.move(tot, [(c - b) * u / 2, -0.3], { delay: 0.6 }), S.retex(tot, String(c - b), { delay: 0.6 }), S.retex(eq, a + 'x = ' + (c - b), { delay: 0.6 })]);
    S.step('Chia hai vế cho $' + a + '$: $' + (c - b) + '$ chia đều cho ba khối, mỗi khối $x = ' + (c - b) + ' : ' + a + ' = ' + x + '$.',
      [S.indicate(xs, { dur: 1.2 }), S.retex(xl[0], String(x), { delay: 0.3 }), S.retex(xl[1], String(x), { delay: 0.6 }), S.retex(xl[2], String(x), { delay: 0.9 }), S.retex(eq, 'x = ' + x, { delay: 0.6 })]);
    S.step('Kiểm tra: $' + a + ' \\cdot ' + x + ' + ' + b + ' = ' + (a * x + b) + '$, đúng. Nghiệm là $x = ' + x + '$.',
      [S.write(chk)]);
    S.step('Phương trình một bước: $ax = b$ thì chia cho $a$; $\\dfrac{x}{a} = b$ thì nhân với $a$; còn $ax + b = c$ làm hai bước như vừa rồi.',
      [S.fadeOut(chk, { dur: 0.5 }), S.indicate(eq, { delay: 0.5 })]);
    S.step('<b>Tóm lại:</b> gỡ từng lớp theo thứ tự ngược với lúc “gói”: trừ $b$ rồi chia cho $a$, được $x = \\dfrac{c - b}{a}$.',
      [S.write(rule, { delay: 0.4 }), S.indicate(rule, { delay: 1.6 })], { wait: 1.5 });
  }
});
