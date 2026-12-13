/* Hoạt hình ch10 bài 7: hệ thức Vi-ét — tổng S = 5 cố định, tích P chạy: x^2 - 5x + P = 0 */
GeoAnim.register('ch10_viet_he_thuc', {
  bbox: [-3, 7.5, 13, -6.5], axes: 'numbers',
  build: function (S, K) {
    var Ssum = 5;
    var P = S.value(6);
    function d() { return Ssum * Ssum - 4 * P.s.v; }
    function r1() { return (Ssum - Math.sqrt(Math.max(0, d()))) / 2; }
    function r2() { return (Ssum + Math.sqrt(Math.max(0, d()))) / 2; }
    function f(x) { return x * x - Ssum * x + P.s.v; }
    var has = function () { return d() > -1e-9; };
    var par = S.path(function () {
      var p = []; for (var i = 0; i <= 200; i++) { var x = -0.2 + 5.4 * i / 200; p.push([x, f(x)]); } return p;
    }, { color: K.blue, width: 3 });
    var Z1 = S.point(function () { return [r1(), 0]; }, { color: K.orange, r: 6, label: 'x_1', labelDir: [-0.1, -0.8], visible: has });
    var Z2 = S.point(function () { return [r2(), 0]; }, { color: K.green, r: 6, label: 'x_2', labelDir: [0.1, -0.8], visible: has });
    var ax = S.line([Ssum / 2, -6.5], [Ssum / 2, 7.5], { color: K.purple, dash: 8, width: 2 });
    var mid = S.point([Ssum / 2, 0], { color: K.purple, r: 5 });
    var fn = S.tex([9.6, 6.7], function () { return 'x^2-5x+' + S.fmt(P.s.v, 2) + '=0'; }, { color: K.blue, size: 1.05 });
    var sm = S.tex([9.6, 5.3], 'x_1+x_2=\\dfrac{-b}{a}=5', { color: K.purple, size: 1.05 });
    var smx = S.tex([9.6, 3.9], '\\dfrac{x_1+x_2}{2}=-\\dfrac{b}{2a}', { color: K.purple, size: 0.8 });
    // hình chữ nhật x1 x x2 (diện tích = tích)
    var ox = 7, oy = -5.6;
    var rc = S.polygon(function () { return [[ox, oy], [ox + r1(), oy], [ox + r1(), oy + r2()], [ox, oy + r2()]]; },
      { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 3, visible: has });
    var rl1 = S.tex(function () { return [ox + r1() / 2, oy - 0.45]; }, 'x_1', { color: K.orange, size: 0.9, visible: has });
    var rl2 = S.tex(function () { return [ox - 0.5, oy + r2() / 2]; }, 'x_2', { color: K.green, size: 0.9, visible: has });
    var ra = S.tex(function () { return [ox + r1() + 0.25, oy + r2() / 2]; }, function () { return 'A=' + S.fmt(r1() * r2(), 2); }, { color: K.yellow, size: 0.9, visible: has, anchor: 'left' });
    var pd = S.tex([9.6, 3.9], function () { return 'x_1x_2=\\dfrac{c}{a}=' + S.fmt(P.s.v, 2); }, { color: K.yellow, size: 1.05 });
    var th = S.tex([9.6, 5.3], 'x^2-(x_1+x_2)x+x_1x_2=0', { color: K.white, size: 0.95 });
    var gen = S.tex([9.6, 2.4], '\\Leftrightarrow\\ x^2+\\dfrac{b}{a}x+\\dfrac{c}{a}=0', { color: K.white, size: 0.95 });
    var dl = S.tex([9.6, 2.4], function () { var v = d(); return '\\Delta=S^2-4P=' + S.fmt(v, 2) + (v > 1e-9 ? '>0' : (v > -1e-9 ? '=0' : '<0')); },
      { color: function () { var v = d(); return v > 1e-9 ? K.green : (v > -1e-9 ? K.yellow : K.red); }, size: 1 });
    var sq = S.tex([9.6, 1.0], 'x_1^2+x_2^2=S^2-2P=' + (Ssum * Ssum - 2 * 6), { color: K.teal, size: 0.95 });
    var fin1 = S.tex([9.6, 6.7], 'S=x_1+x_2,\\ \\ P=x_1x_2', { color: K.yellow, size: 1.05 });
    var fin2 = S.tex([9.6, 5.3], 'x^2-Sx+P=0', { color: K.yellow, size: 1.3 });
    var fin3 = S.tex([9.6, 3.9], '\\text{có hai số thực}\\Leftrightarrow S^2-4P\\ge0', { color: K.green, size: 0.9 });

    S.step('Xét $x^2 - 5x + 6 = 0$, hai nghiệm là $x_1 = 2$ và $x_2 = 3$ (hai giao điểm của parabol với $Ox$).',
      [S.create(par, { dur: 1.5 }), S.write(fn, { delay: 0.6 }), S.create([Z1, Z2], { delay: 1.2 })]);
    S.step('<b>Tổng:</b> điểm giữa hai nghiệm nằm trên trục đối xứng $x = -\\dfrac{b}{2a} = \\dfrac{5}{2}$, nên $x_1 + x_2 = -\\dfrac{b}{a} = 5$.',
      [S.create(ax), S.create(mid, { delay: 0.6 }), S.write(smx, { delay: 0.8 }), S.write(sm, { delay: 1.4 })]);
    S.step('<b>Tích:</b> hình chữ nhật có hai cạnh $x_1$ và $x_2$ có diện tích $x_1 x_2 = 2 \\cdot 3 = 6 = \\dfrac{c}{a}$.',
      [S.fadeOut(smx, { dur: 0.3 }), S.create(rc, { delay: 0.3, dur: 1.2 }), S.write([rl1, rl2], { delay: 1.2 }), S.fadeIn(ra, { delay: 1.4 }), S.write(pd, { delay: 1.6 })]);
    S.step('Vì sao? Khai triển $(x - x_1)(x - x_2) = x^2 - (x_1+x_2)x + x_1x_2$ rồi so với $x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a}$: hệ số phải bằng nhau.',
      [S.fadeOut([sm, fn], { dur: 0.4 }), S.write(th, { delay: 0.5 }), S.write(gen, { delay: 1.6 })], { wait: 0.8 });
    S.step('Ngược lại: tìm hai số có tổng $5$ và tích $4$. Hạ $P$ xuống $4$: parabol $x^2 - 5x + 4$ cắt $Ox$ tại $1$ và $4$.',
      [S.fadeOut([th, gen], { dur: 0.4 }), S.fadeIn([fn, dl], { delay: 0.4 }), S.set(P, { v: 4, dur: 2.5, ease: 'inOut', delay: 0.4 })]);
    S.step('Tăng $P$ lên $6{,}25$: hai nghiệm gặp nhau ở $2{,}5$ (hình vuông cạnh $2{,}5$ có diện tích lớn nhất). Quá $6{,}25$ thì không có hai số thực nào.',
      [S.set(P, { v: 6.25, dur: 2.2, ease: 'inOut' }), S.set(P, { v: 7.5, dur: 1.8, ease: 'inOut', delay: 3.2 })], { wait: 0.8 });
    S.step('Trở lại $P = 6$, các biểu thức đối xứng tính ngay qua $S$, $P$: $x_1^2 + x_2^2 = S^2 - 2P = 25 - 12 = 13$, kiểm tra $4 + 9 = 13$.',
      [S.set(P, { v: 6, dur: 2, ease: 'inOut' }), S.write(sq, { delay: 1.2 })]);
    S.step('Tóm lại: hai số có tổng $S$ và tích $P$ là nghiệm của $x^2 - Sx + P = 0$, và chúng tồn tại khi $S^2 - 4P \\ge 0$.',
      [S.fadeOut([fn, dl, sq, pd, rc, rl1, rl2, ra], { dur: 0.5 }), S.write(fin1, { delay: 0.6 }), S.write(fin2, { delay: 1.4 }), S.write(fin3, { delay: 2.4 }), S.indicate(fin2, { delay: 3.4 })], { wait: 1.5 });
  }
});
