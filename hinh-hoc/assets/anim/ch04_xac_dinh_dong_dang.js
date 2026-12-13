/* Hoạt hình ch04: định lý Thales (MN // BC) và ba tam giác đồng dạng trong tam giác vuông */
GeoAnim.register('ch04_xac_dinh_dong_dang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function f(x, n) { return S.fmt(x, n === undefined ? 2 : n); }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    /* ---- Phần 1: Thales ---- */
    var A = [-4.2, 3.4], B = [-7, -3.2], C = [-0.5, -3.2];
    var tt = S.value(0.4);
    function at(P) { return function () { var t = tt.s.v; return [A[0] + t * (P[0] - A[0]), A[1] + t * (P[1] - A[1])]; }; }
    var tri = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var pA = S.point(A, { color: K.blue, label: 'A', labelDir: [0, 0.45] });
    var pB = S.point(B, { color: K.blue, label: 'B', labelDir: [-0.4, -0.3] });
    var pC = S.point(C, { color: K.blue, label: 'C', labelDir: [0.4, -0.3] });
    var M = S.point(at(B), { color: K.yellow, label: 'M', labelDir: [-0.45, 0.1] });
    var N = S.point(at(C), { color: K.yellow, label: 'N', labelDir: [0.45, 0.1] });
    var MN = S.segment(M, N, { color: K.yellow, width: 4 });
    var small = S.polygon(function () { return [A, at(B)(), at(C)()]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 0 });
    var angM = S.angle(A, M, N, { r: 0.55, color: K.pink, fill: K.pink, fillOpacity: 0.4 });
    var angB = S.angle(A, B, C, { r: 0.55, color: K.pink, fill: K.pink, fillOpacity: 0.4 });
    var X = 3.7;
    var r1 = S.tex([X, 3.4], function () { return '\\dfrac{AM}{AB} = ' + f(tt.s.v); }, { color: K.green });
    var r2 = S.tex([X, 1.9], function () { return '\\dfrac{AN}{AC} = ' + f(dist(A, at(C)()) / dist(A, C)); }, { color: K.green });
    var r3 = S.tex([X, 0.4], function () { return '\\dfrac{MN}{BC} = ' + f(dist(at(B)(), at(C)()) / dist(B, C)); }, { color: K.green });
    var rS = S.tex([X, -1.3], '\\triangle AMN \\backsim \\triangle ABC', { color: K.white, size: 1.1 });
    var rG = S.text([X, -2.4], 'g.g: góc $A$ chung, $\\widehat{AMN} = \\hat B$', { color: K.pink, size: 0.85 });
    var part1 = [tri, pA, pB, pC, M, N, MN, small, angM, angB, r1, r2, r3, rS, rG];
    /* ---- Phần 2: đường cao tam giác vuông ---- */
    var bp = 1.8, cp = 3.2, h = Math.sqrt(bp * cp);
    var oy = -3.2, ox = -3.6;
    var B2 = [ox - bp, oy], C2 = [ox + cp, oy], H2 = [ox, oy], A2 = [ox, oy + h];
    var big = S.polygon([A2, B2, C2], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.1 });
    var qA = S.point(A2, { color: K.blue, label: 'A', labelDir: [0, 0.45] });
    var qB = S.point(B2, { color: K.blue, label: 'B', labelDir: [-0.4, -0.3] });
    var qC = S.point(C2, { color: K.blue, label: 'C', labelDir: [0.4, -0.3] });
    var qH = S.point(H2, { color: K.white, r: 4, label: 'H', labelDir: [0.2, -0.45] });
    var AH = S.segment(A2, H2, { color: K.yellow, width: 3.5 });
    var rA = S.angle(B2, A2, C2, { r: 0.4, right: true, color: K.white });
    var rH = S.angle(A2, H2, C2, { r: 0.35, right: true, color: K.white });
    var triL = S.polygon([H2, B2, A2], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var triR = S.polygon([H2, A2, C2], { color: K.red, fill: K.red, fillOpacity: 0.35, width: 3 });
    var aB = S.angle(C2, B2, A2, { r: 0.6, color: K.pink, fill: K.pink, fillOpacity: 0.4 });
    var aC = S.angle(A2, C2, B2, { r: 0.6, color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var aHAB = S.angle(H2, A2, B2, { r: 0.55, color: K.orange, fill: K.orange, fillOpacity: 0.4 });
    var aHAC = S.angle(C2, A2, H2, { r: 0.55, color: K.pink, fill: K.pink, fillOpacity: 0.4 });
    var a = bp + cp, c = dist(A2, B2), b = dist(A2, C2);
    var lab = [S.tex([ox - bp / 2 - 0.2, oy - 0.6], "c' = " + f(bp, 1), { color: K.green, size: 0.85 }),
      S.tex([ox + cp / 2, oy - 0.6], "b' = " + f(cp, 1), { color: K.red, size: 0.85 }),
      S.tex([ox + 0.5, oy + h / 2], 'h', { color: K.yellow, size: 0.9 })];
    var Y = 3.0;
    var e1 = S.tex([X + 0.2, Y], 'c^2 = a\\,c\' \\ :\\ ' + f(c * c, 1) + ' = ' + f(a, 1) + '\\cdot' + f(bp, 1), { color: K.green, size: 0.95 });
    var e2 = S.tex([X + 0.2, Y - 1.4], 'b^2 = a\\,b\' \\ :\\ ' + f(b * b, 1) + ' = ' + f(a, 1) + '\\cdot' + f(cp, 1), { color: K.red, size: 0.95 });
    var e3 = S.tex([X + 0.2, Y - 2.8], 'h^2 = b\'c\' \\ :\\ ' + f(h * h, 2) + ' = ' + f(cp, 1) + '\\cdot' + f(bp, 1), { color: K.yellow, size: 0.95 });
    var tri3 = S.tex([X + 0.2, -3.9], '\\triangle HBA \\backsim \\triangle ABC \\backsim \\triangle HAC', { color: K.white, size: 0.95 });

    S.step('Cho tam giác $ABC$. Lấy $M$ trên $AB$, $N$ trên $AC$ sao cho $MN \\parallel BC$.',
      [S.create(tri, { dur: 1.3 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.2, 1), S.create(M, { delay: 1.8 }), S.create(N, { delay: 1.8 }), S.create(MN, { delay: 2.1 })]);
    S.step('Hai góc đồng vị $\\widehat{AMN}$ và $\\hat B$ bằng nhau, lại chung góc $A$, nên $\\triangle AMN \\backsim \\triangle ABC$ (g.g).',
      [S.fadeIn(small, { dur: 1 }), S.create(angM), S.create(angB, { delay: 0.4 }), S.write(rG, { delay: 0.8 }), S.write(rS, { delay: 1.4 })]);
    S.step('Hệ quả (<b>định lý Thales</b>): các tỉ số $\\dfrac{AM}{AB}$, $\\dfrac{AN}{AC}$, $\\dfrac{MN}{BC}$ bằng nhau.',
      [S.write(r1), S.write(r2, { delay: 0.5 }), S.write(r3, { delay: 1 })]);
    S.step('Kéo $MN$ lên xuống: ba tỉ số luôn bằng nhau, dù giá trị chung thay đổi.',
      [S.set(tt, { v: 0.75 }, { dur: 2.2 }), S.set(tt, { v: 0.2 }, { dur: 2.6, delay: 2.4 }), S.set(tt, { v: 0.5 }, { dur: 1.4, delay: 5.2 })], { wait: 0.5 });
    S.step('Sang một tình huống khác: tam giác $ABC$ vuông tại $A$ với đường cao $AH$.',
      [S.fadeOut(part1, { dur: 0.8 }), S.create(big, { delay: 1, dur: 1.3 }), S.lag([S.create(qA), S.create(qB), S.create(qC)], 0.2, 1.8), S.create(rA, { delay: 2.2 }),
       S.create(AH, { delay: 2.6 }), S.create(qH, { delay: 2.8 }), S.create(rH, { delay: 3 })]);
    S.step('Đường cao chia nó thành hai tam giác vuông $HBA$ (xanh lá) và $HAC$ (đỏ).',
      [S.create(triL), S.create(triR, { delay: 0.8 }), S.write(lab, { delay: 1.2 })]);
    S.step('Góc $B$ chung với $\\triangle HBA$ và $\\triangle ABC$; $\\widehat{BAH} = \\hat C$ vì cùng phụ với $\\hat B$. Vậy ba tam giác đồng dạng (g.g).',
      [S.create(aB), S.create(aC, { delay: 0.5 }), S.create(aHAB, { delay: 0.9 }), S.create(aHAC, { delay: 1.3 }), S.write(tri3, { delay: 1.8 })]);
    S.step('Từ các tỉ lệ cạnh suy ra các <b>hệ thức lượng</b>; bằng số đều đúng.',
      [S.write(e1), S.write(e2, { delay: 1 }), S.write(e3, { delay: 2 })]);
    S.step('<b>Tổng kết:</b> tìm đường song song hoặc đường cao để ra các cặp góc bằng nhau, từ đó lập tỉ lệ thức.',
      [S.indicate(tri3), S.indicate(e3, { delay: 0.6 })], { wait: 1.2 });
  }
});
