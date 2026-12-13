/* Hoạt hình ch03 b5: tổng ba góc của tam giác bằng 180° và tính chất góc ngoài */
GeoAnim.register('ch03_dinh_ly_tam_giac', {
  bbox: [-7, 5, 7, -4],
  build: function (S, K) {
    var R = Math.PI / 180, Cy = 2.4;
    var Ap = [-4, -2.2], Bp = [3.5, -2.2], Cp = [-0.5, Cy];
    function ang(V, P) { return Math.atan2(P[1] - V[1], P[0] - V[0]) / R; }
    function secPts(V, P, Q, r) {
      var a0 = ang(V, P), d = ang(V, Q) - a0, i, p = [V];
      while (d > 180) d -= 360; while (d < -180) d += 360;
      for (i = 0; i <= 14; i++) { var t = (a0 + d * i / 14) * R; p.push([V[0] + r * Math.cos(t), V[1] + r * Math.sin(t)]); }
      return p;
    }
    function deg(V, P, Q) { var d = Math.abs(ang(V, P) - ang(V, Q)); return d > 180 ? 360 - d : d; }
    function labPos(V, P, Q, r) {
      var a0 = ang(V, P), d = ang(V, Q) - a0; while (d > 180) d -= 360; while (d < -180) d += 360;
      var m = (a0 + d / 2) * R; return [V[0] + r * Math.cos(m), V[1] + r * Math.sin(m)];
    }
    var cA = K.blue, cB = K.green, cC = K.orange, cE = K.yellow;
    var al = deg(Ap, Bp, Cp), be = deg(Bp, Ap, Cp), ga = deg(Cp, Ap, Bp);
    var tri = S.polygon([Ap, Bp, Cp], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var pA = S.point(Ap, { color: K.white, label: 'A', labelDir: [-0.4, -0.4] });
    var pB = S.point(Bp, { color: K.white, label: 'B', labelDir: [0.4, -0.4] });
    var pC = S.point(Cp, { color: K.white, label: 'C', labelDir: [-0.1, 0.5] });
    function sec(V, P, Q, col) { return S.polygon(secPts(V, P, Q, 0.95), { color: col, fill: col, fillOpacity: 0.5, width: 1.5 }); }
    var sa = sec(Ap, Bp, Cp, cA), sb = sec(Bp, Ap, Cp, cB), sc = sec(Cp, Ap, Bp, cC);
    var ta = S.tex(labPos(Ap, Bp, Cp, 1.6), '\\alpha', { color: cA, size: 1 });
    var tb = S.tex(labPos(Bp, Ap, Cp, 1.6), '\\beta', { color: cB, size: 1 });
    var tc = S.tex(labPos(Cp, Ap, Bp, 1.6), '\\gamma', { color: cC, size: 1 });
    var xy = S.line([-6.8, Cy], [6.8, Cy], { color: K.teal, width: 2.5, dash: 8 });
    var tx = S.tex([-6.4, Cy + 0.45], 'x', { color: K.teal, size: 0.9 }), ty = S.tex([6.4, Cy + 0.45], 'y', { color: K.teal, size: 0.9 });
    var tp = S.tex([5.2, Cy - 0.5], 'xy \\parallel AB', { color: K.teal, size: 0.85 });
    var ca = sec(Ap, Bp, Cp, cA), cb = sec(Bp, Ap, Cp, cB);
    var mAC = [(Ap[0] + Cp[0]) / 2, (Ap[1] + Cp[1]) / 2], mBC = [(Bp[0] + Cp[0]) / 2, (Bp[1] + Cp[1]) / 2];
    var sumTx = S.tex([0, -3.4], '\\alpha + \\beta + \\gamma = \\widehat{xCy} = 180^\\circ', { color: cE, size: 1.3 });
    var note1 = S.tex([-4.2, 3.9], '\\widehat{xCA} = \\alpha', { color: cA, size: 0.95 });
    var note2 = S.tex([4.2, 3.9], '\\widehat{yCB} = \\beta', { color: cB, size: 0.95 });

    /* tam giác động */
    var tC = S.value(-0.5);
    function C() { return [tC.s.v, Cy]; }
    function dsec(V, P, Q, col) {
      return S.polygon(function () { return secPts(V(), P(), Q(), 0.95); }, { color: col, fill: col, fillOpacity: 0.5, width: 1.5 });
    }
    function fA() { return Ap; } function fB() { return Bp; }
    var dtri = S.polygon(function () { return [Ap, Bp, C()]; }, { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var dpC = S.point(C, { color: K.white, label: 'C', labelDir: [0.55, 0.15] });
    var dsa = dsec(fA, fB, C, cA), dsb = dsec(fB, fA, C, cB), dsc = dsec(C, fA, fB, cC);
    function dl(V, P, Q, col, name) {
      return S.tex(function () { var v = V(), p = labPos(v, P(), Q(), 1.7); return p; }, function () { return S.fmt(deg(V(), P(), Q()), 0) + '^\\circ'; }, { color: col, size: 0.85 });
    }
    var dla = dl(fA, fB, C, cA), dlb = dl(fB, fA, C, cB), dlc = dl(C, fA, fB, cC);
    var rd = S.tex([0, -3.4], function () { var c = C(); return S.fmt(deg(Ap, Bp, c) + deg(Bp, Ap, c) + deg(c, Ap, Bp), 1) + '^\\circ'; }, { size: 1 });
    var rdAll = S.tex([0, -3.4], function () { var c = C(); return '\\alpha + \\beta + \\gamma = ' + S.fmt(deg(Ap, Bp, c) + deg(Bp, Ap, c) + deg(c, Ap, Bp), 1) + '^\\circ'; }, { color: cE, size: 1.3 });
    /* góc ngoài tại C: tia kéo dài BC */
    function X() { var c = C(); return [c[0] + (c[0] - Bp[0]) * 0.45, c[1] + (c[1] - Bp[1]) * 0.45]; }
    var ext = S.segment(C, X, { color: K.white, width: 3 });
    var pX = S.point(X, { color: K.white });
    var tX = S.tex(function () { var p = X(); return [p[0] - 0.4, p[1] + 0.2]; }, 'x', { color: K.white, size: 0.9 });
    var dext = dsec(C, X, fA, cE);
    var extTx = S.tex([0, -3.4], function () { var c = C(); return '\\widehat{ACx} = ' + S.fmt(deg(c, X(), Ap), 0) + '^\\circ = \\alpha + \\beta = ' + S.fmt(deg(Ap, Bp, c), 0) + '^\\circ + ' + S.fmt(deg(Bp, Ap, c), 0) + '^\\circ'; }, { color: cE, size: 1.1 });

    S.step('Lấy một tam giác $ABC$ bất kì, với ba góc $\\alpha$, $\\beta$, $\\gamma$. Tổng ba góc này bằng bao nhiêu?',
      [S.create(tri, { dur: 1.4 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.2, 0.8), S.lag([S.create(sa), S.create(sb), S.create(sc)], 0.25, 1.6), S.lag([S.write(ta), S.write(tb), S.write(tc)], 0.25, 2)]);
    S.step('Qua đỉnh $C$ kẻ đường thẳng $xy$ <b>song song</b> với cạnh $AB$.',
      [S.create(xy, { dur: 1.2 }), S.write(tx, { delay: 0.8 }), S.write(ty, { delay: 0.8 }), S.write(tp, { delay: 1.2 })]);
    S.step('Hai góc $\\alpha$ ở $A$ và $\\widehat{xCA}$ là hai góc <b>so le trong</b>, nên bằng nhau: quay $\\alpha$ nửa vòng quanh trung điểm $AC$ là nó nằm đúng ở $C$.',
      [S.fadeIn(ca, { dur: 0.3 }), S.rotate(ca, 180, mAC, { dur: 2.4, delay: 0.5 }), S.write(note1, { delay: 2.9 })]);
    S.step('Tương tự, góc $\\beta$ ở $B$ bằng góc $\\widehat{yCB}$ (so le trong): quay quanh trung điểm $BC$.',
      [S.fadeIn(cb, { dur: 0.3 }), S.rotate(cb, 180, mBC, { dur: 2.4, delay: 0.5 }), S.write(note2, { delay: 2.9 })]);
    S.step('Ba góc $\\alpha$, $\\gamma$, $\\beta$ nằm cạnh nhau tại $C$ và ghép thành <b>góc bẹt</b> $\\widehat{xCy}$. Vậy tổng của chúng là $180^\\circ$.',
      [S.fadeOut([note1, note2, tp], { dur: 0.4 }), S.write(sumTx, { delay: 0.4 }), S.indicate([ca, cb, sc], { delay: 1.2, dur: 1.2 })]);
    S.step('Kéo đỉnh $C$ đi khắp nơi — nhọn, vuông, tù: các góc thay đổi nhưng tổng luôn bằng $180^\\circ$.',
      [S.fadeOut([sumTx, ca, cb, sa, sb, sc, ta, tb, tc, tri, pC, xy, tx, ty], { dur: 0.3 }), S.show([dtri, dpC, dsa, dsb, dsc, dla, dlb, dlc], { delay: 0.3 }), S.write(rdAll, { delay: 0.5 }),
        S.set(tC, { v: -4, dur: 2, delay: 0.8 }), S.set(tC, { v: 3.9, dur: 3.2, delay: 3 }), S.set(tC, { v: -0.5, dur: 1.5, delay: 6.4 })], { wait: 0.8 });
    S.step('Kéo dài $BC$ về phía $C$: <b>góc ngoài</b> $\\widehat{ACx}$ kề bù với $\\gamma$ nên bằng $180^\\circ - \\gamma = \\alpha + \\beta$.',
      [S.fadeOut(rdAll, { dur: 0.3 }), S.create(ext, { delay: 0.3 }), S.create(pX, { delay: 0.6 }), S.write(tX, { delay: 0.8 }), S.create(dext, { delay: 0.9 }), S.write(extTx, { delay: 1.5 })]);
    S.step('<b>Định lý:</b> trong mọi tam giác, $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$; mỗi góc ngoài bằng tổng hai góc trong không kề với nó.',
      [S.indicate(extTx, { dur: 1.2 })], { wait: 1.5 });
  }
});
