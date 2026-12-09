/* Hoạt hình ch17 bài 1: dựng đoạn thẳng và góc bằng cái cho trước bằng thước và compa */
GeoAnim.register('ch17_sao_chep_goc', {
  bbox: [-8.5, 5.6, 8.5, -5.6],
  build: function (S, K) {
    var D = Math.PI / 180;

    /* ---- Phần 1: sao chép đoạn thẳng ---- */
    var LEN = 4, y1 = 0.9;
    var A = S.point([-7.5, y1], { color: K.blue, label: 'A', labelDir: [0, 0.45] });
    var Bp = S.point([-7.5 + LEN, y1], { color: K.blue, label: 'B', labelDir: [0, 0.45] });
    var AB = S.segment(A, Bp, { color: K.blue, width: 4 });
    var tAB = S.tex([-5.5, y1 - 0.8], 'AB', { color: K.blue });
    var O1 = S.point([0.5, y1], { color: K.white, label: 'O', labelDir: [0, 0.45] });
    var ray1 = S.segment([0.5, y1], [7.5, y1], { color: K.grey, width: 2.5 });
    var tx1 = S.tex([7.9, y1], 'x', { color: K.grey, size: 0.9 });
    var C1 = S.point([0.5 + LEN, y1], { color: K.green, label: 'C', labelDir: [0, 0.45] });
    var arc1 = S.arc([0.5, y1], LEN, -28, 28, { color: K.orange, width: 3 });
    var OC = S.segment(O1, C1, { color: K.green, width: 4 });
    var tk1 = S.ticks(A, Bp, 1, { color: K.blue }), tk2 = S.ticks(O1, C1, 1, { color: K.green });
    var eq1 = S.tex([2.5, y1 - 1.0], 'OC = AB', { color: K.yellow });

    /* ---- Phần 2: sao chép góc ---- */
    var r = 2.4, tN = S.value(50);
    var O = [-6, -2], O2 = [1.5, -2];
    function on(c, deg) { return [c[0] + r * Math.cos(deg * D), c[1] + r * Math.sin(deg * D)]; }
    var Op = S.point(O, { color: K.white, label: 'O', labelDir: [-0.4, -0.4] });
    var Oq = S.point(O2, { color: K.white, label: "O'", labelDir: [-0.45, -0.4] });
    var rx = S.segment(O, [-0.2, -2], { color: K.grey, width: 2.5 });
    var rx2 = S.segment(O2, [7.3, -2], { color: K.grey, width: 2.5 });
    var ry = S.segment(O, function () { return [O[0] + 6 * Math.cos(tN.s.v * D), O[1] + 6 * Math.sin(tN.s.v * D)]; }, { color: K.blue, width: 3.5 });
    var tx = S.tex([0.2, -2], 'x', { color: K.grey, size: 0.9 }), tx2 = S.tex([7.7, -2], "x'", { color: K.grey, size: 0.9 });
    var ty = S.tex(function () { return [O[0] + 6.6 * Math.cos(tN.s.v * D), O[1] + 6.6 * Math.sin(tN.s.v * D)]; }, 'y', { color: K.blue, size: 0.9 });
    var M = S.point(on(O, 0), { color: K.orange, label: 'M', labelDir: [0.1, -0.5] });
    var N = S.point(function () { return on(O, tN.s.v); }, { color: K.orange, label: 'N', labelDir: [0.1, 0.5] });
    var M2 = S.point(on(O2, 0), { color: K.green, label: "M'", labelDir: [0.1, -0.5] });
    var N2 = S.point(function () { return on(O2, tN.s.v); }, { color: K.green, label: "N'", labelDir: [0.1, 0.5] });
    var arcO = S.arc(O, r, -12, function () { return tN.s.v + 12; }, { color: K.orange, width: 3 });
    var arcO2 = S.arc(O2, r, -12, function () { return tN.s.v + 12; }, { color: K.orange, width: 3 });
    var chord = function () { return 2 * r * Math.sin(tN.s.v * D / 2); };
    var arcM2 = S.arc(M2, chord, function () { return 90 + tN.s.v / 2 - 24; }, function () { return 90 + tN.s.v / 2 + 24; }, { color: K.purple, width: 3 });
    var MN = S.segment(M, N, { color: K.purple, width: 3, dash: 7 });
    var ry2 = S.segment(O2, function () { return [O2[0] + 6 * Math.cos(tN.s.v * D), O2[1] + 6 * Math.sin(tN.s.v * D)]; }, { color: K.green, width: 3.5 });
    var tri1 = S.polygon([Op, M, N], { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 2 });
    var tri2 = S.polygon([Oq, M2, N2], { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 2 });
    var a1 = S.angle(M, Op, N, { r: 1.0, color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var a2 = S.angle(M2, Oq, N2, { r: 1.0, color: K.green, fill: K.green, fillOpacity: 0.25 });
    var m1 = S.tex([-4.5, -4.9], function () { return '\\widehat{xOy} = ' + S.fmt(a1.measure(), 1) + '^\\circ'; }, { color: K.blue });
    var m2 = S.tex([3.5, -4.9], function () { return "\\widehat{x'O'y'} = " + S.fmt(a2.measure(), 1) + '^\\circ'; }, { color: K.green });
    var cc = S.tex([-1.3, -3.3], 'OM = ON = O\'M\' = O\'N\' = r', { color: K.orange, size: 0.8 });
    var ccc = S.tex([-1.3, -4.0], 'MN = M\'N\'', { color: K.purple, size: 0.9 });

    S.step('Bài toán: chỉ có thước thẳng và compa, hãy vẽ đoạn $OC$ có độ dài đúng bằng đoạn $AB$ cho trước, trên tia $Ox$.',
      [S.create([A, Bp]), S.create(AB, { delay: 0.3 }), S.write(tAB, { delay: 0.8 }), S.create(O1, { delay: 1.2 }), S.create(ray1, { delay: 1.3 }), S.write(tx1, { delay: 1.8 })]);
    S.step('Mở compa bằng $AB$ (một đầu ở $A$, một đầu ở $B$), đặt tâm ở $O$ rồi quay: cung cắt tia $Ox$ tại $C$. Vậy $OC = AB$.',
      [S.create(arc1, { dur: 1.6 }), S.create(C1, { delay: 1.2 }), S.create(OC, { delay: 1.6 }), S.create([tk1, tk2], { delay: 2 }), S.write(eq1, { delay: 2.3 })]);
    S.step('Bài toán thứ hai: cho góc $\\widehat{xOy}$ và tia $O\'x\'$. Hãy dựng góc $\\widehat{x\'O\'y\'}$ bằng góc đó.',
      [S.fadeOut([A, Bp, AB, tAB, O1, ray1, tx1, C1, arc1, OC, tk1, tk2, eq1], { dur: 0.8 }),
       S.create([Op, Oq], { delay: 0.9 }), S.create([rx, rx2], { delay: 1 }), S.create(ry, { delay: 1.3 }), S.write([tx, tx2, ty], { delay: 1.8 }),
       S.create(a1, { delay: 2.2 }), S.write(m1, { delay: 2.5 })]);
    S.step('Vẽ cung tâm $O$ bán kính $r$ tùy ý: nó cắt hai cạnh tại $M$ và $N$.',
      [S.create(arcO, { dur: 1.4 }), S.lag([S.create(M, { delay: 1 }), S.create(N, { delay: 1 })], 0.4)]);
    S.step('Giữ nguyên độ mở $r$, vẽ cung tâm $O\'$: nó cắt tia $O\'x\'$ tại $M\'$.',
      [S.create(arcO2, { dur: 1.4 }), S.create(M2, { delay: 0.9 }), S.write(cc, { delay: 1.2 })]);
    S.step('Đo khoảng cách $MN$ bằng compa, rồi vẽ cung tâm $M\'$ bán kính $MN$: nó cắt cung trước tại $N\'$.',
      [S.create(MN, { dur: 0.8 }), S.create(arcM2, { delay: 1, dur: 1.6 }), S.create(N2, { delay: 2.3 }), S.write(ccc, { delay: 2.4 })]);
    S.step('Kẻ tia $O\'N\'$: góc $\\widehat{x\'O\'y\'}$ chính là góc cần dựng.',
      [S.create(ry2, { dur: 1.2 }), S.create(a2, { delay: 1.1 }), S.write(m2, { delay: 1.4 }), S.indicate(m2, { delay: 2.1 })]);
    S.step('Vì sao đúng? Hai tam giác $OMN$ và $O\'M\'N\'$ có ba cặp cạnh bằng nhau (c.c.c) nên bằng nhau, suy ra hai góc ở đỉnh bằng nhau.',
      [S.create([tri1, tri2], { dur: 1.2 }), S.indicate(a1, { delay: 1.3 }), S.indicate(a2, { delay: 1.3 })]);
    S.step('Thử kéo rộng góc $xOy$: góc dựng được luôn lớn lên đúng bằng nó, không phụ thuộc số đo.',
      [S.set(tN, { v: 115 }, { dur: 2.4 }), S.set(tN, { v: 30 }, { dur: 2.4, delay: 2.6 }), S.set(tN, { v: 70 }, { dur: 2, delay: 5.2 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> dựng đoạn bằng đoạn, góc bằng góc chỉ cần giữ <b>nguyên độ mở compa</b> và đặt tâm ở đúng chỗ; chứng minh nhờ tam giác bằng nhau (c.c.c).',
      [S.indicate(m1), S.indicate(m2, { delay: 0.4 })], { wait: 1.5 });
  }
});
