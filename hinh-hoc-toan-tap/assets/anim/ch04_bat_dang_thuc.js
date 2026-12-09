/* Hoạt hình ch04 b2: bất đẳng thức tam giác, điều kiện tạo tam giác, cạnh lớn đối diện góc lớn */
GeoAnim.register('ch04_bat_dang_thuc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var d = 8, B = [-4, -1.5], C = [4, -1.5];
    var tp = S.value(5), tq = S.value(5);
    function cl(x) { return Math.max(-1, Math.min(1, x)); }
    function ph1() { var p = tp.s.v, q = tq.s.v; return Math.acos(cl((d * d + p * p - q * q) / (2 * d * p))); }
    function ph2() { var p = tp.s.v, q = tq.s.v; return Math.acos(cl((d * d + q * q - p * p) / (2 * d * q))); }
    function E1() { var p = tp.s.v, f = ph1(); return [B[0] + p * Math.cos(f), B[1] + p * Math.sin(f)]; }
    function E2() { var q = tq.s.v, f = ph2(); return [C[0] - q * Math.cos(f), C[1] + q * Math.sin(f)]; }
    function sym() { var s = tp.s.v + tq.s.v; return s > d + 1e-6 ? '>' : (Math.abs(s - d) < 1e-6 ? '=' : '<'); }
    var pB = S.point(B, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] });
    var pC = S.point(C, { color: K.white, label: 'C', labelDir: [0.4, -0.35] });
    var sa = S.segment(pB, pC, { color: K.blue, width: 4 });
    var ta = S.tex([0, -2.4], 'a = BC = ' + d, { color: K.blue });
    var pA = S.point(E1, { color: K.white, label: 'A', labelDir: [0, 0.4] });
    var pE = S.point(E2, { color: K.green, r: 4 });
    var sc = S.segment(pB, pA, { color: K.orange, width: 4 });
    var sb = S.segment(pC, pE, { color: K.green, width: 4 });
    var tcb = S.tex([-5.2, 4.2], function () { return 'c + b = ' + S.fmt(tp.s.v, 1) + ' + ' + S.fmt(tq.s.v, 1) + ' = ' + S.fmt(tp.s.v + tq.s.v, 1); }, { color: K.yellow });
    var cmp = S.tex([4.8, 4.2], function () { return 'b + c \\; ' + sym() + ' \\; a'; }, { color: K.yellow, size: 1.2 });
    var lc = S.tex([-4.9, 0.4], 'c', { color: K.orange });
    var lb = S.tex([4.9, 0.4], 'b', { color: K.green });
    var v1 = S.text([0, -3.5], 'Đi vòng luôn dài hơn đi thẳng', { color: K.yellow });
    var v2 = S.text([0, -3.5], 'Ba điểm thẳng hàng: tam giác suy biến', { color: K.yellow });
    var v3 = S.text([0, -3.5], 'Hai thanh không chạm nhau: không có tam giác', { color: K.red });
    var angB = S.angle(pC, pB, pA, { r: 0.9, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var angC = S.angle(pA, pC, pB, { r: 0.9, color: K.orange, fill: K.orange, fillOpacity: 0.3 });
    var mB = S.tex([-4.6, 3.3], function () { return '\\widehat{B} = ' + S.fmt(angB.measure(), 1) + '^\\circ'; }, { color: K.green });
    var mC = S.tex([4.6, 3.3], function () { return '\\widehat{C} = ' + S.fmt(angC.measure(), 1) + '^\\circ'; }, { color: K.orange });
    var rule = S.tex([0, -3.5], '|b - c| < a < b + c', { color: K.yellow, size: 1.3 });
    var big = S.text([0, -4.4], 'cạnh lớn hơn ⇔ góc đối diện lớn hơn', { color: K.white });

    S.step('Đi từ $B$ đến $C$, đường thẳng $BC$ (dài $a = 8$) ngắn nhất. Ta thử đi <b>đường vòng</b> qua một điểm $A$.',
      [S.create([pB, pC]), S.create(sa, { delay: 0.5 }), S.write(ta, { delay: 1 })]);
    S.step('Đường vòng $B \\to A \\to C$ gồm hai thanh: $c = 5$ (cam) và $b = 5$ (xanh lá). Tổng của chúng lớn hơn $a$.',
      [S.create(pE), S.create(pA), S.create([sc, sb], { delay: 0.3 }), S.write(lc, { delay: 1 }), S.write(lb, { delay: 1 }), S.write(tcb, { delay: 1.2 }), S.write(cmp, { delay: 1.5 }), S.write(v1, { delay: 1.5 })]);
    S.step('Rút ngắn thanh $b$: điểm $A$ hạ thấp dần. Khi $b + c = a$ thì $A$ rơi đúng lên $BC$: ba điểm thẳng hàng.',
      [S.set(tq, { v: 3 }, { dur: 3 }), S.fadeOut([lc, lb, v1], { dur: 0.5 }), S.fadeIn(v2, { delay: 2.8 }), S.indicate(cmp, { delay: 3 })], { wait: 0.5 });
    S.step('Rút ngắn nữa: $b + c < a$, hai thanh không thể chạm nhau, <b>không tạo được tam giác</b>.',
      [S.fadeOut(v2, { dur: 0.4 }), S.set(tq, { v: 2 }, { dur: 2 }), S.fadeIn(v3, { delay: 1.8 }), S.indicate(cmp, { delay: 2 })], { wait: 0.5 });
    S.step('Vậy ba đoạn $a, b, c$ lập được tam giác khi tổng hai đoạn nhỏ <b>lớn hơn</b> đoạn lớn nhất. Trả lại $b = 6$, $c = 5$.',
      [S.fadeOut(v3, { dur: 0.4 }), S.set(tq, { v: 6 }, { dur: 2.2 }), S.fadeOut([tcb, cmp], { delay: 0.5 })], { wait: 0.5 });
    S.step('Hai cạnh $b = 6 > c = 5$. Góc đối diện cạnh $b$ là $\\widehat{B}$, đối diện cạnh $c$ là $\\widehat{C}$: góc nào lớn hơn?',
      [S.create([angB, angC]), S.write(mB, { delay: 0.6 }), S.write(mC, { delay: 0.8 }), S.indicate(mB, { delay: 1.8 })]);
    S.step('Thu ngắn $b$ về $5$ rồi $4$: hai góc bằng nhau rồi đổi chiều. <b>Cạnh lớn hơn luôn đối diện góc lớn hơn.</b>',
      [S.set(tq, { v: 5 }, { dur: 2 }), S.set(tq, { v: 4 }, { dur: 2, delay: 2.6 }), S.write(big, { delay: 4.6 })], { wait: 0.5 });
    S.step('Tổng kết: mỗi cạnh nhỏ hơn tổng hai cạnh kia và lớn hơn hiệu của chúng.',
      [S.fadeOut([mB, mC, angB, angC]), S.write(rule, { delay: 0.5 }), S.indicate(rule, { delay: 1.4, dur: 1.2 })], { wait: 1.5 });
  }
});
