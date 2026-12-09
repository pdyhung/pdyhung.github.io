/* Hoạt hình ch04 b5: ba trung tuyến đồng quy tại trọng tâm G, tỉ lệ 2:1, sáu tam giác nhỏ bằng nhau */
GeoAnim.register('ch04_trung_tuyen', {
  bbox: [-8, 5, 8, -4],
  build: function (S, K) {
    var B = [-5, -2], C = [4, -2], A0 = [-1, 3.5];
    var tA = S.value(A0[0]);
    function Ap() { return [tA.s.v, A0[1]]; }
    function mid(P, Q) { return [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; }
    function dist(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
    function Gp() { var A = Ap(); return [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; }
    var Mf = function () { return mid(B, C); }, Nf = function () { return mid(C, Ap()); }, Pf = function () { return mid(Ap(), B); };
    var pA = S.point(Ap, { color: K.blue, label: 'A', labelDir: [0, 0.4] });
    var pB = S.point(B, { color: K.blue, label: 'B', labelDir: [-0.4, -0.35] });
    var pC = S.point(C, { color: K.blue, label: 'C', labelDir: [0.4, -0.35] });
    var tri = S.polygon([pA, pB, pC], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.05 });
    var pM = S.point(Mf, { color: K.teal, label: 'M', labelDir: [0, -0.5] });
    var pN = S.point(Nf, { color: K.teal, label: 'N', labelDir: [0.3, 0.2] });
    var pP = S.point(Pf, { color: K.teal, label: 'P', labelDir: [-0.3, 0.2] });
    var tkA = S.ticks(pB, pM, 1, { color: K.teal }), tkB = S.ticks(pM, pC, 1, { color: K.teal });
    var mA = S.segment(pA, pM, { color: K.teal, width: 3 });
    var mB = S.segment(pB, pN, { color: K.teal, width: 3 }), mC = S.segment(pC, pP, { color: K.teal, width: 3 });
    var pG = S.point(Gp, { color: K.yellow, r: 6, label: 'G', labelDir: [0.4, 0.4] });
    var AG = S.segment(pA, pG, { color: K.orange, width: 5 }), GM = S.segment(pG, pM, { color: K.blue, width: 5 });
    var BG = S.segment(pB, pG, { color: K.orange, width: 5 }), GN = S.segment(pG, pN, { color: K.blue, width: 5 });
    var CG = S.segment(pC, pG, { color: K.orange, width: 5 }), GP = S.segment(pG, pP, { color: K.blue, width: 5 });
    var rat = S.tex([5.6, 4.1], function () { return 'AG = ' + S.fmt(dist(Ap(), Gp()), 2); }, { color: K.orange });
    var rat2 = S.tex([5.6, 3.2], function () { return 'GM = ' + S.fmt(dist(Gp(), Mf()), 2); }, { color: K.blue });
    var rat3 = S.tex([5.6, 2.2], function () { return '\\dfrac{AG}{GM} = ' + S.fmt(dist(Ap(), Gp()) / dist(Gp(), Mf()), 2); }, { color: K.yellow, size: 1.1 });
    var Gs = [(A0[0] + B[0] + C[0]) / 3, (A0[1] + B[1] + C[1]) / 3];
    var coord = S.tex([0, -3.2], 'G\\left(\\dfrac{x_A + x_B + x_C}{3};\\ \\dfrac{y_A + y_B + y_C}{3}\\right) = (' + S.fmt(Gs[0], 2) + ';\\ ' + S.fmt(Gs[1], 2) + ')', { color: K.yellow });
    var M0 = mid(B, C), N0 = mid(C, A0), P0 = mid(A0, B);
    var trs = [[A0, P0], [P0, B], [B, M0], [M0, C], [C, N0], [N0, A0]];
    var cols = [K.red, K.orange, K.yellow, K.green, K.teal, K.purple];
    var small = trs.map(function (t, i) { return S.polygon([t[0], t[1], Gs], { color: cols[i], fill: cols[i], fillOpacity: 0.55, width: 2 }); });
    var area = 0.5 * 9 * 5.5;
    var tarea = S.tex([0, -3.2], 'S_1 = S_2 = \\dots = S_6 = \\dfrac{S}{6} = ' + S.fmt(area / 6, 2), { color: K.yellow });
    var tSum = S.tex([0, -3.2], 'AG = \\dfrac{2}{3}AM, \\quad GM = \\dfrac{1}{3}AM', { color: K.yellow, size: 1.1 });

    S.step('Gọi $M$ là trung điểm cạnh $BC$. Đoạn $AM$ nối đỉnh với trung điểm cạnh đối diện gọi là <b>đường trung tuyến</b>.',
      [S.create(tri, { dur: 1.4 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.25), S.create(pM, { delay: 1.4 }), S.create([tkA, tkB], { delay: 1.6 }), S.create(mA, { delay: 1.8 })]);
    S.step('Vẽ nốt hai trung tuyến $BN$ và $CP$ ($N$, $P$ là trung điểm $CA$, $AB$). Ba đường cắt nhau tại một điểm $G$.',
      [S.create([pN, pP]), S.create([mB, mC], { delay: 0.5, dur: 1.4 }), S.create(pG, { delay: 1.8 })]);
    S.step('Kéo đỉnh $A$ đi chỗ khác: ba trung tuyến vẫn cùng đi qua $G$. Đó là <b>trọng tâm</b> của tam giác.',
      [S.set(tA, { v: -4 }, { dur: 2 }), S.set(tA, { v: 2.5 }, { dur: 3, delay: 2.2 }), S.set(tA, { v: A0[0] }, { dur: 1.6, delay: 5.4 })], { wait: 0.5 });
    S.step('$G$ chia mỗi trung tuyến thành hai phần: phần từ đỉnh (cam) dài gấp <b>đôi</b> phần còn lại (xanh).',
      [S.create([AG, BG, CG]), S.create([GM, GN, GP], { delay: 0.6 }), S.write([rat, rat2, rat3], { delay: 1.2 })]);
    S.step('Kéo $A$ lần nữa: tỉ lệ $AG : GM$ luôn bằng $2$.',
      [S.set(tA, { v: -3 }, { dur: 2 }), S.set(tA, { v: 2 }, { dur: 2.6, delay: 2.2 }), S.set(tA, { v: A0[0] }, { dur: 1.6, delay: 4.9 })], { wait: 0.5 });
    S.step('Ba trung tuyến còn chia tam giác thành <b>sáu</b> tam giác nhỏ. Tách chúng ra xem.',
      [S.fadeOut([rat, rat2, rat3, AG, BG, CG, GM, GN, GP, mA, mB, mC, tkA, tkB], { dur: 0.6 }),
       S.fadeIn(small, { delay: 0.5, dur: 1 })].concat(small.map(function (s, i) {
         var c = [(trs[i][0][0] + trs[i][1][0] + Gs[0]) / 3 - Gs[0], (trs[i][0][1] + trs[i][1][1] + Gs[1]) / 3 - Gs[1]];
         return S.shift(s, [c[0] * 0.3, c[1] * 0.3], { delay: 2, dur: 1.6 });
       })));
    S.step('Mỗi mảnh có cùng đáy (một nửa cạnh) và cùng chiều cao nên cả sáu mảnh có <b>diện tích bằng nhau</b>.',
      [S.write(tarea), S.indicate(small, { delay: 0.6 })], { wait: 1 });
    S.step('Ghép lại. Tổng kết: ba trung tuyến đồng quy tại trọng tâm $G$, và $G$ chia mỗi trung tuyến theo tỉ lệ $2 : 1$ kể từ đỉnh.',
      small.map(function (s, i) {
        var c = [(trs[i][0][0] + trs[i][1][0] + Gs[0]) / 3 - Gs[0], (trs[i][0][1] + trs[i][1][1] + Gs[1]) / 3 - Gs[1]];
        return S.shift(s, [-c[0] * 0.3, -c[1] * 0.3], { dur: 1.4 });
      }).concat([S.fadeOut(tarea, { dur: 0.5 }), S.fadeOut(small, { delay: 1.6, dur: 0.6 }), S.create([mA, mB, mC, AG, BG, CG, GM, GN, GP], { delay: 1.6 }), S.write(tSum, { delay: 2 }), S.indicate(pG, { delay: 2.6, dur: 1.2 })]), { wait: 1.5 });
  }
});
