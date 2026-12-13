/* Hoạt hình ch05: giải tam giác vuông - biết cạnh huyền và một góc, rồi biết hai cạnh góc vuông */
GeoAnim.register('ch05_giai_tam_giac_vuong', {
  bbox: [-8, 6, 10, -4.4],
  build: function (S, K) {
    var aV = S.value(4), bV = S.value(35), u = 1.5;
    var f1 = S.value(0), f2 = S.value(0), f3 = S.value(0);
    var Bp0 = [-7, -2.8];
    function rad() { return bV.s.v * Math.PI / 180; }
    function Apos() { return [Bp0[0] + u * aV.s.v * Math.cos(rad()), Bp0[1]]; }
    function Cpos() { var A = Apos(); return [A[0], Bp0[1] + u * aV.s.v * Math.sin(rad())]; }
    var pB = S.point(Bp0), pA = S.point(Apos), pC = S.point(Cpos);
    var tri = S.polygon(function () { return [Bp0, Apos(), Cpos()]; }, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var hyp = S.segment(pB, pC, { color: K.yellow, width: 4 });
    var legC = S.segment(pB, pA, { color: K.green, width: 4 });
    var legB = S.segment(pA, pC, { color: K.blue, width: 4 });
    var rt = S.angle(pB, pA, pC, { right: true, r: 0.4, color: K.white, width: 2 });
    var angB = S.angle(pA, pB, pC, { r: 1.1, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var angC = S.angle(pB, pC, pA, { r: 0.8, color: K.pink, fill: K.pink, fillOpacity: 0.3 });
    var vA = S.tex(function () { var A = Apos(); return [A[0] + 0.45, A[1] - 0.45]; }, 'A', { color: K.white });
    var vB = S.tex([Bp0[0] - 0.5, Bp0[1] - 0.45], 'B', { color: K.white });
    var vC = S.tex(function () { var C = Cpos(); return [C[0] + 0.1, C[1] + 0.5]; }, 'C', { color: K.white });
    function a() { return aV.s.v; }
    function Bn() { return rad(); }
    var la = S.tex(function () { var C = Cpos(); return [(Bp0[0] + C[0]) / 2 - 0.9, (Bp0[1] + C[1]) / 2 + 0.6]; },
      function () { return f1.s.v > 0.5 ? 'a = ' + S.fmt(a(), 0) : 'a'; }, { color: K.yellow });
    var lb = S.tex(function () { var A = Apos(), C = Cpos(); return [A[0] + 0.9, (A[1] + C[1]) / 2]; },
      function () { return f2.s.v > 0.5 ? 'b = ' + S.fmt(a() * Math.sin(Bn()), 2) : 'b'; }, { color: K.blue });
    var lc = S.tex(function () { var A = Apos(); return [(Bp0[0] + A[0]) / 2, Bp0[1] - 0.6]; },
      function () { return f3.s.v > 0.5 ? 'c = ' + S.fmt(a() * Math.cos(Bn()), 2) : 'c'; }, { color: K.green });
    var aB = S.tex(function () { return [Bp0[0] + 2.4, Bp0[1] + 0.3]; },
      function () { return '\\widehat B = ' + S.fmt(bV.s.v, 1) + '^\\circ'; }, { color: K.purple, size: 0.8 });
    var aC = S.tex(function () { var C = Cpos(); return [C[0] + 1.5, C[1] - 0.1]; }, function () { return '\\widehat C = ' + S.fmt(90 - bV.s.v, 1) + '^\\circ'; }, { color: K.pink, size: 0.8 });
    var px = 5.6;
    var Bd = 35, a0 = 4, b0 = a0 * Math.sin(Bd * Math.PI / 180), c0 = a0 * Math.cos(Bd * Math.PI / 180);
    var e1 = S.tex([px, 4.7], '\\widehat C = 90^\\circ - 35^\\circ = 55^\\circ', { color: K.pink, size: 0.95 });
    var e2 = S.tex([px, 3.4], 'b = a\\sin B = 4\\sin 35^\\circ \\approx ' + S.fmt(b0, 2), { color: K.blue, size: 0.95 });
    var e3 = S.tex([px, 2.1], 'c = a\\cos B = 4\\cos 35^\\circ \\approx ' + S.fmt(c0, 2), { color: K.green, size: 0.95 });
    var e4 = S.tex([px, 0.6], 'b^2 + c^2 \\approx ' + S.fmt(b0 * b0 + c0 * c0, 2) + ' = a^2', { color: K.yellow, size: 0.95 });
    var Bk = Math.atan2(3, 4) * 180 / Math.PI;
    var g1 = S.tex([px, 4.7], 'b = 3,\\; c = 4 \\Rightarrow a = \\sqrt{3^2 + 4^2} = 5', { color: K.yellow, size: 0.9 });
    var g2 = S.tex([px, 3.4], '\\tan B = \\dfrac{b}{c} = \\dfrac34 \\Rightarrow \\widehat B \\approx ' + S.fmt(Bk, 1) + '^\\circ', { color: K.purple, size: 0.9 });
    var g3 = S.tex([px, 1.9], '\\widehat C = 90^\\circ - \\widehat B \\approx ' + S.fmt(90 - Bk, 1) + '^\\circ', { color: K.pink, size: 0.9 });
    var h1 = S.text([px, 4.4], 'Biết <b>hai yếu tố</b> (có ít nhất một cạnh)', { color: K.white, size: 0.9 });
    var h2 = S.text([px, 3.3], 'của tam giác vuông là tìm được', { color: K.white, size: 0.9 });
    var h3 = S.text([px, 2.2], '<b>tất cả</b> cạnh và góc còn lại.', { color: K.yellow, size: 0.9 });
    var h4 = S.tex([px, 0.6], 'b = a\\sin B,\\; c = a\\cos B,\\; \\widehat B + \\widehat C = 90^\\circ', { color: K.yellow, size: 0.8 });

    S.step('Tam giác $ABC$ vuông tại $A$. Biết cạnh huyền $a = 4$ và góc $\\widehat B = 35^\\circ$ (như mặt trượt dài $4$ m nghiêng $35^\\circ$).',
      [S.create(tri, { dur: 1.2 }), S.create(rt, { delay: 1 }), S.create(angB, { delay: 1.2 }), S.write([vA, vB, vC], { delay: 1.2 }),
       S.write(aB, { delay: 1.5 }), S.write(la, { delay: 1.5 }), S.set(f1, { v: 1 }, { dur: 0.01, delay: 1.5 }), S.create(hyp, { delay: 0.6 })]);
    S.step('Hai góc nhọn phụ nhau, nên $\\widehat C = 90^\\circ - 35^\\circ = 55^\\circ$.',
      [S.create(angC), S.write(aC, { delay: 0.5 }), S.write(e1, { delay: 0.8 })]);
    S.step('Cạnh $b = AC$ đối với góc $B$: $\\sin B = \\dfrac{b}{a}$, nên $b = a\\sin B$.',
      [S.create(legB), S.write(lb, { delay: 0.3 }), S.write(e2, { delay: 0.6 }), S.indicate(legB, { delay: 1 })]);
    S.step('Cạnh $c = AB$ kề góc $B$: $\\cos B = \\dfrac{c}{a}$, nên $c = a\\cos B$.',
      [S.create(legC), S.write(lc, { delay: 0.3 }), S.write(e3, { delay: 0.6 }), S.indicate(legC, { delay: 1 })]);
    S.step('Số liệu đã hiện trên hình. Kiểm tra bằng Pythagore: $b^2 + c^2$ đúng bằng $a^2 = 16$.',
      [S.set(f2, { v: 1 }, { dur: 0.01 }), S.set(f3, { v: 1 }, { dur: 0.01 }), S.write(e4, { delay: 0.5 }), S.indicate(e4, { delay: 1.5 })]);
    S.step('Trường hợp khác: biết hai cạnh góc vuông $b = 3$, $c = 4$. Tam giác biến đổi, các số liệu tự cập nhật.',
      [S.fadeOut([e1, e2, e3, e4], { dur: 0.5 }),
       S.set(aV, { v: 5 }, { dur: 2.2, delay: 0.5 }), S.set(bV, { v: Bk }, { dur: 2.2, delay: 0.5 })], { wait: 0.4 });
    S.step('Cạnh huyền $a = \\sqrt{b^2 + c^2} = 5$; góc $B$ tìm từ $\\tan B = \\dfrac{3}{4}$, rồi $\\widehat C = 90^\\circ - \\widehat B$.',
      [S.write(g1), S.write(g2, { delay: 0.9 }), S.write(g3, { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> tam giác vuông có $5$ yếu tố; biết hai yếu tố (ít nhất một cạnh) là tính được ba yếu tố còn lại.',
      [S.fadeOut([g1, g2, g3], { dur: 0.4 }), S.write([h1, h2, h3], { delay: 0.5 }), S.write(h4, { delay: 1.2 }), S.indicate(h4, { delay: 2.4 })], { wait: 1.5 });
  }
});
