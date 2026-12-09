/* Hoạt hình ch04 b3: đường trung trực, ba trung trực đồng quy tại tâm đường tròn ngoại tiếp */
GeoAnim.register('ch04_trung_truc', {
  bbox: [-8.5, 6.5, 8.5, -5.5],
  build: function (S, K) {
    var A = [-4, -1], B = [4, -1], M = [0, -1];
    var tcx = S.value(1), tcy = S.value(3.5), tP = S.value(2);
    function Cp() { return [tcx.s.v, tcy.s.v]; }
    function mid(P, Q) { return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function perp(P, Q) { var m = mid(P, Q); return [m[0] - (Q[1] - P[1]), m[1] + (Q[0] - P[0])]; }
    function circ() {
      var C = Cp(), ux = B[0] - A[0], uy = B[1] - A[1], vx = C[0] - A[0], vy = C[1] - A[1];
      var d = 2 * (ux * vy - uy * vx), u2 = ux * ux + uy * uy, v2 = vx * vx + vy * vy;
      return [A[0] + (vy * u2 - uy * v2) / d, A[1] + (ux * v2 - vx * u2) / d];
    }
    function R() { return dist(circ(), A); }
    var pA = S.point(A, { color: K.blue, label: 'A', labelDir: [-0.4, -0.35] });
    var pB = S.point(B, { color: K.blue, label: 'B', labelDir: [0.4, -0.35] });
    var pM = S.point(M, { color: K.white, r: 4, label: 'M', labelDir: [0.35, -0.4] });
    var sAB = S.segment(pA, pB, { color: K.blue, width: 3 });
    var d1 = S.line([0, -1], [0, 3], { color: K.purple, width: 2.5 });
    var rt = S.angle(pB, pM, [0, 3], { r: 0.5, right: true, color: K.purple });
    var tk = S.ticks(pA, pM, 1, { color: K.blue }), tk2 = S.ticks(pM, pB, 1, { color: K.blue });
    var pP = S.point(function () { return [0, -1 + tP.s.v]; }, { color: K.yellow, label: 'P', labelDir: [0.4, 0.2] });
    var PA = S.segment(pP, pA, { color: K.yellow }), PB = S.segment(pP, pB, { color: K.yellow });
    var tPA = S.tex([6.3, 4.6], function () { return 'PA = ' + S.fmt(dist([0, -1 + tP.s.v], A), 2); }, { color: K.yellow });
    var tPB = S.tex([6.3, 3.7], function () { return 'PB = ' + S.fmt(dist([0, -1 + tP.s.v], B), 2); }, { color: K.yellow });
    var pC = S.point(Cp, { color: K.red, label: 'C', labelDir: [0.1, 0.4] });
    var sBC = S.segment(pB, pC, { color: K.white, width: 3 }), sCA = S.segment(pC, pA, { color: K.white, width: 3 });
    var d2 = S.line(function () { return mid(B, Cp()); }, function () { return perp(B, Cp()); }, { color: K.purple, width: 2.5 });
    var d3 = S.line(function () { return mid(Cp(), A); }, function () { return perp(Cp(), A); }, { color: K.purple, width: 2.5 });
    var pO = S.point(circ, { color: K.yellow, r: 6, label: 'O', labelDir: [-0.5, 0.4] });
    var OA = S.segment(pO, pA, { color: K.yellow, dash: 6 }), OB = S.segment(pO, pB, { color: K.yellow, dash: 6 }), OC = S.segment(pO, pC, { color: K.yellow, dash: 6 });
    var circle = S.circle(circ, R, { color: K.teal, width: 3 });
    var tR = S.tex([6.3, 4.6], function () { return 'OA = ' + S.fmt(dist(circ(), A), 2); }, { color: K.yellow });
    var tR2 = S.tex([6.3, 3.7], function () { return 'OB = ' + S.fmt(dist(circ(), B), 2); }, { color: K.yellow });
    var tR3 = S.tex([6.3, 2.8], function () { return 'OC = ' + S.fmt(dist(circ(), Cp()), 2); }, { color: K.yellow });
    var tRR = S.tex([6.3, 1.7], function () { return 'R = ' + S.fmt(R(), 2); }, { color: K.teal, size: 1.1 });
    var tNote = S.text([6.1, -0.2], 'Vuông tại $C$:', { color: K.white });
    var tNote2 = S.text([6.1, -1.1], '$O \\equiv M$', { color: K.yellow });

    S.step('Cho đoạn $AB$ và trung điểm $M$. Đường thẳng đi qua $M$ và <b>vuông góc</b> với $AB$ gọi là <b>đường trung trực</b> của $AB$.',
      [S.create([pA, pB]), S.create(sAB, { delay: 0.4 }), S.create(pM, { delay: 0.8 }), S.create([tk, tk2], { delay: 1 }), S.create(d1, { delay: 1.4, dur: 1.4 }), S.create(rt, { delay: 2.4 })]);
    S.step('Lấy điểm $P$ bất kì trên đường trung trực rồi trượt đi: khoảng cách $PA$ và $PB$ <b>luôn bằng nhau</b>.',
      [S.create(pP), S.create([PA, PB], { delay: 0.4 }), S.write([tPA, tPB], { delay: 0.8 }),
       S.set(tP, { v: 4.5 }, { dur: 2, delay: 1.5 }), S.set(tP, { v: 0.8 }, { dur: 2.6, delay: 3.6 })], { wait: 0.5 });
    S.step('Vậy đường trung trực là tập hợp các điểm <b>cách đều</b> hai đầu đoạn thẳng. Giờ thêm đỉnh $C$ thành tam giác $ABC$.',
      [S.fadeOut([pP, PA, PB, tPA, tPB, tk, tk2, rt], { dur: 0.5 }), S.create(pC, { delay: 0.5 }), S.create([sBC, sCA], { delay: 0.8 })]);
    S.step('Vẽ thêm trung trực của $BC$ và của $CA$.',
      [S.create(d2, { dur: 1.4 }), S.create(d3, { delay: 1.4, dur: 1.4 })]);
    S.step('Cả ba đường trung trực cùng đi qua một điểm $O$: ba đường <b>đồng quy</b>.',
      [S.create(pO, { dur: 0.8 }), S.indicate([d1, d2, d3], { delay: 0.6 })]);
    S.step('$O$ nằm trên trung trực nên $OA = OB = OC$. Do đó có đường tròn tâm $O$ bán kính $R$ đi qua cả ba đỉnh: <b>đường tròn ngoại tiếp</b>.',
      [S.create([OA, OB, OC]), S.write([tR, tR2, tR3], { delay: 0.6 }), S.create(circle, { delay: 1, dur: 1.6 }), S.write(tRR, { delay: 2.4 })]);
    S.step('Kéo đỉnh $C$ đi nơi khác: $O$ chạy theo, nhưng ba khoảng cách vẫn bằng nhau.',
      [S.set(tcx, { v: -2 }, { dur: 2.2 }), S.set(tcy, { v: 4 }, { dur: 2.2 }), S.set(tcx, { v: 2.5 }, { dur: 2.4, delay: 2.4 }), S.set(tcy, { v: 3 }, { dur: 2.4, delay: 2.4 })], { wait: 0.5 });
    S.step('Khi $C$ ở trên đường tròn đường kính $AB$ thì tam giác vuông tại $C$ và $O$ đúng là <b>trung điểm cạnh huyền</b>.',
      [S.set(tcx, { v: 0 }, { dur: 2.2 }), S.set(tcy, { v: 3 }, { dur: 2.2 }), S.write([tNote, tNote2], { delay: 1.8 }), S.indicate(pO, { delay: 2.2 })], { wait: 1.5 });
  }
});
