/* Hoạt hình ch04 bài 6: phương pháp vòng đệm — miền giữa y = x và y = x²/2 quay quanh Ox */
GeoAnim.register('ch04_vong_dem', {
  bbox: [-0.7, 2.7, 7.6, -2.7], axes: true,
  build: function (S, K) {
    var f = function (x) { return x; }, g = function (x) { return x * x / 2; };
    var V = 0, n = 400; for (var i = 0; i < n; i++) { var x = (i + 0.5) * 2 / n; V += Math.PI * (f(x) * f(x) - g(x) * g(x)) * 2 / n; }
    var ell = function (cx, R, rev) { var p = []; for (var i = 0; i <= 48; i++) { var t = 2 * Math.PI * (rev ? 48 - i : i) / 48; p.push([cx + 0.22 * R * Math.cos(t), R * Math.sin(t)]); } return p; };
    var th = S.value(0);
    var gf = S.graph(f, 0, 2.2, { color: K.blue, width: 3 });
    var gg = S.graph(g, 0, 2.1, { color: K.orange, width: 3 });
    var lf = S.tex([1.05, 1.55], 'y = x', { color: K.blue, size: 0.75, anchor: 'right' });
    var lg = S.tex([2.25, 1.75], 'y = \\tfrac{x^2}{2}', { color: K.orange, size: 0.75, anchor: 'left' });
    var reg = S.polygon(function () { var c = Math.cos(th.s.v), p = []; for (var i = 0; i <= 50; i++) { var x = 2 * i / 50; p.push([x, f(x) * c]); } for (i = 50; i >= 0; i--) { var x2 = 2 * i / 50; p.push([x2, g(x2) * c]); } return p; }, { color: K.green, width: 1.5, fill: K.green, fillOpacity: 0.35 });
    var mf = S.graph(function (x) { return -f(x); }, 0, 2, { color: K.blue, width: 2, dash: 6 });
    var mg = S.graph(function (x) { return -g(x); }, 0, 2, { color: K.orange, width: 2, dash: 6 });
    var X = S.value(1.3);
    var ring = S.polygon(function () { var x = X.s.v; return ell(x, f(x)).concat(ell(x, g(x), true)); }, { color: K.purple, width: 0, fill: K.purple, fillOpacity: 0.55 });
    var oR = S.polygon(function () { return ell(X.s.v, f(X.s.v)); }, { color: K.blue, width: 2.5 });
    var iR = S.polygon(function () { return ell(X.s.v, g(X.s.v)); }, { color: K.orange, width: 2.5 });
    var Rs = S.segment(function () { return [X.s.v, 0]; }, function () { return [X.s.v, f(X.s.v)]; }, { color: K.blue, width: 2 });
    var rs = S.segment(function () { return [X.s.v + 0.05, 0]; }, function () { return [X.s.v + 0.05, -g(X.s.v)]; }, { color: K.orange, width: 2 });
    var e1 = S.tex([5.5, 2.2], 'R = x,\\quad r = \\tfrac{x^2}{2}', { color: K.text, size: 0.75 });
    var e2 = S.tex([5.5, 1.2], function () { var x = X.s.v; return 'A = \\pi(R^2 - r^2) = ' + S.fmt(Math.PI * (f(x) * f(x) - g(x) * g(x)), 2); }, { color: K.purple, size: 0.75 });
    var e3 = S.tex([5.5, 0.1], 'V = \\pi\\int_0^2 \\Big(x^2 - \\tfrac{x^4}{4}\\Big)dx', { color: K.yellow, size: 0.75 });
    var e4 = S.tex([5.5, -0.95], '= \\tfrac{16\\pi}{15} \\approx ' + S.fmt(V, 3), { color: K.yellow, size: 0.75 });
    var e5 = S.tex([5.5, -2.1], 'V = \\pi\\int_a^b (R^2 - r^2)\\,dx', { color: K.yellow, size: 0.85 });
    S.step('Miền phẳng giữa $y = x$ (xanh) và $y = \\tfrac{x^2}{2}$ (cam), cắt nhau tại $x = 0$ và $x = 2$.',
      [S.create(gf), S.create(gg, { delay: 0.3 }), S.fadeIn([lf, lg], { delay: 0.8 }), S.fadeIn(reg, { delay: 1.1 })]);
    S.step('Quay miền quanh $Ox$. Miền không chạm trục quay nên khối tạo thành có một <b>lỗ rỗng</b> ở giữa.',
      [S.set(th, { v: Math.PI }, { dur: 2 }), S.create([mf, mg], { delay: 1.2 }), S.set(th, { v: 2 * Math.PI }, { delay: 2, dur: 2 })]);
    S.step('Cắt vuông góc với $Ox$ tại $x$: thiết diện là <b>vòng đệm</b>, bán kính ngoài $R$ (tới đường xa trục), bán kính trong $r$ (tới đường gần trục).',
      [S.create([oR, iR]), S.fadeIn(ring, { delay: 0.5 }), S.create([Rs, rs], { delay: 0.6 }), S.write(e1, { delay: 1 })]);
    S.step('Diện tích vòng đệm = đĩa lớn trừ đĩa nhỏ: $\\pi R^2 - \\pi r^2$.',
      [S.write(e2)]);
    S.step('Trượt mặt cắt: cả $R$ và $r$ đều thay đổi theo $x$.',
      [S.set(X, { v: 1.85 }, { dur: 1.3 }), S.set(X, { v: 0.6 }, { delay: 1.3, dur: 1.5 })]);
    S.step('Cộng các lát vòng đệm: $V = \\pi\\int_0^2 \\big(x^2 - \\tfrac{x^4}{4}\\big)dx = \\tfrac{16\\pi}{15}$.',
      [S.write(e3), S.write(e4, { delay: 1 })]);
    S.step('<b>Phương pháp vòng đệm:</b> $V = \\pi\\int_a^b (R^2 - r^2)\\,dx$. Chú ý: $R^2 - r^2 \\ne (R - r)^2$!',
      [S.write(e5), S.indicate(e5, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
