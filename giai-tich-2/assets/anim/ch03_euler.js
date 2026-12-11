/* Hoạt hình ch03 bài 3: phương pháp Euler cho y' = y/2, y(0) = 1, bước h = 1 */
GeoAnim.register('ch03_euler', {
  bbox: [-2, 9, 10, -1.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x, y) { return y / 2; };
    var h = 1, pts = [[0, 1]], i;
    for (i = 0; i < 4; i++) { var p = pts[i]; pts.push([p[0] + h, p[1] + h * f(p[0], p[1])]); }
    var exact = function (x) { return Math.exp(x / 2); };
    var eq = S.tex([4.6, 8.2], "y' = \\tfrac{1}{2}y,\\; y(0) = 1", { color: K.yellow, size: 1.0, anchor: 'left' });
    var fm = S.tex([4.6, 7.0], 'y_{n+1} = y_n + h\\,f(x_n; y_n)', { color: K.orange, size: 0.95, anchor: 'left' });
    var dots = pts.map(function (p) { return S.point(p, { color: K.orange, r: 5 }); });
    var segs = [0, 1, 2, 3].map(function (k) { return S.segment(pts[k], pts[k + 1], { color: K.orange, width: 3.5 }); });
    var c1 = S.tex([4.6, 5.8], 'y_1 = 1 + 1\\cdot 0{,}5 = ' + S.fmt(pts[1][1], 2), { color: K.orange, size: 0.9, anchor: 'left' });
    var c2 = S.tex([4.6, 4.8], 'y_2 = ' + S.fmt(pts[1][1], 2) + ' + 0{,}75 = ' + S.fmt(pts[2][1], 3), { color: K.orange, size: 0.9, anchor: 'left' });
    var c4 = S.tex([4.6, 3.8], 'y_4 = ' + S.fmt(pts[4][1], 4), { color: K.orange, size: 1.0, anchor: 'left' });
    var ex = S.graph(exact, 0, 4.6, { color: K.green, width: 3.5 });
    var le = S.tex([4.6, 2.7], 'y(4) = e^{2} = ' + S.fmt(Math.exp(2), 4), { color: K.green, size: 1.0, anchor: 'left' });
    var er = S.tex([4.6, 1.5], '\\Delta = ' + S.fmt(Math.exp(2) - pts[4][1], 3), { color: K.red, size: 1.0, anchor: 'left' });
    var bar = S.segment([4, pts[4][1]], [4, Math.exp(2)], { color: K.red, width: 4 });
    S.step("Bài toán giá trị đầu: $y' = \\tfrac{1}{2}y$, $y(0) = 1$. Ta ước lượng $y(4)$ bằng cách đi từng bước $h = 1$.", [S.write(eq), S.show(dots[0])]);
    S.step("Ý tưởng: trong một bước nhỏ, đường cong gần giống tiếp tuyến. Công thức: $y_{n+1} = y_n + h\\,f(x_n;\\,y_n)$.", [S.write(fm)]);
    S.step("Bước 1: độ dốc tại $(0;\\,1)$ là $0{,}5$, đi sang phải $1$ đơn vị ta được $y_1 = 1{,}5$.", [S.create(segs[0]), S.show(dots[1], { delay: 0.8 }), S.write(c1, { delay: 0.6 })]);
    S.step("Bước 2: độ dốc tại $(1;\\,1{,}5)$ là $0{,}75$, nên $y_2 = 2{,}25$.", [S.create(segs[1]), S.show(dots[2], { delay: 0.8 }), S.write(c2, { delay: 0.6 })]);
    S.step("Hai bước còn lại làm tương tự và ta đến $y_4 \\approx 5{,}0625$.", [S.create(segs[2]), S.show(dots[3], { delay: 0.8 }), S.create(segs[3], { delay: 1.4 }), S.show(dots[4], { delay: 2.2 }), S.write(c4, { delay: 2 })]);
    S.step("Nghiệm đúng là $y = e^{x/2}$ (xanh lá). Đường gấp khúc Euler nằm <b>dưới</b> đường cong vì đường cong đang cong lên.", [S.create(ex, { dur: 1.6 }), S.write(le, { delay: 1 })]);
    S.step("Sai số tại $x = 4$ khoảng $2{,}33$. Chia nhỏ bước $h$ thì đường gấp khúc bám sát hơn và sai số giảm.", [S.create(bar), S.write(er, { delay: 0.5 }), S.indicate(er, { delay: 1.5 })], { wait: 1 });
  }
});
