/* Hoạt hình ch05: sin và cos của hai góc phụ nhau */
GeoAnim.register('ch05_goc_phu_nhau', {
  bbox: [-8.5, 5.6, 9.5, -4.6],
  build: function (S, K) {
    var al = S.value(20), L = 6.4, O = [-7.2, -3.2];
    function rad() { return al.s.v * Math.PI / 180; }
    function Apos() { return [O[0] + L * Math.cos(rad()), O[1]]; }
    function Cpos() { var A = Apos(); return [A[0], O[1] + L * Math.sin(rad())]; }
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var pB = S.point(O), pA = S.point(Apos), pC = S.point(Cpos);
    var tri = S.polygon(function () { return [O, Apos(), Cpos()]; }, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var hyp = S.segment(pB, pC, { color: K.yellow, width: 4 });
    var AB = S.segment(pB, pA, { color: K.green, width: 4 });
    var AC = S.segment(pA, pC, { color: K.blue, width: 4 });
    var rt = S.angle(pB, pA, pC, { right: true, r: 0.4, color: K.white, width: 2 });
    var angB = S.angle(pA, pB, pC, { r: 1.2, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var angC = S.angle(pB, pC, pA, { r: 0.9, color: K.pink, fill: K.pink, fillOpacity: 0.3 });
    var vA = S.tex(function () { var A = Apos(); return [A[0] + 0.45, A[1] - 0.45]; }, 'A', { color: K.white });
    var vB = S.tex([O[0] - 0.5, O[1] - 0.45], 'B', { color: K.white });
    var vC = S.tex(function () { var C = Cpos(); return [C[0] + 0.1, C[1] + 0.5]; }, 'C', { color: K.white });
    var tB = S.tex(function () { return [O[0] + 2.0, O[1] + 0.35]; }, function () { return '\\alpha = ' + S.fmt(al.s.v, 0) + '^\\circ'; }, { color: K.purple, size: 0.8 });
    var tC = S.tex(function () { var C = Cpos(); return [C[0] + 1.7, C[1] - 0.1]; }, function () { return '90^\\circ - \\alpha = ' + S.fmt(90 - al.s.v, 0) + '^\\circ'; }, { color: K.pink, size: 0.75 });
    var lAC = S.tex(function () { var A = Apos(), C = Cpos(); return [A[0] + 0.8, (A[1] + C[1]) / 2]; }, 'AC', { color: K.blue });
    var lAB = S.tex(function () { var A = Apos(); return [(O[0] + A[0]) / 2, O[1] - 0.6]; }, 'AB', { color: K.green });
    var lBC = S.tex(function () { var C = Cpos(); return [(O[0] + C[0]) / 2 - 0.8, (O[1] + C[1]) / 2 + 0.55]; }, 'BC', { color: K.yellow });
    var px = 5.2;
    var w1 = S.text([px, 4.6], '$AC$: cạnh <b>đối</b> của $B$,', { color: K.blue, size: 0.9 });
    var w2 = S.text([px, 3.7], 'cạnh <b>kề</b> của $C$', { color: K.blue, size: 0.9 });
    var w3 = S.text([px, 4.6], '$AB$: cạnh <b>kề</b> của $B$,', { color: K.green, size: 0.9 });
    var w4 = S.text([px, 3.7], 'cạnh <b>đối</b> của $C$', { color: K.green, size: 0.9 });
    var s1 = S.tex([px, 2.4], '\\sin B = \\dfrac{AC}{BC} = \\cos C', { color: K.blue, size: 0.95 });
    var s2 = S.tex([px, 0.9], '\\cos B = \\dfrac{AB}{BC} = \\sin C', { color: K.green, size: 0.95 });
    function f(x) { return S.fmt(x, 3); }
    function sn(x) { return Math.sin(x * Math.PI / 180); }
    function cs(x) { return Math.cos(x * Math.PI / 180); }
    var n1 = S.tex([px, 4.6], function () { var x = al.s.v; return '\\sin ' + S.fmt(x, 0) + '^\\circ = ' + f(sn(x)) + ',\\; \\cos ' + S.fmt(90 - x, 0) + '^\\circ = ' + f(cs(90 - x)); }, { color: K.blue, size: 0.8 });
    var n2 = S.tex([px, 3.3], function () { var x = al.s.v; return '\\cos ' + S.fmt(x, 0) + '^\\circ = ' + f(cs(x)) + ',\\; \\sin ' + S.fmt(90 - x, 0) + '^\\circ = ' + f(sn(90 - x)); }, { color: K.green, size: 0.8 });
    var n3 = S.tex([px, 2.0], function () { var x = al.s.v; return '\\tan\\alpha\\cdot\\tan(90^\\circ - \\alpha) = ' + f(Math.tan(x * Math.PI / 180) * Math.tan((90 - x) * Math.PI / 180)); }, { color: K.orange, size: 0.8 });
    var sp = S.tex([px, 0.4], '\\sin 30^\\circ = \\cos 60^\\circ = \\tfrac12', { color: K.yellow, size: 0.95 });
    var sm = S.tex([px, -1.1], '\\sin\\alpha = \\cos(90^\\circ - \\alpha)', { color: K.yellow, size: 1.05 });
    var sm2 = S.tex([px, -2.4], '\\cos\\alpha = \\sin(90^\\circ - \\alpha)', { color: K.yellow, size: 1.05 });

    S.step('Tam giác $ABC$ vuông tại $A$ có góc nhọn $B = \\alpha$. Khi đó góc $C = 90^\\circ - \\alpha$: hai góc nhọn <b>phụ nhau</b>.',
      [S.create(tri, { dur: 1.2 }), S.create(rt, { delay: 1 }), S.create(angB, { delay: 1.2 }), S.create(angC, { delay: 1.4 }),
       S.write([vA, vB, vC], { delay: 1 }), S.write(tB, { delay: 1.6 }), S.write(tC, { delay: 1.8 })]);
    S.step('Cạnh $AC$ (màu xanh dương) là cạnh <b>đối</b> của góc $B$, nhưng lại là cạnh <b>kề</b> của góc $C$.',
      [S.create(AC), S.write(lAC, { delay: 0.3 }), S.write([w1, w2], { delay: 0.6 })]);
    S.step('Ngược lại, cạnh $AB$ (xanh lá) kề góc $B$ nhưng đối góc $C$. Vai trò "đối" và "kề" đổi chỗ cho nhau.',
      [S.fadeOut([w1, w2], { dur: 0.4 }), S.create(AB), S.write(lAB, { delay: 0.3 }), S.write([w3, w4], { delay: 0.6 })]);
    S.step('Cùng chia cho cạnh huyền $BC$: $\\sin B = \\dfrac{AC}{BC}$ và $\\cos C = \\dfrac{AC}{BC}$, nên $\\sin B = \\cos C$.',
      [S.fadeOut([w3, w4], { dur: 0.4 }), S.create(hyp), S.write(lBC, { delay: 0.3 }), S.write(s1, { delay: 0.6 }), S.indicate([AC, hyp], { delay: 1.4 })]);
    S.step('Tương tự $\\cos B = \\dfrac{AB}{BC} = \\sin C$.',
      [S.write(s2), S.indicate([AB, hyp], { delay: 0.6 })]);
    S.step('Kiểm tra bằng số: thay đổi $\\alpha$, hai giá trị trong mỗi cặp luôn bằng nhau, và $\\tan\\alpha\\cdot\\tan(90^\\circ - \\alpha) = 1$.',
      [S.fadeOut([s1, s2], { dur: 0.4 }), S.write([n1, n2, n3], { delay: 0.5 }),
       S.set(al, { v: 65 }, { dur: 2.6, delay: 1 }), S.set(al, { v: 40 }, { dur: 2, delay: 3.8 })], { wait: 0.4 });
    S.step('Trường hợp quen thuộc: $\\alpha = 30^\\circ$ thì góc phụ là $60^\\circ$, và $\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac12$.',
      [S.set(al, { v: 30 }, { dur: 1.6 }), S.write(sp, { delay: 1.4 })], { wait: 0.4 });
    S.step('<b>Ghi nhớ:</b> sin góc này bằng cos góc kia; tan góc này bằng cot góc kia.',
      [S.fadeOut([n1, n2, n3], { dur: 0.4 }), S.write([sm, sm2], { delay: 0.5 }), S.lag([S.indicate(sm), S.indicate(sm2)], 0.6, 1.2)], { wait: 1.5 });
  }
});
