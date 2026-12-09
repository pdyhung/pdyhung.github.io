/* Hoạt hình ch17 bài 4: dựng lục giác đều, tam giác đều, hình vuông, 12-giác đều nội tiếp đường tròn */
GeoAnim.register('ch17_dung_da_giac_deu', {
  bbox: [-8, 5.6, 9, -5.6],
  build: function (S, K) {
    var D = Math.PI / 180, R = 3.7, O = [-3.2, 0];
    function on(deg) { return [O[0] + R * Math.cos(deg * D), O[1] + R * Math.sin(deg * D)]; }
    function ang(c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]) / D; }
    function lab(deg, k) { return [k * Math.cos(deg * D), k * Math.sin(deg * D)]; }
    function pt(deg, name, col) { return S.point(on(deg), { color: col, label: name, labelDir: lab(deg, 0.55) }); }
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var Oo = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.1, -0.45] });
    var names = ['A', 'B', 'C', 'D', 'E', 'F'], V = [];
    for (var i = 0; i < 6; i++) V.push(pt(60 * i, names[i], K.blue));
    var OA = S.segment(O, on(0), { color: K.white, width: 3 });
    var tR = S.tex([O[0] + R / 2, -0.55], 'R', { color: K.white, size: 0.95 });
    /* cung compa: tâm đỉnh k, bán kính R, qua đỉnh k+1 */
    var arcs = [];
    for (i = 0; i < 5; i++) {
      var c = on(60 * i), q = on(60 * (i + 1)), a0 = ang(c, q);
      arcs.push(S.arc(c, R, a0 - 17, a0 + 17, { color: K.orange, width: 2.8 }));
    }
    var hex = S.polygon([on(0), on(60), on(120), on(180), on(240), on(300)], { color: K.blue, fill: K.blue, fillOpacity: 0.16, width: 3.5 });
    var oab = S.polygon([O, on(0), on(60)], { color: K.orange, fill: K.orange, fillOpacity: 0.28, width: 2.5 });
    var a60 = S.angle(V[0], Oo, V[1], { r: 0.9, color: K.orange, label: '60^\\circ' });
    var tri = S.polygon([on(0), on(120), on(240)], { color: K.yellow, fill: K.yellow, fillOpacity: 0.16, width: 3.5 });
    var G = pt(90, 'G', K.green), H = pt(270, 'H', K.green);
    var diam = S.segment(on(0), on(180), { color: K.green, width: 2.5, dash: 8 });
    var perp = S.segment(on(90), on(270), { color: K.green, width: 2.5, dash: 8 });
    var rt = S.angle(V[0], Oo, G, { right: true, r: 0.55, color: K.green });
    var sq = S.polygon([on(0), on(90), on(180), on(270)], { color: K.green, fill: K.green, fillOpacity: 0.16, width: 3.5 });
    var mids = [30, 150, 210, 330].map(function (d) { return pt(d, '', K.purple); });
    var bis = [30, 90, 150, 210, 270, 330].map(function (d) { return S.segment(O, on(d), { color: K.purple, width: 2, dash: 6 }); });
    var dod = S.polygon([on(0), on(60), on(120), on(180), on(240), on(300)], { color: K.blue, fill: K.blue, fillOpacity: 0.16, width: 3.5, show: false });
    var f2 = function (x) { return S.fmt(x, 2); };
    var rx = 5.6;
    var r6 = S.tex([rx, 3.9], 'a_6 = R', { color: K.blue, size: 1.05 });
    var r3 = S.tex([rx, 2.7], 'a_3 = R\\sqrt{3} \\approx ' + f2(Math.sqrt(3)) + 'R', { color: K.yellow, size: 1.05 });
    var r4 = S.tex([rx, 1.5], 'a_4 = R\\sqrt{2} \\approx ' + f2(Math.sqrt(2)) + 'R', { color: K.green, size: 1.05 });
    var r12 = S.tex([rx, 0.3], 'a_{12} = 2R\\sin 15^\\circ \\approx ' + f2(2 * Math.sin(15 * D)) + 'R', { color: K.purple, size: 1.05 });
    var gen = S.tex([rx, -1.6], 'a_n = 2R\\sin\\dfrac{180^\\circ}{n}', { color: K.white, size: 1.25 });
    var cen = S.tex([rx, -3.1], '\\text{góc ở tâm} = \\dfrac{360^\\circ}{n}', { color: K.orange, size: 1.0 });
    var dodPts = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(on);

    S.step('Cho đường tròn tâm $O$ bán kính $R$ và một điểm $A$ trên nó. Giữ compa mở đúng bằng $R$ (khoảng cách $OA$).',
      [S.create(circ, { dur: 1.4 }), S.create([Oo, V[0]], { delay: 1 }), S.create(OA, { delay: 1.4 }), S.write(tR, { delay: 1.8 })]);
    S.step('Đặt tâm compa ở $A$, vẽ cung cắt đường tròn tại $B$; rồi đặt tâm ở $B$ được $C$; cứ thế đi vòng quanh đường tròn.',
      [S.lag(arcs.map(function (a, k) { return S.create(a, { dur: 0.9 }); }), 0.9),
       S.lag([1, 2, 3, 4, 5].map(function (k) { return S.create(V[k], { delay: 0.7 }); }), 0.9)], { wait: 0.5 });
    S.step('Sau đúng sáu lần ta trở về $A$: sáu điểm chia đường tròn thành sáu cung bằng nhau. Nối lại được <b>lục giác đều</b>; $\\triangle OAB$ đều nên $AB = R$ và $\\widehat{AOB} = 60^\\circ$.',
      [S.create(hex, { dur: 1.4 }), S.create(oab, { delay: 1.2 }), S.create(a60, { delay: 1.6 }), S.write(r6, { delay: 1.8 })]);
    S.step('Nối cách một đỉnh $A, C, E$: ta được <b>tam giác đều</b> nội tiếp, cạnh $R\\sqrt{3}$ (dài hơn $R$).',
      [S.fadeOut([oab, a60]), S.create(tri, { delay: 0.5, dur: 1.4 }), S.write(r3, { delay: 1.6 })]);
    S.step('Vẽ đường kính $AD$ rồi trung trực của nó: cắt đường tròn tại $G$, $H$. $AGDH$ có hai đường chéo bằng nhau, vuông góc: đó là <b>hình vuông</b>, cạnh $R\\sqrt{2}$.',
      [S.fadeOut(tri), S.create(diam, { delay: 0.5 }), S.create(perp, { delay: 1.2 }), S.create([G, H], { delay: 1.8 }), S.create(rt, { delay: 2 }), S.create(sq, { delay: 2.4 }), S.write(r4, { delay: 2.8 })]);
    S.step('Chia đôi mỗi cung của lục giác (trung trực mỗi cạnh): thêm $6$ đỉnh mới, ta được đa giác đều <b>$12$ cạnh</b>, mỗi cạnh chắn góc ở tâm $30^\\circ$.',
      [S.fadeOut([sq, diam, perp, rt]), S.create(bis, { delay: 0.6, dur: 1.2 }), S.create(mids, { delay: 1.6 }),
       S.transform(hex, dodPts, { delay: 2.6, dur: 1.6 }), S.set(hex, { color: K.purple, fill: K.purple }, { delay: 2.6, dur: 1.6 }), S.write(r12, { delay: 3.4 })], { wait: 0.5 });
    S.step('Tổng quát, đa giác đều $n$ cạnh nội tiếp có góc ở tâm $\\dfrac{360^\\circ}{n}$ và cạnh $a_n = 2R\\sin\\dfrac{180^\\circ}{n}$. Ta kiểm tra: $n = 6$ cho $2R\\sin 30^\\circ = R$.',
      [S.write(cen), S.write(gen, { delay: 1 }), S.indicate(r6, { delay: 2 }), S.indicate(r3, { delay: 2.4 }), S.indicate(r4, { delay: 2.8 }), S.indicate(r12, { delay: 3.2 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> lục giác đều dựng bằng cách đặt liên tiếp độ mở $R$; nối cách một đỉnh được tam giác đều; hai đường kính vuông góc cho hình vuông; chia đôi cung thì gấp đôi số cạnh.',
      [S.indicate(gen, { dur: 1.2 }), S.indicate(hex, { delay: 0.5, dur: 1.2 })], { wait: 1.5 });
  }
});
