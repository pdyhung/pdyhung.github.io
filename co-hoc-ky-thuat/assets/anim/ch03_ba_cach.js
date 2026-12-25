/* Hoạt hình ch03 bài 3: một lực F = (100; 240) N tại A(0,5; 0,2) m, ba cách tính M_O = 100 N·m. */
GeoAnim.register('ch03_ba_cach', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-6.4, -2.4], k = 10, kf = 0.014, A0 = [0.5, 0.2], F = [100, 240], M = A0[0] * F[1] - A0[1] * F[0], l = CO.len(F), u = CO.unit(F);
    var at = function (p) { return [O[0] + k * p[0], O[1] + k * p[1]]; }, A = at(A0), v = CO.mul(kf, F), tip = CO.add(A, v);
    var t = -(A0[0] * u[0] + A0[1] * u[1]), H = at([A0[0] + t * u[0], A0[1] + t * u[1]]), xB = A0[0] - F[0] * A0[1] / F[1], Bp = at([xB, 0]);
    var tx = S.arrow(O, [O[0] + 8, O[1]], { color: K.muted, width: 1.6 }), ty = S.arrow(O, [O[0], O[1] + 6.4], { color: K.muted, width: 1.6 }), dO = S.point(O, { color: K.white, label: 'O', labelDir: [-0.4, -0.4] });
    var dA = S.point(A, { color: K.orange, r: 6, label: 'A', labelDir: [-0.45, 0.15] }), lf = S.arrow(A, tip, { color: K.blue, width: 6 }), nf = S.tex([tip[0] + 0.45, tip[1]], '\\vec F', { color: K.blue });
    var line = S.segment(CO.add(H, CO.mul(-0.8, u)), CO.add(tip, CO.mul(1, u)), { color: K.muted, width: 1.8, dash: 7 }), arm = S.segment(O, H, { color: K.yellow, width: 5 }), nd = S.tex([(O[0] + H[0]) / 2 - 0.15, (O[1] + H[1]) / 2 + 0.55], 'd', { color: K.yellow });
    var fx = S.arrow(A, [tip[0], A[1]], { color: K.pink, width: 6 }), fy = S.arrow(A, [A[0], tip[1]], { color: K.green, width: 6 });
    var nx = S.tex([tip[0] + 0.55, A[1]], 'F_x', { color: K.pink, size: 0.85 }), ny = S.tex([A[0] - 0.5, tip[1]], 'F_y', { color: K.green, size: 0.85 });
    var gx = S.segment(O, [A[0], O[1]], { color: K.green, width: 5 }), gy = S.segment([A[0], O[1]], A, { color: K.pink, width: 5 }), ngx = S.tex([(O[0] + A[0]) / 2, O[1] - 0.45], 'x = 0{,}5', { color: K.green, size: 0.8 }), ngy = S.tex([A[0] + 0.85, (O[1] + A[1]) / 2], 'y = 0{,}2', { color: K.pink, size: 0.8 });
    var mv = S.value(0), P = function () { return CO.add(A, CO.mul(mv.s.v, CO.sub(Bp, A))); };
    var sl = S.arrow(P, function () { return CO.add(P(), v); }, { color: K.yellow, width: 6 }), dB = S.point(P, { color: K.yellow, r: 6 }), nB = S.tex([Bp[0] + 0.45, Bp[1] - 0.45], 'B', { color: K.yellow });
    var X = 4.3, T = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.85 }); };
    var t0 = T(4.2, '\\vec F = 100\\,\\vec i + 240\\,\\vec j\\;\\text{(N)}', K.blue);
    var t1 = T(2.8, 'M_O = F\\,d = ' + S.fmt(l, 0) + '\\cdot ' + S.fmt(M / l, 3) + ' = ' + S.fmt(M, 0), K.yellow);
    var t2 = T(1.3, 'M_O = x F_y - y F_x', K.white), t3 = T(0.4, '= 0{,}5\\cdot 240 - 0{,}2\\cdot 100 = 100', K.white);
    var t4 = T(-1.1, 'M_O = x_B F_y = ' + S.fmt(xB, 3) + '\\cdot 240 = 100', K.yellow);
    var fin = T(-4.2, 'M_O = 100\\ \\text{N}\\cdot\\text{m} \\;\\checkmark', K.purple, 1.1);
    S.step('Một lực xiên đặt tại $A(0{,}5;\\ 0{,}2)$ (mét). Ta tìm mômen đối với $O$ bằng ba cách.', [S.create([tx, ty]), S.create(dO), S.create(dA, { delay: 0.6 }), S.create(lf, { delay: 1 }), S.write(nf, { delay: 1.3 }), S.write(t0, { delay: 1.4 })]);
    S.step('<b>Cách 1.</b> Hạ đường vuông góc từ $O$ xuống đường tác dụng: $M_O = F\\,d$.', [S.create(line), S.create(arm, { delay: 0.8 }), S.write(nd, { delay: 1.4 }), S.write(t1, { delay: 1.6 })]);
    S.step('<b>Cách 2.</b> Tách lực thành hai thành phần ngay tại $A$.', [S.fadeOut([line, arm, nd]), S.create(fx, { delay: 0.5 }), S.create(fy, { delay: 1 }), S.write(nx, { delay: 1 }), S.write(ny, { delay: 1.3 })]);
    S.step('$F_y$ có cánh tay đòn là khoảng cách ngang $x$; $F_x$ có cánh tay đòn là khoảng cách đứng $y$.', [S.create(gx), S.write(ngx, { delay: 0.4 }), S.create(gy, { delay: 1.4 }), S.write(ngy, { delay: 1.8 })]);
    S.step('$F_y$ quay ngược chiều kim đồng hồ (cộng), $F_x$ quay cùng chiều (trừ).', [S.write(t2), S.write(t3, { delay: 1 })]);
    S.step('<b>Cách 3.</b> Trượt lực dọc đường tác dụng xuống điểm $B$ trên trục $x$.', [S.fadeOut([fx, fy, nx, ny, gx, gy, ngx, ngy]), S.show(sl), S.show(dB), S.create(line, { delay: 0.2 }), S.set(mv, { v: 1 }, { dur: 2.4, delay: 0.6 }), S.write(nB, { delay: 3 })]);
    S.step('Tại $B$, $F_x$ nằm trên trục $x$ nên đi qua $O$: chỉ còn $F_y$ làm quay.', [S.write(t4)]);
    S.step('Ba cách, một đáp số. Hãy chọn cách ngắn nhất cho mỗi bài.', [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1 });
  }
});
