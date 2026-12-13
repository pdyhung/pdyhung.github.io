/* Hoạt hình ch11 bài 4: nghiệm hệ = giao điểm; parabol-đường thẳng (Δ) và đường tròn-hypebol */
GeoAnim.register('ch11_he_bac_hai', {
  bbox: [-8, 7, 13, -6.5], axes: 'numbers',
  build: function (S, K) {
    function curve(f, x0, x1, ymin, ymax) { var pts = [], n = 200; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (y >= ymin && y <= ymax) pts.push([x, y]); } return pts; }

    var f = function (x) { return x * x - 4 * x + 3; };
    var n = S.value(-1);
    var disc = function () { return 13 + 4 * n.s.v; };
    var par = S.path(curve(f, -2, 6, -6.4, 6.4), { color: K.blue, width: 3 });
    var pt = S.tex([-5.2, 5.6], 'y = x^2 - 4x + 3', { color: K.blue, size: 0.95 });
    var line = S.path(function () { return [[-8, -8 + n.s.v], [8, 8 + n.s.v]].map(function (p) { return p; }); }, { color: K.green, width: 3 });
    var lt = S.tex([-5.2, 4.5], function () { return 'y = x ' + (n.s.v >= 0 ? '+' : '-') + ' ' + S.fmt(Math.abs(n.s.v), 2); }, { color: K.green, size: 0.95 });
    var rt = function (sgn) { return function () { var d = disc(); return d < -1e-9 ? [99, 99] : [(5 + sgn * Math.sqrt(Math.max(d, 0))) / 2, 0]; }; };
    var G1 = S.point(function () { var x = rt(-1)()[0]; return x > 90 ? [99, 99] : [x, x + n.s.v]; }, { color: K.yellow, r: 7, visible: function () { return disc() > -1e-9; } });
    var G2 = S.point(function () { var x = rt(1)()[0]; return x > 90 ? [99, 99] : [x, x + n.s.v]; }, { color: K.yellow, r: 7, visible: function () { return disc() > 1e-9; } });
    var dt = S.tex([-5.2, 3.2], function () { return '\\Delta = ' + S.fmt(disc(), 2); }, { color: K.orange, size: 0.95 });
    var cnt = S.tex([-5.2, 2.1], function () { var d = disc(); return d > 1e-6 ? '\\text{2 nghiệm}' : (d > -1e-6 ? '\\text{1 nghiệm (tiếp xúc)}' : '\\text{vô nghiệm}'); }, { color: K.yellow, size: 0.95 });
    var eqn = S.tex([-5.2, 1.0], 'x^2 - 5x + 3 - n = 0', { color: K.orange, size: 0.85 });
    var circ = S.circle([0, 0], 5, { color: K.purple, width: 3 });
    var ct = S.tex([10.3, 5.6], 'x^2 + y^2 = 25', { color: K.purple, size: 0.95 });
    var hp = function (sg) { var pts = [], i; for (i = -40; i <= 40; i++) { var u = i * 1.6 / 40; pts.push([sg * Math.sqrt(7) * Math.cosh(u), Math.sqrt(7) * Math.sinh(u)]); } return pts; };
    var hy1 = S.path(hp(1), { color: K.teal, width: 3 });
    var hy2 = S.path(hp(-1), { color: K.teal, width: 3 });
    var ht = S.tex([10.3, 4.6], 'x^2 - y^2 = 7', { color: K.teal, size: 0.95 });
    var X2 = (25 + 7) / 2, Y2 = (25 - 7) / 2, xs = Math.sqrt(X2), ys = Math.sqrt(Y2);
    var Q = [[xs, ys], [xs, -ys], [-xs, ys], [-xs, -ys]].map(function (p) { return S.point(p, { color: K.yellow, r: 7 }); });
    var sol = S.tex([10.3, 3.2], 'x^2 = ' + X2 + ',\\; y^2 = ' + Y2, { color: K.yellow, size: 0.9 });
    var sol2 = S.tex([10.3, 2.1], '(\\pm ' + xs + ';\\, \\pm ' + ys + ')', { color: K.yellow, size: 0.95 });
    var fin = S.tex([10.3, 0.9], '\\text{nghiệm} = \\text{giao điểm}', { color: K.yellow, size: 1 });
    S.step('Một hệ có phương trình bậc hai: parabol $y = x^2 - 4x + 3$ và đường thẳng $y = x - 1$. <b>Nghiệm của hệ chính là giao điểm</b> của hai đồ thị.',
      [S.create(par, { dur: 1.6 }), S.write(pt, { delay: 0.6 }), S.create(line, { dur: 1.2, delay: 1.4 }), S.write(lt, { delay: 1.6 })]);
    S.step('Hai đồ thị cắt nhau tại $(1; 0)$ và $(4; 3)$: hệ có <b>hai nghiệm</b>.',
      [S.fadeIn([G1, G2, dt, cnt, eqn]), S.indicate([G1, G2], { delay: 0.6 })]);
    S.step('Hạ đường thẳng xuống (giảm $n$): hai giao điểm tiến lại gần nhau. $\\Delta = 13 + 4n$ giảm dần.',
      [S.set(n, { v: -3.25, dur: 3.5, delay: 0.3, ease: 'inOut' })]);
    S.step('Khi $\\Delta = 0$ hai nghiệm trùng nhau: đường thẳng <b>tiếp xúc</b> parabol, hệ có đúng một nghiệm.',
      [S.indicate(G1, { dur: 1.2 })]);
    S.step('Hạ thêm nữa thì $\\Delta < 0$: đường thẳng nằm ngoài parabol, hệ <b>vô nghiệm</b>.',
      [S.set(n, { v: -5.5, dur: 2.6, delay: 0.3, ease: 'inOut' })]);
    S.step('Trường hợp hai biến cùng bình phương: đường tròn $x^2 + y^2 = 25$ và hypebol $x^2 - y^2 = 7$.',
      [S.fadeOut([par, line, pt, lt, dt, cnt, eqn, G1, G2]), S.create(circ, { delay: 0.5 }), S.write(ct, { delay: 0.5 }), S.create([hy1, hy2], { delay: 1.2, dur: 1.6 }), S.write(ht, { delay: 1.4 })]);
    S.step('Cộng hai phương trình: $2x^2 = 32$, nên $x^2 = ' + X2 + '$; trừ ra $y^2 = ' + Y2 + '$. Mỗi bình phương cho hai giá trị: có <b>bốn nghiệm</b>.',
      [S.write(sol), S.create(Q, { delay: 0.8 }), S.write(sol2, { delay: 1.4 })]);
    S.step('Tóm lại: nghiệm của hệ là các giao điểm; số nghiệm có thể là $0$, $1$, $2$ hay $4$, và $\\Delta$ cho biết khi thế.',
      [S.write(fin), S.indicate(Q, { delay: 1 })], { wait: 1.5 });
  }
});
