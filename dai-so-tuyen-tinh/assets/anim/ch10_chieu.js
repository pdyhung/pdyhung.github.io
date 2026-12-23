/* Hoạt hình ch10 bài 4: hình chiếu là điểm gần nhất. */
GeoAnim.register('ch10_chieu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-6, -2.5], a = [2, 1], x = [2, 4.5];
    function P(c) { return [O[0] + c[0], O[1] + c[1]]; }
    var t0 = (x[0] * a[0] + x[1] * a[1]) / 5, v = [t0 * a[0], t0 * a[1]];
    var t = S.value(0.6);
    function p() { return [t.s.v * a[0], t.s.v * a[1]]; }
    function dist(c) { return Math.hypot(x[0] - c[0], x[1] - c[1]); }
    var ln = S.segment(P([-1.5, -0.75]), P([7, 3.5]), { color: K.blue, width: 3 }), lV = S.tex(P([6.3, 3.7]), 'V', { color: K.blue, size: 1.1 });
    var o = S.tex(P([-0.1, -0.5]), 'O', { color: K.muted, size: 0.9 });
    var ax = S.arrow(O, P(x), { color: K.purple, width: 5 }), lx = S.tex(P([x[0] - 0.2, x[1] + 0.45]), '\\vec x', { color: K.purple });
    var seg = S.segment(P(x), function () { return P(p()); }, { color: K.orange, width: 4, dash: 8 });
    var pt = S.point(function () { return P(p()); }, { color: K.orange, r: 7 });
    var lp = S.tex(function () { var c = p(); return P([c[0] + 0.25, c[1] - 0.45]); }, '\\vec p', { color: K.orange, visible: function () { return Math.abs(t.s.v - t0) > 0.15; } });
    var d1 = S.tex([4.3, 3.6], function () { return '\\|\\vec x - \\vec p\\| = ' + S.fmt(dist(p()), 2); }, { color: K.orange, size: 1.15 });
    var av = S.arrow(O, P(v), { color: K.green, width: 7 }), lv = S.tex(P([v[0] + 0.2, v[1] - 0.6]), '\\vec v', { color: K.green });
    var res = S.segment(P(v), P(x), { color: K.red, width: 5 });
    var rt = S.angle(P(x), P(v), P([v[0] + a[0], v[1] + a[1]]), { r: 0.45, right: true, color: K.yellow });
    var f1 = S.tex([4.3, 2.2], '\\vec x - \\vec v \\perp V', { color: K.red, size: 1.1 });
    var f2 = S.tex([4.3, 0.6], '\\|\\vec x - \\vec p\\|^2 = \\|\\vec x - \\vec v\\|^2 + \\|\\vec v - \\vec p\\|^2', { size: 0.85 });
    var f3 = S.tex([4.3, -0.8], '\\ge \\|\\vec x - \\vec v\\|^2', { color: K.yellow, size: 1 });
    var f4 = S.tex([4.3, -2.6], '\\vec v = \\dfrac{\\vec x\\cdot\\vec a}{\\vec a\\cdot\\vec a}\\,\\vec a = ' + S.fmt(t0, 2) + '\\,\\vec a', { color: K.green, size: 1 });
    var f5 = S.tex([4.3, -4], '\\vec a = (2;\\ 1),\\quad \\vec x = (2;\\ 4{,}5)', { color: K.muted, size: 0.9 });

    S.step('Một đường thẳng $V$ sinh bởi $\\vec a$, và một vectơ $\\vec x$ nằm ngoài nó.', [S.create(ln), S.write(lV, { delay: 0.5 }), S.write(o, { delay: 0.5 }), S.create(ax, { delay: 0.8 }), S.write(lx, { delay: 1.3 }), S.write(f5, { delay: 1.3 })]);
    S.step('Chọn một điểm $\\vec p$ trên $V$ và đo khoảng cách tới ngọn của $\\vec x$.', [S.create(seg), S.fadeIn(pt), S.write(lp, { delay: 0.4 }), S.write(d1, { delay: 0.8 })]);
    S.step('Trượt $\\vec p$ dọc $V$: khoảng cách giảm rồi lại tăng.', [S.set(t, { v: 3.2 }, { dur: 2.4 }), S.set(t, { v: 1 }, { delay: 2.8, dur: 1.8 })]);
    S.step('Nhỏ nhất khi đoạn nối <b>vuông góc</b> với $V$. Chân đường vuông góc là hình chiếu $\\vec v$.', [S.set(t, { v: t0 }, { dur: 1.6 }), S.create(res, { delay: 1.6 }), S.create(av, { delay: 1.7 }), S.write(lv, { delay: 2 }), S.create(rt, { delay: 2.2 }), S.write(f1, { delay: 2.4 })]);
    S.step('Vì sao? Với mọi $\\vec p$ khác, ta có một tam giác vuông: cạnh huyền luôn dài hơn cạnh góc vuông.', [S.set(t, { v: 0.5 }, { dur: 1.5 }), S.write(f2, { delay: 1.2 }), S.write(f3, { delay: 2.2 })]);
    S.step('Hệ số của hình chiếu tính bằng tích vô hướng. Lên mặt phẳng hay không gian con bất kỳ, ý tưởng vẫn y nguyên.', [S.set(t, { v: t0 }, { dur: 1.2 }), S.write(f4, { delay: 1 }), S.indicate(av, { delay: 2 })], { wait: 1 });
  }
});
