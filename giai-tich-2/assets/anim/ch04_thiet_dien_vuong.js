/* Hoạt hình ch04 bài 3: thiết diện vuông và chữ nhật dựng trên đáy là hình tròn x² + y² ≤ 4 */
GeoAnim.register('ch04_thiet_dien_vuong', {
  bbox: [-3.6, 5.3, 9.6, -1.7], axes: false,
  build: function (S, K) {
    // phép chiếu xiên (x, y, z) ↦ (x + 0,45y, 0,3y + z); z là chiều cao
    var P = function (x, y, z) { return [x + 0.45 * y, 0.3 * y + z]; };
    var w = function (x) { return Math.sqrt(Math.max(0, 4 - x * x)); };
    var I = function (F, a, b) { var s = 0, n = 600; for (var i = 0; i < n; i++) s += F(a + (i + 0.5) * (b - a) / n) * (b - a) / n; return s; };
    var Vsq = I(function (x) { return 4 * w(x) * w(x); }, -2, 2), Vre = I(function (x) { return 2 * w(x); }, -2, 2);
    var mo = S.value(0);   // 0: hình vuông, 1: hình chữ nhật cao 1
    var ht = function (x) { return (1 - mo.s.v) * 2 * w(x) + mo.s.v * 1; };
    var face = function (x) { return [P(x, -w(x), 0), P(x, w(x), 0), P(x, w(x), ht(x)), P(x, -w(x), ht(x))]; };
    var ax = S.arrow(P(-3, 0, 0), P(3.1, 0, 0), { color: K.grey, width: 2 });
    var axl = S.tex([3.35, -0.05], 'x', { color: K.grey, size: 0.8 });
    var base = S.polygon((function () { var p = []; for (var i = 0; i <= 72; i++) { var t = 2 * Math.PI * i / 72; p.push(P(2 * Math.cos(t), 2 * Math.sin(t), 0)); } return p; })(), { color: K.green, width: 2, fill: K.green, fillOpacity: 0.3 });
    var bl = S.text([-3.4, -1.25], 'đáy: $x^2 + y^2 \\le 4$', { color: K.green, size: 0.75, anchor: 'left' });
    var X = S.value(-0.8);
    var side = S.segment(function () { return P(X.s.v, -w(X.s.v), 0); }, function () { return P(X.s.v, w(X.s.v), 0); }, { color: K.yellow, width: 4 });
    var sl = S.tex([6.6, 4.6], function () { return 's = 2\\sqrt{4 - x^2} = ' + S.fmt(2 * w(X.s.v), 2); }, { color: K.yellow, size: 0.75 });
    var cut = S.polygon(function () { return face(X.s.v); }, { color: K.orange, width: 2.5, fill: K.orange, fillOpacity: 0.55 });
    var al = S.tex([6.6, 3.6], function () { return 'S(x) = s^2 = ' + S.fmt(4 * w(X.s.v) * w(X.s.v), 2); }, { color: K.orange, size: 0.75 });
    var slabs = [], N = 8, h = 4 / N, Rs = 0;
    for (var i = 0; i < N; i++) (function (i) { var xm = -2 + (i + 0.5) * h; Rs += 4 * w(xm) * w(xm) * h; slabs.push(S.polygon([P(xm, -w(xm), 0), P(xm, w(xm), 0), P(xm, w(xm), 2 * w(xm)), P(xm, -w(xm), 2 * w(xm))], { color: K.blue, width: 1.5, fill: K.blue, fillOpacity: 0.25 })); })(i);
    var e1 = S.tex([6.6, 2.6], '\\sum S(x_i)\\,\\Delta x = ' + S.fmt(Rs, 2), { color: K.blue, size: 0.75 });
    var e2 = S.tex([6.6, 1.6], 'V = \\int_{-2}^{2} 4(4 - x^2)\\,dx = \\tfrac{128}{3} \\approx ' + S.fmt(Vsq, 2), { color: K.yellow, size: 0.75 });
    var e3 = S.tex([6.6, 0.4], 'h = 1:\\ S = s\\cdot h,\\ V = ' + S.fmt(Vre, 2) + ' = 4\\pi', { color: K.purple, size: 0.75 });
    var e4 = S.tex([6.6, -0.9], 'V = \\int_a^b S(x)\\,dx', { color: K.yellow, size: 0.95 });
    S.step('Đáy của vật thể là hình tròn $x^2 + y^2 \\le 4$ nằm trên mặt phẳng nằm ngang.',
      [S.create(ax), S.fadeIn(axl), S.create(base, { delay: 0.5 }), S.fadeIn(bl, { delay: 1 })]);
    S.step('Cắt vuông góc với trục $Ox$ tại $x$: mặt cắt chạm đáy theo đoạn dài $s = 2\\sqrt{4 - x^2}$.',
      [S.create(side), S.write(sl, { delay: 0.5 })]);
    S.step('Mọi thiết diện là <b>hình vuông</b> cạnh $s$ dựng đứng trên đoạn đó, diện tích $S(x) = s^2 = 4(4 - x^2)$.',
      [S.create(cut), S.write(al, { delay: 0.6 })]);
    S.step('Trượt mặt cắt: hình vuông to nhất ở giữa ($s = 4$) và co về $0$ ở hai đầu.',
      [S.set(X, { v: 0 }, { dur: 1.2 }), S.set(X, { v: 1.6 }, { delay: 1.2, dur: 1.4 })]);
    S.step('Chia vật thể thành $8$ lát mỏng; mỗi lát có thể tích $\\approx S(x_i)\\,\\Delta x$.',
      [S.fadeOut([cut, side]), S.lag(slabs.map(function (s) { return S.fadeIn(s, { dur: 0.35 }); }), 0.15), S.write(e1, { delay: 1 })]);
    S.step('Lát mỏng vô hạn: $V = \\int_{-2}^{2} 4(4 - x^2)\\,dx = \\tfrac{128}{3}$.',
      [S.write(e2)]);
    S.step('Nếu thiết diện là <b>hình chữ nhật</b> cao không đổi $h = 1$ thì $S(x) = s \\cdot 1$ và $V$ chính là diện tích đáy $4\\pi$.',
      [S.fadeOut(slabs), S.set(X, { v: -0.8 }, { dur: 0.01 }), S.show([cut, side], { delay: 0.05 }), S.set(mo, { v: 1 }, { delay: 0.5, dur: 1.5 }), S.write(e3, { delay: 1.2 })]);
    S.step('<b>Ghi nhớ:</b> biết diện tích thiết diện $S(x)$ thì thể tích là $V = \\int_a^b S(x)\\,dx$.',
      [S.write(e4), S.indicate(e4, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
