/* Hoạt hình ch11 bài 5: hình bình hành, hình chữ nhật, hình thoi, hình vuông — tính chất qua hình biến dạng liên tục */
GeoAnim.register('ch11_dinh_ly_tu_giac', {
  bbox: [-8, 5, 9, -5],
  build: function (S, K) {
    var D2R = Math.PI / 180, a = 6;
    var th = S.value(65), bb = S.value(4);
    var Ap = [-6.5, -3], Bp = [-0.5, -3];
    function vec() { return [bb.s.v * Math.cos(th.s.v * D2R), bb.s.v * Math.sin(th.s.v * D2R)]; }
    var pA = S.point(Ap, { color: K.white, label: 'A', labelDir: [-0.4, -0.4] }), pB = S.point(Bp, { color: K.white, label: 'B', labelDir: [0.4, -0.4] });
    var pD = S.point(function () { var v = vec(); return [Ap[0] + v[0], Ap[1] + v[1]]; }, { color: K.white, label: 'D', labelDir: [-0.4, 0.35] });
    var pC = S.point(function () { var v = vec(); return [Bp[0] + v[0], Bp[1] + v[1]]; }, { color: K.white, label: 'C', labelDir: [0.4, 0.35] });
    var quad = S.polygon([pA, pB, pC, pD], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3.5 });
    var sAB = S.segment(pA, pB, { color: K.blue, width: 4 }), sCD = S.segment(pD, pC, { color: K.blue, width: 4 });
    var sAD = S.segment(pA, pD, { color: K.green, width: 4 }), sBC = S.segment(pB, pC, { color: K.green, width: 4 });
    var aA = S.angle(Bp, Ap, pD, { r: 0.8, color: K.yellow, fill: K.yellow, fillOpacity: 0.3 });
    var aC = S.angle(pD, pC, Bp, { r: 0.8, color: K.yellow, fill: K.yellow, fillOpacity: 0.3 });
    var X = 3.7;
    var r1 = S.tex([X, 3.6], function () { return 'AB = CD = ' + S.fmt(a, 0); }, { anchor: 'left', color: K.blue, size: 0.95 });
    var r2 = S.tex([X, 2.6], function () { return 'AD = BC = ' + S.fmt(bb.s.v, 1); }, { anchor: 'left', color: K.green, size: 0.95 });
    var r3 = S.tex([X, 1.6], function () { return '\\widehat{A} = ' + S.fmt(aA.measure(), 0) + '^\\circ,\\; \\widehat{C} = ' + S.fmt(aC.measure(), 0) + '^\\circ'; }, { anchor: 'left', color: K.yellow, size: 0.95 });
    var base = [pA, pB, pC, pD, quad, sAB, sCD, sAD, sBC, aA, aC, r1, r2, r3];
    /* hai tam giác chia bởi đường chéo AC (hình tĩnh ở góc 65°, b = 4) */
    var v0 = [4 * Math.cos(65 * D2R), 4 * Math.sin(65 * D2R)];
    var D0 = [Ap[0] + v0[0], Ap[1] + v0[1]], C0 = [Bp[0] + v0[0], Bp[1] + v0[1]], O0 = [(Ap[0] + C0[0]) / 2, (Ap[1] + C0[1]) / 2];
    var diagAC = S.segment(pA, pC, { color: K.orange, width: 3 });
    var tA = S.polygon([Ap, Bp, C0], { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 2 });
    var tB = S.polygon([C0, D0, Ap], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var cpy = S.polygon([Ap, Bp, C0], { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var pO = S.point(function () { return [(pA.s.pos[0] + pC.s.pos[0]) / 2, (pA.s.pos[1] + pC.s.pos[1]) / 2]; }, { color: K.yellow, label: 'O', labelDir: [0.1, -0.5] });
    var t4 = S.tex([X, 0.3], '\\triangle ABC = \\triangle CDA \\;(\\text{g.c.g})', { anchor: 'left', size: 0.95, color: K.orange });
    var t5 = S.tex([X, -0.8], '\\Rightarrow AB = CD,\\; BC = DA', { anchor: 'left', size: 0.95 });
    var diagBD = S.segment(pB, pD, { color: K.pink, width: 3 });
    var o1 = S.tex([X, -0.8], 'OA = OC,\\; OB = OD', { anchor: 'left', size: 1, color: K.yellow });
    var dAC = S.tex([X, -1.9], function () { return 'AC = ' + S.fmt(Math.hypot(pC.s.pos[0] - Ap[0], pC.s.pos[1] - Ap[1]), 2); }, { anchor: 'left', color: K.orange, size: 0.95 });
    var dBD = S.tex([X, -2.9], function () { return 'BD = ' + S.fmt(Math.hypot(pD.s.pos[0] - Bp[0], pD.s.pos[1] - Bp[1]), 2); }, { anchor: 'left', color: K.pink, size: 0.95 });
    var rc = S.tex([5.8, 4.4], '\\text{hình chữ nhật}', { color: K.teal, size: 0.95 });
    var rh = S.tex([5.8, 4.4], '\\text{hình thoi}', { color: K.pink, size: 0.95 });
    var sq = S.tex([5.8, 4.4], '\\text{hình vuông}', { color: K.yellow, size: 1.1 });
    var aO = S.angle(pA, pO, pB, { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.35 });
    var tO = S.tex([X, -0.8], function () { return '\\widehat{AOB} = ' + S.fmt(aO.measure(), 0) + '^\\circ'; }, { anchor: 'left', color: K.purple, size: 0.95 });
    var f1 = S.tex([0, 2.4], '\\text{Hình bình hành: cạnh đối, góc đối bằng nhau; chéo cắt nhau tại trung điểm}', { size: 0.95 });
    var f2 = S.tex([0, 1.2], '\\text{Hình chữ nhật: hai đường chéo bằng nhau}', { size: 1, color: K.teal });
    var f3 = S.tex([0, 0], '\\text{Hình thoi: hai đường chéo vuông góc}', { size: 1, color: K.pink });
    var f4 = S.tex([0, -1.2], '\\text{Hình vuông: có cả hai tính chất}', { size: 1.2, color: K.yellow });

    S.step('Hình bình hành $ABCD$ có $AB \\parallel CD$, $AD \\parallel BC$. Ở đây $AB = 6$, $AD = 4$ và $\\widehat{A} = 65^\\circ$.',
      [S.create(quad), S.create([pA, pB, pC, pD], { delay: 0.6 }), S.create([sAB, sCD, sAD, sBC], { delay: 1 })]);
    S.step('Nghiêng khung thay đổi góc: các cạnh đối vẫn luôn bằng nhau, các góc đối vẫn bằng nhau, hai góc kề nhau luôn bù nhau.',
      [S.create([aA, aC], { delay: 0.2 }), S.write([r1, r2, r3], { delay: 0.5 }), S.set(th, { v: 110 }, { dur: 2, delay: 1.5 }), S.set(th, { v: 40 }, { dur: 2.5, delay: 3.6 }), S.set(th, { v: 65 }, { dur: 1.5, delay: 6.2 })]);
    S.step('Vì sao? Kẻ đường chéo $AC$: hai tam giác $ABC$ và $CDA$ có $AC$ chung và các cặp góc so le trong bằng nhau.',
      [S.fadeOut([r1, r2, r3], { dur: 0.4 }), S.create(diagAC, { delay: 0.5 }), S.fadeIn([tA, tB], { delay: 1 })]);
    S.step('Quay $\\triangle ABC$ một góc $180^\\circ$ quanh trung điểm $O$ của $AC$: nó chồng khít lên $\\triangle CDA$. Suy ra các cạnh đối bằng nhau.',
      [S.create(pO), S.fadeIn(cpy, { delay: 0.5, dur: 0.4 }), S.rotate(cpy, 180, O0, { delay: 1, dur: 3 }), S.write(t4, { delay: 1.5 }), S.write(t5, { delay: 2.2 })], { wait: 0.8 });
    S.step('Kẻ thêm đường chéo $BD$: hai đường chéo cắt nhau tại $O$, trung điểm của mỗi đường. Hãy xem độ dài $AC$ và $BD$.',
      [S.fadeOut([tA, tB, cpy, t4, t5], { dur: 0.5 }), S.create(diagBD, { delay: 0.6 }), S.write(o1, { delay: 1 }), S.write([dAC, dBD], { delay: 1.6 })]);
    S.step('Kéo góc $A$ thành $90^\\circ$: hình chữ nhật! Hai đường chéo trở nên <b>bằng nhau</b>.',
      [S.set(th, { v: 90 }, { dur: 2 }), S.write(rc, { delay: 1.5 }), S.indicate([diagAC, diagBD], { delay: 2.2 })]);
    S.step('Trở lại góc $65^\\circ$ và cho hai cạnh kề bằng nhau, $AD = 6$: hình thoi! Hai đường chéo <b>vuông góc</b> ($\\widehat{AOB} = 90^\\circ$).',
      [S.fadeOut([rc, o1], { dur: 0.4 }), S.set(th, { v: 65 }, { dur: 1.8 }), S.set(bb, { v: 6 }, { dur: 1.8, delay: 1.8 }), S.write(rh, { delay: 3.2 }), S.create(aO, { delay: 3.4 }), S.write(tO, { delay: 3.6 })]);
    S.step('Vừa có góc $90^\\circ$ vừa có hai cạnh kề bằng nhau: <b>hình vuông</b>. Hai đường chéo vừa bằng nhau vừa vuông góc.',
      [S.fadeOut(rh, { dur: 0.4 }), S.set(th, { v: 90 }, { dur: 2 }), S.write(sq, { delay: 1.5 }), S.indicate([diagAC, diagBD], { delay: 2.2 })]);
    S.step('Tóm lại: các tính chất của hình bình hành đều chứng minh được bằng cách chia thành hai tam giác bằng nhau.',
      [S.fadeOut(base.concat([diagAC, diagBD, pO, aO, tO, dAC, dBD, sq]), { dur: 0.6 }), S.write(f1, { delay: 0.7 }), S.write(f2, { delay: 1.4 }), S.write(f3, { delay: 2.1 }), S.write(f4, { delay: 2.8 }), S.indicate(f4, { delay: 3.5 })], { wait: 1 });
  }
});
