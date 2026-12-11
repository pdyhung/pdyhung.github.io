/* Hoạt hình ch04 bài 2: diện tích giữa y = 2x và y = x² bằng các dải dọc */
GeoAnim.register('ch04_giua_hai_duong', {
  bbox: [-0.8, 4.7, 8.6, -0.8], axes: true,
  build: function (S, K) {
    var f = function (x) { return 2 * x; }, g = function (x) { return x * x; };
    var Ar = 0, N = 400; for (var i = 0; i < N; i++) { var x = (i + 0.5) * 2 / N; Ar += (f(x) - g(x)) * 2 / N; }
    var gf = S.graph(f, -0.3, 2.3, { color: K.blue, width: 3 });
    var gg = S.graph(g, -0.5, 2.15, { color: K.orange, width: 3 });
    var lf = S.tex([1.25, 3.6], 'y = 2x', { color: K.blue, size: 0.8, anchor: 'right' });
    var lg = S.tex([2.35, 3.0], 'y = x^2', { color: K.orange, size: 0.8, anchor: 'left' });
    var O = S.point([0, 0], { color: K.yellow, label: 'O', labelDir: [-0.35, 0.3] });
    var M = S.point([2, 4], { color: K.yellow, label: '(2; 4)', labelDir: [0.75, 0.1] });
    var X = S.value(0.7), w = 0.08;
    var strip = S.polygon(function () { var a = X.s.v - w / 2, b = X.s.v + w / 2, m = X.s.v; return [[a, g(m)], [b, g(m)], [b, f(m)], [a, f(m)]]; }, { color: K.yellow, width: 1.5, fill: K.yellow, fillOpacity: 0.7 });
    var hl = S.tex(function () { return [X.s.v + 0.12, (f(X.s.v) + g(X.s.v)) / 2]; }, function () { return 'h = ' + S.fmt(f(X.s.v) - g(X.s.v), 2); }, { color: K.yellow, size: 0.65, anchor: 'left' });
    var e1 = S.tex([6.2, 4.0], 'h(x) = 2x - x^2', { color: K.yellow, size: 0.8 });
    var rects = []; var n = 8, dx = 2 / n;
    for (i = 0; i < n; i++) (function (i) { var m = (i + 0.5) * dx; rects.push(S.polygon([[i * dx, g(m)], [(i + 1) * dx, g(m)], [(i + 1) * dx, f(m)], [i * dx, f(m)]], { color: K.green, width: 1.5, fill: K.green, fillOpacity: 0.35 })); })(i);
    var Rs = 0; for (i = 0; i < n; i++) { var m = (i + 0.5) * dx; Rs += (f(m) - g(m)) * dx; }
    var e2 = S.tex([6.2, 2.9], '\\sum (2x_i - x_i^2)\\Delta x = ' + S.fmt(Rs, 3), { color: K.green, size: 0.8 });
    var reg = S.polygon((function () { var p = []; for (var i = 0; i <= 50; i++) p.push([2 * i / 50, f(2 * i / 50)]); for (i = 50; i >= 0; i--) p.push([2 * i / 50, g(2 * i / 50)]); return p; })(), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.45 });
    var e3 = S.tex([6.2, 1.8], 'S = \\int_0^2 (2x - x^2)\\,dx = \\tfrac43 \\approx ' + S.fmt(Ar, 3), { color: K.yellow, size: 0.8 });
    var e4 = S.tex([6.2, 0.4], 'S = \\int_a^b \\big[f(x) - g(x)\\big]dx', { color: K.yellow, size: 0.9 });
    S.step('Hai đường $y = 2x$ (xanh) và $y = x^2$ (cam) giới hạn một miền phẳng.',
      [S.create(gf), S.create(gg, { delay: 0.4 }), S.fadeIn([lf, lg], { delay: 1 })]);
    S.step('Tìm giao điểm: $2x = x^2 \\Leftrightarrow x = 0$ hoặc $x = 2$. Đó là hai cận của tích phân.',
      [S.create(O), S.create(M, { delay: 0.4 })]);
    S.step('Cắt một dải dọc mỏng tại $x$. Chiều cao dải = đường <b>trên</b> trừ đường <b>dưới</b>: $h = 2x - x^2$.',
      [S.create(strip), S.fadeIn(hl, { delay: 0.5 }), S.write(e1, { delay: 0.8 })]);
    S.step('Trượt dải từ trái sang phải: chiều cao đổi theo $x$, nhưng luôn là “trên trừ dưới”.',
      [S.set(X, { v: 1.8 }, { dur: 1.5 }), S.set(X, { v: 0.25 }, { delay: 1.5, dur: 1.5 })]);
    S.step('Lát kín miền bằng $8$ dải: tổng diện tích các dải xấp xỉ diện tích miền.',
      [S.fadeOut([strip, hl]), S.lag(rects.map(function (r) { return S.fadeIn(r, { dur: 0.35 }); }), 0.15), S.write(e2, { delay: 1 })]);
    S.step('Cho số dải tăng vô hạn, tổng trở thành tích phân: diện tích bằng $\\tfrac43$.',
      [S.fadeOut(rects), S.fadeIn(reg, { delay: 0.3 }), S.write(e3, { delay: 0.6 })]);
    S.step('<b>Công thức:</b> nếu $f(x) \\ge g(x)$ trên $[a; b]$ thì $S = \\int_a^b [f(x) - g(x)]dx$. Dải ngang thì lấy “phải trừ trái” theo $y$.',
      [S.write(e4), S.indicate(e4, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
