/* Hoạt hình ch06 bài 2: chia đoạn thẳng theo tỉ số m : n, trọng tâm tam giác */
GeoAnim.register('ch06_chia_doan_thang', {
  bbox: [-2, 9.5, 16, -2], axes: 'numbers',
  build: function (S, K) {
    var A = [0, 0], B = [9, 6], m = 2, n = 1;
    var P = [(n * A[0] + m * B[0]) / (m + n), (n * A[1] + m * B[1]) / (m + n)]; // (6; 4)
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [-0.6, 0.4] });
    var pB = S.point(B, { color: K.white, label: 'B', labelDir: [0.2, 0.55] });
    var road = S.segment(A, B, { color: K.grey, width: 3 });
    var third = [];
    for (var k = 1; k <= 2; k++) third.push(S.point([3 * k, 2 * k], { color: K.white, r: 4 }));
    var sAP = S.segment(A, P, { color: K.blue, width: 5 });
    var sPB = S.segment(P, B, { color: K.green, width: 5 });
    var pP = S.point(P, { color: K.yellow, r: 7, label: 'P', labelDir: [0.1, -0.7] });
    var lAP = S.tex([2.6, 3.4], 'AP = 2\\ \\text{phần}', { color: K.blue, size: 0.85 });
    var lPB = S.tex([8.6, 3.6], 'PB = 1\\ \\text{phần}', { color: K.green, size: 0.85 });
    var hx = S.segment([0, 0], [P[0], 0], { color: K.red, width: 3, dash: 6 });
    var hy = S.segment([P[0], 0], P, { color: K.red, width: 3, dash: 6 });
    var tx = S.tex([11, 8.2], 'x_P = 0 + \\tfrac{2}{3}\\cdot 9 = ' + P[0], { color: K.red, size: 0.95, anchor: 'left' });
    var ty = S.tex([11, 7.2], 'y_P = 0 + \\tfrac{2}{3}\\cdot 6 = ' + P[1], { color: K.red, size: 0.95, anchor: 'left' });
    var t = S.value(0);
    var Q = S.point(function () { return [A[0] + t.s.v * (B[0] - A[0]), A[1] + t.s.v * (B[1] - A[1])]; }, { color: K.orange, r: 6, label: 'P', labelDir: [0.1, -0.7] });
    var tT = S.tex([11, 5.2], function () { var q = t.s.v; return '\\dfrac{AP}{AB} = ' + S.fmt(q, 2) + ',\\quad P(' + S.fmt(9 * q, 2) + ';\\ ' + S.fmt(6 * q, 2) + ')'; }, { color: K.orange, size: 0.9, anchor: 'left' });
    var form = S.tex([10.5, 3.3], 'P = \\dfrac{n\\,A + m\\,B}{m + n}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var form2 = S.tex([10.5, 1.9], 'P = \\dfrac{1\\cdot A + 2\\cdot B}{3} = (' + P[0] + ';\\ ' + P[1] + ')', { color: K.yellow, size: 0.95, anchor: 'left' });
    // Trọng tâm
    var T = [[1, 1], [9, 2], [4, 8]];
    var M = [(T[1][0] + T[2][0]) / 2, (T[1][1] + T[2][1]) / 2];
    var G = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3];
    var tri = S.polygon(T, { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var tp = [S.point(T[0], { color: K.white, label: 'A', labelDir: [-0.6, -0.5] }), S.point(T[1], { color: K.white, label: 'B', labelDir: [0.3, -0.5] }), S.point(T[2], { color: K.white, label: 'C', labelDir: [0.1, 0.55] })];
    var pM = S.point(M, { color: K.green, label: 'M', labelDir: [0.5, 0.1] });
    var med = S.segment(T[0], M, { color: K.green, width: 3 });
    var pG = S.point(G, { color: K.yellow, r: 7, label: 'G', labelDir: [0.1, -0.7] });
    var gT = S.tex([11, 5.7], 'AG : GM = 2 : 1', { color: K.yellow, size: 1, anchor: 'left' });
    var gF = S.tex([10.3, 4.3], 'G\\left(\\dfrac{x_A + x_B + x_C}{3};\\ \\dfrac{y_A + y_B + y_C}{3}\\right)', { color: K.yellow, size: 0.68, anchor: 'left' });
    var gN = S.tex([11, 2.6], 'G\\left(' + S.fmt(G[0], 2) + ';\\ ' + S.fmt(G[1], 2) + '\\right)', { color: K.yellow, size: 0.9, anchor: 'left' });
    var first = [pA, pB, road, third, sAP, sPB, pP, lAP, lPB, hx, hy, tx, ty, Q, tT, form, form2];

    S.step('Con đường thẳng nối hai làng $A(0; 0)$ và $B(9; 6)$. Cần đặt trạm xe buýt $P$ sao cho $AP : PB = 2 : 1$.',
      [S.create([pA, pB]), S.create(road, { delay: 0.6, dur: 1.4 })]);
    S.step('Chia đường thành $2 + 1 = 3$ phần bằng nhau. Mỗi phần ứng với độ dời $(3; 2)$.',
      [S.lag(S.fadeIn(third, { scale: 0.3 }), 0.4, 0.2)]);
    S.step('Trạm $P$ ở cuối phần thứ hai: $AP$ gồm 2 phần, $PB$ gồm 1 phần.',
      [S.create(sAP), S.create(sPB, { delay: 0.8 }), S.fadeIn(pP, { delay: 1.4 }), S.write([lAP, lPB], { delay: 1.5 })]);
    S.step('Hình chiếu xuống hai trục cũng chia theo $2 : 1$: mỗi tọa độ đi được $\\tfrac{2}{3}$ quãng, nên $P(6; 4)$.',
      [S.create([hx, hy]), S.write(tx, { delay: 0.8 }), S.write(ty, { delay: 1.6 })]);
    S.step('Cho điểm chia chạy từ $A$ đến $B$: tỉ số $\\dfrac{AP}{AB}$ tăng dần từ $0$ đến $1$ và tọa độ tăng đều theo.',
      [S.fadeOut([pP, lAP, lPB, sAP, sPB, hx, hy, tx, ty]), S.fadeIn([Q, tT], { delay: 0.4 }), S.set(t, { v: 1, dur: 3, delay: 0.6 }), S.set(t, { v: 2 / 3, dur: 1.2, delay: 3.8 })], { wait: 0.5 });
    S.step('Công thức <b>trung bình có trọng số</b> (trọng số bắt chéo): $P = \\dfrac{nA + mB}{m + n}$. Với $m = n = 1$ ta được trung điểm.',
      [S.write(form), S.write(form2, { delay: 1 })], { wait: 1 });
    S.step('Trọng tâm: $G$ chia trung tuyến $AM$ theo tỉ số $AG : GM = 2 : 1$, với $M$ là trung điểm $BC$.',
      [S.fadeOut(first), S.create(tri, { delay: 0.5 }), S.fadeIn(tp, { delay: 0.8 }), S.create(med, { delay: 1.5 }), S.fadeIn([pM, pG], { delay: 2.3 }), S.write(gT, { delay: 2.5 })], { wait: 0.5 });
    S.step('Áp dụng công thức điểm chia: $G$ có tọa độ là <b>trung bình cộng</b> tọa độ ba đỉnh.',
      [S.write(gF), S.write(gN, { delay: 1 }), S.indicate(pG, { delay: 1.5 })], { wait: 1.5 });
  }
});
