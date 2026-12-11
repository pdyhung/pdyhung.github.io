/* Hoạt hình ch07 bài 5: so sánh trực tiếp 1/(n²+1) với 1/n²; so sánh giới hạn */
GeoAnim.register('ch07_so_sanh', {
  bbox: [-1.5, 7, 11.5, -1.8],
  build: function (S, K) {
    var Y = function (v) { return 5.2 * v; }, n, N = 8;
    var a = function (n) { return 1 / (n * n + 1); }, b = function (n) { return 1 / (n * n); };
    S.arrow([0, 0], [10.3, 0], { color: K.grey, width: 2, show: true });
    S.arrow([0, 0], [0, 6.2], { color: K.grey, width: 2, show: true });
    S.tex([10.7, -0.1], 'n', { color: K.grey, size: 0.8, show: true });
    for (n = 1; n <= N; n++) S.tex([n, -0.5], String(n), { color: K.grey, size: 0.6, show: true });
    var bars = [], abars = [], bp = [], ap = [], rp = [];
    for (n = 1; n <= N; n++) {
      bars.push(S.segment([n - 0.12, 0], [n - 0.12, Y(b(n))], { color: K.orange, width: 9 }));
      abars.push(S.segment([n + 0.12, 0], [n + 0.12, Y(a(n))], { color: K.blue, width: 9 }));
      rp.push(S.point([n, Y(a(n) / b(n)) ], { color: K.green, r: 6 }));
    }
    var one = S.line([0, Y(1)], [1, Y(1)], { color: K.green, width: 2.5, dash: 8 });
    var e1 = S.tex([6.5, 5.5], 'b_n = \\dfrac{1}{n^2}:\\ \\text{chuỗi } p,\\ p=2 \\text{ hội tụ}', { color: K.orange, size: 0.9 });
    var e2 = S.tex([6.5, 4.4], 'a_n = \\dfrac{1}{n^2+1}', { color: K.blue, size: 0.9 });
    var e3 = S.tex([6.5, 3.3], '0 < a_n \\le b_n \\Rightarrow \\sum a_n \\le \\sum b_n = \\tfrac{\\pi^2}{6}', { color: K.yellow, size: 0.85 });
    var e4 = S.tex([6.5, 6.4], '\\dfrac{a_n}{b_n} = \\dfrac{n^2}{n^2+1} \\to 1', { color: K.green, size: 0.95 });
    var e5 = S.tex([6.5, 1.9], '0 < c < \\infty \\Rightarrow \\sum a_n,\\ \\sum b_n \\text{ cùng hội tụ hoặc cùng phân kỳ}', { color: K.yellow, size: 0.8 });
    var e6 = S.tex([6.5, 0.8], '\\text{Ngược lại: } a_n \\ge b_n,\\ \\sum b_n \\text{ phân kỳ} \\Rightarrow \\sum a_n \\text{ phân kỳ}', { color: K.red, size: 0.75 });
    S.step('Muốn biết $\\sum \\dfrac{1}{n^2+1}$ có hội tụ không, ta so với chuỗi đã biết $\\sum \\dfrac1{n^2}$ (chuỗi $p$ với $p=2$, hội tụ).', [S.lag(bars.map(function (s) { return S.create(s, { dur: 0.4 }); }), 0.2), S.write(e1, { delay: 1 })]);
    S.step('Vẽ các số hạng $a_n = \\dfrac1{n^2+1}$ cạnh các số hạng $b_n$: cột xanh luôn thấp hơn cột cam.', [S.lag(abars.map(function (s) { return S.create(s, { dur: 0.4 }); }), 0.2), S.write(e2, { delay: 1 })]);
    S.step('Vì $0 < a_n \\le b_n$ nên tổng các $a_n$ không vượt quá tổng các $b_n$. Chuỗi bị chặn trên nên <b>hội tụ</b> (so sánh trực tiếp).', [S.write(e3), S.indicate(e3, { delay: 1.5 })]);
    S.step('Khi hai số hạng không xếp thẳng hàng như vậy, ta so tỉ số. Ở đây $\\dfrac{a_n}{b_n}$ tiến về $1$.', [S.fadeOut([].concat(bars, abars, [e1, e2, e3])), S.fadeIn(one), S.lag(rp.map(function (p) { return S.create(p, { dur: 0.4 }); }), 0.25, 0.5), S.write(e4, { delay: 1.5 })]);
    S.step('Nếu $\\lim \\dfrac{a_n}{b_n} = c$ với $0<c<\\infty$ thì hai chuỗi cùng tính chất (so sánh giới hạn).', [S.write(e5), S.indicate(one, { delay: 1 })]);
    S.step('Còn nếu $a_n \\ge b_n$ mà $\\sum b_n$ phân kỳ thì $\\sum a_n$ cũng phân kỳ.', [S.write(e6)], { wait: 1.5 });
  }
});
