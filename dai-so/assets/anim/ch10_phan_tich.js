/* Hoạt hình ch10 bài 4: giải phương trình bậc hai bằng phân tích thành nhân tử — tích bằng 0 */
GeoAnim.register('ch10_phan_tich', {
  bbox: [-8, 9, 12, -7], axes: 'numbers',
  build: function (S, K) {
    var f1 = function (x) { return x * x - 5 * x + 6; };
    var f2 = function (x) { return 2 * x * x + 5 * x - 3; };
    // tìm hai số m, n có tổng s và tích p (số nguyên)
    function pair(s, p) { for (var m = -30; m <= 30; m++) { var n = s - m; if (m * n === p) return [m, n]; } return null; }
    function lin(r) { return r === 0 ? 'x' : (r > 0 ? 'x-' + r : 'x+' + (-r)); }
    var mn = pair(-5, 6).sort(function (u, v) { return v - u; });
    var r1 = -mn[0], r2 = -mn[1];    // 2, 3
    var par1 = S.graph(f1, -0.5, 5.3, { color: K.blue, width: 3 });
    var L1 = S.graph(function (x) { return x - r1; }, -0.5, 5.3, { color: K.green, width: 2 });
    var L2 = S.graph(function (x) { return x - r2; }, -0.5, 5.3, { color: K.orange, width: 2 });
    var e1 = S.tex([7.8, 6.5], 'x^2-5x+6=0', { color: K.blue, size: 1.1 });
    var Z1 = S.point([r1, 0], { color: K.yellow, r: 6, label: '' + r1, labelDir: [0, -0.8] });
    var Z2 = S.point([r2, 0], { color: K.yellow, r: 6, label: '' + r2, labelDir: [0, -0.8] });
    var e2 = S.tex([7.8, 5.0], '(' + lin(r1) + ')(' + lin(r2) + ')=0', { color: K.white, size: 1.1 });
    var T = S.value(0.2);
    var P = S.point(function () { return [T.s.v, f1(T.s.v)]; }, { color: K.red, r: 6 });
    var pd = S.segment(function () { return [T.s.v, 0]; }, function () { return [T.s.v, f1(T.s.v)]; }, { color: K.red, dash: 6, width: 2 });
    var ro = S.tex([5.5, -4.2], function () {
      var t = T.s.v;
      return '(x-' + r1 + ')(x-' + r2 + ')=(' + S.fmt(t - r1, 2) + ')\\cdot(' + S.fmt(t - r2, 2) + ')=' + S.fmt(f1(t), 2);
    }, { color: function () { return Math.abs(f1(T.s.v)) < 0.05 ? K.yellow : K.white; }, size: 1 });
    var e3 = S.tex([7.8, 3.7], 'x=' + r1 + '\\ \\text{ hoặc }\\ x=' + r2, { color: K.yellow, size: 1.2 });
    var rule = S.tex([7.8, 2.2], 'A\\cdot B=0\\Rightarrow A=0\\ \\text{ hoặc }\\ B=0', { color: K.green, size: 0.9 });
    // phần 2: 2x^2 + 5x - 3
    var a = 2, b = 5, c = -3, ac = a * c, q = pair(b, ac).sort(function (u, v) { return v - u; }), m = q[0], n = q[1];   // 6 và -1
    var par2 = S.graph(f2, -3.6, 1.6, { color: K.blue, width: 3 });
    var g1 = S.tex([7.8, 6.5], '2x^2+5x-3=0', { color: K.blue, size: 1.1 });
    var g2 = S.tex([7.8, 5.2], 'mn=' + ac + ',\\ m+n=' + b, { color: K.yellow, size: 0.95 });
    var g3 = S.tex([7.8, 4.0], 'm=' + m + ',\\ n=' + n, { color: K.yellow, size: 0.95 });
    var g4 = S.tex([7.8, 2.8], '2x^2+' + m + 'x' + (n < 0 ? '-' : '+') + (Math.abs(n) === 1 ? '' : Math.abs(n)) + 'x-3', { size: 0.95 });
    var g5 = S.tex([7.8, 1.6], '2x(x+3)-(x+3)=0', { size: 0.95 });
    var g6 = S.tex([7.8, 0.4], '(x+3)(2x-1)=0', { color: K.white, size: 1.1 });
    var h1 = -3, h2 = 0.5;
    var g7 = S.tex([7.8, -2.4], 'x=' + h1 + '\\ \\text{ hoặc }\\ x=\\tfrac{1}{2}', { color: K.yellow, size: 1.1 });
    var W1 = S.point([h1, 0], { color: K.yellow, r: 6, label: '-3', labelDir: [-0.9, 0.8] });
    var W2 = S.point([h2, 0], { color: K.yellow, r: 6, label: '\\tfrac12', labelDir: [0.9, 0.8] });
    var sum1 = S.tex([7.8, 6.0], 'x^2+bx+c=(x+m)(x+n)', { color: K.white, size: 1 });
    var sum2 = S.tex([7.8, 4.7], 'm+n=b,\\ \\ m\\cdot n=c', { color: K.yellow, size: 1 });
    var sum3 = S.tex([7.8, 3.4], 'mn=ac,\\ m+n=b', { color: K.green, size: 0.95 });

    S.step('Giải $x^2 - 5x + 6 = 0$ nghĩa là tìm $x$ để $y = x^2 - 5x + 6$ bằng $0$: đó là chỗ parabol <b>cắt trục hoành</b>.',
      [S.create(par1, { dur: 1.8 }), S.write(e1, { delay: 0.8 })]);
    S.step('Parabol cắt $Ox$ tại hai điểm, hoành độ là $' + r1 + '$ và $' + r2 + '$. Nhưng không có đồ thị, ta tìm chúng bằng đại số thế nào?',
      [S.create([Z1, Z2], { dur: 0.8 })]);
    S.step('Phân tích vế trái: tìm hai số có tích $6$ và tổng $-5$, đó là $' + mn[0] + '$ và $' + mn[1] + '$. Vậy $x^2 - 5x + 6 = (' + lin(r1) + ')(' + lin(r2) + ')$.',
      [S.write(e2), S.create(L1, { delay: 0.8 }), S.create(L2, { delay: 1.4 })]);
    S.step('Mỗi nhân tử là một đường thẳng, và parabol chính là <b>tích</b> của chúng. Cho $x$ chạy: tích chỉ bằng $0$ khi một nhân tử bằng $0$.',
      [S.fadeIn([P, pd, ro]), S.set(T, { v: r1, dur: 2.2, ease: 'inOut' }), S.set(T, { v: r2, dur: 2.2, ease: 'inOut', delay: 3 }), S.set(T, { v: 4.7, dur: 1.8, ease: 'inOut', delay: 6 })], { wait: 0.5 });
    S.step('Đó là <b>tính chất tích bằng 0</b>: $A \\cdot B = 0$ thì $A = 0$ hoặc $B = 0$. Giải hai phương trình bậc nhất ta được $x = ' + r1 + '$ hoặc $x = ' + r2 + '$.',
      [S.write(rule), S.write(e3, { delay: 0.8 }), S.indicate(Z1, { delay: 1.4 }), S.indicate(Z2, { delay: 1.4 })]);
    S.step('Khi $a \\ne 1$, ta <b>tách hạng tử</b>. Với $2x^2 + 5x - 3 = 0$: tìm $m, n$ có tích $ac = ' + ac + '$ và tổng $b = ' + b + '$, đó là $' + m + '$ và $' + n + '$.',
      [S.fadeOut([par1, L1, L2, P, pd, ro, e1, e2, e3, rule, Z1, Z2], { dur: 0.6 }), S.create(par2, { delay: 0.6, dur: 1.4 }),
       S.write(g1, { delay: 0.8 }), S.write(g2, { delay: 1.6 }), S.write(g3, { delay: 2.4 })]);
    S.step('Tách $5x = ' + m + 'x - x$ rồi nhóm: $2x(x+3) - (x+3) = (x+3)(2x-1)$. Hai nghiệm là $x = -3$ và $x = \\tfrac{1}{2}$, đúng hoành độ giao điểm với $Ox$.',
      [S.write(g4), S.write(g5, { delay: 0.9 }), S.write(g6, { delay: 1.8 }), S.write(g7, { delay: 2.7 }), S.create([W1, W2], { delay: 3 })]);
    S.step('Tóm lại: đưa về vế phải bằng $0$, phân tích thành nhân tử, cho từng nhân tử bằng $0$. Với $ax^2+bx+c$, tìm hai số có tích $ac$ và tổng $b$.',
      [S.fadeOut([g1, g2, g3, g4, g5, g6, g7], { dur: 0.5 }), S.write(sum1, { delay: 0.5 }), S.write(sum2, { delay: 1.3 }), S.write(sum3, { delay: 2.1 }), S.indicate([W1, W2], { delay: 3 })], { wait: 1.5 });
  }
});
