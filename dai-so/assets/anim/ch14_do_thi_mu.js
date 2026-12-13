/* Hoạt hình ch14 bài 5: đồ thị y = a·b^x — qua (0; a), tiệm cận y = 0, tăng/giảm theo b, cuối cùng vượt hàm tuyến tính */
GeoAnim.register('ch14_do_thi_mu', {
  bbox: [-6, 9, 10, -1.5], axes: true,
  build: function (S, K) {
    var YT = 8.7;
    function curve(fn, x0, x1, n) { var a = []; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = fn(x); if (y <= YT) a.push([x, y]); } return a; }
    var p2 = function (x) { return Math.pow(2, x); };
    var g2 = S.path(curve(p2, -6, 4, 200), { color: K.blue, width: 3 });
    var l2 = S.tex([-4.6, 6.6], 'y=2^{x}', { color: K.blue, size: 1.1 });
    var P1 = S.point([0, 1], { color: K.yellow, r: 6, label: '(0;1)', labelDir: [0.9, 0.5] });
    var t = S.value(0);
    var Pm = S.point(function () { return [t.s.v, p2(t.s.v)]; }, { color: K.yellow, r: 6 });
    var asy = S.segment([-6, 0], [10, 0], { color: K.yellow, dash: 8, width: 2 });
    var rd = S.tex([-3.4, 3.8], function () { return '2^{' + S.fmt(t.s.v, 1) + '}\\approx ' + S.fmt(p2(t.s.v), 3); }, { color: K.yellow, size: 1.0 });
    var al = S.tex([7.5, 0.7], 'y=0', { color: K.yellow, size: 0.95 });
    var a = S.value(1), b = S.value(2);
    var fam = S.path(function () { return curve(function (x) { return a.s.v * Math.pow(b.s.v, x); }, -6, 5, 220); }, { color: function () { return b.s.v < 1 ? K.red : K.green; }, width: 3.5 });
    var Pa = S.point(function () { return [0, a.s.v]; }, { color: K.yellow, r: 7 });
    var form = S.tex([-3.4, 8.0], function () { return 'y=' + S.fmt(a.s.v, 1) + '\\cdot ' + S.fmt(b.s.v, 2) + '^{x}'; }, { color: K.green, size: 1.15 });
    var xc = 2.4449, Lf = function (x) { return x + 3; };
    var ex = S.path(curve(p2, -3, 4, 200), { color: K.blue, width: 3 });
    var ln = S.segment([-3, 0], [5.6, 8.6], { color: K.orange, width: 3 });
    var lnl = S.tex([-2.2, 2.6], 'y=x+3', { color: K.orange, size: 1.0 });
    var X = S.point([xc, p2(xc)], { color: K.yellow, r: 7 });
    var xl = S.tex([xc - 1.7, p2(xc) + 1.2], 'x\\approx ' + S.fmt(xc, 2), { color: K.yellow, size: 1.0 });
    var cmp = S.tex([-1.3, 7.4], '2^{x}>x+3\\ \\text{khi } x>' + S.fmt(xc, 2), { color: K.yellow, size: 1.0 });
    var sm = S.tex([-1.5, 7.6], 'y=a\\cdot b^{x}:\\ (0;a),\\ y=0', { color: K.yellow, size: 1.05 });
    var sm2 = S.tex([-1.5, 6.3], 'b>1\\text{ tăng};\\ 0<b<1\\text{ giảm}', { color: K.green, size: 1.0 });

    S.step('Đồ thị $y=2^{x}$ đi lên, cong dốc dần và luôn đi qua điểm $(0;1)$ vì $2^{0}=1$.',
      [S.create(g2, { dur: 1.8 }), S.write(l2, { delay: 1.0 }), S.create(P1, { delay: 1.4 })]);
    S.step('Đi về bên trái, $x$ càng âm thì $2^{x}$ càng nhỏ nhưng <b>không bao giờ bằng 0</b>: trục $Ox$ là tiệm cận ngang.',
      [S.create(asy), S.fadeIn([Pm, rd, al], { delay: 0.4 }), S.set(t, { v: -5, dur: 3.5, delay: 0.8, ease: 'inOut' })]);
    S.step('Đổi cơ số $b>1$ bất kỳ, đồ thị vẫn qua $(0;1)$, chỉ dốc hơn hay thoải hơn.',
      [S.fadeOut([Pm, rd], { dur: 0.4 }), S.set(g2, { opacity: 0.3, dur: 0.5 }), S.fadeIn([fam, form], { delay: 0.5 }), S.set(b, { v: 3, dur: 1.4, delay: 0.6 }), S.set(b, { v: 1.3, dur: 1.6, delay: 2.1 }), S.set(b, { v: 2, dur: 1.2, delay: 3.8 })]);
    S.step('Khi $0<b<1$ đồ thị <b>đi xuống</b>: $\\left(\\tfrac12\\right)^{x}=2^{-x}$ là phản chiếu của $2^{x}$ qua trục $Oy$.',
      [S.set(b, { v: 0.5, dur: 2 }), S.indicate(fam, { delay: 2.2 })]);
    S.step('Hệ số $a$ quyết định giao điểm với trục $Oy$: đồ thị $y=a\\cdot 2^{x}$ luôn qua $(0;a)$.',
      [S.set(b, { v: 2, dur: 1 }), S.fadeIn(Pa, { delay: 0.5 }), S.set(a, { v: 3, dur: 1.5, delay: 1 }), S.set(a, { v: 0.5, dur: 1.5, delay: 2.7 })]);
    S.step('Hàm mũ cuối cùng vượt mọi hàm tuyến tính: $2^{x}>x+3$ từ $x\\approx ' + S.fmt(xc, 2) + '$ trở đi.',
      [S.fadeOut([fam, form, Pa, g2], { dur: 0.5 }), S.create(ex, { delay: 0.5, dur: 1.4 }), S.create(ln, { delay: 0.9 }), S.write(lnl, { delay: 1.4 }), S.create(X, { delay: 2.2 }), S.write(xl, { delay: 2.4 }), S.write(cmp, { delay: 2.8 })]);
    S.step('Tổng kết: $y=a\\cdot b^{x}$ qua $(0;a)$, tiệm cận $y=0$; $b>1$ tăng, $0<b<1$ giảm.',
      [S.fadeOut([ln, lnl, X, xl, cmp, l2], { dur: 0.5 }), S.write(sm, { delay: 0.6 }), S.write(sm2, { delay: 1.4 }), S.indicate(sm, { delay: 2.4 })], { wait: 1.2 });
  }
});
