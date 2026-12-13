/* Hoạt hình ch06 bài 6: tứ giác nối trung điểm bốn cạnh luôn là hình bình hành */
GeoAnim.register('ch06_chung_minh_toa_do', {
  bbox: [-3, 10.5, 16.5, -1.5], axes: false,
  build: function (S, K) {
    var bx = S.value(8), by = S.value(1), dx = S.value(-1), dy = S.value(5);
    var A = [0, 0];
    var B = function () { return [bx.s.v, by.s.v]; };
    var C = [9, 7];
    var Dd = function () { return [dx.s.v, dy.s.v]; };
    function mid(p, q) { return function () { var u = typeof p === 'function' ? p() : p, v = typeof q === 'function' ? q() : q; return [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]; }; }
    var fM = mid(A, B), fN = mid(B, C), fP = mid(C, Dd), fQ = mid(Dd, A);
    var quad = S.polygon(function () { return [A, B(), C, Dd()]; }, { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var pts = [S.point(A, { color: K.white, label: 'A', labelDir: [-0.6, -0.5] }), S.point(B, { color: K.white, label: 'B', labelDir: [0.3, -0.6] }),
      S.point(C, { color: K.white, label: 'C', labelDir: [0.4, 0.4] }), S.point(Dd, { color: K.white, label: 'D', labelDir: [-0.7, 0.3] })];
    var mp = [S.point(fM, { color: K.green, label: 'M', labelDir: [0.1, -0.7] }), S.point(fN, { color: K.green, label: 'N', labelDir: [0.5, 0] }),
      S.point(fP, { color: K.green, label: 'P', labelDir: [0, 0.6] }), S.point(fQ, { color: K.green, label: 'Q', labelDir: [-0.6, 0.1] })];
    var tk = [S.ticks(A, fM, 1, { color: K.green }), S.ticks(fM, B, 1, { color: K.green }), S.ticks(B, fN, 1, { color: K.green }), S.ticks(fN, C, 1, { color: K.green }),
      S.ticks(C, fP, 1, { color: K.green }), S.ticks(fP, Dd, 1, { color: K.green }), S.ticks(Dd, fQ, 1, { color: K.green }), S.ticks(fQ, A, 1, { color: K.green })];
    var mn = S.polygon(function () { return [fM(), fN(), fP(), fQ()]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3.5 });
    var diag1 = S.segment(A, C, { color: K.blue, width: 2.5, dash: 8 });
    var diag2 = S.segment(B, Dd, { color: K.purple, width: 2.5, dash: 8 });
    function vec(u, v) { return [v[0] - u[0], v[1] - u[1]]; }
    var vMN = S.tex([10.3, 8.8], function () { var v = vec(fM(), fN()); return '\\overrightarrow{MN} = (' + S.fmt(v[0], 1) + ';\\ ' + S.fmt(v[1], 1) + ')'; }, { color: K.orange, size: 0.9, anchor: 'left' });
    var vQP = S.tex([10.3, 7.8], function () { var v = vec(fQ(), fP()); return '\\overrightarrow{QP} = (' + S.fmt(v[0], 1) + ';\\ ' + S.fmt(v[1], 1) + ')'; }, { color: K.orange, size: 0.9, anchor: 'left' });
    var vAC = S.tex([10.3, 6.8], function () { var v = vec(A, C); return '\\tfrac{1}{2}\\overrightarrow{AC} = (' + S.fmt(v[0] / 2, 1) + ';\\ ' + S.fmt(v[1] / 2, 1) + ')'; }, { color: K.blue, size: 0.9, anchor: 'left' });
    var alg1 = S.tex([10.3, 5.3], 'M = \\dfrac{A + B}{2},\\ N = \\dfrac{B + C}{2}', { color: K.green, size: 0.85, anchor: 'left' });
    var alg2 = S.tex([10.3, 4.2], '\\overrightarrow{MN} = N - M = \\dfrac{C - A}{2}', { color: K.orange, size: 0.85, anchor: 'left' });
    var alg3 = S.tex([10.3, 3.1], '\\overrightarrow{QP} = P - Q = \\dfrac{C - A}{2}', { color: K.orange, size: 0.85, anchor: 'left' });
    var alg4 = S.tex([10.3, 2.0], '\\overrightarrow{MN} = \\overrightarrow{QP}', { color: K.yellow, size: 1, anchor: 'left' });
    var O1 = mid(fM, fP), O2 = mid(fN, fQ);
    var mpD = S.segment(fM, fP, { color: K.yellow, width: 2, dash: 5 }), nqD = S.segment(fN, fQ, { color: K.yellow, width: 2, dash: 5 });
    var pO = S.point(O1, { color: K.yellow, r: 7, label: 'O', labelDir: [0.4, -0.6] });
    var oT = S.tex([10.3, 5.8], function () { var u = O1(), v = O2(); return '\\text{trung điểm } MP = (' + S.fmt(u[0], 2) + ';\\ ' + S.fmt(u[1], 2) + ')'; }, { color: K.yellow, size: 0.75, anchor: 'left' });
    var oT2 = S.tex([10.3, 4.8], function () { var u = O1(), v = O2(); return '\\text{trung điểm } NQ = (' + S.fmt(v[0], 2) + ';\\ ' + S.fmt(v[1], 2) + ')'; }, { color: K.yellow, size: 0.75, anchor: 'left' });
    var fin = S.tex([10.3, 1.8], 'MNPQ\\ \\text{là hình bình hành}', { color: K.yellow, size: 0.8, anchor: 'left' });
    // kiểm tra số học
    var m0 = fM(), n0 = fN(), p0 = fP(), q0 = fQ();
    if (Math.abs((n0[0] - m0[0]) - (p0[0] - q0[0])) > 1e-9 || Math.abs((n0[1] - m0[1]) - (p0[1] - q0[1])) > 1e-9) throw new Error('MN khác QP');

    S.step('Vẽ một tứ giác $ABCD$ bất kỳ. Ta sẽ nối trung điểm bốn cạnh liên tiếp.',
      [S.create(quad, { dur: 1.5 }), S.fadeIn(pts, { delay: 0.8 })]);
    S.step('Gọi $M$, $N$, $P$, $Q$ là trung điểm của $AB$, $BC$, $CD$, $DA$.',
      [S.lag(S.fadeIn(mp, { scale: 0.3 }), 0.3), S.fadeIn(tk, { delay: 1.5 })]);
    S.step('Nối bốn trung điểm: được tứ giác $MNPQ$. Nó trông như một hình bình hành. Có phải luôn như vậy?',
      [S.create(mn, { dur: 1.8 })]);
    S.step('Hãy kéo méo tứ giác: dời $B$ và $D$. Hình $MNPQ$ thay đổi nhưng vẫn là hình bình hành, và $\\overrightarrow{MN}$, $\\overrightarrow{QP}$ luôn bằng nhau.',
      [S.write([vMN, vQP], { delay: 0.2 }), S.set(bx, { v: 9.5, dur: 2 }), S.set(by, { v: -0.5, dur: 2 }), S.set(dx, { v: 1, dur: 2, delay: 2.2 }), S.set(dy, { v: 8, dur: 2, delay: 2.2 })], { wait: 0.8 });
    S.step('Vì sao? Dùng công thức trung điểm: $\\overrightarrow{MN} = \\dfrac{C - A}{2}$, đúng bằng nửa đường chéo $AC$.',
      [S.create(diag1, { delay: 0.2 }), S.write(vAC, { delay: 0.6 }), S.write([alg1, alg2], { delay: 1 })]);
    S.step('Hoàn toàn tương tự $\\overrightarrow{QP} = \\dfrac{C - A}{2}$. Hai vectơ bằng nhau nên $MNPQ$ là hình bình hành, với mọi tọa độ của $A$, $B$, $C$, $D$.',
      [S.write([alg3, alg4], { delay: 0.3 }), S.indicate(mn, { delay: 1.2 })]);
    S.step('Kiểm tra lại bằng đường chéo: $MP$ và $NQ$ luôn có cùng trung điểm $O$ ngay cả khi kéo méo hình.',
      [S.fadeOut([alg1, alg2, alg3, alg4, vMN, vQP, vAC, diag1]), S.create([mpD, nqD], { delay: 0.5 }), S.fadeIn(pO, { delay: 1 }), S.write([oT, oT2], { delay: 1.2 }), S.set(bx, { v: 7, dur: 1.5, delay: 2.2 }), S.set(dy, { v: 6, dur: 1.5, delay: 2.2 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> đặt hình vào hệ trục, gán tọa độ bằng chữ rồi tính: ta chứng minh được tứ giác nối trung điểm luôn là hình bình hành.',
      [S.write(fin), S.indicate(mn, { delay: 0.8 })], { wait: 1.5 });
  }
});
