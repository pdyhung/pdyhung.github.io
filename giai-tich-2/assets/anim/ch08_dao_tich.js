/* Hoạt hình ch08 bài 5: tích phân từng số hạng của 1/(1+x) để được ln(1+x) */
GeoAnim.register('ch08_dao_tich', {
  bbox: [-1.4, 2.6, 5.6, -1.6], axes: true,
  build: function (S, K) {
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function clip(f, x0, x1, lo, hi) { var a = null, b = null; for (var x = x0; x <= x1 + 1e-9; x += (x1 - x0) / 700) { var y = f(x); if (isFinite(y) && y >= lo && y <= hi) { if (a === null) a = x; b = x; } } return [a, b]; }
  function GR(S, f, x0, x1, lo, hi, o) { var r = clip(f, x0, x1, lo, hi); return S.graph(f, r[0], r[1], o); }
    var g0 = function (x) { return 1 / (1 + x); };
    var f = function (x) { return Math.log(1 + x); };
    var Tn = function (n) { return function (x) { var s = 0; for (var k = 1; k <= n; k++) s += (k % 2 ? 1 : -1) * Math.pow(x, k) / k; return s; }; };
    var Gn = function (n) { return function (x) { var s = 0; for (var k = 0; k < n; k++) s += Math.pow(-x, k); return s; }; };
    var gg = GR(S, g0, -0.8, 2.6, -1.4, 2.6, { color: K.purple, width: 3 });
    var lg = S.tex([2.85, 2.2], 'g(x) = \\dfrac{1}{1+x}', { color: K.purple, size: 0.75, anchor: 'left' });
    var tg = S.tex([2.85, 1.35], '= 1 - x + x^2 - x^3 + \\cdots', { color: K.purple, size: 0.8, anchor: 'left' });
    var G3 = GR(S, Gn(4), -0.8, 1, -1.4, 2.6, { color: K.teal, width: 2.5 });
    var ar = S.polygon(function () { var pts = [[0, 0]]; for (var i = 0; i <= 40; i++) { var t = 1 * i / 40; pts.push([t, g0(t)]); } pts.push([1, 0]); return pts; }, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.3 });
    var ti = S.tex([2.85, 0.6], '\\int_0^x \\dfrac{dt}{1+t} = \\ln(1+x)', { color: K.orange, size: 0.65, anchor: 'left' });
    var tt = S.tex([2.85, -0.1], '\\int_0^x (1 - t + t^2 - \\cdots)\\,dt', { color: K.yellow, size: 0.7, anchor: 'left' });
    var tt2 = S.tex([2.85, -0.75], '= x - \\tfrac{x^2}{2} + \\tfrac{x^3}{3} - \\cdots', { color: K.yellow, size: 0.7, anchor: 'left' });
    var gf = GR(S, f, -0.8, 2.6, -1.4, 2.6, { color: K.blue, width: 3.5 });
    var lf = S.tex([2.85, -1.3], '\\ln(1+x)\\ \\text{(nét xanh dương)}', { color: K.blue, size: 0.65, anchor: 'left' });
    var T1 = GR(S, Tn(1), -0.8, 2.6, -1.4, 2.6, { color: K.green, width: 2.5 });
    var T3 = GR(S, Tn(3), -0.8, 2.6, -1.4, 2.6, { color: K.pink, width: 2.5 });
    var iv = S.segment([-1, 0], [1, 0], { color: K.yellow, width: 7 });
    var ln2 = S.tex([-1.3, 2.3], 'x = 1:\\ S_{4} = ' + S.fmt(Tn(4)(1), 4) + ',\\ \\ln 2 = ' + S.fmt(Math.log(2), 4), { color: K.white, size: 0.7, anchor: 'left' });
    S.step('Ta đã biết $\\tfrac{1}{1+x}$ là chuỗi hình học công bội $-x$, hội tụ khi $|x| < 1$.', [S.create(gg, { dur: 1.2 }), S.fadeIn(lg, { delay: 0.5 }), S.write(tg, { delay: 1 })]);
    S.step('Tổng riêng của chuỗi này (đường xanh ngọc) bám sát hàm khi $0 \\le x < 1$.', [S.create(G3)]);
    S.step('Tích phân từ $0$ đến $x$ của $\\tfrac{1}{1+t}$ là diện tích dưới đồ thị, và bằng $\\ln(1+x)$.', [S.fadeIn(ar), S.write(ti, { delay: 0.6 })]);
    S.step('Định lý: có thể lấy tích phân <b>từng số hạng</b> của chuỗi lũy thừa, bán kính hội tụ giữ nguyên.', [S.fadeOut([G3, ar]), S.write(tt), S.write(tt2, { delay: 1 })]);
    S.step('Ta được $\\ln(1+x) = x - \\tfrac{x^2}{2} + \\tfrac{x^3}{3} - \\dots$ Các tổng riêng bám dần theo đường xanh dương.', [S.create(gf), S.fadeIn(lf, { delay: 0.5 }), S.create(T1, { delay: 1 }), S.create(T3, { delay: 1.8 })]);
    S.step('Bán kính hội tụ vẫn là $R = 1$. Tại đầu mút $x = 1$ chuỗi hội tụ về $\\ln 2$ (rất chậm).', [S.create(iv), S.write(ln2, { delay: 0.8 })], { wait: 1.5 });
  }
});
