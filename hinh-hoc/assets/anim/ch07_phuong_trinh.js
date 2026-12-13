/* Hoạt hình ch07 bài 7: phương trình đường tròn */
GeoAnim.register('ch07_phuong_trinh', {
  bbox: [-4, 6, 12, -6],
  grid: true, axes: 'numbers', gridStep: 1,
  build: function (S, K) {
    var PI = Math.PI, a = 2, b = 1, r = 3, tx = 8.8;
    function on(deg) { var t = deg * PI / 180; return [a + r * Math.cos(t), b + r * Math.sin(t)]; }
    var I = S.point([a, b], { color: K.orange, label: 'I(2;1)', labelDir: [-0.9, -0.5] });
    var circ = S.circle([a, b], r, { color: K.blue, width: 3 });
    var tm = S.value(40);
    var Mp = S.point(function () { return on(tm.s.v); }, { color: K.yellow, label: 'M(x;y)', labelDir: [0.9, 0.5] });
    var IM = S.segment(I, Mp, { color: K.orange, width: 3 });
    var t0 = S.tex([tx, 5.0], 'IM = r = 3', { color: K.orange, size: 1.15 });
    S.step('Trên mặt phẳng tọa độ, đặt tâm $I(2; 1)$. Điểm $M(x; y)$ chạy sao cho luôn cách $I$ đúng $r = 3$: vết của nó là đường tròn tâm $I$ bán kính $3$.',
      [S.create(I), S.create(circ, { delay: 0.4, dur: 2.5 }), S.create([Mp, IM], { delay: 0.6 }), S.set(tm, { v: 400 }, { dur: 2.5, delay: 0.6 }), S.write(t0, { delay: 1 })]);

    var corner = S.point(function () { return [on(tm.s.v)[0], b]; }, { color: K.grey, r: 2 });
    var h1 = S.segment(I, corner, { color: K.green, width: 3, dash: 6 });
    var h2 = S.segment(corner, Mp, { color: K.red, width: 3, dash: 6 });
    function dx() { return on(tm.s.v)[0] - a; }
    function dy() { return on(tm.s.v)[1] - b; }
    var u1 = S.tex([tx, 4.9], function () { return 'x - a = ' + S.fmt(dx(), 2); }, { color: K.green });
    var u2 = S.tex([tx, 3.8], function () { return 'y - b = ' + S.fmt(dy(), 2); }, { color: K.red });
    var u3 = S.tex([tx, 2.7], function () { return S.fmt(dx() * dx(), 2) + ' + ' + S.fmt(dy() * dy(), 2) + ' = ' + S.fmt(dx() * dx() + dy() * dy(), 2); }, { color: K.yellow, size: 1.0 });
    S.step('Vẽ tam giác vuông có cạnh huyền $IM$ và hai cạnh góc vuông $x - a$, $y - b$. Dù $M$ chạy đến đâu, tổng bình phương hai cạnh góc vuông luôn bằng $9 = r^2$ (Pythagore).',
      [S.fadeOut(t0), S.create([corner, h1, h2], { delay: 0.5 }), S.write([u1, u2, u3], { delay: 1 }), S.set(tm, { v: 130 }, { dur: 2, delay: 2.2 }), S.set(tm, { v: 250 }, { dur: 2, delay: 4.4 }), S.set(tm, { v: 40 }, { dur: 2, delay: 6.6 })], { wait: 0.5 });

    var e1 = S.tex([tx, -1.5], '(x - a)^2 + (y - b)^2 = r^2', { color: K.white, size: 1.0 });
    var e2 = S.tex([tx, -2.7], '(x - 2)^2 + (y - 1)^2 = 9', { color: K.yellow, size: 1.0 });
    S.step('Đó chính là <b>phương trình đường tròn</b> tâm $I(a; b)$ bán kính $r$. Với $a = 2$, $b = 1$, $r = 3$: $(x - 2)^2 + (y - 1)^2 = 9$.',
      [S.write(e1), S.write(e2, { delay: 1.4 }), S.indicate(e2, { delay: 2.6 })], { wait: 0.5 });

    function d2(p) { return (p[0] - a) * (p[0] - a) + (p[1] - b) * (p[1] - b); }
    var Hp = [4, 3], Pp = [5, 1], Qp = [6, 3];
    var H = S.point(Hp, { color: K.green, label: 'H(4;3)', labelDir: [0.9, 0.35] });
    var Pq = S.point(Pp, { color: K.yellow, label: 'P(5;1)', labelDir: [0.9, -0.5] });
    var Q = S.point(Qp, { color: K.red, label: 'Q(6;3)', labelDir: [0.9, -0.55] });
    var k1 = S.tex([tx, 5.2], 'IH^2 = ' + S.fmt(d2(Hp), 0) + ' < 9 \\Rightarrow \\text{trong}', { color: K.green, size: 0.9 });
    var k2 = S.tex([tx, 4.3], 'IP^2 = ' + S.fmt(d2(Pp), 0) + ' = 9 \\Rightarrow \\text{trên}', { color: K.yellow, size: 0.9 });
    var k3 = S.tex([tx, 3.4], 'IQ^2 = ' + S.fmt(d2(Qp), 0) + ' > 9 \\Rightarrow \\text{ngoài}', { color: K.red, size: 0.9 });
    S.step('Thay tọa độ vào vế trái để xét vị trí điểm. Nhà ở $H(4; 3)$: $IH^2 = 8 < 9$, nằm <b>trong</b> vùng sóng. $P(5; 1)$ ở <b>trên</b> đường tròn, $Q(6; 3)$ ở <b>ngoài</b>.',
      [S.fadeOut([u1, u2, u3, corner, h1, h2, Mp, IM]), S.create([H, Pq, Q], { delay: 0.6 }), S.write([k1, k2, k3], { delay: 1.4 })], { wait: 0.5 });

    var x1 = S.tex([tx, -3.9], 'x^2 + y^2 - 4x - 2y - 4 = 0', { color: K.pink, size: 1.0 });
    S.step('Khai triển: $(x-2)^2 + (y-1)^2 = 9$ thành $x^2 + y^2 - 4x - 2y - 4 = 0$. Dạng này có $D = -2a = -4$, $E = -2b = -2$, $F = a^2 + b^2 - r^2 = -4$.',
      [S.fadeOut([k1, k2, k3, H, Pq, Q]), S.write(x1), S.indicate(x1, { delay: 1 })], { wait: 0.5 });

    /* hoàn thành bình phương: x^2 + y^2 - 6x + 2y + 1 = 0 */
    var c3 = [3, -1];
    var circ2 = S.circle(c3, 3, { color: K.green, width: 3 });
    var I2 = S.point(c3, { color: K.green, label: 'I\'(3;-1)', labelDir: [-1.0, -0.5] });
    var w1 = S.tex([tx, 5.1], 'x^2 + y^2 - 6x + 2y + 1 = 0', { color: K.pink, size: 0.95 });
    var w2 = S.tex([tx, 4.0], '(x^2 - 6x) + (y^2 + 2y) = -1', { color: K.text, size: 0.9 });
    var w3 = S.tex([tx, 2.9], '(x-3)^2 - 9 + (y+1)^2 - 1 = -1', { color: K.text, size: 0.85 });
    var w4 = S.tex([tx, 1.8], '(x-3)^2 + (y+1)^2 = 9', { color: K.green, size: 1.0 });
    S.step('Ngược lại, cho $x^2 + y^2 - 6x + 2y + 1 = 0$. <b>Hoàn thành bình phương</b>: $x^2 - 6x = (x-3)^2 - 9$ và $y^2 + 2y = (y+1)^2 - 1$.',
      [S.fadeOut([x1, e1, e2, circ, I]), S.write(w1, { delay: 0.8 }), S.write(w2, { delay: 2 }), S.write(w3, { delay: 3.4 })], { wait: 0.5 });
    var w5 = S.tex([tx, -2.0], 'r = \\sqrt{9 + 1 - 1} = 3', { color: K.green, size: 1.0 });
    S.step('Đọc ra: tâm $I\'(3; -1)$, bán kính $r = \\sqrt{a^2 + b^2 - c} = \\sqrt{9 + 1 - 1} = 3$. Điều kiện để là đường tròn: $a^2 + b^2 - c > 0$.',
      [S.write(w4), S.create([I2, circ2], { delay: 0.8, dur: 1.8 }), S.write(w5, { delay: 1.8 })], { wait: 0.5 });

    var z1 = S.tex([tx, -3.0], '(x-a)^2 + (y-b)^2 = r^2', { color: K.yellow, size: 1.0 });
    var z2 = S.tex([tx, -4.3], 'r = \\sqrt{a^2 + b^2 - c}', { color: K.yellow, size: 1.0 });
    S.step('Tổng kết: tâm $I(a; b)$, bán kính $r$ có phương trình $(x - a)^2 + (y - b)^2 = r^2$; dạng khai triển có $r = \\sqrt{a^2 + b^2 - c}$ khi $a^2 + b^2 - c > 0$.',
      [S.fadeOut([w1, w2, w3, w5]), S.write([z1, z2], { delay: 0.6 }), S.indicate([z1, z2], { delay: 1.6 })], { wait: 1.5 });
  }
});
