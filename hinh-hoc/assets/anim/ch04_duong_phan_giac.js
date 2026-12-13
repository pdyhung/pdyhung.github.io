/* Hoạt hình ch04: định lý đường phân giác DB/DC = AB/AC (kẻ BE // AC) */
GeoAnim.register('ch04_duong_phan_giac', {
  bbox: [-8, 5.2, 8, -5],
  build: function (S, K) {
    function f(x, n) { return S.fmt(x, n === undefined ? 2 : n); }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    var B = [-7, -1], C = [3, -1];
    var AB0 = 6, AC0 = 9, BC0 = 10;
    var xa = (AB0 * AB0 + BC0 * BC0 - AC0 * AC0) / (2 * BC0);
    var A0 = [B[0] + xa, B[1] + Math.sqrt(AB0 * AB0 - xa * xa)];
    var ax = S.value(A0[0]), ay = S.value(A0[1]);
    function Af() { return [ax.s.v, ay.s.v]; }
    function Df() {
      var A = Af(), c = dist(A, B), b = dist(A, C), t = c / (b + c);
      return [B[0] + t * (C[0] - B[0]), B[1]];
    }
    function Ef() { /* BE // AC, E thuộc đường thẳng AD */
      var A = Af(), D = Df(), dx = C[0] - A[0], dy = C[1] - A[1], ex = D[0] - A[0], ey = D[1] - A[1];
      /* B + u(dx,dy) = A + s(ex,ey) */
      var det = dx * (-ey) - dy * (-ex);
      var rx = A[0] - B[0], ry = A[1] - B[1];
      var u = (rx * (-ey) - ry * (-ex)) / det;
      return [B[0] + u * dx, B[1] + u * dy];
    }
    var pA = S.point(Af, { color: K.blue, label: 'A', labelDir: [0, 0.45] });
    var pB = S.point(B, { color: K.blue, label: 'B', labelDir: [-0.4, -0.3] });
    var pC = S.point(C, { color: K.blue, label: 'C', labelDir: [0.4, -0.3] });
    var pD = S.point(Df, { color: K.yellow, label: 'D', labelDir: [0.1, 0.45] });
    var pE = S.point(Ef, { color: K.pink, label: 'E', labelDir: [0.1, -0.45] });
    var tri = S.polygon(function () { return [Af(), B, C]; }, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.1 });
    var AD = S.segment(pA, pD, { color: K.yellow, width: 3.5 });
    var DE = S.segment(pD, pE, { color: K.yellow, width: 3.5, dash: 6 });
    var BE = S.segment(B, pE, { color: K.pink, width: 3 });
    var a1 = S.angle(B, pA, pD, { r: 0.8, color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var a2 = S.angle(pD, pA, C, { r: 0.8, color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var aE = S.angle(B, pE, pA, { r: 0.7, color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var tAB = S.tex(function () { var A = Af(); return [(A[0] + B[0]) / 2 - 0.7, (A[1] + B[1]) / 2 + 0.1]; }, function () { return 'c = ' + f(dist(Af(), B), 1); }, { color: K.green, size: 0.9 });
    var tAC = S.tex(function () { var A = Af(); return [(A[0] + C[0]) / 2 + 0.8, (A[1] + C[1]) / 2 + 0.2]; }, function () { return 'b = ' + f(dist(Af(), C), 1); }, { color: K.red, size: 0.9 });
    var tDB = S.tex(function () { return [(B[0] + Df()[0]) / 2, B[1] - 0.55]; }, function () { return 'DB = ' + f(dist(B, Df()), 1); }, { color: K.green, size: 0.85 });
    var tDC = S.tex(function () { return [(C[0] + Df()[0]) / 2, B[1] - 0.55]; }, function () { return 'DC = ' + f(dist(C, Df()), 1); }, { color: K.red, size: 0.85 });
    var X = 5.2;
    var rD = S.tex([X, 3.6], function () { return '\\dfrac{DB}{DC} = ' + f(dist(B, Df()) / dist(C, Df())); }, { color: K.yellow, size: 1.05 });
    var rA = S.tex([X, 2.0], function () { return '\\dfrac{AB}{AC} = ' + f(dist(Af(), B) / dist(Af(), C)); }, { color: K.yellow, size: 1.05 });
    var tBE = S.tex([X, 0.3], 'BE = AB', { color: K.pink });
    var tSim = S.tex([X, -1.1], '\\triangle DBE \\backsim \\triangle DCA', { color: K.white, size: 0.95 });
    var tRat = S.tex([X, -2.4], '\\dfrac{DB}{DC} = \\dfrac{BE}{CA} = \\dfrac{AB}{AC}', { color: K.yellow, size: 1.0 });
    var tFin = S.tex([X, -4.0], 'DB = \\dfrac{ac}{b+c}', { color: K.white, size: 1.0 });
    var tPar = S.text([X, 1.1], '$BE \\parallel AC$', { color: K.pink, size: 0.9 });

    S.step('Tam giác $ABC$ có $AB = 6$, $AC = 9$, $BC = 10$. Câu hỏi: đường phân giác của góc $A$ chia cạnh $BC$ thế nào?',
      [S.create(tri, { dur: 1.3 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.2, 1), S.write(tAB, { delay: 1.8 }), S.write(tAC, { delay: 2 })]);
    S.step('Vẽ phân giác $AD$: hai góc $\\widehat{BAD}$ và $\\widehat{DAC}$ bằng nhau.',
      [S.create(AD, { dur: 1.2 }), S.create(pD, { delay: 1 }), S.create(a1, { delay: 1.2 }), S.create(a2, { delay: 1.4 })]);
    S.step('$D$ không phải trung điểm: $DB$ ngắn hơn $DC$. Tỉ số $\\dfrac{DB}{DC}$ lại đúng bằng $\\dfrac{AB}{AC}$, đo bằng số cho thấy ngay.',
      [S.write(tDB), S.write(tDC, { delay: 0.4 }), S.write(rD, { delay: 1 }), S.write(rA, { delay: 1.6 })]);
    S.step('Chứng minh: qua $B$ kẻ $BE \\parallel AC$, $E$ nằm trên tia $AD$ kéo dài.',
      [S.create(DE, { dur: 1 }), S.create(pE, { delay: 0.8 }), S.create(BE, { delay: 1 }), S.write(tPar, { delay: 1.4 })]);
    S.step('Góc $\\widehat{BEA} = \\widehat{EAC}$ (so le trong) $= \\widehat{BAE}$ (phân giác), nên $\\triangle ABE$ cân tại $B$: $BE = AB$.',
      [S.create(aE), S.write(tBE, { delay: 0.6 }), S.indicate(BE, { delay: 1.2, color: K.pink })]);
    S.step('Mà $\\triangle DBE \\backsim \\triangle DCA$ (g.g), nên $\\dfrac{DB}{DC} = \\dfrac{BE}{CA} = \\dfrac{AB}{AC}$.',
      [S.write(tSim), S.write(tRat, { delay: 1 })]);
    S.step('Di chuyển đỉnh $A$: hình dạng đổi, hai tỉ số luôn bằng nhau.',
      [S.set(ax, { v: A0[0] + 2.2 }, { dur: 2.2 }), S.set(ay, { v: A0[1] - 0.8 }, { dur: 2.2 }),
       S.set(ax, { v: A0[0] - 2 }, { dur: 2.6, delay: 2.4 }), S.set(ay, { v: A0[1] - 0.2 }, { dur: 2.6, delay: 2.4 }),
       S.set(ax, { v: A0[0] }, { dur: 1.5, delay: 5.2 }), S.set(ay, { v: A0[1] }, { dur: 1.5, delay: 5.2 })], { wait: 0.5 });
    S.step('<b>Định lý:</b> phân giác trong chia cạnh đối diện thành hai đoạn tỉ lệ với hai cạnh kề. Với $BC = a$, $CA = b$, $AB = c$ thì $DB = \\dfrac{ac}{b+c} = 4$.',
      [S.write(tFin), S.indicate(rD, { delay: 0.6 }), S.indicate(rA, { delay: 0.6 })], { wait: 1.2 });
  }
});
