/* Hoạt hình ch07 bài 2: chuỗi hình học 1/2 + 1/4 + 1/8 + … bằng hình vuông chia đôi; công thức a/(1 − r) */
GeoAnim.register('ch07_hinh_hoc', {
  bbox: [-1, 5.4, 11, -2.1],
  build: function (S, K) {
    var s = 3, cols = [K.blue, K.green, K.orange, K.purple, K.teal, K.pink, K.blue, K.green], rects = [], labs = [], k;
    var xs = function (k) { return s * (1 - Math.pow(0.5, k - 1)); };
    var box = S.polygon([[0, 0], [s, 0], [s, s], [0, s]], { color: K.white, width: 3, fillOpacity: 0 });
    var one = S.tex([s / 2, s + 0.5], '\\text{diện tích} = 1', { color: K.white, size: 0.8 });
    for (k = 1; k <= 8; k++) rects.push(S.polygon([[xs(k), 0], [xs(k + 1), 0], [xs(k + 1), s], [xs(k), s]], { color: cols[k - 1], width: 1.5, fill: cols[k - 1], fillOpacity: 0.55 }));
    var lt = ['\\tfrac12', '\\tfrac14', '\\tfrac18', '\\tfrac1{16}'];
    for (k = 1; k <= 4; k++) labs.push(S.tex([(xs(k) + xs(k + 1)) / 2, s / 2], lt[k - 1], { color: K.white, size: k < 4 ? 0.9 : 0.55 }));
    var e1 = S.tex([4.3, 3.5], '\\tfrac12+\\tfrac14+\\tfrac18+\\tfrac1{16}+\\cdots = 1', { color: K.yellow, size: 0.95, anchor: 'left' });
    var e2 = S.tex([4.2, 2.3], 'a + ar + ar^2 + \\cdots + ar^{n-1} = \\dfrac{a(1-r^n)}{1-r}', { color: K.blue, size: 0.72, anchor: 'left' });
    var e3 = S.tex([4.3, 0.9], '|r|<1:\\ \\ \\displaystyle\\sum_{n=0}^{\\infty} ar^n = \\dfrac{a}{1-r}', { color: K.yellow, size: 1, anchor: 'left' });
    var e4 = S.tex([4.3, -0.4], '\\text{ở đây } a=\\tfrac12,\\ r=\\tfrac12:\\ \\dfrac{1/2}{1-1/2}=1', { color: K.green, size: 0.85, anchor: 'left' });
    var e5 = S.tex([4.3, -1.5], '|r|\\ge 1:\\ r^n \\text{ không tiến về } 0 \\Rightarrow \\text{phân kỳ}', { color: K.red, size: 0.72, anchor: 'left' });
    S.step('Bắt đầu với một hình vuông có diện tích $1$.', [S.create(box, { dur: 1 }), S.fadeIn(one, { delay: 0.5 })]);
    S.step('Cắt đôi hình vuông: tô nửa bên trái, diện tích $\\tfrac12$.', [S.fadeIn(rects[0]), S.fadeIn(labs[0], { delay: 0.4 })]);
    S.step('Cắt đôi nửa còn lại, tô phần $\\tfrac14$. Rồi tiếp tục: $\\tfrac18$, $\\tfrac1{16}$, …', [S.fadeIn(rects[1]), S.fadeIn(labs[1], { delay: 0.3 }), S.fadeIn(rects[2], { delay: 1.2 }), S.fadeIn(labs[2], { delay: 1.5 }), S.lag(rects.slice(3).map(function (r) { return S.fadeIn(r, { dur: 0.4 }); }), 0.3, 2.2), S.fadeIn(labs[3], { delay: 2.4 })]);
    S.step('Phần đã tô ngày càng lấp đầy hình vuông, nên tổng $\\tfrac12+\\tfrac14+\\tfrac18+\\cdots = 1$.', [S.write(e1), S.indicate(box, { delay: 1.2 })]);
    S.step('Đây là chuỗi hình học: số hạng đầu $a$, mỗi số hạng gấp số trước $r$ lần. Tổng $n$ số hạng đầu là $\\dfrac{a(1-r^n)}{1-r}$.', [S.write(e2)]);
    S.step('Khi $|r|<1$ thì $r^n \\to 0$ nên tổng vô hạn là $\\dfrac{a}{1-r}$.', [S.write(e3), S.indicate(e3, { delay: 1.5 })]);
    S.step('Kiểm tra: $a = r = \\tfrac12$ cho $\\dfrac{1/2}{1/2} = 1$, khớp với hình.', [S.write(e4)]);
    S.step('Nếu $|r|\\ge 1$, các số hạng không nhỏ dần về $0$ nên chuỗi phân kỳ.', [S.write(e5), S.indicate(e5, { delay: 1.2 })], { wait: 1.5 });
  }
});
