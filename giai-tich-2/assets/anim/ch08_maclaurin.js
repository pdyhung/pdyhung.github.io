/* Hoạt hình ch08 bài 6: chuỗi Maclaurin của sin x */
GeoAnim.register('ch08_maclaurin', {
  bbox: [-7.5, 4, 7.5, -4], axes: true,
  build: function (S, K) {
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function clip(f, x0, x1, lo, hi) { var a = null, b = null; for (var x = x0; x <= x1 + 1e-9; x += (x1 - x0) / 700) { var y = f(x); if (isFinite(y) && y >= lo && y <= hi) { if (a === null) a = x; b = x; } } return [a, b]; }
  function GR(S, f, x0, x1, lo, hi, o) { var r = clip(f, x0, x1, lo, hi); return S.graph(f, r[0], r[1], o); }
    var Tn = function (m) { return function (x) { var s = 0; for (var k = 0; k <= m; k++) s += (k % 2 ? -1 : 1) * Math.pow(x, 2 * k + 1) / fact(2 * k + 1); return s; }; };
    var g = GR(S, Math.sin, -7.5, 7.5, -4, 4, { color: K.blue, width: 3.5 });
    var lab = S.tex([4.6, 3.3], '\\sin x', { color: K.blue, size: 0.85, anchor: 'left' });
    var T0 = GR(S, Tn(0), -7.5, 7.5, -4, 4, { color: K.green, width: 2.5 });
    var T1 = GR(S, Tn(1), -7.5, 7.5, -4, 4, { color: K.orange, width: 2.5 });
    var T2 = GR(S, Tn(2), -7.5, 7.5, -4, 4, { color: K.purple, width: 2.5 });
    var T4 = GR(S, Tn(4), -7.5, 7.5, -4, 4, { color: K.pink, width: 2.5 });
    var d = S.tex([-7.2, 3.5], 'f,\\ f\',\\ f\'\',\\ f\'\'\' \\text{ tại } 0:\\ 0,\\ 1,\\ 0,\\ -1,\\ 0,\\ 1,\\ \\dots', { color: K.yellow, size: 0.72, anchor: 'left' });
    var t1 = S.tex([-7.2, 2.7], 'x', { color: K.green, size: 0.75, anchor: 'left' });
    var t2 = S.tex([-7.2, 2.0], 'x - \\tfrac{x^3}{3!}', { color: K.orange, size: 0.75, anchor: 'left' });
    var t3 = S.tex([-7.2, 1.3], 'x - \\tfrac{x^3}{3!} + \\tfrac{x^5}{5!}', { color: K.purple, size: 0.75, anchor: 'left' });
    var fm = S.tex([-2.2, -3.3], '\\sin x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}', { color: K.white, size: 0.85, anchor: 'left' });
    var vl = S.tex([2.0, 2.4], 'R = \\infty', { color: K.yellow, size: 0.9, anchor: 'left' });
    S.step('Hàm $\\sin x$ dao động mãi. Làm sao đa thức (không dao động) bám theo được? Hãy tìm các đạo hàm tại $0$.', [S.create(g, { dur: 1.4 }), S.fadeIn(lab, { delay: 0.6 })]);
    S.step('Đạo hàm lặp theo chu kỳ 4: $0, 1, 0, -1, 0, 1, \\dots$ Hệ số bậc chẵn đều bằng $0$.', [S.write(d)]);
    S.step('Bậc 1: $x$ là tiếp tuyến tại gốc.', [S.create(T0), S.fadeIn(t1, { delay: 0.5 })]);
    S.step('Thêm $-\\tfrac{x^3}{3!}$: đường cong uốn xuống, ôm sát $\\sin x$ đến gần $x = \\pm 2$.', [S.create(T1), S.fadeIn(t2, { delay: 0.5 })]);
    S.step('Thêm $\\tfrac{x^5}{5!}$: bám đến khoảng $|x| \\approx 3$.', [S.create(T2), S.fadeIn(t3, { delay: 0.5 })]);
    S.step('Với chín số hạng ($x^9$) đồ thị bám theo hơn một chu kỳ đầy đủ. Thêm số hạng nào, vùng bám cũng rộng hơn nữa.', [S.create(T4)]);
    S.step('Cuối cùng: $\\sin x$ bằng tổng cả chuỗi với <b>mọi</b> $x$, tức bán kính hội tụ $R = \\infty$.', [S.write(fm), S.fadeIn(vl, { delay: 0.8 }), S.indicate(fm, { delay: 1.4 })], { wait: 1.5 });
  }
});
