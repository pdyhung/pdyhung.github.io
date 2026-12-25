/* Hoạt hình ch02 bài 4: dời tâm mômen, ẩn biến mất. Phần trái giàn A(0,0) B(3,0) F(3,2), cắt FG, FC, BC. */
GeoAnim.register('ch02_diem_momen', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 0.95, Q = function (x, y) { return [-3.2 + x * s, -2.2 + y * s]; };
    var A = Q(0, 0), B = Q(3, 0), F = Q(3, 2), C = Q(6, 0), G = Q(6, 3), O = Q(-3, 0);
    var bars = [[A, B], [A, F], [B, F]].map(function (m) { return S.segment(m[0], m[1], { color: K.white, width: 7 }); });
    var pts = [A, B, F].map(function (p) { return S.point(p, { color: K.white, r: 6 }); });
    var lab = [S.tex([A[0] - 0.3, A[1] - 0.45], 'A'), S.tex([B[0] - 0.3, B[1] - 0.45], 'B'), S.tex([F[0] - 0.3, F[1] + 0.4], 'F')];
    var vec = function (p, q, len) { var u = [q[0] - p[0], q[1] - p[1]], l = Math.hypot(u[0], u[1]); return [p[0] + u[0] / l * len, p[1] + u[1] / l * len]; };
    var f1 = S.arrow(F, vec(F, G, 2.3), { color: K.purple, width: 6 }), f2 = S.arrow(F, vec(F, C, 2.3), { color: K.green, width: 6 }), f3 = S.arrow(B, vec(B, C, 2.3), { color: K.red, width: 6 });
    var t1 = S.tex([F[0] + 2.3, F[1] + 1.15], 'N_{FG}', { color: K.purple }), t2 = S.tex([F[0] + 2.4, F[1] - 0.8], 'N_{FC}', { color: K.green }), t3 = S.tex([B[0] + 1.9, B[1] - 0.45], 'N_{BC}', { color: K.red });
    var ext = function (p, q, col) { var u = [q[0] - p[0], q[1] - p[1]]; return S.segment([p[0] - 6 * u[0], p[1] - 6 * u[1]], [p[0] + 3 * u[0], p[1] + 3 * u[1]], { color: col, width: 2, dash: 8 }); };
    var l1 = ext(F, G, K.purple), l2 = ext(F, C, K.green), l3 = ext(B, C, K.red);
    var M = S.point([0.5, 3.2], { color: K.yellow, r: 10 }), tM = S.tex(function () { return [M.s.pos[0] + 0.3, M.s.pos[1] + 0.6]; }, 'M', { color: K.yellow });
    var eq = S.tex([0, -3.9], '\\text{Cả ba ẩn đều có tay đòn}', { color: K.yellow });
    var Ay = S.arrow([A[0], A[1] - 1.3], A, { color: K.orange, width: 6 }), tay = S.tex([A[0] + 0.55, A[1] - 1.1], '18', { color: K.orange });
    var P = S.arrow(B, [B[0], B[1] - 1.3], { color: K.blue, width: 6 }), tP = S.tex([B[0] + 0.55, B[1] - 1.1], '12', { color: K.blue });
    S.step('Đây là phần trái của một giàn sau khi cắt qua ba thanh.', [S.create(bars), S.show(pts, { delay: 0.6 }), S.write(lab, { delay: 0.8 }), S.create([Ay, P], { delay: 1 }), S.write([tay, tP], { delay: 1.4 })]);
    S.step('Ba lực dọc chưa biết. Kéo dài đường tác dụng của chúng.', [S.create([f1, f2, f3]), S.write([t1, t2, t3], { delay: 0.6 }), S.create([l1, l2, l3], { delay: 1 })]);
    S.step('Lấy mômen tại một điểm $M$ tùy ý: phương trình chứa cả ba ẩn.', [S.show([M]), S.write(tM), S.write(eq, { delay: 0.5 })]);
    S.step('Dời $M$ tới $F$, giao của FG và FC: hai ẩn đó mất tay đòn.', [S.move(M, F, { dur: 1.5 }), S.retex(eq, '2N_{BC} - 18\\cdot 3 = 0 \\Rightarrow N_{BC} = 27', { delay: 1.5 })]);
    S.step('Dời $M$ tới $C$, giao của FC và BC: chỉ còn $N_{FG}$.', [S.move(M, C, { dur: 1.5 }), S.retex(eq, '\\sum M_C = 0 \\Rightarrow N_{FG} = -8\\sqrt{10} \\approx -25{,}3', { delay: 1.5 })]);
    S.step('Dời $M$ tới $O$, giao của FG và BC, <b>nằm ngoài giàn</b>: vẫn hoàn toàn hợp lệ.', [S.move(M, O, { dur: 1.8 }), S.retex(eq, '\\sum M_O = 0 \\Rightarrow N_{FC} = -\\sqrt{13} \\approx -3{,}61', { delay: 1.8 })]);
    S.step('Quy tắc: muốn tìm một thanh, lấy mômen tại giao của hai đường còn lại.', [S.indicate(eq), S.indicate(M, { delay: 0.6 })], { wait: 1.5 });
  }
});
