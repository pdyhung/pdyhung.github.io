/* Hoạt hình ch01 bài 5: đường thẳng = p + t·v; đường qua hai điểm; cùng công thức cho R³, Rⁿ. */
GeoAnim.register('ch01_duong_thang', {
  bbox: [-6, 6, 10, -4], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], p = [-1, 2], v = [2, 1], t = S.value(1);
    function X(s) { return [p[0] + s * v[0], p[1] + s * v[1]]; }
    var vp = S.arrow(O, p, { color: K.blue, width: 5 }), lp = S.tex([-1.0, 0.9], '\\vec p', { color: K.blue });
    var vv = S.arrow(p, X(1), { color: K.orange, width: 6 }), lv = S.tex([-0.2, 2.95], '\\vec v', { color: K.orange });
    var P0 = S.point(p, { color: K.blue, r: 6 });
    var tv = S.arrow(p, function () { return X(t.s.v); }, { color: K.yellow, width: 3.5 });
    var xt = S.arrow(O, function () { return X(t.s.v); }, { color: K.purple, width: 4 });
    var M = S.point(function () { return X(t.s.v); }, { color: K.purple, r: 7 });
    var tt = S.tex([6.2, -1.3], function () { var s = t.s.v; return LA.texV(p) + (s < -0.0001 ? ' - ' : ' + ') + '{\\color{#ffd84d}' + S.fmt(Math.abs(s), 1) + '}' + LA.texV(v) + ' = ' + LA.texV(X(s), 1); }, { size: 0.9 });
    var dots = [-2, -1, 0, 1, 2, 3].map(function (s) { return S.point(X(s), { color: K.green, r: 5 }); });
    var ln = S.line(p, X(1), { color: K.green, width: 4 });
    var eq = S.tex([6.2, -3.1], 'L = \\{\\, \\vec p + t\\vec v \\mid t \\in \\mathbb{R} \\,\\}', { color: K.green, size: 1 });
    var a = [-3, 1], b = [3, 4];                                                   // hai điểm khác nằm trên cùng đường thẳng
    var va = S.arrow(O, a, { color: K.blue, width: 4 }), vb = S.arrow(O, b, { color: K.purple, width: 4 }), ab = S.arrow(a, b, { color: K.orange, width: 7 });
    var A = S.point(a, { color: K.blue, r: 6, label: 'A', labelDir: [-0.1, 0.55] }), B = S.point(b, { color: K.purple, r: 6, label: 'B', labelDir: [-0.1, 0.55] });
    var e2 = S.tex([6.2, -1.3], '\\vec v = \\vec b - \\vec a = ' + LA.texV(b) + ' - ' + LA.texV(a) + ' = ' + LA.texV([b[0] - a[0], b[1] - a[1]]), { color: K.orange, size: 0.8 });
    var e3 = S.tex([6.2, -3.1], 'L = \\{\\, \\vec a + t(\\vec b - \\vec a) \\mid t \\in \\mathbb{R} \\,\\}', { color: K.green, size: 0.9 });
    var e4 = S.tex([2, 0.4], '\\vec x = ' + LA.texV([1, 0, 2, -1]) + ' + t' + LA.texV([2, 1, -2, 5]) + ' \\in \\mathbb{R}^4', { size: 1.1 });
    var fin = S.tex([2, 3.7], '\\vec x = \\vec p + t\\vec v', { color: K.yellow, size: 1.7 });

    S.step('Muốn vẽ một đường thẳng, trước hết cần một <b>chỗ xuất phát</b>: vectơ vị trí $\\vec p$.', [S.create(vp), S.create(P0, { delay: 0.8 }), S.write(lp, { delay: 0.8 })]);
    S.step('Rồi cần một <b>hướng đi</b>: vectơ $\\vec v$, đặt gốc tại ngọn của $\\vec p$.', [S.create(vv), S.write(lv, { delay: 0.6 })]);
    S.step('Đi $t$ lần vectơ $\\vec v$. Với $t = 1$ rồi $t = 2$, ta tới những điểm $\\vec p + t\\vec v$.',
      [S.create(tv), S.create([M, xt], { delay: 0.4 }), S.write(tt, { delay: 0.6 }), S.set(t, { v: 2 }, { delay: 1.8, dur: 1.4 })], { wait: 0.4 });
    S.step('Với $t = 0$ ta đứng tại $P$; với $t < 0$ ta đi lùi.', [S.set(t, { v: 0 }, { dur: 1.2 }), S.set(t, { v: -2 }, { delay: 1.7, dur: 1.4 })], { wait: 0.4 });
    S.step('Đánh dấu các vị trí ứng với $t = -2, -1, 0, 1, 2, 3$: chúng thẳng hàng và cách đều nhau.', [S.set(t, { v: 3 }, { dur: 3, ease: 'linear' }), S.lag(dots.map(function (d) { return S.create(d, { dur: 0.3 }); }), 0.6)]);
    S.step('Cho $t$ nhận <b>mọi</b> số thực, các điểm lấp đầy cả đường thẳng $L$.', [S.create(ln, { dur: 1.6 }), S.write(eq, { delay: 1 })]);
    S.step('Đường thẳng qua hai điểm $A$, $B$? Lấy $\\vec a$ làm chỗ xuất phát, $\\vec b - \\vec a$ làm hướng đi.',
      [S.fadeOut(dots.concat([vp, lp, vv, lv, P0, tv, xt, M, tt, eq]), { dur: 0.6 }), S.create([A, va], { delay: 0.6 }), S.create([B, vb], { delay: 1.1 }), S.create(ab, { delay: 1.9 }), S.write(e2, { delay: 2.2 }), S.write(e3, { delay: 3.2 })]);
    S.step('Công thức này dùng được trong $\\mathbb{R}^3$, $\\mathbb{R}^4$ hay $\\mathbb{R}^n$, nơi $y = mx + k$ bó tay.',
      [S.fadeOut([A, B, va, vb, ab, e2, e3, ln], { dur: 0.6 }), S.write(fin, { delay: 0.7 }), S.write(e4, { delay: 1.6 }), S.indicate(fin, { delay: 2.8 })], { wait: 1 });
  }
});
