/* Hoạt hình ch05 bài 2: hình bình hành — cạnh đối, góc đối, đường chéo chia đôi nhau, tâm đối xứng */
GeoAnim.register('ch05_hinh_binh_hanh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 5, b = 4.2, Ap = [-6.5, -3];
    var tPhi = S.value(68);
    function rad(d) { return d * Math.PI / 180; }
    function fA() { return Ap; }
    function fB() { return [Ap[0] + a, Ap[1]]; }
    function fD() { var p = rad(tPhi.s.v); return [Ap[0] + b * Math.cos(p), Ap[1] + b * Math.sin(p)]; }
    function fC() { var B = fB(), D = fD(); return [B[0] + D[0] - Ap[0], B[1] + D[1] - Ap[1]]; }
    function fO() { var C = fC(); return [(Ap[0] + C[0]) / 2, (Ap[1] + C[1]) / 2]; }
    var A = S.point(fA, { color: K.white, label: 'A', labelDir: [-0.4, -0.35] });
    var B = S.point(fB, { color: K.white, label: 'B', labelDir: [0.4, -0.35] });
    var C = S.point(fC, { color: K.white, label: 'C', labelDir: [0.4, 0.3] });
    var D = S.point(fD, { color: K.white, label: 'D', labelDir: [-0.2, 0.45] });
    var O = S.point(fO, { color: K.yellow, label: 'O', labelDir: [0.1, -0.5] });
    var AB = S.segment(A, B, { color: K.blue, width: 4 }), AD = S.segment(A, D, { color: K.green, width: 4 });
    var DC = S.segment(D, C, { color: K.blue, width: 4 }), BC = S.segment(B, C, { color: K.green, width: 4 });
    var poly = S.polygon([A, B, C, D], { color: K.white, fill: K.white, fillOpacity: 0.07, width: 0 });
    var tk = [S.ticks(A, B, 1, { color: K.blue }), S.ticks(D, C, 1, { color: K.blue }), S.ticks(A, D, 2, { color: K.green }), S.ticks(B, C, 2, { color: K.green })];
    var aA = S.angle(B, A, D, { r: 0.8, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var aB = S.angle(C, B, A, { r: 0.8, color: K.orange, fill: K.orange, fillOpacity: 0.3 });
    var aC = S.angle(D, C, B, { r: 0.8, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var aD = S.angle(A, D, C, { r: 0.8, color: K.orange, fill: K.orange, fillOpacity: 0.3 });
    var dAC = S.segment(A, C, { color: K.grey, dash: 8 }), dBD = S.segment(B, D, { color: K.grey, dash: 8 });
    var tx = 2.9;
    var l1 = S.tex([tx, 3.9], 'AB \\parallel DC,\\; AD \\parallel BC', { color: K.white, anchor: 'left', size: 0.95 });
    var l2 = S.tex([tx, 2.9], 'AB = CD = ' + S.fmt(a, 1), { color: K.blue, anchor: 'left' });
    var l3 = S.tex([tx, 2.0], 'AD = BC = ' + S.fmt(b, 1), { color: K.green, anchor: 'left' });
    var l4 = S.tex([tx, 0.8], function () { return '\\widehat{A} = \\widehat{C} = ' + S.fmt(aA.measure(), 0) + '^\\circ'; }, { color: K.purple, anchor: 'left' });
    var l5 = S.tex([tx, -0.1], function () { return '\\widehat{B} = \\widehat{D} = ' + S.fmt(aB.measure(), 0) + '^\\circ'; }, { color: K.orange, anchor: 'left' });
    var l6 = S.tex([tx, -1.0], function () { return '\\widehat{A} + \\widehat{B} = ' + S.fmt(aA.measure() + aB.measure(), 0) + '^\\circ'; }, { color: K.white, anchor: 'left' });
    var l7 = S.tex([tx, -2.2], 'OA = OC,\\; OB = OD', { color: K.yellow, anchor: 'left', size: 0.9 });
    var vec = S.tex([tx, -3.4], 'C = B + D - A', { color: K.yellow, anchor: 'left', size: 1.15 });
    var tR = S.value(0), Oc = fO(), Pc = [fA(), fB(), fC(), fD()];
    function rotP(p) { var r = tR.s.v * Math.PI / 180, dx = p[0] - Oc[0], dy = p[1] - Oc[1]; return [Oc[0] + dx * Math.cos(r) - dy * Math.sin(r), Oc[1] + dx * Math.sin(r) + dy * Math.cos(r)]; }
    var ghost = S.polygon(Pc.map(function (p) { return function () { return rotP(p); }; }), { color: K.pink, fill: K.pink, fillOpacity: 0.3, width: 3, dash: 6 });

    S.step('Lấy hai đoạn $AB$ và $AD$ chung điểm $A$.',
      [S.create([A, B, D]), S.create([AB, AD], { delay: 0.4, dur: 1.2 })]);
    S.step('Dịch $AB$ tới $D$ và $AD$ tới $B$: hai đoạn gặp nhau tại $C$. Ta được <b>hình bình hành</b> $ABCD$ có các cặp cạnh đối song song.',
      [S.create([DC, BC], { dur: 1.4 }), S.create(C, { delay: 1.2 }), S.fadeIn(poly, { delay: 1.2 }), S.write(l1, { delay: 1.4 }), S.write(vec, { delay: 1.8 })]);
    S.step('Hai cạnh đối <b>bằng nhau</b>: $AB = CD$ (một gạch), $AD = BC$ (hai gạch).',
      [S.create(tk, { dur: 0.8 }), S.write(l2, { delay: 0.5 }), S.write(l3, { delay: 1.1 })]);
    S.step('Hai góc đối <b>bằng nhau</b>; hai góc kề một cạnh <b>bù nhau</b>: $\\widehat{A} + \\widehat{B} = 180^\\circ$.',
      [S.create([aA, aC, aB, aD], { dur: 1 }), S.write(l4, { delay: 0.6 }), S.write(l5, { delay: 1.1 }), S.write(l6, { delay: 1.6 })]);
    S.step('Vẽ hai đường chéo $AC$ và $BD$: chúng cắt nhau tại $O$, và $O$ là <b>trung điểm</b> của cả hai đường.',
      [S.create([dAC, dBD], { dur: 1.3 }), S.create(O, { delay: 1.2 }), S.write(l7, { delay: 1.5 })]);
    S.step('Quay hình $180^\\circ$ quanh $O$: hình bình hành <b>chồng khít</b> lên chính nó ($A \\leftrightarrow C$, $B \\leftrightarrow D$). $O$ là tâm đối xứng.',
      [S.fadeIn(ghost, { dur: 0.5 }), S.set(tR, { v: 180 }, { dur: 3, delay: 0.6 }), S.fadeOut(ghost, { delay: 4.1, dur: 0.5 })], { wait: 0.3 });
    S.step('Bóp méo hình bằng cách đổi góc $A$: cạnh, tổng hai góc kề, trung điểm đường chéo… vẫn <b>không đổi</b>.',
      [S.set(tPhi, { v: 110 }, { dur: 2.4 }), S.set(tPhi, { v: 48 }, { dur: 3, delay: 2.5 }), S.set(tPhi, { v: 75 }, { dur: 1.8, delay: 5.6 })], { wait: 0.4 });
    S.step('<b>Tóm lại:</b> cạnh đối bằng nhau, góc đối bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường. Đỉnh thứ tư tính bằng $C = B + D - A$.',
      [S.indicate([l2, l3, l4, l5, l7], { dur: 1.2 }), S.indicate(vec, { delay: 0.4 })], { wait: 1.5 });
  }
});
