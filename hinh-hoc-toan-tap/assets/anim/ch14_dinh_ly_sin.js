/* Hoạt hình ch14: định lý sin — a/sin A = b/sin B = c/sin C = 2R, kể cả khi đỉnh C chạy trên đường tròn ngoại tiếp */
GeoAnim.register('ch14_dinh_ly_sin', {
  bbox: [-7.4, 4.8, 7.4, -4.6],
  build: function (S, K) {
    var R = 3, O = [-2.6, -0.2], D2R = Math.PI / 180;
    function on(d) { return [O[0] + R * Math.cos(d * D2R), O[1] + R * Math.sin(d * D2R)]; }
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var Ap = on(210), Bp = on(330), Dp = [2 * O[0] - Bp[0], 2 * O[1] - Bp[1]];
    var tC = S.value(75);
    function lagAt(list, gap, d) { S.lag(list, gap).forEach(function (a) { a.delay = (a.delay || 0) + d; }); return list; }
    function Cp() { return on(tC.s.v); }
    function sideLen(which) { var c = Cp(); return which === 'a' ? dist(Bp, c) : which === 'b' ? dist(c, Ap) : dist(Ap, Bp); }

    var A = S.point(Ap, { color: K.white, label: 'A', labelDir: [-0.4, -0.2] });
    var B = S.point(Bp, { color: K.white, label: 'B', labelDir: [0.4, -0.2] });
    var C = S.point(Cp, { color: K.white, label: 'C', labelDir: [0, 0.45] });
    var sa = S.segment(B, C, { color: K.blue, width: 4 });
    var sb = S.segment(C, A, { color: K.green, width: 4 });
    var sc = S.segment(A, B, { color: K.yellow, width: 4 });
    function sideLab(P, Q, Opp, name, col) {
      return S.tex(function () {
        var p = P(), q = Q(), o = Opp(), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        var dx = mx - o[0], dy = my - o[1], d = Math.hypot(dx, dy) || 1;
        var k = name === 'c' ? 0.55 : 0.75;
        return [mx + dx / d * k, my + dy / d * k];
      }, function () { return name + ' = ' + S.fmt(sideLen(name), 1); }, { color: col, size: 0.85 });
    }
    var la = sideLab(function () { return Bp; }, Cp, function () { return Ap; }, 'a', K.blue);
    var lb = sideLab(Cp, function () { return Ap; }, function () { return Bp; }, 'b', K.green);
    var lc = sideLab(function () { return Ap; }, function () { return Bp; }, Cp, 'c', K.yellow);
    var angA = S.angle(B, A, C, { r: 0.8, color: K.blue, fill: K.blue, fillOpacity: 0.25, label: 'A' });
    var angB = S.angle(C, B, A, { r: 0.8, color: K.green, fill: K.green, fillOpacity: 0.25, label: 'B' });
    var angC = S.angle(A, C, B, { r: 0.6, color: K.yellow, fill: K.yellow, fillOpacity: 0.25, label: 'C' });

    /* đường cao CH */
    function Hp() { var c = Cp(); return [c[0], Ap[1]]; }
    var H = S.point(Hp, { color: K.orange, r: 4, label: 'H', labelDir: [0.05, -0.45] });
    var CH = S.segment(C, H, { color: K.orange, width: 3, dash: 7 });
    var rH = S.angle(A, H, C, { right: true, r: 0.3, color: K.orange, width: 2 });
    var px = 1.7;
    var p1 = S.tex([px, 3.7], 'CH = b\\sin A', { color: K.orange, anchor: 'left' });
    var p2 = S.tex([px, 2.7], 'CH = a\\sin B', { color: K.orange, anchor: 'left' });
    var p3 = S.tex([px, 1.6], 'b\\sin A = a\\sin B', { anchor: 'left' });
    var p4 = S.tex([px, 0.4], '\\Rightarrow \\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}', { anchor: 'left', color: K.yellow });

    /* đường tròn ngoại tiếp, đường kính BD */
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var Op = S.point(O, { color: K.purple, r: 4, label: 'O', labelDir: [-0.1, 0.4] });
    var D = S.point(Dp, { color: K.white, label: 'D', labelDir: [-0.4, 0.2] });
    var BD = S.segment(B, D, { color: K.purple, width: 3, dash: 7 });
    var CD = S.segment(C, D, { color: K.purple, width: 3 });
    var rC = S.angle(B, C, D, { right: true, r: 0.3, color: K.purple, width: 2 });
    var angD = S.angle(B, D, C, { r: 0.8, color: K.blue, fill: K.blue, fillOpacity: 0.3 });
    var q1 = S.tex([px, 3.7], '\\widehat{BCD} = 90^\\circ', { color: K.purple, anchor: 'left' });
    var q2 = S.tex([px, 2.7], '\\widehat{D} = \\widehat{A}', { color: K.blue, anchor: 'left' });
    var q3 = S.tex([px, 1.6], 'a = BD\\sin D = 2R\\sin A', { anchor: 'left' });
    var q4 = S.tex([px, 0.4], '\\Rightarrow \\dfrac{a}{\\sin A} = 2R', { anchor: 'left', color: K.yellow });

    /* bảng tỉ số tự cập nhật */
    function sinOf(m) { return Math.sin(m.measure() * D2R); }
    var r1 = S.tex([px, 3.7], function () { return '\\dfrac{a}{\\sin A} = ' + S.fmt(sideLen('a') / sinOf(angA), 2); }, { color: K.blue, anchor: 'left' });
    var r2 = S.tex([px, 2.4], function () { return '\\dfrac{b}{\\sin B} = ' + S.fmt(sideLen('b') / sinOf(angB), 2); }, { color: K.green, anchor: 'left' });
    var r3 = S.tex([px, 1.1], function () { return '\\dfrac{c}{\\sin C} = ' + S.fmt(sideLen('c') / sinOf(angC), 2); }, { color: K.yellow, anchor: 'left' });
    var r4 = S.tex([px, -0.3], '2R = ' + S.fmt(2 * R, 2), { color: K.purple, anchor: 'left' });
    var r5 = S.tex([px, -1.4], 'a : b : c = \\sin A : \\sin B : \\sin C', { anchor: 'left', size: 0.85 });
    var gp = [lb, la, lc];

    S.step('Tam giác $ABC$ bất kỳ. Mỗi cạnh mang tên đỉnh đối diện, và ta tô cạnh cùng màu với góc đối: $a$ đối $A$, $b$ đối $B$, $c$ đối $C$.',
      [lagAt([S.create(sa), S.create(sb), S.create(sc)], 0.4, 0), lagAt([S.create(A), S.create(B), S.create(C)], 0.2, 1),
       lagAt([S.create(angA), S.create(angB), S.create(angC)], 0.3, 1.6), lagAt([S.write(la), S.write(lb), S.write(lc)], 0.3, 2)]);
    S.step('Hạ đường cao $CH$ xuống $AB$. Trong tam giác vuông $ACH$: $CH = b\\sin A$. Trong tam giác vuông $BCH$: $CH = a\\sin B$.',
      [S.create(CH), S.create(H, { delay: 0.5 }), S.create(rH, { delay: 0.8 }), S.write(p1, { delay: 1.2 }), S.write(p2, { delay: 2 }), S.indicate(CH, { delay: 2.8 })]);
    S.step('Hai cách tính cùng một đoạn $CH$ nên $b\\sin A = a\\sin B$. Chia hai vế cho $\\sin A\\sin B$: <b>$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$</b>.',
      [S.write(p3), S.write(p4, { delay: 1.2 })]);
    S.step('Tỉ số chung ấy bằng bao nhiêu? Vẽ đường tròn ngoại tiếp tâm $O$, bán kính $R$ và đường kính $BD$. Góc $\\widehat{BCD}$ chắn nửa đường tròn nên vuông.',
      [S.fadeOut([p1, p2, p3, p4, CH, H, rH, angB, angC, lb]), S.create(circ, { dur: 1.5 }), S.create(Op, { delay: 1 }), S.create(D, { delay: 1.2 }),
       S.create(BD, { delay: 1.3 }), S.create(CD, { delay: 1.8 }), S.create(rC, { delay: 2.3 }), S.write(q1, { delay: 2.4 })]);
    S.step('Góc $D$ và góc $A$ cùng chắn cung $BC$ nên bằng nhau. Trong tam giác vuông $BCD$: $a = BD\\sin D = 2R\\sin A$.',
      [S.create(angD), S.write(q2, { delay: 0.6 }), S.write(q3, { delay: 1.6 }), S.write(q4, { delay: 2.8 })]);
    S.step('Làm tương tự cho cạnh $b$ và $c$: ba tỉ số đều bằng đường kính $2R$. Hãy xem các tỉ số bên phải.',
      [S.fadeOut([q1, q2, q3, q4, D, BD, CD, rC, angD]), S.fadeIn([angB, angC, lb], { delay: 0.8 }),
       lagAt([S.write(r1), S.write(r2), S.write(r3), S.write(r4)], 0.4, 1)]);
    S.step('Cho đỉnh $C$ chạy trên đường tròn: các cạnh và góc thay đổi liên tục, nhưng ba tỉ số vẫn <b>không đổi</b>, luôn bằng $2R$.',
      [S.set(tC, { v: 130 }, { dur: 2.5 }), S.set(tC, { v: 40 }, { dur: 3.5, delay: 2.6 }), S.set(tC, { v: 90 }, { dur: 2, delay: 6.2 })], { wait: 0.5 });
    S.step('<b>Định lý sin:</b> $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$. Biết một cạnh và hai góc, ta tính được mọi cạnh, nên đo được khoảng cách qua sông.',
      [S.write(r5), S.indicate([r1, r2, r3, r4], { delay: 0.6, dur: 1.2 })], { wait: 2 });
  }
});
