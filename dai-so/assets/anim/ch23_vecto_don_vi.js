/* Hoạt hình ch23 bài 5: vectơ đơn vị e = v/|v|, i, j, và L·e */
GeoAnim.register('ch23_vecto_don_vi', {
  bbox: [-5, 9, 13, -3], grid: true, axes: true,
  build: function (S, K) {
    var a = 3, b = 4, L = Math.hypot(a, b), O = [0, 0];
    var e = [a / L, b / L];
    var s = S.value(1);
    var v = S.arrow(O, function () { return [s.s.v * a, s.s.v * b]; }, { color: K.blue, width: 4 });
    var ln = S.tex([-4.5, 8.0], '\\vec{v} = (3;\\; 4),\\quad |\\vec{v}| = 5', { color: K.blue, size: 1.0, anchor: 'left' });
    var I = S.arrow(O, [1, 0], { color: K.green, width: 4 });
    var J = S.arrow(O, [0, 1], { color: K.red, width: 4 });
    var li = S.tex([0.6, -0.7], '\\vec{i}', { color: K.green, size: 1 });
    var lj = S.tex([-0.7, 0.8], '\\vec{j}', { color: K.red, size: 1 });
    var h = S.arrow(O, [a, 0], { color: K.green, width: 3, dash: 8 });
    var w = S.arrow([a, 0], [a, b], { color: K.red, width: 3, dash: 8 });
    var dec = S.tex([-4.5, 6.8], '\\vec{v} = 3\\vec{i} + 4\\vec{j}', { color: K.white, size: 1.0, anchor: 'left' });
    var circ = S.circle(O, 1, { color: K.orange, width: 2, dash: 6 });
    var ee = S.arrow(O, e, { color: K.orange, width: 5 });
    var le = S.tex([1.9, 0.2], '\\vec{e}', { color: K.orange, size: 1.1 });
    var f1 = S.tex([-4.5, 5.6], '\\vec{e} = \\dfrac{1}{|\\vec{v}|}\\vec{v} = \\left(\\dfrac{3}{5};\\, \\dfrac{4}{5}\\right) = (' + S.fmt(e[0], 1) + ';\\; ' + S.fmt(e[1], 1) + ')', { color: K.orange, size: 1.0, anchor: 'left' });
    var f2 = S.tex([-4.5, 4.4], '|\\vec{e}| = \\sqrt{' + S.fmt(e[0] * e[0], 2) + ' + ' + S.fmt(e[1] * e[1], 2) + '} = ' + S.fmt(Math.hypot(e[0], e[1]), 0), { color: K.white, size: 1.0, anchor: 'left' });
    var Lm = 8;
    var big = S.arrow(O, [Lm * e[0], Lm * e[1]], { color: K.yellow, width: 4 });
    var f3 = S.tex([8.3, 3.2], '8\\vec{e} = (' + S.fmt(Lm * e[0], 1) + ';\\; ' + S.fmt(Lm * e[1], 1) + ')', { color: K.yellow, size: 1.0 });

    S.step('Vectơ $\\vec{v} = (3; 4)$ có độ dài $\\sqrt{9 + 16} = 5$.',
      [S.fadeIn(v, { dur: 1 }), S.write(ln, { delay: 0.8 })]);
    S.step('Hai vectơ đơn vị trên trục: $\\vec{i} = (1; 0)$ và $\\vec{j} = (0; 1)$, mỗi vectơ dài đúng $1$.',
      [S.create(I), S.create(J, { delay: 0.6 }), S.write([li, lj], { delay: 1.2 })]);
    S.step('Mọi vectơ đều là tổ hợp của $\\vec{i}$, $\\vec{j}$: đi $3$ lần $\\vec{i}$ rồi $4$ lần $\\vec{j}$.',
      [S.create(h, { dur: 1.2 }), S.create(w, { delay: 1.2, dur: 1.2 }), S.write(dec, { delay: 2 })]);
    S.step('Vẽ đường tròn đơn vị (bán kính $1$). Vectơ đơn vị luôn có điểm cuối nằm trên đường tròn này.',
      [S.create(circ, { dur: 1.5 })]);
    S.step('Muốn có vectơ đơn vị <b>cùng hướng</b> với $\\vec{v}$, ta thu nhỏ $\\vec{v}$ lại $|\\vec{v}| = 5$ lần.',
      [S.fadeOut([h, w, dec]), S.set(s, { v: 1 / L, dur: 3, delay: 0.5, ease: 'inOut' }), S.create(ee, { delay: 3.5 }), S.write(le, { delay: 3.8 })]);
    S.step('Vậy $\\vec{e} = \\dfrac{1}{|\\vec{v}|}\\vec{v}$, và độ dài của nó đúng bằng $1$.',
      [S.write(f1), S.write(f2, { delay: 1.5 })]);
    S.step('Ngược lại, nhân $\\vec{e}$ với $L$ ta được vectơ cùng hướng, dài $L$. Ví dụ $L = 8$.',
      [S.fadeOut(v), S.create(big, { dur: 1.6 }), S.write(f3, { delay: 1.5 })]);
    S.step('Tổng kết: vectơ đơn vị $=$ <b>hướng</b>; số nhân với nó $=$ <b>độ dài</b>. $\\vec{v} = |\\vec{v}|\\,\\vec{e}$.',
      [S.indicate([ee, f1], { dur: 1.3 })], { wait: 1.5 });
  }
});
