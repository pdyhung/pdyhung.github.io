/* Hoạt hình ch09 bài 4: viết tổng Riemann bằng ký hiệu Sigma, f(x) = x^2 trên [0; 2], đầu mút phải */
GeoAnim.register('ch09_sigma_riemann', {
  bbox: [-1.2, 5.4, 9, -1.9], axes: true,
  build: function (S, K) {
    var f = function (x) { return x * x; };
    var n = 4, d = 2 / n, i;
    var Rn = function (m) { return 4 * (m + 1) * (2 * m + 1) / (3 * m * m); };
    var direct = 0; for (i = 1; i <= n; i++) direct += f(i * d) * d;
    if (Math.abs(direct - Rn(n)) > 1e-9) throw new Error('R4 sai');
    var gr = S.graph(f, 0, 2.2, { color: K.blue, width: 3 });
    var gl = S.tex([2.6, 4.9], 'f(x) = x^2,\\ a = 0,\\ b = 2', { color: K.blue, size: 0.8, anchor: 'left' });
    var ticks = [], labs = [], rects = [];
    for (i = 0; i <= n; i++) {
      ticks.push(S.segment([i * d, -0.12], [i * d, 0.12], { color: K.yellow, width: 2 }));
      labs.push(S.tex([i * d, -0.55], 'x_{' + i + '}', { color: K.yellow, size: 0.7 }));
    }
    for (i = 1; i <= n; i++) rects.push(S.polygon([[(i - 1) * d, 0], [(i - 1) * d, f(i * d)], [i * d, f(i * d)], [i * d, 0]], { color: K.green, width: 1.5, fill: K.green, fillOpacity: 0.4 }));
    var hi = S.polygon([[2 * d, 0], [2 * d, f(3 * d)], [3 * d, f(3 * d)], [3 * d, 0]], { color: K.orange, width: 2, fill: K.orange, fillOpacity: 0.5 });
    var tdx = S.tex([2.6, 4.2], '\\Delta x = \\dfrac{b - a}{n} = \\dfrac{2}{n}', { color: K.purple, size: 0.8, anchor: 'left' });
    var txi = S.tex([2.6, 3.5], 'x_i = a + i\\,\\Delta x = \\dfrac{2i}{n}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var tt = S.tex([2.6, 2.8], 'f(x_i)\\,\\Delta x = \\dfrac{4i^2}{n^2} \\cdot \\dfrac{2}{n}', { color: K.orange, size: 0.8, anchor: 'left' });
    var tR = S.tex([2.6, 2.1], 'R_n = \\sum_{i=1}^{n} f(x_i)\\,\\Delta x = \\dfrac{8}{n^3}\\sum_{i=1}^{n} i^2', { color: K.green, size: 0.75, anchor: 'left' });
    var tC = S.tex([2.6, 1.4], '= \\dfrac{8}{n^3} \\cdot \\dfrac{n(n+1)(2n+1)}{6}', { color: K.green, size: 0.75, anchor: 'left' });
    var tC2 = S.tex([2.6, 0.7], '= \\dfrac{4(n+1)(2n+1)}{3n^2}', { color: K.green, size: 0.75, anchor: 'left' });
    var tk = S.tex([2.6, -0.7], 'R_4 = ' + S.fmt(Rn(4), 2) + ',\\quad R_{100} \\approx ' + S.fmt(Rn(100), 4), { color: K.white, size: 0.8, anchor: 'left' });
    var tl = S.tex([2.6, -1.4], 'n \\to \\infty:\\ R_n \\to \\dfrac{8}{3} \\approx ' + S.fmt(8 / 3, 4), { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Ta muốn tính tổng Riemann phải của $f(x) = x^2$ trên $[0; 2]$ với $n$ đoạn, và viết nó thật gọn bằng ký hiệu $\\sum$.',
      [S.create(gr, { dur: 1.4 }), S.fadeIn(gl, { delay: 1 })]);
    S.step('Chiều rộng mỗi đoạn là $\\Delta x = \\dfrac{b-a}{n}$. Các mốc chia $x_0 = a,\\ x_1,\\ \\dots,\\ x_n = b$ cách đều nhau (ở đây $n = 4$).',
      [S.fadeIn(ticks), S.fadeIn(labs, { delay: 0.3 }), S.write(tdx, { delay: 0.8 })]);
    S.step('Mốc thứ $i$ là $x_i = a + i\\,\\Delta x$. Đầu mút phải của đoạn thứ $i$ chính là $x_i$, với $i = 1, 2, \\dots, n$.',
      [S.write(txi)]);
    S.step('Hình chữ nhật thứ $i$ có đáy $\\Delta x$ và cao $f(x_i)$, nên diện tích là $f(x_i)\\,\\Delta x$.',
      [S.lag(rects.map(function (r) { return S.fadeIn(r, { dur: 0.4 }); }), 0.25), S.write(tt, { delay: 1.4 })]);
    S.step('Cộng $n$ hình chữ nhật: $R_n = \\sum_{i=1}^{n} f(x_i)\\,\\Delta x$. Thế vào được $\\dfrac{8}{n^3}\\sum i^2$.',
      [S.indicate(hi, { dur: 0.8 }), S.write(tR, { delay: 0.6 })]);
    S.step('Dùng công thức $\\sum i^2 = \\dfrac{n(n+1)(2n+1)}{6}$ ta được biểu thức đóng chỉ phụ thuộc $n$.',
      [S.write(tC), S.write(tC2, { delay: 1.2 })]);
    S.step('Kiểm tra: $n = 4$ cho $3{,}75$, đúng bằng cộng bốn hình chữ nhật. Với $n = 100$ còn $2{,}7068$; khi $n \\to \\infty$ thì $R_n \\to \\dfrac{8}{3}$.',
      [S.write(tk), S.write(tl, { delay: 1.4 })]);
    S.step('<b>Ý chính:</b> viết tổng Riemann bằng $\\sum$, thay $x_i = a + i\\,\\Delta x$, dùng công thức tổng rồi cho $n \\to \\infty$.',
      [S.indicate(tl, { dur: 1.2 })], { wait: 1.5 });
  }
});
