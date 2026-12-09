/* Hoạt hình ch11 bài 8: phương pháp vòng đệm, miền giữa y = x và y = x²/4 quay quanh Ox */
GeoAnim.register('ch11_vong_dem', {
  bbox: [-1.2, 4.6, 10.8, -4.6], axes: true,
  build: function (S, K) {
    var f = function (x) { return x; }, g = function (x) { return x * x / 4; };
    var V = 0, n = 400; for (var i = 0; i < n; i++) { var x = (i + 0.5) * 4 / n; V += Math.PI * (f(x) * f(x) - g(x) * g(x)) * 4 / n; }
    var ell = function (cx, R) { var p = []; for (var i = 0; i <= 48; i++) { var t = 2 * Math.PI * i / 48; p.push([cx + 0.22 * R * Math.cos(t), R * Math.sin(t)]); } return p; };
    var gf = S.graph(f, 0, 4.2, { color: K.blue, width: 3 });
    var gg = S.graph(g, 0, 4.2, { color: K.orange, width: 3 });
    var lf = S.tex([2.2, 3.1], 'y = x', { color: K.blue, size: 0.8, anchor: 'right' });
    var lg = S.tex([4.3, 3.2], 'y = \\tfrac{x^2}{4}', { color: K.orange, size: 0.8, anchor: 'left' });
    var reg = S.polygon((function () { var p = [], i, x; for (i = 0; i <= 60; i++) { x = 4 * i / 60; p.push([x, f(x)]); } for (i = 60; i >= 0; i--) { x = 4 * i / 60; p.push([x, g(x)]); } return p; })(), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var mf = S.graph(function (x) { return -f(x); }, 0, 4, { color: K.blue, width: 2, dash: 6 });
    var mg = S.graph(function (x) { return -g(x); }, 0, 4, { color: K.orange, width: 2, dash: 6 });
    var X = S.value(2.4);
    var outer = S.polygon(function () { return ell(X.s.v, f(X.s.v)); }, { color: K.blue, width: 2.5, fill: K.orange, fillOpacity: 0.5 });
    var inner = S.polygon(function () { return ell(X.s.v, g(X.s.v)); }, { color: K.orange, width: 2.5, fill: K.bg || '#0f1117', fillOpacity: 1 });
    var Rs = S.segment(function () { return [X.s.v, 0]; }, function () { return [X.s.v, f(X.s.v)]; }, { color: K.blue, width: 2.5 });
    var rs = S.segment(function () { return [X.s.v + 0.04, 0]; }, function () { return [X.s.v + 0.04, -g(X.s.v)]; }, { color: K.orange, width: 2.5 });
    var Rl = S.tex(function () { return [X.s.v - 0.1, f(X.s.v) * 0.8]; }, 'R', { color: K.blue, size: 0.8, anchor: 'right' });
    var rl = S.tex(function () { return [X.s.v + 0.25, -g(X.s.v) / 2 - 0.25]; }, 'r', { color: K.orange, size: 0.8, anchor: 'left' });
    var e1 = S.tex([8.4, 3.6], 'R = x,\\quad r = \\tfrac{x^2}{4}', { color: K.white, size: 0.8 });
    var e2 = S.tex([8.4, 2.3], 'S(x) = \\pi(R^2 - r^2)', { color: K.orange, size: 0.85 });
    var e3 = S.tex([8.4, 0.9], 'V = \\pi\\int_0^4 \\Big(x^2 - \\tfrac{x^4}{16}\\Big)dx', { color: K.yellow, size: 0.75 });
    var e4 = S.tex([8.4, -0.4], '= \\tfrac{128\\pi}{15} \\approx ' + S.fmt(V, 2), { color: K.yellow, size: 0.85 });
    var e5 = S.tex([8.4, -2.0], '\\pi(R - r)^2', { color: K.red, size: 0.85 });
    var x5 = S.segment([7.5, -2.3], [9.3, -1.7], { color: K.red, width: 3 });
    S.step('Miền phẳng giữa $y = x$ (xanh) và $y = \\tfrac{x^2}{4}$ (cam), $0 \\le x \\le 4$; hai đường cắt nhau tại $x = 0$ và $x = 4$.',
      [S.create([gf, gg], { dur: 1.4 }), S.fadeIn([lf, lg], { delay: 0.8 }), S.fadeIn(reg, { delay: 1 })]);
    S.step('Quay miền quanh $Ox$. Vì miền không chạm trục quay (trừ ở hai đầu), khối tạo thành <b>rỗng ở giữa</b>.',
      [S.create([mf, mg], { dur: 1.4 })]);
    S.step('Thiết diện vuông góc với $Ox$ là một <b>vòng đệm</b>: hình tròn lớn bán kính $R$ khoét đi hình tròn nhỏ bán kính $r$.',
      [S.create(outer), S.create(inner, { delay: 0.6 }), S.create([Rs, rs], { delay: 1 }), S.fadeIn([Rl, rl], { delay: 1.3 })]);
    S.step('$R$ là khoảng cách từ trục tới đường <b>xa</b> hơn, $r$ là khoảng cách tới đường <b>gần</b> hơn.',
      [S.write(e1), S.set(X, { v: 3.0 }, { delay: 0.5, dur: 1.5 })]);
    S.step('Diện tích vòng đệm = hình tròn lớn trừ hình tròn nhỏ: $S(x) = \\pi(R^2 - r^2)$.',
      [S.write(e2), S.indicate(outer, { delay: 0.8 })]);
    S.step('Tích phân: $V = \\pi\\int_0^4 \\big(x^2 - \\tfrac{x^4}{16}\\big)dx = \\tfrac{128\\pi}{15}$.',
      [S.write(e3), S.write(e4, { delay: 1.2 })]);
    S.step('Lỗi hay gặp: viết $\\pi(R - r)^2$. Sai! Phải bình phương <b>từng</b> bán kính rồi mới trừ.',
      [S.write(e5), S.create(x5, { delay: 0.8 })]);
    S.step('<b>Phương pháp vòng đệm:</b> $V = \\pi\\int_a^b \\big[R(x)^2 - r(x)^2\\big]dx$.',
      [S.indicate(e2, { dur: 1.2 }), S.indicate(e4, { delay: 0.6 })], { wait: 1.5 });
  }
});
