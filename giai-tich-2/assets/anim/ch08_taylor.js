/* Hoạt hình ch08 bài 1: đa thức Taylor của eˣ quanh a = 0 bám dần theo hàm số khi bậc tăng */
GeoAnim.register('ch08_taylor', {
  bbox: [-5, 6, 7, -2], axes: true,
  build: function (S, K) {
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function clip(f, x0, x1, lo, hi) { var a = null, b = null; for (var x = x0; x <= x1 + 1e-9; x += (x1 - x0) / 700) { var y = f(x); if (isFinite(y) && y >= lo && y <= hi) { if (a === null) a = x; b = x; } } return [a, b]; }
  function GR(S, f, x0, x1, lo, hi, o) { var r = clip(f, x0, x1, lo, hi); return S.graph(f, r[0], r[1], o); }
    var f = Math.exp;
    var P = function (n) { return function (x) { var s = 0; for (var k = 0; k <= n; k++) s += Math.pow(x, k) / fact(k); return s; }; };
    var g = GR(S, f, -5, 1.79, -2, 6, { color: K.blue, width: 3.5 });
    var lab = S.tex([-4.8, 5.3], 'f(x) = e^x', { color: K.blue, size: 0.85, anchor: 'left' });
    var pt = S.point([0, 1], { color: K.yellow, r: 6 });
    var P0 = GR(S, P(0), -5, 5, -2, 6, { color: K.teal, width: 3 });
    var P1 = GR(S, P(1), -5, 5, -2, 6, { color: K.green, width: 3 });
    var P2 = GR(S, P(2), -5, 5, -2, 6, { color: K.orange, width: 3 });
    var P3 = GR(S, P(3), -5, 5, -2, 6, { color: K.purple, width: 3 });
    var P5 = GR(S, P(5), -5, 5, -2, 6, { color: K.pink, width: 3 });
    var t0 = S.tex([2.2, 5.4], 'P_0(x) = 1', { color: K.teal, size: 0.8, anchor: 'left' });
    var t1 = S.tex([2.2, 4.6], 'P_1(x) = 1 + x', { color: K.green, size: 0.8, anchor: 'left' });
    var t2 = S.tex([2.2, 3.8], 'P_2(x) = 1 + x + \\frac{x^2}{2}', { color: K.orange, size: 0.8, anchor: 'left' });
    var t3 = S.tex([2.2, 2.9], 'P_3(x) = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6}', { color: K.purple, size: 0.8, anchor: 'left' });
    var t5 = S.tex([2.2, 2.0], 'P_5(x) = \\sum_{k=0}^{5} \\frac{x^k}{k!}', { color: K.pink, size: 0.8, anchor: 'left' });
    var vl = S.segment([1, 0], [1, Math.E], { color: K.yellow, width: 2, dash: 6 });
    var tv = S.tex([2.2, 0.9], 'e \\approx P_5(1) = ' + S.fmt(P(5)(1), 4), { color: K.yellow, size: 0.8, anchor: 'left' });
    var fm = S.tex([2.0, -1.0], 'P_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x-a)^k', { color: K.white, size: 0.62, anchor: 'left' });
    S.step('Ta muốn thay hàm $f(x) = e^x$ bằng một đa thức dễ tính, giống $f$ nhất có thể gần điểm $a = 0$.', [S.create(g, { dur: 1.4 }), S.fadeIn(lab, { delay: 0.6 })]);
    S.step('Bậc 0: chỉ cần đúng giá trị $f(0) = 1$. Đa thức hằng $P_0 = 1$ là xấp xỉ thô nhất.', [S.create(pt), S.create(P0, { delay: 0.4 }), S.fadeIn(t0, { delay: 0.8 })]);
    S.step('Bậc 1: thêm đúng cả đạo hàm $f\'(0) = 1$. Ta được tiếp tuyến $P_1 = 1 + x$.', [S.create(P1), S.fadeIn(t1, { delay: 0.6 })]);
    S.step('Bậc 2: khớp thêm đạo hàm cấp hai $f\'\'(0) = 1$, nên có số hạng $\\tfrac{x^2}{2!}$. Đường cong bắt đầu uốn theo $f$.', [S.create(P2), S.fadeIn(t2, { delay: 0.6 })]);
    S.step('Bậc 3 và bậc 5: mỗi bậc thêm một số hạng, vùng bám sát $f$ rộng ra.', [S.create(P3), S.fadeIn(t3, { delay: 0.6 }), S.create(P5, { delay: 1.6 }), S.fadeIn(t5, { delay: 2.2 })]);
    S.step('Tại $x = 1$: $P_5(1)$ chỉ lệch $e$ vào cỡ một phần nghìn. Xa tâm $a$, sai số lớn dần.', [S.create(vl), S.write(tv, { delay: 0.6 })]);
    S.step('Quy tắc chung: hệ số của $(x - a)^k$ là $\\tfrac{f^{(k)}(a)}{k!}$, để $P_n$ và $f$ có cùng $n$ đạo hàm đầu tại $a$.', [S.write(fm), S.indicate(fm, { delay: 1.2 })], { wait: 1.5 });
  }
});
