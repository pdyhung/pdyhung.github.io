/* Hoạt hình ch03 b7: dựng trung trực, góc 60° và tia phân giác bằng thước và compa */
GeoAnim.register('ch03_dung_hinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = Math.PI / 180;
    function pol(c, r, d) { return [c[0] + r * Math.cos(d * R), c[1] + r * Math.sin(d * R)]; }
    function aim(c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]) / R; }
    function arcTo(c, r, p, half, col) { var a = aim(c, p); return S.arc(c, r, a - half, a + half, { color: col, width: 2.5 }); }

    /* ---- Phần 1: đường trung trực của AB ---- */
    var Ap = [-3, -0.2], Bp = [3, -0.2], r = 4.5, AB = 6;
    var h = Math.sqrt(r * r - (AB / 2) * (AB / 2));
    var Pp = [0, Ap[1] + h], Qp = [0, Ap[1] - h], Mp = [0, Ap[1]];
    var A = S.point(Ap, { color: K.blue, label: 'A', labelDir: [-0.45, -0.4] });
    var B = S.point(Bp, { color: K.blue, label: 'B', labelDir: [0.45, -0.4] });
    var sAB = S.segment(Ap, Bp, { color: K.blue, width: 4 });
        var rAm = S.arc(Ap, r, -62 - 12, 62 + 12, { color: K.green, width: 2.5 });
    var rBm = S.arc(Bp, r, 180 - 62 - 12, 180 + 62 + 12, { color: K.orange, width: 2.5 });
    var P = S.point(Pp, { color: K.yellow, label: 'P', labelDir: [0.4, 0.4] });
    var Q = S.point(Qp, { color: K.yellow, label: 'Q', labelDir: [0.4, -0.4] });
    var PQ = S.line(Pp, Qp, { color: K.yellow, width: 3 });
    var Mpt = S.point(Mp, { color: K.purple, label: 'M', labelDir: [-0.45, -0.45] });
    var rt = S.angle(Bp, Mp, Pp, { right: true, r: 0.5, color: K.purple, width: 2 });
    var tk1 = S.ticks(Ap, Mp, 1, { color: K.blue }), tk2 = S.ticks(Mp, Bp, 1, { color: K.blue });
    var radA = S.segment(Ap, Pp, { color: K.green, width: 2, dash: 6 }), radB = S.segment(Bp, Pp, { color: K.orange, width: 2, dash: 6 });
    var radA2 = S.segment(Ap, Qp, { color: K.green, width: 2, dash: 6 }), radB2 = S.segment(Bp, Qp, { color: K.orange, width: 2, dash: 6 });
    var txt1 = S.tex([-4.7, 4.1], 'PA = PB = QA = QB = ' + r, { size: 0.85 });
    var txt2 = S.tex([-4.7, 3.1], 'MA = MB = ' + (AB / 2) + ',\\ PQ \\perp AB', { size: 0.9, color: K.yellow });
    var cond = S.tex([5.2, -3.6], 'r > \\tfrac{AB}{2} = ' + (AB / 2), { size: 0.9, color: K.pink });

    /* ---- Phần 2: góc 60° ---- */
    var O = [-5.5, -3], rr = 7;
    var E = pol(O, rr, 0), E2 = [O[0] + rr, O[1]], F = pol(O, rr, 60);
    var pO = S.point(O, { color: K.white, label: 'O', labelDir: [-0.45, -0.4] });
    var ox = S.segment(O, [O[0] + 12.5, O[1]], { color: K.white, width: 3 });
    var arcO = S.arc(O, rr, -8, 78, { color: K.green, width: 2.5 });
    var pE = S.point(E, { color: K.yellow, label: 'E', labelDir: [0.1, -0.55] });
    var arcE = S.arc(E, rr, 100, 150, { color: K.orange, width: 2.5 });
    var pF = S.point(F, { color: K.yellow, label: 'F', labelDir: [-0.5, 0.35] });
    var oF = S.segment(O, pol(O, 9.5, 60), { color: K.white, width: 3 });
    var tri = S.polygon([O, E, F], { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 2, dash: 7 });
    var ang60 = S.angle(E, O, F, { r: 1.5, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var t60 = S.tex([-2.8, -2.3], '60^\\circ', { color: K.yellow, size: 1 });
    var eqTx = S.tex([2.5, 3.4], 'OE = OF = EF = ' + rr, { size: 0.9 });
    var eqTx2 = S.tex([2.5, 2.4], '\\triangle OEF\\ \\text{đều} \\Rightarrow \\widehat{EOF} = 60^\\circ', { size: 0.9, color: K.yellow });

    /* ---- Phần 3: phân giác ---- */
    var rE = 4.5, mid = [(E[0] + F[0]) / 2, (E[1] + F[1]) / 2], hh = Math.sqrt(rE * rE - 3.5 * 3.5);
    var T = pol(mid, hh, 30);
    var arcE2 = arcTo(E, rE, T, 28, K.purple), arcF2 = arcTo(F, rE, T, 28, K.teal);
    var pT = S.point(T, { color: K.pink, label: 'T', labelDir: [0.4, 0.35] });
    var oT = S.segment(O, pol(O, 11.5, 30), { color: K.pink, width: 3 });
    var a1 = S.angle(E, O, T, { r: 1.9, color: K.pink, fill: K.pink, fillOpacity: 0.25 });
    var a2 = S.angle(T, O, F, { r: 2.3, color: K.pink, fill: K.pink, fillOpacity: 0.25 });
    var t30 = S.tex([-2.6, -2.3], '30^\\circ', { color: K.pink, size: 0.95 });
    var t30b = S.tex([-3.4, -0.7], '30^\\circ', { color: K.pink, size: 0.95 });
    var fin = S.tex([3.6, 3.7], '\\triangle OET = \\triangle OFT\\ \\text{(c.c.c)}', { size: 0.9 });
    var fin2 = S.tex([3.6, 2.7], '\\Rightarrow\\ \\widehat{EOT} = \\widehat{TOF} = 30^\\circ', { size: 0.9, color: K.pink });
    var p1 = [A, B, sAB, rAm, rBm, P, Q, PQ, Mpt, rt, tk1, tk2, radA, radB, radA2, radB2, txt1, txt2, cond];

    S.step('Cho đoạn $AB = ' + AB + '$. Chỉ có thước (không vạch) và compa, làm sao tìm đường trung trực của nó?',
      [S.create(sAB, { dur: 1.2 }), S.create(A, { delay: 0.5 }), S.create(B, { delay: 0.8 })]);
    S.step('Đặt compa tâm $A$ vẽ cung bán kính $r = ' + r + '$ (lớn hơn $\\frac{AB}{2}$), rồi giữ nguyên $r$ vẽ cung tâm $B$.',
      [S.create(rAm, { dur: 1.6 }), S.create(rBm, { dur: 1.6, delay: 1.8 })]);
    S.step('Hai cung cắt nhau tại $P$ và $Q$. Cả bốn đoạn $PA, PB, QA, QB$ đều bằng $r = ' + r + '$.',
      [S.create(P), S.create(Q, { delay: 0.3 }), S.create([radA, radB, radA2, radB2], { delay: 0.8 }), S.write(txt1, { delay: 1.2 })]);
    S.step('Kẻ đường thẳng $PQ$: nó cắt $AB$ tại $M$ với $MA = MB = ' + (AB / 2) + '$ và vuông góc với $AB$. Đó là <b>đường trung trực</b> của $AB$.',
      [S.fadeOut([radA, radB, radA2, radB2], { dur: 0.4 }), S.create(PQ, { delay: 0.4 }), S.create(Mpt, { delay: 1.2 }), S.create(rt, { delay: 1.5 }), S.create([tk1, tk2], { delay: 1.6 }), S.write(txt2, { delay: 1.8 })]);
    S.step('Vì sao đúng? $\\triangle PAQ = \\triangle PBQ$ (c.c.c) nên $PM$ là phân giác góc $P$, rồi $\\triangle PAM = \\triangle PBM$ (c.g.c). Nếu $r \\le \\frac{AB}{2}$ thì hai cung không cắt nhau.',
      [S.write(cond, { delay: 0.5 }), S.indicate(PQ, { delay: 1, dur: 1.2 })], { wait: 1.2 });
    S.step('Dựng góc $60^\\circ$: vẽ tia $Ox$, cung tâm $O$ bán kính $' + rr + '$ cắt tia tại $E$. Giữ nguyên bán kính, vẽ cung tâm $E$.',
      [S.fadeOut(p1, { dur: 0.5 }), S.create(ox, { delay: 0.5 }), S.create(pO, { delay: 0.6 }), S.create(arcO, { delay: 1, dur: 1.4 }), S.create(pE, { delay: 2.2 }), S.create(arcE, { delay: 2.5, dur: 1.4 })]);
    S.step('Hai cung cắt nhau tại $F$ nên $OE = OF = EF = ' + rr + '$: tam giác $OEF$ <b>đều</b>, suy ra $\\widehat{EOF} = 60^\\circ$.',
      [S.create(pF), S.create(oF, { delay: 0.4 }), S.create(tri, { delay: 0.8 }), S.create(ang60, { delay: 1.4 }), S.write(t60, { delay: 1.6 }), S.write(eqTx, { delay: 1.8 }), S.write(eqTx2, { delay: 2.4 })]);
    S.step('Chia đôi góc đó: vẽ hai cung cùng bán kính $' + rE + '$ tâm $E$ và tâm $F$, chúng cắt nhau tại $T$. Tia $OT$ là <b>tia phân giác</b>.',
      [S.fadeOut([eqTx, eqTx2], { dur: 0.4 }), S.create(arcE2, { delay: 0.4, dur: 1.2 }), S.create(arcF2, { delay: 1.6, dur: 1.2 }), S.create(pT, { delay: 2.9 }), S.create(oT, { delay: 3.2 }), S.create([a1, a2], { delay: 3.8 }), S.fadeOut(t60, { delay: 3.6, dur: 0.3 }), S.write([t30, t30b], { delay: 4 })]);
    S.step('Vì $\\triangle OET = \\triangle OFT$ (c.c.c) nên $\\widehat{EOT} = \\widehat{TOF} = 60^\\circ : 2 = 30^\\circ$. <b>Mỗi bước dựng đều được bảo đảm bằng tam giác bằng nhau.</b>',
      [S.write(fin), S.write(fin2, { delay: 0.6 }), S.indicate([a1, a2], { delay: 1.4, dur: 1.2 })], { wait: 1.5 });
  }
});
