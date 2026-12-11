/* Hoạt hình ch08 bài 4: 1/(1+x²) = 1 − x² + x⁴ − … (chuỗi hình học công bội −x²) */
GeoAnim.register('ch08_chuoi_hh', {
  bbox: [-3.2, 2.2, 3.2, -1.6], axes: true,
  build: function (S, K) {
  function fact(k) { var r = 1; for (var i = 2; i <= k; i++) r *= i; return r; }
  function clip(f, x0, x1, lo, hi) { var a = null, b = null; for (var x = x0; x <= x1 + 1e-9; x += (x1 - x0) / 700) { var y = f(x); if (isFinite(y) && y >= lo && y <= hi) { if (a === null) a = x; b = x; } } return [a, b]; }
  function GR(S, f, x0, x1, lo, hi, o) { var r = clip(f, x0, x1, lo, hi); return S.graph(f, r[0], r[1], o); }
    var f = function (x) { return 1 / (1 + x * x); };
    var Sn = function (n) { return function (x) { var s = 0; for (var k = 0; k <= n; k++) s += Math.pow(-x * x, k); return s; }; };
    var g = GR(S, f, -3.2, 3.2, -1.6, 2.2, { color: K.blue, width: 3.5 });
    var lab = S.tex([1.0, 1.9], 'f(x) = \\dfrac{1}{1+x^2}', { color: K.blue, size: 0.8, anchor: 'left' });
    var tr = S.tex([-3.0, 1.9], '\\dfrac{1}{1-r},\\ r = -x^2', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tg = S.tex([-3.0, 1.1], '= 1 - x^2 + x^4 - x^6 + \\cdots', { color: K.white, size: 0.8, anchor: 'left' });
    var S1 = GR(S, Sn(1), -3.2, 3.2, -1.6, 2.2, { color: K.green, width: 2.5 });
    var S2 = GR(S, Sn(2), -3.2, 3.2, -1.6, 2.2, { color: K.orange, width: 2.5 });
    var S5 = GR(S, Sn(5), -3.2, 3.2, -1.6, 2.2, { color: K.pink, width: 2.5 });
    var iv = S.segment([-1, 0], [1, 0], { color: K.yellow, width: 7 });
    var ti = S.tex([0, -0.5], '|r| = x^2 < 1 \\iff |x| < 1', { color: K.yellow, size: 0.8 });
    var tv = S.tex([-3.0, -1.1], 'x = 0{,}5:\\ S_5 = ' + S.fmt(Sn(5)(0.5), 5) + ',\\ f = ' + S.fmt(f(0.5), 5), { color: K.green, size: 0.75, anchor: 'left' });
    S.step('Hàm hữu tỉ $\\tfrac{1}{1+x^2}$ có đồ thị hình chuông. Ta tìm biểu diễn của nó bằng chuỗi lũy thừa.', [S.create(g, { dur: 1.4 }), S.fadeIn(lab, { delay: 0.6 })]);
    S.step('Nhớ lại: $\\tfrac{1}{1-r} = 1 + r + r^2 + \\dots$ khi $|r| < 1$. Đặt $r = -x^2$.', [S.write(tr)]);
    S.step('Thế vào: $\\tfrac{1}{1+x^2} = 1 - x^2 + x^4 - x^6 + \\dots$ Các dấu cộng trừ xen kẽ.', [S.write(tg)]);
    S.step('$S_1 = 1 - x^2$ mới chỉ giống gần $x = 0$.', [S.create(S1)]);
    S.step('$S_2$ và $S_5$ bám sát hơn, nhưng ra xa $x = \\pm 1$ thì các đa thức tách khỏi đồ thị.', [S.create(S2), S.create(S5, { delay: 1 })]);
    S.step('Điều kiện $|r| < 1$ cho $|x| < 1$: đó là khoảng hội tụ, dù hàm số $\\tfrac{1}{1+x^2}$ xác định trên cả $\\mathbb{R}$.', [S.create(iv, { dur: 1.2 }), S.fadeIn(ti, { delay: 0.8 }), S.indicate(iv, { delay: 1.6 })]);
    S.step('Kiểm tra tại $x = 0{,}5$: $S_5$ đã gần giá trị thật đến 3 chữ số thập phân.', [S.write(tv)], { wait: 1.5 });
  }
});
