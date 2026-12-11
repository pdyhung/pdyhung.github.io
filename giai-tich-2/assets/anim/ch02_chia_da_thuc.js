/* Hoạt hình ch02 bài 2: chia đa thức trước khi tích phân: (x²+3x+5)/(x+1) = x + 2 + 3/(x+1) */
GeoAnim.register('ch02_chia_da_thuc', {
  bbox: [-6, 8, 10, -4], axes: false,
  build: function (S, K) {
    var f = function (x) { return (x * x + 3 * x + 5) / (x + 1); };
    var ax = S.arrow([-5.6, 0], [9.5, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -3.6], [0, 7.6], { color: K.muted, width: 1.5 });
    var gR = S.graph(f, -0.35, 5.5, { color: K.blue, width: 3 }), gL = S.graph(f, -5, -1.8, { color: K.blue, width: 3 });
    var va = S.line([-1, -4], [-1, 8], { color: K.muted, width: 1.5, dash: 8 });
    var q0 = S.tex([-5.8, 7.1], 'f(x) = \\dfrac{x^2+3x+5}{x+1}', { color: K.blue, size: 0.9, anchor: 'left' });
    var dv = S.tex([-5.8, 5.7], 'x^2+3x+5 = (x+1)(x+2) + 3', { color: K.yellow, size: 0.75, anchor: 'left' });
    var rs = S.tex([-5.8, 4.5], 'f(x) = x + 2 + \\dfrac{3}{x+1}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var as = S.line([-4, -2], [5.5, 7.5], { color: K.yellow, width: 2.5, dash: 10 });
    var gaps = [1, 2, 3, 4].map(function (x) { return S.segment([x, x + 2], [x, f(x)], { color: K.red, width: 3 }); });
    var lab = S.tex([2.6, 1.6], '\\dfrac{3}{x+1}\\ \\text{(phần dư)}', { color: K.red, size: 0.85, anchor: 'left' });
    var lq = S.tex([1.0, 6.9], 'y = x+2', { color: K.yellow, size: 0.85, anchor: 'left' });
    var fin = S.tex([-0.6, -1.9], '\\int f\\,dx = \\dfrac{x^2}{2} + 2x + 3\\ln|x+1| + C', { color: K.green, size: 0.9, anchor: 'left' });
    S.step('Muốn tính $\\int \\dfrac{x^2+3x+5}{x+1}\\,dx$. Tử có bậc 2, mẫu bậc 1: bậc tử không nhỏ hơn bậc mẫu nên <b>chia đa thức</b> trước.',
      [S.create([ax, ay], { dur: 0.8 }), S.create(va, { delay: 0.3 }), S.create([gR, gL], { delay: 0.5, dur: 1.4 }), S.write(q0, { delay: 1.2 })]);
    S.step('Chia $x^2+3x+5$ cho $x+1$: thương $x+2$, dư $3$, vì $(x+1)(x+2) = x^2+3x+2$.',
      [S.write(dv, { delay: 0.3 })]);
    S.step('Suy ra $f(x) = x + 2 + \\dfrac{3}{x+1}$: đồ thị tiến sát <b>đường thẳng $y = x+2$</b> (tiệm cận xiên) khi $x$ xa.',
      [S.write(rs, { delay: 0.3 }), S.create(as, { delay: 0.8, dur: 1.2 }), S.fadeIn(lq, { delay: 1.5 })]);
    S.step('Khoảng cách dọc giữa đồ thị và đường thẳng chính là phần dư $\\dfrac{3}{x+1}$, càng xa càng nhỏ.',
      [S.lag(gaps.map(function (g) { return S.create(g, { dur: 0.6 }); }), 0.3, 0.2), S.fadeIn(lab, { delay: 1.4 })]);
    S.step('Mỗi phần đều dễ tích phân: $\\int (x+2)\\,dx$ và $3\\int \\dfrac{dx}{x+1}$ cho $\\dfrac{x^2}{2}+2x+3\\ln|x+1|$.',
      [S.write(fin, { delay: 0.3 }), S.indicate(fin, { delay: 1.4 })]);
    S.step('<b>Nhớ:</b> nếu bậc tử ≥ bậc mẫu, hãy chia trước; phần dư/mẫu có bậc tử nhỏ hơn bậc mẫu mới xử lý tiếp được.',
      [S.indicate([rs, fin], { color: K.yellow })], { wait: 1.5 });
  }
});
