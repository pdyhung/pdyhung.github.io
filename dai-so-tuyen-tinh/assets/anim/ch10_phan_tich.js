/* Hoạt hình ch10 bài 2: x = v + w với v ∈ V, w ∈ V⊥. */
GeoAnim.register('ch10_phan_tich', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-5, -2], d = [2 / Math.sqrt(5), 1 / Math.sqrt(5)], n = [-d[1], d[0]];
    function P(a) { return [O[0] + a[0], O[1] + a[1]]; }
    var xx = S.value(2), xy = S.value(4);
    function x() { return [xx.s.v, xy.s.v]; }
    function v() { var a = x(), t = a[0] * d[0] + a[1] * d[1]; return [t * d[0], t * d[1]]; }
    function w() { var a = x(), b = v(); return [a[0] - b[0], a[1] - b[1]]; }
    var lnV = S.segment(P([-2.6, -1.3]), P([6.4, 3.2]), { color: K.blue, width: 2 }), lnW = S.segment(P([0.9, -1.8]), P([-2.7, 5.4]), { color: K.green, width: 2 });
    var lV = S.tex(P([6, 2.45]), 'V', { color: K.blue, size: 1.1 }), lW = S.tex(P([-2.25, 3.6]), 'V^{\\perp}', { color: K.green, size: 1.1 });
    var ax = S.arrow(O, function () { return P(x()); }, { color: K.purple, width: 5 });
    var lx = S.tex(function () { var a = x(); return P([a[0] + 0.35, a[1] + 0.35]); }, '\\vec x', { color: K.purple });
    var d1 = S.segment(function () { return P(x()); }, function () { return P(v()); }, { color: K.grey, width: 2, dash: 6 });
    var d2 = S.segment(function () { return P(x()); }, function () { return P(w()); }, { color: K.grey, width: 2, dash: 6 });
    var av = S.arrow(O, function () { return P(v()); }, { color: K.blue, width: 6 });
    var aw = S.arrow(O, function () { return P(w()); }, { color: K.green, width: 6 });
    var lv = S.tex(function () { var b = v(); return P([b[0] + 0.3, b[1] - 0.45]); }, '\\vec v', { color: K.blue });
    var lw = S.tex(function () { var c = w(); return P([c[0] - 0.45, c[1] + 0.1]); }, '\\vec w', { color: K.green });
    var f1 = S.tex([4.2, 3.4], '\\vec x = \\vec v + \\vec w', { color: K.yellow, size: 1.3 });
    var f2 = S.tex([4.2, 2], '\\vec v \\in V,\\quad \\vec w \\in V^{\\perp}', { size: 1 });
    function q(a) { return a[0] * a[0] + a[1] * a[1]; }
    var f3 = S.tex([4.2, 0.2], '\\|\\vec x\\|^2 = \\|\\vec v\\|^2 + \\|\\vec w\\|^2', { size: 1 });
    var f4 = S.tex([4.2, -1.1], function () { return S.fmt(q(x()), 2) + ' = ' + S.fmt(q(v()), 2) + ' + ' + S.fmt(q(w()), 2); }, { color: K.teal, size: 1.1 });
    var f5 = S.tex([4.2, -3], '\\dim V + \\dim V^{\\perp} = n', { color: K.yellow, size: 1.2 });
    var f6 = S.tex([4.2, -4.2], '1 + 1 = 2', { size: 1 });

    S.step('Một đường thẳng $V$ và phần bù vuông góc $V^{\\perp}$ của nó trong mặt phẳng.', [S.create(lnV), S.write(lV, { delay: 0.5 }), S.create(lnW, { delay: 0.8 }), S.write(lW, { delay: 1.3 })]);
    S.step('Lấy một vectơ $\\vec x$ bất kỳ.', [S.create(ax), S.write(lx, { delay: 0.6 })]);
    S.step('Từ ngọn $\\vec x$, kẻ hai đường song song với hai trục mới, tạo thành một <b>hình chữ nhật</b>.', [S.create(d1), S.create(d2, { delay: 0.6 })]);
    S.step('Hai cạnh của hình chữ nhật là $\\vec v$ trong $V$ và $\\vec w$ trong $V^{\\perp}$, cộng lại đúng bằng $\\vec x$.', [S.create(av), S.create(aw, { delay: 0.4 }), S.write([lv, lw], { delay: 1 }), S.write(f1, { delay: 1.4 }), S.write(f2, { delay: 2 })]);
    S.step('Đường chéo và hai cạnh tuân theo định lý Pythagore.', [S.write(f3), S.write(f4, { delay: 0.8 })]);
    S.step('Cho $\\vec x$ chạy khắp nơi: cách tách luôn có và luôn duy nhất, đẳng thức luôn đúng.', [S.set(xx, { v: 5 }, { dur: 1.8 }), S.set(xy, { v: 4.5 }, { dur: 1.8 }), S.set(xx, { v: 0.5 }, { delay: 2.2, dur: 1.8 }), S.set(xy, { v: 4 }, { delay: 2.2, dur: 1.8 }), S.set(xx, { v: 4 }, { delay: 4.4, dur: 1.6 }), S.set(xy, { v: 3.5 }, { delay: 4.4, dur: 1.6 })], { wait: 0.5 });
    S.step('Số chiều cũng khớp: hai phần bù chia nhau đúng $n$ chiều của $\\mathbb{R}^n$.', [S.write(f5), S.write(f6, { delay: 0.9 }), S.indicate(f5, { delay: 1.6 })], { wait: 1 });
  }
});
