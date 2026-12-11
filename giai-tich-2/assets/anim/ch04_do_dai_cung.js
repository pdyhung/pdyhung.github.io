/* Hoạt hình ch04 bài 7: độ dài cung của y = (2/3)x^(3/2) trên [0; 3] bằng đường gấp khúc */
GeoAnim.register('ch04_do_dai_cung', {
  bbox: [-0.6, 4.4, 8.8, -0.9], axes: true,
  build: function (S, K) {
    var f = function (x) { return 2 / 3 * Math.pow(Math.max(0, x), 1.5); };
    var Ln = function (n) { var h = 3 / n, s = 0; for (var i = 0; i < n; i++) s += Math.hypot(h, f((i + 1) * h) - f(i * h)); return s; };
    var Lex = 14 / 3;
    var N = S.value(1);
    var gr = S.graph(f, 0, 3, { color: K.blue, width: 4 });
    var lab = S.tex([1.1, 2.4], 'y = \\tfrac23 x^{3/2}', { color: K.blue, size: 0.8 });
    var A = S.point([0, 0], { color: K.green, label: 'A', labelDir: [-0.3, 0.3] });
    var B = S.point([3, f(3)], { color: K.green, label: 'B', labelDir: [0.3, 0.2] });
    var poly = S.polyline(function () { var n = Math.max(1, Math.round(N.s.v)), p = []; for (var i = 0; i <= n; i++) p.push([3 * i / n, f(3 * i / n)]); return p; }, { color: K.orange, width: 2.5 });
    var e1 = S.tex([6.2, 3.9], function () { var n = Math.max(1, Math.round(N.s.v)); return 'L_{' + n + '} = ' + S.fmt(Ln(n), 4); }, { color: K.orange, size: 0.8 });
    var x0 = 1.6, x1 = 2.4, y0 = f(x0), y1 = f(x1);
    var tri = S.polygon([[x0, y0], [x1, y0], [x1, y1]], { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.15 });
    var hyp = S.segment([x0, y0], [x1, y1], { color: K.orange, width: 3.5 });
    var ldx = S.tex([(x0 + x1) / 2, y0 - 0.25], '\\Delta x', { color: K.yellow, size: 0.7 });
    var ldy = S.tex([x1 + 0.3, (y0 + y1) / 2], '\\Delta y', { color: K.yellow, size: 0.7 });
    var e2 = S.tex([6.2, 2.8], '\\sqrt{\\Delta x^2 + \\Delta y^2} = \\sqrt{1 + \\big(\\tfrac{\\Delta y}{\\Delta x}\\big)^2}\\,\\Delta x', { color: K.yellow, size: 0.7 });
    var e3 = S.tex([6.2, 1.7], 'L = \\int_0^3 \\sqrt{1 + x}\\,dx = \\tfrac{14}{3} \\approx ' + S.fmt(Lex, 4), { color: K.yellow, size: 0.75 });
    var e4 = S.tex([6.2, 0.4], 'L = \\int_a^b \\sqrt{1 + \\big[f\'(x)\\big]^2}\\,dx', { color: K.yellow, size: 0.9 });
    S.step('Muốn đo độ dài cung $y = \\tfrac23 x^{3/2}$ từ $A(0; 0)$ đến $B$ ($x = 3$), như đo một sợi dây cong.',
      [S.create(gr, { dur: 1.3 }), S.fadeIn(lab, { delay: 0.6 }), S.create([A, B], { delay: 1 })]);
    S.step('Thô nhất: dùng dây cung $AB$ ($n = 1$). Dây cung luôn ngắn hơn cung.',
      [S.create(poly), S.write(e1, { delay: 0.5 })]);
    S.step('Chia đoạn $[0; 3]$ thành $n$ phần và nối các điểm trên đồ thị thành <b>đường gấp khúc</b>: $n = 2, 4, 8, 16$.',
      [S.set(N, { v: 2 }, { dur: 0.01 }), S.set(N, { v: 4 }, { delay: 0.9, dur: 0.01 }), S.set(N, { v: 8 }, { delay: 1.8, dur: 0.01 }), S.set(N, { v: 16 }, { delay: 2.7, dur: 0.01 })], { wait: 1.5 });
    S.step('Mỗi đoạn là cạnh huyền của tam giác vuông có cạnh $\\Delta x$, $\\Delta y$.',
      [S.fadeOut(poly), S.create(tri), S.create(hyp, { delay: 0.4 }), S.fadeIn([ldx, ldy], { delay: 0.8 }), S.write(e2, { delay: 1 })]);
    S.step('Theo định lý Lagrange, $\\tfrac{\\Delta y}{\\Delta x} = f\'(x_i^*)$ nên $L \\approx \\sum \\sqrt{1 + f\'(x_i^*)^2}\\,\\Delta x$: một tổng Riemann!',
      [S.indicate(hyp, { dur: 1.2 })]);
    S.step('Giới hạn là tích phân. Ở đây $f\'(x) = \\sqrt{x}$ nên $L = \\int_0^3 \\sqrt{1 + x}\\,dx = \\tfrac{14}{3}$.',
      [S.fadeOut([tri, hyp, ldx, ldy]), S.write(e3, { delay: 0.3 })]);
    S.step('<b>Công thức độ dài cung:</b> $L = \\int_a^b \\sqrt{1 + [f\'(x)]^2}\\,dx$, với $f\'$ liên tục.',
      [S.write(e4), S.indicate(e4, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
