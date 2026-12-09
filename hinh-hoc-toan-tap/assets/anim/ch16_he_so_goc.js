/* Hoạt hình ch16 b3: hệ số góc, đường thẳng song song và vuông góc */
GeoAnim.register('ch16_he_so_goc', {
  bbox: [-6, 5.5, 11.6, -5.5], grid: true, gridStep: 1, axes: true,
  build: function (S, K) {
    var Q = [-1, 0], Q2 = [-1, -2.6];
    var th = S.value(Math.atan(0.5) * 180 / Math.PI);
    function rad() { return th.s.v * Math.PI / 180; }
    function a() { return Math.tan(rad()); }
    function u() { return [Math.cos(rad()), Math.sin(rad())]; }
    function N(x) { return S.fmt(Math.abs(x) < 0.005 ? 0 : x, 2); }
    function at(P, k) { return function () { return [P[0] + k * u()[0], P[1] + k * u()[1]]; }; }
    var Qp = S.point(Q, { color: K.white, r: 4 });
    var d = S.segment(at(Q, -3.4), at(Q, 3.4), { color: K.blue, width: 4 });
    var dl = S.tex(at(Q, 3.9), 'd', { color: K.blue });
    var R = S.point(function () { return [Q[0] + 2, Q[1]]; }, { color: K.white, r: 3 });
    var Sp = S.point(function () { return [Q[0] + 2, Q[1] + 2 * a()]; }, { color: K.white, r: 3 });
    var legX = S.segment(Q, R, { color: K.green, width: 4 }), legY = S.segment(R, Sp, { color: K.orange, width: 4 });
    var lX = S.tex([Q[0] + 1, Q[1] - 0.55], '\\Delta x = 2', { color: K.green, size: 0.85 });
    var lY = S.tex(function () { return [Q[0] + 3.4, Q[1] + a()]; }, function () { return '\\Delta y = ' + N(2 * a()); }, { color: K.orange, size: 0.85 });
    var px = 4.4;
    var rA = S.tex([px, 4.3], function () { return 'a = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{' + N(2 * a()) + '}{2} = ' + N(a()); }, { color: K.blue, anchor: 'left', size: 0.95 });
    var rT = S.tex([px, 2.7], function () { return 'a = \\tan\\alpha,\\ \\alpha = ' + S.fmt(((th.s.v % 180) + 180) % 180, 1) + '^\\circ'; }, { color: K.white, anchor: 'left', size: 0.9 });
    var d2 = S.segment(at(Q2, -3), at(Q2, 3), { color: K.green, width: 4 });
    var d2l = S.tex(at(Q2, 3.5), "d'", { color: K.green });
    var rP = S.tex([px, 0.9], function () { return "d' \\parallel d:\\ a' = a = " + N(a()); }, { color: K.green, anchor: 'left', size: 0.95 });
    function pv() { return [-u()[1], u()[0]]; }
    var d3 = S.segment(function () { return [Q[0] + 3.4 * u()[1], Q[1] - 3.4 * u()[0]]; }, function () { return [Q[0] - 3.4 * u()[1], Q[1] + 3.4 * u()[0]]; }, { color: K.purple, width: 4 });
    var d3l = S.tex(function () { return [Q[0] - 3.9 * u()[1], Q[1] + 3.9 * u()[0]]; }, "d''", { color: K.purple });
    var Up = S.point(function () { return [Q[0] + u()[0], Q[1] + u()[1]]; }), Vp = S.point(function () { return [Q[0] + pv()[0], Q[1] + pv()[1]]; });
    var right = S.angle(Up, Q, Vp, { r: 0.6, right: true, color: K.white });
    var arU = S.arrow(Q, function () { return [Q[0] + 1, Q[1] + a()]; }, { color: K.blue, width: 4 });
    var arV = S.arrow(Q, function () { return [Q[0] - a(), Q[1] + 1]; }, { color: K.purple, width: 4 });
    var lU = S.tex(function () { return [Q[0] + 1.0 + 0.7, Q[1] + a() - 0.3]; }, '(1;\\,a)', { color: K.blue, size: 0.85 });
    var lV = S.tex(function () { return [Q[0] - a() - 0.9, Q[1] + 1.2]; }, '(-a;\\,1)', { color: K.purple, size: 0.85 });
    var rV = S.tex([px, -1.0], function () { return "d'' \\perp d:\\ a'' = \\dfrac{1}{-a} = " + N(-1 / a()); }, { color: K.purple, anchor: 'left', size: 0.95 });
    var rPr = S.tex([px, -3.0], function () { return 'a \\cdot a\'\' = ' + N(a() * (pv()[1] / pv()[0])); }, { color: K.yellow, anchor: 'left', size: 1.15 });
    var th0 = Math.atan(0.5) * 180 / Math.PI;

    S.step('Đường thẳng $d$ đi lên 1 khi sang phải 2. Hệ số góc $a$ đo độ dốc: $a = \\dfrac{\\Delta y}{\\Delta x}$ (đi lên bao nhiêu khi đi ngang một lượng).',
      [S.create(Qp), S.create(d, { delay: 0.3, dur: 1.3 }), S.write(dl, { delay: 1.2 }), S.create(R, { delay: 1.6 }), S.create(legX, { delay: 1.6 }), S.write(lX, { delay: 2 }), S.create(Sp, { delay: 2.4 }), S.create(legY, { delay: 2.4 }), S.write(lY, { delay: 2.8 }), S.write(rA, { delay: 3 })], { wait: 0.6 });
    S.step('Quay đường thẳng: dốc hơn thì $a$ lớn hơn; nằm ngang thì $a = 0$; đi xuống thì $a < 0$. Luôn có $a = \\tan\\alpha$ với $\\alpha$ là góc nghiêng so với $Ox$.',
      [S.write(rT), S.set(th, { v: 60 }, { dur: 2 }), S.set(th, { v: 0 }, { dur: 2.2, delay: 2.4 }), S.set(th, { v: -35 }, { dur: 1.8, delay: 4.8 }), S.set(th, { v: th0 }, { dur: 2.2, delay: 7 })], { wait: 0.6 });
    S.step('Vẽ thêm đường $d\'$ cùng độ nghiêng. Khi quay cả hai cùng lúc, chúng luôn <b>song song</b>: cùng hệ số góc $a\' = a$.',
      [S.create(d2, { dur: 1.3 }), S.write(d2l, { delay: 1 }), S.write(rP, { delay: 1.2 }), S.set(th, { v: 50 }, { dur: 2, delay: 2.4 }), S.set(th, { v: -20 }, { dur: 2.4, delay: 4.8 }), S.set(th, { v: th0 }, { dur: 2, delay: 7.4 })], { wait: 0.6 });
    S.step('Bây giờ vẽ đường $d\'\'$ <b>vuông góc</b> với $d$ tại $Q$. Hệ số góc của nó liên hệ thế nào với $a$?',
      [S.fadeOut([d2, d2l, rP]), S.fadeOut([legX, legY, R, Sp, lX, lY], { delay: 0.2 }), S.create(d3, { delay: 0.8, dur: 1.3 }), S.write(d3l, { delay: 1.6 }), S.create(right, { delay: 1.9 }), S.set(th, { v: 40 }, { dur: 1.8, delay: 2.4 })], { wait: 0.4 });
    S.step('Trên $d$, đi ngang $1$ thì lên $a$: vectơ $(1;\\,a)$. Quay $90^\\circ$ ngược chiều kim đồng hồ ta được $(-a;\\,1)$, nằm trên $d\'\'$.',
      [S.create(arU), S.write(lU, { delay: 0.8 }), S.create(arV, { delay: 1.4 }), S.write(lV, { delay: 2.2 })], { wait: 0.6 });
    S.step('Vậy $d\'\'$ đi ngang $-a$ thì lên $1$: hệ số góc $a\'\' = \\dfrac{1}{-a} = -\\dfrac{1}{a}$.',
      [S.write(rV, { dur: 1.6 }), S.indicate(arV, { delay: 1.4 })]);
    S.step('Cho đường thẳng quay tiếp: $a$ và $a\'\'$ đều đổi, nhưng tích $a \\cdot a\'\'$ luôn bằng $-1$.',
      [S.write(rPr, { delay: 0.3 }), S.set(th, { v: 60 }, { dur: 2, delay: 1 }), S.set(th, { v: 20 }, { dur: 2.6, delay: 3.2 }), S.set(th, { v: 45 }, { dur: 2, delay: 6 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> song song $\\Leftrightarrow a = a\'$; vuông góc $\\Leftrightarrow a \\cdot a\' = -1$ (lật ngược phân số rồi đổi dấu).',
      [S.indicate(rV), S.indicate(rPr, { delay: 0.4, dur: 1.2 }), S.indicate(right, { delay: 0.4 })], { wait: 1.2 });
  }
});
