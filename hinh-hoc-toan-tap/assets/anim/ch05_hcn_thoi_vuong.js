/* Hoạt hình ch05 bài 3: từ hình bình hành đến hình chữ nhật, hình thoi, hình vuông */
GeoAnim.register('ch05_hcn_thoi_vuong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 5, Ap = [-6.5, -3.2];
    var tb = S.value(3), ta = S.value(65);
    function rad(d) { return d * Math.PI / 180; }
    function fA() { return Ap; }
    function fB() { return [Ap[0] + a, Ap[1]]; }
    function fD() { var p = rad(ta.s.v); return [Ap[0] + tb.s.v * Math.cos(p), Ap[1] + tb.s.v * Math.sin(p)]; }
    function fC() { var B = fB(), D = fD(); return [B[0] + D[0] - Ap[0], B[1] + D[1] - Ap[1]]; }
    function fO() { var C = fC(); return [(Ap[0] + C[0]) / 2, (Ap[1] + C[1]) / 2]; }
    var A = S.point(fA, { color: K.white, label: 'A', labelDir: [-0.4, -0.35] });
    var B = S.point(fB, { color: K.white, label: 'B', labelDir: [0.4, -0.35] });
    var C = S.point(fC, { color: K.white, label: 'C', labelDir: [0.4, 0.3] });
    var D = S.point(fD, { color: K.white, label: 'D', labelDir: [-0.2, 0.45] });
    var O = S.point(fO, { color: K.yellow, r: 4, label: 'O', labelDir: [0.1, -0.5] });
    var poly = S.polygon([A, B, C, D], { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 4 });
    var dAC = S.segment(A, C, { color: K.red, width: 3 }), dBD = S.segment(B, D, { color: K.teal, width: 3 });
    var aA = S.angle(B, A, D, { r: 0.8, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var aO = S.angle(A, O, B, { r: 0.6, color: K.pink, fill: K.pink, fillOpacity: 0.35 });
    var h1 = S.angle(B, A, C, { r: 1.1, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var h2 = S.angle(C, A, D, { r: 1.5, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var tk = [S.ticks(A, B, 1, { color: K.yellow }), S.ticks(D, C, 1, { color: K.yellow }), S.ticks(A, D, 1, { color: K.yellow }), S.ticks(B, C, 1, { color: K.yellow })];
    function len(f, g) { var p = f(), q = g(); return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var tx = 2.9;
    var pA = S.tex([tx, 3.8], function () { return '\\widehat{A} = ' + S.fmt(aA.measure(), 0) + '^\\circ'; }, { color: K.orange, anchor: 'left' });
    var pAC = S.tex([tx, 2.8], function () { return 'AC = ' + S.fmt(len(fA, fC), 2); }, { color: K.red, anchor: 'left' });
    var pBD = S.tex([tx, 1.9], function () { return 'BD = ' + S.fmt(len(fB, fD), 2); }, { color: K.teal, anchor: 'left' });
    var pO = S.tex([tx, 0.8], function () { return '\\widehat{AOB} = ' + S.fmt(aO.measure(), 0) + '^\\circ'; }, { color: K.pink, anchor: 'left' });
    var pH = S.tex([tx, -0.2], function () { return '\\widehat{BAC} = ' + S.fmt(h1.measure(), 0) + '^\\circ,\\; \\widehat{CAD} = ' + S.fmt(h2.measure(), 0) + '^\\circ'; }, { color: K.green, anchor: 'left', size: 0.8 });
    var d1 = Math.sqrt(a * a + 9);
    var fRect = S.tex([-0.9, -1.5], 'd = \\sqrt{a^2 + b^2} = \\sqrt{' + (a * a + 9) + '} \\approx ' + S.fmt(d1, 2), { color: K.yellow, anchor: 'left', size: 0.9 });
    var s1 = S.tex([-0.9, 3.8], '\\text{Hình bình hành}', { color: K.blue, anchor: 'left' });
    var s2 = S.tex([-0.9, 2.6], '\\;+\\text{ một góc vuông} \\Rightarrow \\text{hình chữ nhật}', { color: K.orange, anchor: 'left', size: 0.8 });
    var s3 = S.tex([-0.9, 1.5], '\\;+\\text{ hai cạnh kề bằng nhau} \\Rightarrow \\text{hình thoi}', { color: K.green, anchor: 'left', size: 0.8 });
    var s4 = S.tex([-0.9, 0.2], '\\text{cả hai} \\Rightarrow \\text{hình vuông}', { color: K.yellow, anchor: 'left', size: 1 });

    S.step('Đây là một <b>hình bình hành</b> $ABCD$ với $AB = 5$, $AD = 3$ và góc $A = 65^\\circ$, cùng hai đường chéo $AC$, $BD$.',
      [S.create(poly, { dur: 1.4 }), S.lag([S.create(A), S.create(B), S.create(C), S.create(D)], 0.2), S.create([dAC, dBD], { delay: 1.2 }), S.create(O, { delay: 1.8 }), S.write(pA, { delay: 1.4 }), S.write(pAC, { delay: 1.8 }), S.write(pBD, { delay: 2.2 })]);
    S.step('Mở dần góc $A$ đến $90^\\circ$: hai đường chéo <b>dài dần bằng nhau</b>.',
      [S.create(aA, { dur: 0.6 }), S.set(ta, { v: 90 }, { dur: 3.5, delay: 0.6 })], { wait: 0.4 });
    S.step('Hình bình hành có một góc vuông là <b>hình chữ nhật</b>: bốn góc vuông, hai đường chéo bằng nhau, $d = \\sqrt{a^2 + b^2}$.',
      [S.indicate(poly, { dur: 1.2 }), S.write(fRect, { delay: 0.4 }), S.indicate([pAC, pBD], { delay: 1 })]);
    S.step('Trở lại hình bình hành, rồi kéo dài cạnh $AD$ cho đến khi <b>bằng $AB$</b>.',
      [S.fadeOut([fRect, aA, pA], { dur: 0.5 }), S.set(ta, { v: 65 }, { dur: 2, delay: 0.3 }), S.set(tb, { v: 5 }, { dur: 2.6, delay: 2.4 }), S.create(tk, { delay: 5 })], { wait: 0.4 });
    S.step('Bốn cạnh bằng nhau: <b>hình thoi</b>. Hai đường chéo <b>vuông góc</b> với nhau: $\\widehat{AOB} = 90^\\circ$.',
      [S.create(aO, { dur: 0.8 }), S.write(pO, { delay: 0.5 }), S.fadeOut([pAC, pBD], { delay: 0.2, dur: 0.5 })]);
    S.step('Đường chéo của hình thoi còn là <b>đường phân giác</b> của góc đỉnh: $\\widehat{BAC} = \\widehat{CAD}$.',
      [S.create([h1, h2], { dur: 1 }), S.write(pH, { delay: 0.6 })]);
    S.step('Hình thoi có một góc vuông thì sao? Mở góc $A$ đến $90^\\circ$ — ta được <b>hình vuông</b>.',
      [S.set(ta, { v: 90 }, { dur: 3 }), S.indicate(poly, { delay: 3.1, dur: 1.2 })], { wait: 0.4 });
    S.step('<b>Tóm lại:</b> thêm điều kiện vào hình bình hành sẽ sinh ra các hình đặc biệt.',
      [S.fadeOut([pO, pH, aO, h1, h2].concat(tk), { dur: 0.6 }), S.write(s1, { delay: 0.5 }), S.write(s2, { delay: 1.3 }), S.write(s3, { delay: 2.1 }), S.write(s4, { delay: 3 }), S.indicate(s4, { delay: 4 })], { wait: 1.5 });
  }
});
