/* Hoạt hình ch04 b4: tia phân giác, ba phân giác đồng quy tại tâm đường tròn nội tiếp, r = S/p */
GeoAnim.register('ch04_phan_giac', {
  bbox: [-7.5, 5, 7.5, -4.5],
  build: function (S, K) {
    var B = [-5, -2], C = [4, -2];
    var tAx = S.value(-1), tP = S.value(3);
    function Ap() { return [tAx.s.v, 3.5]; }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function unit(P, Q) { var d = dist(P, Q); return [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d]; }
    function proj(P, X, Y) { var dx = Y[0] - X[0], dy = Y[1] - X[1], t = ((P[0] - X[0]) * dx + (P[1] - X[1]) * dy) / (dx * dx + dy * dy); return [X[0] + t * dx, X[1] + t * dy]; }
    function sides() { var A = Ap(); return [dist(B, C), dist(A, C), dist(A, B)]; }
    function Ip() { var A = Ap(), s = sides(), t = s[0] + s[1] + s[2]; return [(s[0] * A[0] + s[1] * B[0] + s[2] * C[0]) / t, (s[0] * A[1] + s[1] * B[1] + s[2] * C[1]) / t]; }
    function area() { return 0.5 * 9 * (3.5 + 2); }
    function pp() { var s = sides(); return (s[0] + s[1] + s[2]) / 2; }
    function rr() { return area() / pp(); }
    function Pb() { var A = Ap(), u = unit(A, B), v = unit(A, C), w = [u[0] + v[0], u[1] + v[1]], n = Math.hypot(w[0], w[1]); return [A[0] + tP.s.v * w[0] / n, A[1] + tP.s.v * w[1] / n]; }
    var pA = S.point(Ap, { color: K.blue, label: 'A', labelDir: [0, 0.4] });
    var pB = S.point(B, { color: K.blue, label: 'B', labelDir: [-0.4, -0.35] });
    var pC = S.point(C, { color: K.blue, label: 'C', labelDir: [0.4, -0.35] });
    var tri = S.polygon([pA, pB, pC], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.05 });
    var pPb = S.point(Pb, { color: K.yellow, label: 'P', labelDir: [0.4, 0.2] });
    var bis = S.segment(pA, pPb, { color: K.purple, width: 3 });
    var h1 = S.angle(pB, pA, pPb, { r: 0.9, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var h2 = S.angle(pPb, pA, pC, { r: 0.9, color: K.purple, fill: K.purple, fillOpacity: 0.3 });
    var F1 = function () { return proj(Pb(), Ap(), B); }, F2 = function () { return proj(Pb(), Ap(), C); };
    var d1 = S.segment(pPb, F1, { color: K.teal, width: 3 }), d2 = S.segment(pPb, F2, { color: K.teal, width: 3 });
    var r1 = S.angle(pA, F1, pPb, { r: 0.35, right: true, color: K.teal }), r2 = S.angle(pA, F2, pPb, { r: 0.35, right: true, color: K.teal });
    var td1 = S.tex([5.4, 4], function () { return 'd_1 = ' + S.fmt(dist(Pb(), F1()), 2); }, { color: K.teal });
    var td2 = S.tex([5.4, 3.1], function () { return 'd_2 = ' + S.fmt(dist(Pb(), F2()), 2); }, { color: K.teal });
    var pI = S.point(Ip, { color: K.yellow, r: 6, label: 'I', labelDir: [0.1, 0.45] });
    var AI = S.segment(pA, pI, { color: K.purple, width: 3 }), BI = S.segment(pB, pI, { color: K.purple, width: 3 }), CI = S.segment(pC, pI, { color: K.purple, width: 3 });
    var G1 = function () { return proj(Ip(), B, C); }, G2 = function () { return proj(Ip(), Ap(), C); }, G3 = function () { return proj(Ip(), Ap(), B); };
    var e1 = S.segment(pI, G1, { color: K.teal, width: 3 }), e2 = S.segment(pI, G2, { color: K.teal, width: 3 }), e3 = S.segment(pI, G3, { color: K.teal, width: 3 });
    var incircle = S.circle(Ip, rr, { color: K.teal, width: 3 });
    var tr = S.tex([5.4, 4], function () { return 'r = ' + S.fmt(rr(), 2); }, { color: K.teal, size: 1.1 });
    var tS = S.tex([-4.2, -3.6], function () { return 'S = ' + S.fmt(area(), 2); }, { color: K.blue });
    var tp = S.tex([0.3, -3.6], function () { return 'p = ' + S.fmt(pp(), 2); }, { color: K.orange });
    var tq = S.tex([4.8, -3.6], function () { return '\\dfrac{S}{p} = ' + S.fmt(rr(), 2); }, { color: K.yellow, size: 1.1 });

    S.step('Cho tam giác $ABC$. Tia phân giác của góc $A$ chia góc đó thành hai góc <b>bằng nhau</b>.',
      [S.create(tri, { dur: 1.4 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.25), S.create(bis, { delay: 1.4 }), S.create([h1, h2], { delay: 2 })]);
    S.step('Lấy điểm $P$ trên tia phân giác, hạ đường vuông góc xuống hai cạnh $AB$, $AC$: hai khoảng cách $d_1$, $d_2$ bằng nhau.',
      [S.create(pPb), S.create([d1, d2, r1, r2], { delay: 0.4 }), S.write([td1, td2], { delay: 0.8 })]);
    S.step('Trượt $P$ dọc tia phân giác: $d_1 = d_2$ luôn đúng. Điểm trên tia phân giác <b>cách đều hai cạnh</b> của góc.',
      [S.set(tP, { v: 5.5 }, { dur: 2 }), S.set(tP, { v: 1.5 }, { dur: 2.6, delay: 2.2 })], { wait: 0.5 });
    S.step('Vẽ cả ba tia phân giác (của các góc $A$, $B$, $C$): chúng gặp nhau tại một điểm $I$.',
      [S.fadeOut([pPb, d1, d2, r1, r2, td1, td2, h1, h2, bis], { dur: 0.5 }), S.create([BI, CI, AI], { delay: 0.6, dur: 1.4 }), S.create(pI, { delay: 2 })]);
    S.step('$I$ cách đều ba cạnh. Đường tròn tâm $I$ bán kính $r$ tiếp xúc cả ba cạnh: <b>đường tròn nội tiếp</b>.',
      [S.create([e1, e2, e3]), S.create(incircle, { delay: 0.8, dur: 1.6 }), S.write(tr, { delay: 2 })]);
    S.step('Kéo đỉnh $A$: $I$ luôn nằm trong tam giác và đường tròn vẫn chạm đủ ba cạnh.',
      [S.set(tAx, { v: -4 }, { dur: 2 }), S.set(tAx, { v: 2.5 }, { dur: 3, delay: 2.2 }), S.set(tAx, { v: -1 }, { dur: 1.6, delay: 5.4 })], { wait: 0.5 });
    S.step('Tính bán kính: $r = \\dfrac{S}{p}$ với $S$ là diện tích, $p$ là nửa chu vi.',
      [S.fadeOut(tr, { dur: 0.4 }), S.write([tS, tp], { delay: 0.5 }), S.write(tq, { delay: 1.3 })]);
    S.step('Tổng kết: ba phân giác đồng quy tại tâm nội tiếp $I$; $I$ cách đều ba cạnh và $r = \\dfrac{S}{p}$.',
      [S.indicate(pI, { dur: 1.2 }), S.indicate(incircle, { dur: 1.2, delay: 0.4 }), S.indicate(tq, { delay: 0.8, dur: 1.2 })], { wait: 1.5 });
  }
});
