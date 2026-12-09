/* Hoạt hình ch11 bài 4: diện tích giữa hai đường cong = ∫ (trên − dưới) */
GeoAnim.register('ch11_giua_hai_duong', {
  bbox: [-2.8, 5.2, 7.0, -1.8], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 4 - x * x; }, g = function (x) { return x * x - 2 * x; };
    var a = -1, b = 2, A = 0, n = 400;
    for (var i = 0; i < n; i++) { var x = a + (i + 0.5) * (b - a) / n; A += (f(x) - g(x)) * (b - a) / n; }
    var gf = S.graph(f, -1.5, 2.35, { color: K.blue, width: 3 });
    var gg = S.graph(g, -1.3, 2.6, { color: K.orange, width: 3 });
    var lf = S.tex([0.2, 4.45], 'y = 4 - x^2', { color: K.blue, size: 0.8, anchor: 'left' });
    var lg = S.tex([1, -1.45], 'y = x^2 - 2x', { color: K.orange, size: 0.8 });
    var P1 = S.point([a, 3], { color: K.yellow, label: '(-1; 3)', labelDir: [-1.0, 0] });
    var P2 = S.point([b, 0], { color: K.yellow, label: '(2; 0)', labelDir: [0.65, -0.35] });
    var reg = S.polygon((function () { var p = [], i, x; for (i = 0; i <= 80; i++) { x = a + (b - a) * i / 80; p.push([x, f(x)]); } for (i = 80; i >= 0; i--) { x = a + (b - a) * i / 80; p.push([x, g(x)]); } return p; })(), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var X = S.value(-0.4), w = 0.12;
    var strip = S.polygon(function () { var x = X.s.v; return [[x - w / 2, g(x)], [x + w / 2, g(x)], [x + w / 2, f(x)], [x - w / 2, f(x)]]; }, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.5 });
    var sl = S.tex(function () { return [X.s.v + 0.15, (f(X.s.v) + g(X.s.v)) / 2]; }, 'f - g', { color: K.yellow, size: 0.75, anchor: 'left' });
    var strips = [], N = 12, h = (b - a) / N;
    for (i = 0; i < N; i++) (function (i) { var xm = a + (i + 0.5) * h, x0 = a + i * h; strips.push(S.polygon([[x0, g(xm)], [x0 + h, g(xm)], [x0 + h, f(xm)], [x0, f(xm)]], { color: K.purple, width: 1.5, fill: K.purple, fillOpacity: 0.35 })); })(i);
    var e1 = S.tex([4.8, 4.3], 'S = \\int_{-1}^{2} \\big[f(x) - g(x)\\big]dx', { color: K.green, size: 0.8 });
    var e2 = S.tex([4.8, 3.0], '= \\int_{-1}^{2} (4 + 2x - 2x^2)\\,dx', { color: K.white, size: 0.75 });
    var e3 = S.tex([4.8, 1.8], '= \\Big[4x + x^2 - \\tfrac{2x^3}{3}\\Big]_{-1}^{2} = ' + S.fmt(A, 2), { color: K.yellow, size: 0.75 });
    S.step('Hai đường cong $y = 4 - x^2$ (xanh) và $y = x^2 - 2x$ (cam) bao quanh một miền phẳng. Diện tích miền này bằng bao nhiêu?',
      [S.create([gf, gg], { dur: 1.5 }), S.fadeIn([lf, lg], { delay: 1 })]);
    S.step('Trước hết tìm giao điểm: $4 - x^2 = x^2 - 2x \\iff x^2 - x - 2 = 0 \\iff x = -1$ hoặc $x = 2$.',
      [S.create([P1, P2]), S.fadeIn(reg, { delay: 0.5 })]);
    S.step('Cắt miền bằng một dải dọc mỏng tại $x$. Chiều cao dải = đường <b>trên</b> trừ đường <b>dưới</b>: $f(x) - g(x)$.',
      [S.fadeIn(strip), S.fadeIn(sl, { delay: 0.3 }), S.set(X, { v: 1.5 }, { delay: 0.6, dur: 2 })]);
    S.step('Ghép nhiều dải: tổng $\\sum [f(x_i) - g(x_i)]\\,\\Delta x$ xấp xỉ diện tích. Dải càng mỏng, xấp xỉ càng tốt.',
      [S.fadeOut([strip, sl]), S.lag(strips.map(function (s) { return S.fadeIn(s, { dur: 0.4 }); }), 0.12)]);
    S.step('Giới hạn của tổng đó là tích phân: $S = \\int_a^b [f(x) - g(x)]\\,dx$.',
      [S.fadeOut(strips), S.write(e1, { delay: 0.3 })]);
    S.step('Thay số và tính nguyên hàm.',
      [S.write(e2), S.write(e3, { delay: 1.2 })]);
    S.step('Diện tích bằng $9$. Quy tắc nhớ: <b>trên trừ dưới</b>, cận là hoành độ giao điểm.',
      [S.indicate(reg, { dur: 1.2 }), S.indicate(e3, { delay: 0.6 })], { wait: 1.5 });
  }
});
