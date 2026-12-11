/* Hoạt hình ch08 bài 2: sai số Lagrange của P₂ cho eˣ tại x = 1 */
GeoAnim.register('ch08_lagrange', {
  bbox: [-1, 4.4, 5.4, -0.4], axes: true,
  build: function (S, K) {
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function clip(f, x0, x1, lo, hi) { var a = null, b = null; for (var x = x0; x <= x1 + 1e-9; x += (x1 - x0) / 700) { var y = f(x); if (isFinite(y) && y >= lo && y <= hi) { if (a === null) a = x; b = x; } } return [a, b]; }
  function GR(S, f, x0, x1, lo, hi, o) { var r = clip(f, x0, x1, lo, hi); return S.graph(f, r[0], r[1], o); }
    var f = Math.exp, P2 = function (x) { return 1 + x + x * x / 2; };
    var xs = 1, err = f(xs) - P2(xs), M = Math.E, Rb = M * Math.pow(xs, 3) / 6;
    var R = function (t) { return Math.exp(Math.max(t, 0)) * Math.pow(Math.abs(t), 3) / 6; };
    var band = []; for (var i = 0; i <= 40; i++) { var t = 1.3 * i / 40; band.push([t, P2(t) + R(t)]); } for (i = 40; i >= 0; i--) { t = 1.3 * i / 40; band.push([t, P2(t) - R(t)]); }
    var g = GR(S, f, -1, 1.45, -0.4, 4.4, { color: K.blue, width: 3.5 });
    var p = GR(S, P2, -1, 1.45, -0.4, 4.4, { color: K.orange, width: 3 });
    var lg = S.tex([-0.9, 4.0], 'f(x) = e^x', { color: K.blue, size: 0.8, anchor: 'left' });
    var lp = S.tex([-0.9, 3.4], 'P_2(x) = 1 + x + \\frac{x^2}{2}', { color: K.orange, size: 0.8, anchor: 'left' });
    var bd = S.polygon(band, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 });
    var vl = S.segment([xs, 0], [xs, f(xs)], { color: K.white, width: 1.5, dash: 6 });
    var pf = S.point([xs, f(xs)], { color: K.blue, r: 6 });
    var pp = S.point([xs, P2(xs)], { color: K.orange, r: 6 });
    var es = S.segment([xs, P2(xs)], [xs, f(xs)], { color: K.red, width: 5 });
    var te = S.tex([2.3, 1.0], '|f(1) - P_2(1)| = ' + S.fmt(err, 4), { color: K.red, size: 0.8, anchor: 'left' });
    var tr = S.tex([2.3, 0.25], '|R_2(1)| \\le \\frac{M\\cdot 1^3}{3!} = ' + S.fmt(Rb, 3) + '\\ (M = e)', { color: K.green, size: 0.8, anchor: 'left' });
    var fm = S.tex([2.3, 2.2], '|R_n(x)| \\le \\frac{M\\,|x-a|^{n+1}}{(n+1)!}', { color: K.yellow, size: 0.9, anchor: 'left' });
    S.step('Dùng $P_2(x) = 1 + x + \\tfrac{x^2}{2}$ để xấp xỉ $e^x$. Bài toán: sai lệch tối đa là bao nhiêu?', [S.create(g, { dur: 1.2 }), S.create(p, { delay: 0.8, dur: 1.2 }), S.fadeIn(lg), S.fadeIn(lp, { delay: 0.8 })]);
    S.step('Tại $x = 1$, giá trị thật $e \\approx 2{,}7183$ còn đa thức cho $2{,}5$. Đoạn đỏ là <b>sai số thật</b>.', [S.create(vl), S.create([pf, pp], { delay: 0.5 }), S.create(es, { delay: 1 }), S.write(te, { delay: 1.2 })]);
    S.step('Thường ta không biết sai số thật. Định lý Lagrange cho một <b>cận trên</b> chỉ cần biết đạo hàm cấp $n + 1$ lớn nhất, $M$.', [S.write(fm), S.indicate(fm, { delay: 1.2 })]);
    S.step('Ở đây $f\'\'\'(t) = e^t \\le e$ trên $[0; 1]$ nên $M = e$ và sai số không vượt quá $\\tfrac{e}{6} \\approx 0{,}453$.', [S.write(tr)]);
    S.step('Dải xanh lá là cận $\\pm R(t)$ quanh $P_2$: đường cong thật luôn nằm trong dải. Cận hơi rộng hơn sai số thật nhưng luôn an toàn.', [S.fadeIn(bd, { dur: 1.5 }), S.indicate(es, { delay: 1.6 })], { wait: 1.5 });
  }
});
