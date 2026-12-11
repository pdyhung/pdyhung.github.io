/* Hoạt hình ch02 bài 7: ∫₁^∞ dx/x² = 1 (hội tụ) và ∫₁^∞ dx/x phân kỳ */
GeoAnim.register('ch02_suy_rong', {
  bbox: [-1, 5, 11, -1.8], axes: false,
  build: function (S, K) {
    var sc = 4, bm = 10;
    var f2 = function (x) { return sc / (x * x); }, f1 = function (x) { return sc / x; };
    var tb = S.value(2), tc = S.value(1.0001);
    var B1 = function () { return tb.s.v; }, B2 = function () { return tc.s.v; };
    var reg = function (fn, B) { return function () { var p = [], n = 60, i, x, b = B(); for (i = 0; i <= n; i++) { x = 1 + (b - 1) * i / n; p.push([x, fn(x)]); } p.push([b, 0], [1, 0]); return p; }; };
    var ax = S.arrow([-0.4, 0], [10.7, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -0.3], [0, 4.7], { color: K.muted, width: 1.5 });
    var l1 = S.tex([1, -0.4], '1', { color: K.muted, size: 0.8 }), lx = S.tex([10.8, -0.35], 'x', { color: K.muted, size: 0.85 });
    var g2 = S.graph(f2, 1, bm, { color: K.blue, width: 3.5 });
    var t2 = S.tex([3.2, 3.6], 'y = \\dfrac{1}{x^2}', { color: K.blue, size: 0.95, anchor: 'left' });
    var R1 = S.polygon(reg(f2, B1), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var q = S.tex([-0.8, -1.2], '\\int_1^{\\infty}\\dfrac{dx}{x^2} = \\;?\\quad\\text{(miền kéo dài vô hạn)}', { color: K.green, size: 0.85, anchor: 'left' });
    var dy = S.tex([-0.8, -1.2], function () { var b = B1(); return '\\int_1^{' + S.fmt(b, 1) + '}\\dfrac{dx}{x^2} = 1-\\dfrac{1}{' + S.fmt(b, 1) + '} = ' + S.fmt(1 - 1 / b, 3); }, { color: K.green, size: 0.9, anchor: 'left' });
    var lim = S.tex([-0.8, -1.2], '\\lim_{b\\to\\infty}\\Big(1-\\dfrac1b\\Big) = 1 \\;\\Rightarrow\\; \\int_1^{\\infty}\\dfrac{dx}{x^2} = 1\\ \\text{(hội tụ)}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var g1 = S.graph(f1, 1, bm, { color: K.orange, width: 3.5 });
    var t1 = S.tex([6.5, 2.0], 'y = \\dfrac{1}{x}', { color: K.orange, size: 0.95, anchor: 'left' });
    var R2 = S.polygon(reg(f1, B2), { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.4 });
    var dl = S.tex([-0.8, -1.2], function () { var b = B2(); return '\\int_1^{' + S.fmt(b, 1) + '}\\dfrac{dx}{x} = \\ln ' + S.fmt(b, 1) + ' = ' + S.fmt(Math.log(b), 3); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var div = S.tex([-0.8, -1.2], '\\lim_{b\\to\\infty}\\ln b = +\\infty \\;\\Rightarrow\\; \\int_1^{\\infty}\\dfrac{dx}{x}\\ \\text{phân kỳ}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var rule = S.tex([-0.8, -1.2], '\\int_1^{\\infty}\\dfrac{dx}{x^p}\\ \\begin{cases}\\text{hội tụ nếu } p>1\\\\ \\text{phân kỳ nếu } p\\le 1\\end{cases}', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Diện tích dưới $y = \\dfrac{1}{x^2}$ với $x \\ge 1$: miền kéo dài mãi sang phải. Liệu diện tích có hữu hạn?',
      [S.create([ax, ay], { dur: 0.8 }), S.fadeIn([l1, lx], { delay: 0.5 }), S.create(g2, { delay: 0.5, dur: 1.5 }), S.fadeIn(t2, { delay: 1.3 }), S.write(q, { delay: 1.5 })]);
    S.step('Ta <b>cắt</b> miền tại $x = b$ rồi cho $b$ lớn dần. Với $b = 2$, diện tích là $1 - \\dfrac12 = 0{,}5$.',
      [S.fadeOut(q, { dur: 0.3 }), S.fadeIn(R1, { delay: 0.3 }), S.write(dy, { delay: 0.4 })]);
    S.step('Kéo $b$ ra xa: $b = 5$, rồi $b = 10$. Phần diện tích thêm vào ngày càng nhỏ, tổng tiến sát $1$.',
      [S.set(tb, { v: 5 }, { dur: 2.2, delay: 0.3 }), S.set(tb, { v: 10 }, { dur: 2.2, delay: 2.6 })]);
    S.step('Diện tích cắt đến $b$ là $1 - \\dfrac1b$ tiến tới $1$. Vậy <b>tích phân suy rộng hội tụ</b> và bằng $1$.',
      [S.fadeOut(dy, { dur: 0.3 }), S.write(lim, { delay: 0.3 }), S.indicate(R1, { delay: 1.5 })]);
    S.step('So sánh với $y = \\dfrac1x$: đồ thị giảm chậm hơn. Cũng cắt tại $x = b$ và cho $b$ tăng.',
      [S.fadeOut([lim, R1, g2, t2], { dur: 0.4 }), S.create(g1, { delay: 0.5, dur: 1.2 }), S.fadeIn([t1, R2], { delay: 1.4 }), S.write(dl, { delay: 1.5 })]);
    S.step('Lần này diện tích $\\ln b$ <b>tăng mãi</b>, không bị chặn: $b = 3$, $b = 10$, và còn tiếp tục.',
      [S.set(tc, { v: 3 }, { dur: 1.8, delay: 0.3 }), S.set(tc, { v: 10 }, { dur: 2.2, delay: 2.3 })]);
    S.step('Giới hạn là $+\\infty$ nên $\\int_1^{\\infty}\\dfrac{dx}{x}$ <b>phân kỳ</b>, dù hai đồ thị trông gần giống nhau.',
      [S.fadeOut(dl, { dur: 0.3 }), S.write(div, { delay: 0.3 }), S.indicate(R2, { delay: 1.3 })]);
    S.step('<b>Quy tắc:</b> $\\int_1^{\\infty} x^{-p}\\,dx$ hội tụ khi và chỉ khi $p > 1$.',
      [S.fadeOut(div, { dur: 0.3 }), S.write(rule, { delay: 0.3 }), S.indicate(rule, { delay: 1.3 })], { wait: 1.5 });
  }
});
