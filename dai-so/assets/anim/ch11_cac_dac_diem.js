/* Hoạt hình ch11 bài 2: ba dạng của cùng một hàm bậc hai */
GeoAnim.register('ch11_cac_dac_diem', {
  bbox: [-4, 8, 13.5, -5.5], axes: 'numbers',
  build: function (S, K) {
    function curve(f, x0, x1, ymin, ymax) { var pts = [], n = 160; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (y >= ymin && y <= ymax) pts.push([x, y]); } return pts; }

    var f = function (x) { return x * x - 6 * x + 5; };
    var h = 3, k = -4, p = 1, q = 5;
    var par = S.path(curve(f, -1.6, 7.6, -5, 8), { color: K.blue, width: 3 });
    var t1 = S.tex([10.8, 6.8], 'y = x^2 - 6x + 5', { color: K.blue, size: 1 });
    var t2 = S.tex([10.8, 5.6], 'y = (x - 3)^2 - 4', { color: K.red, size: 1 });
    var t3 = S.tex([10.8, 4.4], 'y = (x - 1)(x - 5)', { color: K.green, size: 1 });
    var c1 = S.tex([10.8, 3.3], '\\text{dạng chuẩn}', { color: K.blue, size: 0.7 });
    var c2 = S.tex([10.8, 2.2], '\\text{dạng đỉnh}', { color: K.red, size: 0.7 });
    var c3 = S.tex([10.8, 1.1], '\\text{dạng tích}', { color: K.green, size: 0.7 });
    var Y = S.point([0, f(0)], { color: K.blue, r: 6, label: '(0;\\,' + f(0) + ')', labelDir: [0.4, 0.5] });
    var V = S.point([h, k], { color: K.red, r: 7, label: '(' + h + ';\\,' + k + ')', labelDir: [0.4, -0.8] });
    var ax = S.line([h, 0], [h, 1], { color: K.red, dash: 8, width: 2 });
    var X1 = S.point([p, 0], { color: K.green, r: 6, label: '(' + p + ';\\,0)', labelDir: [-0.9, 0.6] });
    var X2 = S.point([q, 0], { color: K.green, r: 6, label: '(' + q + ';\\,0)', labelDir: [0.1, 0.6] });
    var mid = S.tex([h, 1.6], 'x_0 = \\dfrac{' + p + ' + ' + q + '}{2} = ' + ((p + q) / 2), { color: K.yellow, size: 0.85 });
    var sum = S.tex([-0.2, 7.2], '\\text{Một hàm, ba cách viết}', { color: K.yellow, size: 1 });
    S.step('Một hàm bậc hai có thể viết dưới <b>ba dạng</b>. Bắt đầu từ dạng chuẩn $y = x^2 - 6x + 5$ và đồ thị của nó.',
      [S.write(t1), S.write(c1, { delay: 0.5 }), S.create(par, { dur: 2, delay: 0.5 })]);
    S.step('Dạng chuẩn cho thấy ngay giao với $Oy$: thay $x = 0$ được $y = c = 5$.',
      [S.create(Y), S.indicate(t1, { delay: 0.4 })]);
    S.step('Khai triển được $y = (x - 3)^2 - 4$: <b>dạng đỉnh</b> $y = a(x - h)^2 + k$ cho thấy ngay đỉnh $(3; -4)$ và trục đối xứng $x = 3$.',
      [S.write(t2), S.write(c2, { delay: 0.5 }), S.create(V, { delay: 0.8 }), S.create(ax, { delay: 1 })]);
    S.step('Phân tích thành $y = (x - 1)(x - 5)$: <b>dạng tích</b> $y = a(x - p)(x - q)$ cho thấy ngay hai giao điểm với $Ox$: $(1; 0)$ và $(5; 0)$.',
      [S.write(t3), S.write(c3, { delay: 0.5 }), S.create([X1, X2], { delay: 0.8 })]);
    S.step('Hai giao điểm đối xứng qua trục: $x_0 = \\dfrac{p + q}{2} = 3$, đúng bằng hoành độ đỉnh ở dạng đỉnh.',
      [S.write(mid), S.indicate(ax, { delay: 0.8 })]);
    S.step('Kiểm tra bằng số: $f(3) = ' + f(3) + '$, $f(1) = ' + f(1) + '$, $f(5) = ' + f(5) + '$, $f(0) = ' + f(0) + '$. Ba dạng chỉ là một hàm.',
      [S.indicate([V, X1, X2, Y], { dur: 1.2 })]);
    S.step('Tóm lại: dạng chuẩn cho $Oy$, dạng đỉnh cho đỉnh, dạng tích cho $Ox$. Cần đặc điểm nào, chọn dạng ấy.',
      [S.indicate([t1, t2, t3], { dur: 1.4 })], { wait: 1.5 });
  }
});
