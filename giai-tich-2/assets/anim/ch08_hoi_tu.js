/* Hoạt hình ch08 bài 3: tổng riêng của Σ xⁿ bám theo 1/(1−x) trong (−1; 1) và bung ra ngoài */
GeoAnim.register('ch08_hoi_tu', {
  bbox: [-3.2, 4.2, 3.2, -2.4], axes: true,
  build: function (S, K) {
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function clip(f, x0, x1, lo, hi) { var a = null, b = null; for (var x = x0; x <= x1 + 1e-9; x += (x1 - x0) / 700) { var y = f(x); if (isFinite(y) && y >= lo && y <= hi) { if (a === null) a = x; b = x; } } return [a, b]; }
  function GR(S, f, x0, x1, lo, hi, o) { var r = clip(f, x0, x1, lo, hi); return S.graph(f, r[0], r[1], o); }
    var f = function (x) { return 1 / (1 - x); };
    var Sn = function (n) { return function (x) { var s = 0; for (var k = 0; k <= n; k++) s += Math.pow(x, k); return s; }; };
    var g = GR(S, f, -3.2, 0.76, -1.8, 4.2, { color: K.blue, width: 3.5 });
    var lab = S.tex([-3.0, 3.6], '\\dfrac{1}{1-x}', { color: K.blue, size: 0.85, anchor: 'left' });
    var S1 = GR(S, Sn(1), -3.2, 3.2, -1.8, 4.2, { color: K.green, width: 2.5 });
    var S2 = GR(S, Sn(2), -3.2, 3.2, -1.8, 4.2, { color: K.teal, width: 2.5 });
    var S4 = GR(S, Sn(4), -3.2, 3.2, -1.8, 4.2, { color: K.orange, width: 2.5 });
    var S8 = GR(S, Sn(8), -3.2, 3.2, -1.8, 4.2, { color: K.pink, width: 2.5 });
    var iv = S.segment([-1, 0], [1, 0], { color: K.yellow, width: 7 });
    var ti = S.tex([0, -0.6], 'R = 1:\\ (-1;\\,1)', { color: K.yellow, size: 0.85 });
    var s5 = Sn(5);
    var ta = S.tex([-2.3, -1.2], 'x = 0{,}5:\\ S_5 = ' + S.fmt(s5(0.5), 4) + ' \\to 2', { color: K.green, size: 0.75, anchor: 'left' });
    var tb = S.tex([-2.3, -1.8], 'x = 1{,}5:\\ S_5 = ' + S.fmt(s5(1.5), 2) + ',\\ S_{10} = ' + S.fmt(Sn(10)(1.5), 1) + ' \\to \\infty', { color: K.red, size: 0.75, anchor: 'left' });
    S.step('Chuỗi lũy thừa $\\sum x^n = 1 + x + x^2 + \\dots$ có tổng riêng là các đa thức. Câu hỏi: với $x$ nào chúng tiến về một số cố định?', [S.create(g, { dur: 1.3 }), S.fadeIn(lab, { delay: 0.6 })]);
    S.step('$S_1 = 1 + x$ và $S_2 = 1 + x + x^2$: gần $x = 0$ chúng đã sát $\\tfrac{1}{1-x}$.', [S.create(S1), S.create(S2, { delay: 0.8 })]);
    S.step('Thêm số hạng: $S_4$ rồi $S_8$ bám sát đường xanh trên một khoảng rộng dần quanh $0$.', [S.create(S4), S.create(S8, { delay: 1 })]);
    S.step('Nhưng chúng không bám nổi khi $|x| \\ge 1$. Phần hội tụ chính là khoảng $(-1; 1)$, tức <b>bán kính hội tụ</b> $R = 1$.', [S.create(iv, { dur: 1.2 }), S.fadeIn(ti, { delay: 0.8 }), S.indicate(iv, { delay: 1.6 })]);
    S.step('Số học xác nhận: tại $x = 0{,}5$ tổng riêng tiến về $2$; tại $x = 1{,}5$ chúng tăng vô hạn.', [S.write(ta), S.write(tb, { delay: 1.2 })]);
    S.step('Với mọi chuỗi lũy thừa $\\sum c_n (x - a)^n$ chỉ xảy ra ba khả năng: $R = 0$, $R = \\infty$, hoặc $0 < R < \\infty$ (đầu mút phải xét riêng).', [S.indicate(iv, { dur: 1.2 })], { wait: 2 });
  }
});
