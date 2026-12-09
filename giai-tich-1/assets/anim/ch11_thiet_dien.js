/* Hoạt hình ch11 bài 6: thể tích bằng cách cộng các lát mỏng có diện tích thiết diện S(x) */
GeoAnim.register('ch11_thiet_dien', {
  bbox: [-1.0, 4.4, 8.8, -1.8], axes: false,
  build: function (S, K) {
    // phép chiếu xiên: (x, y, z) ↦ (x + 0,5y, 0,35y + z); đáy là tam giác |y| ≤ x/2, 0 ≤ x ≤ 3; thiết diện là hình vuông cạnh s = x
    var P = function (x, y, z) { return [x + 0.5 * y, 0.35 * y + z]; };
    var sq = function (x) { return [P(x, -x / 2, 0), P(x, x / 2, 0), P(x, x / 2, x), P(x, -x / 2, x)]; };
    var V = 0, n = 300; for (var i = 0; i < n; i++) { var x = (i + 0.5) * 3 / n; V += x * x * 3 / n; }
    var ax = S.arrow(P(-0.6, 0, 0), P(4.0, 0, 0), { color: K.grey, width: 2 });
    var axl = S.tex(P(4.15, 0, 0).map(function (c, j) { return c + (j ? -0.3 : 0); }), 'x', { color: K.grey, size: 0.8 });
    var base = S.polygon([P(0, 0, 0), P(3, -1.5, 0), P(3, 1.5, 0)], { color: K.green, width: 2, fill: K.green, fillOpacity: 0.3 });
    var bl = S.text(P(1.9, -1.25, 0).map(function (c, j) { return c + (j ? -0.35 : 0); }), 'đáy: $|y| \\le \\tfrac{x}{2}$', { color: K.green, size: 0.75 });
    var X = S.value(1.2);
    var cut = S.polygon(function () { return sq(X.s.v); }, { color: K.orange, width: 2.5, fill: K.orange, fillOpacity: 0.55 });
    var sl = S.tex(function () { var q = sq(X.s.v); return [(q[0][0] + q[1][0]) / 2 + 0.1, q[0][1] - 0.35]; }, function () { return 's = ' + S.fmt(X.s.v, 1); }, { color: K.orange, size: 0.7 });
    var al = S.tex([6.9, 3.7], function () { return 'S(x) = x^2 = ' + S.fmt(X.s.v * X.s.v, 2); }, { color: K.orange, size: 0.85 });
    var slabs = [], N = 6, h = 3 / N;
    for (i = 0; i < N; i++) (function (i) { var xm = (i + 0.5) * h; slabs.push(S.polygon(sq(xm), { color: K.blue, width: 1.5, fill: K.blue, fillOpacity: 0.3 })); })(i);
    var pyr = S.path([P(3, -1.5, 3), P(0, 0, 0), P(3, 1.5, 3)], { color: K.blue, width: 2, dash: 6 });
    var pyr2 = S.path([P(0, 0, 0), P(3, 1.5, 0)], { color: K.blue, width: 2, dash: 6 });
    var end = S.polygon(sq(3), { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.2 });
    var e1 = S.tex([6.9, 2.6], 'V \\approx \\sum S(x_i)\\,\\Delta x', { color: K.blue, size: 0.85 });
    var e2 = S.tex([6.9, 1.5], 'V = \\int_0^3 x^2\\,dx = ' + S.fmt(V, 0), { color: K.yellow, size: 0.85 });
    var e3 = S.tex([6.9, 0.3], 'V = \\int_a^b S(x)\\,dx', { color: K.yellow, size: 1 });
    S.step('Đáy của một vật thể là tam giác $|y| \\le \\tfrac{x}{2}$, $0 \\le x \\le 3$, nằm trên mặt phẳng nằm ngang.',
      [S.create(ax), S.fadeIn(axl), S.create(base, { delay: 0.5 }), S.fadeIn(bl, { delay: 1 })]);
    S.step('Cắt vật bởi mặt phẳng vuông góc với trục $Ox$ tại $x$: thiết diện là <b>hình vuông</b> có cạnh nằm trên đáy, cạnh $s = x$.',
      [S.create(cut), S.fadeIn(sl, { delay: 0.6 })]);
    S.step('Diện tích thiết diện $S(x) = x^2$ thay đổi khi ta trượt mặt cắt dọc trục.',
      [S.write(al), S.set(X, { v: 2.6 }, { delay: 0.6, dur: 2 })]);
    S.step('Chia vật thành nhiều lát mỏng bề dày $\\Delta x$. Mỗi lát gần như một tấm phẳng, thể tích $\\approx S(x_i)\\,\\Delta x$.',
      [S.fadeOut([cut, sl]), S.lag(slabs.map(function (s) { return S.fadeIn(s, { dur: 0.4 }); }), 0.2), S.write(e1, { delay: 1 })]);
    S.step('Lát càng mỏng, tổng càng gần thể tích thật: đó là tích phân $V = \\int_0^3 x^2\\,dx = 9$.',
      [S.fadeOut(slabs), S.create([pyr, pyr2, end], { delay: 0.3 }), S.write(e2, { delay: 0.8 })]);
    S.step('Kiểm tra: vật thể là hình chóp đáy vuông cạnh $3$, cao $3$: $\\tfrac13 \\cdot 9 \\cdot 3 = 9$. Khớp!',
      [S.indicate(end), S.indicate(e2, { delay: 0.6 })]);
    S.step('<b>Công thức tổng quát:</b> biết diện tích thiết diện $S(x)$ thì $V = \\int_a^b S(x)\\,dx$.',
      [S.write(e3), S.indicate(e3, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
