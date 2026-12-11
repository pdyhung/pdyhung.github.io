/* Hoạt hình ch07 bài 4: tiêu chuẩn tích phân với y = 1/x² — hình chữ nhật trên và dưới đường cong */
GeoAnim.register('ch07_tich_phan', {
  bbox: [-1.5, 7, 11, -1.8],
  build: function (S, K) {
    var Y = function (v) { return 5.5 * v; }, f = function (x) { return 1 / (x * x); }, k, N = 7;
    S.arrow([0, 0], [10.4, 0], { color: K.grey, width: 2, show: true });
    S.arrow([0, 0], [0, 6.6], { color: K.grey, width: 2, show: true });
    S.tex([10.7, -0.1], 'x', { color: K.grey, size: 0.8, show: true });
    var tk = []; for (k = 1; k <= N + 1; k++) tk.push(S.tex([k, -0.5], String(k), { color: K.grey, size: 0.6, show: true }));
    S.tex([-0.6, Y(1)], '1', { color: K.grey, size: 0.7, show: true });
    var gr = S.graph(function (x) { return Y(f(x)); }, 0.88, 10, { color: K.blue, width: 3.5 });
    var lab = S.tex([2.6, 4.3], 'y = \\dfrac{1}{x^2}', { color: K.blue, size: 0.95, anchor: 'left' });
    var up = [], lo = [];
    for (k = 1; k <= N; k++) up.push(S.polygon([[k, 0], [k, Y(f(k))], [k + 1, Y(f(k))], [k + 1, 0]], { color: K.orange, width: 1.5, fill: K.orange, fillOpacity: 0.35 }));
    for (k = 2; k <= N + 1; k++) lo.push(S.polygon([[k - 1, 0], [k - 1, Y(f(k))], [k, Y(f(k))], [k, 0]], { color: K.green, width: 1.5, fill: K.green, fillOpacity: 0.45 }));
    var e1 = S.tex([6.3, 5.6], '\\text{Hình chữ nhật cam: } S_N \\ge \\displaystyle\\int_1^{N+1} f\\,dx', { color: K.orange, size: 0.75 });
    var e2 = S.tex([6.3, 4.8], '\\text{Hình chữ nhật xanh lá: } S_N - f(1) \\le \\displaystyle\\int_1^{N} f\\,dx', { color: K.green, size: 0.75 });
    var e3 = S.tex([6.3, 3.5], '\\displaystyle\\int_1^\\infty \\dfrac{dx}{x^2} = 1 \\ \\Rightarrow\\ S_N \\le 1 + 1 = 2', { color: K.yellow, size: 0.9 });
    var e4 = S.tex([6.3, 2.5], '\\displaystyle\\int_1^\\infty \\dfrac{dx}{x} = \\lim \\ln b = \\infty \\ \\Rightarrow\\ \\sum \\tfrac1n \\text{ phân kỳ}', { color: K.red, size: 0.8 });
    var e5 = S.tex([6.3, 1.2], '\\sum_{n=1}^\\infty \\dfrac1{n^p} \\text{ hội tụ} \\iff p>1', { color: K.yellow, size: 1.05 });
    S.step('Xét $f(x) = \\dfrac{1}{x^2}$: dương, liên tục và giảm trên $[1; \\infty)$. Số hạng của chuỗi là $a_n = f(n)$.', [S.create(gr, { dur: 1.6 }), S.fadeIn(lab, { delay: 0.8 })]);
    S.step('Dựng hình chữ nhật rộng $1$, cao $f(k)$ trên đoạn $[k;\\,k+1]$. Chúng nằm <b>trên</b> đường cong; tổng diện tích là $S_N$.', [S.lag(up.map(function (r) { return S.fadeIn(r, { dur: 0.4 }); }), 0.3), S.write(e1, { delay: 2.6 })]);
    S.step('Dựng thêm hình chữ nhật cao $f(k)$ trên $[k-1;\\,k]$. Lần này chúng nằm <b>dưới</b> đường cong; tổng diện tích là $S_N - f(1)$.', [S.lag(lo.map(function (r) { return S.fadeIn(r, { dur: 0.4 }); }), 0.3), S.write(e2, { delay: 2.6 })]);
    S.step('Diện tích kẹp giữa: tổng $S_N$ nằm giữa hai tích phân, nên chuỗi và tích phân cùng hội tụ hoặc cùng phân kỳ.', [S.indicate(up[0], { color: K.yellow }), S.indicate(lo[0], { color: K.yellow, delay: 0.8 })]);
    S.step('Với $\\dfrac1{x^2}$ tích phân suy rộng bằng $1$ (hữu hạn), nên $S_N \\le 2$: bị chặn và tăng, vậy chuỗi hội tụ.', [S.fadeOut([e1, e2]), S.write(e3, { delay: 0.5 })]);
    S.step('Với $p=1$, tích phân $\\int_1^\\infty \\dfrac{dx}{x}$ bằng $+\\infty$: chuỗi điều hòa phân kỳ.', [S.write(e4)]);
    S.step('Tổng quát, chuỗi $p$ hội tụ khi và chỉ khi $p>1$.', [S.fadeOut([e3, e4]), S.write(e5), S.indicate(e5, { delay: 1.5 })], { wait: 1.5 });
  }
});
