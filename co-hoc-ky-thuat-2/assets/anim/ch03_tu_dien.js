/* Hoạt hình ch03 bài 1: dựng tứ diện, thêm nút, đếm m + r = 3j, rồi sáu phản lực của giàn A(0;0;0) B(0;4;0) C(3;3;0) D(1;2;2), W = 12 kN. */
GeoAnim.register('ch03_tu_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-5, -0.65], k = 1.55; var q = function (p) { return [O[0] + k * (0.94 * p[1] - 0.62 * p[0]), O[1] + k * (p[2] - 0.42 * p[0] - 0.12 * p[1])]; };
    var A = [0, 0, 0], B = [0, 4, 0], C = [3, 3, 0], D = [1, 2, 2], E = [1, 6, 2], W = 12;
    var Cz = D[0] * W / C[0], Bz = (D[1] * W - C[1] * Cz) / B[1], Az = W - Bz - Cz, n = CO.n;
    var th = function (a, b, c) { return S.segment(q(a), q(b), { color: c || K.white, width: 6 }); };
    var day = [th(A, B), th(B, C), th(C, A)], len = [th(A, D), th(B, D), th(C, D)], ngoai = [th(B, E, K.teal), th(C, E, K.teal), th(D, E, K.teal)];
    var nut = function (p, t, d, c) { return S.point(q(p), { color: c || K.yellow, r: 7, label: t, labelDir: d }); };
    var nA = nut(A, 'A', [-0.15, 0.45]), nB = nut(B, 'B', [0.5, -0.25]), nC = nut(C, 'C', [-0.45, -0.1]), nD = nut(D, 'D', [-0.45, 0.2]), nE = nut(E, 'E', [0.4, 0.2], K.teal);
    var X = 4.2, dem = [[3, 3], [4, 6], [5, 9]].map(function (a) { return S.tex([X, 3.6], 'j = ' + a[0] + ',\\quad m = ' + a[1], { color: K.white, size: 1.1 }); });
    var ct = S.tex([X, 2.7], 'm = 3 + 3(j - 3) = 3j - 6', { color: K.yellow }), ct2 = S.tex([X, 1.8], 'm + r = 3j \\;\\Rightarrow\\; r = 6', { color: K.yellow, size: 1.1 });
    var mui = function (p, u, l, c) { return S.arrow(q(CO.sub(p, CO.mul(l, u))), q(p), { color: c || K.orange, width: 6 }); };
    var x = [1, 0, 0], y = [0, 1, 0], z = [0, 0, 1];
    var rx = [mui(A, x, 1), mui(A, y, 0.8), mui(B, x, 1)], rA = mui(A, z, 0.9), rB = mui(B, z, 0.9), rC = mui(C, z, 0.9);
    var nh = function (p, d, t, c) { var a = q(p); return S.tex([a[0] + d[0], a[1] + d[1]], t, { color: c || K.orange, size: 0.85 }); };
    var tx = [nh(A, [1.35, 0.42], 'A_x'), nh(A, [-1.55, 0.3], 'A_y'), nh(B, [1.2, 0.95], 'B_x')], tA = nh(A, [-0.5, -1.1], 'A_z'), tB = nh(B, [0.5, -1.1], 'B_z'), tC = nh(C, [0.5, -1.1], 'C_z');
    var tai = mui(D, [0, 0, -1], 1, K.blue), tW = nh([1, 2, 3], [0, 0.35], 'W = 12\\text{ kN}', K.blue);
    var t1 = S.segment(q([0, -0.9, 0]), q([0, 5, 0]), { color: K.purple, width: 4, dash: 10 }), t2 = S.segment(q([-1.6, 0, 0]), q([2.9, 0, 0]), { color: K.purple, width: 4, dash: 10 });
    var p0 = S.text([X, 3.6], 'Sáu ẩn, sáu phương trình', { color: K.orange }), p1 = S.tex([X, 2.4], '\\sum M_{AB} = 0:\\ 3C_z = 1\\cdot 12 \\Rightarrow C_z = ' + n(Cz), { color: K.yellow, size: 0.78 });
    var p2 = S.tex([X, 1.2], '\\sum M_x = 0:\\ 4B_z + 3\\cdot ' + n(Cz) + ' = 2\\cdot 12 \\Rightarrow B_z = ' + n(Bz), { color: K.yellow, size: 0.78 }), p3 = S.tex([X, 0], '\\sum F_z = 0:\\ A_z = 12 - ' + n(Bz) + ' - ' + n(Cz) + ' = ' + n(Az), { color: K.yellow, size: 0.78 });
    S.step('Ba thanh khép thành tam giác: hình <b>cứng</b> trong mặt phẳng của nó.', [S.create(day), S.show([nA, nB, nC], { delay: 0.8 }), S.write(dem[0], { delay: 0.8 })]);
    S.step('Muốn giữ chặt nút $D$ trong không gian, cần <b>ba thanh</b> không cùng nằm trong một mặt phẳng. Ta được tứ diện.', [S.show(nD), S.create(len, { delay: 0.4 }), S.fadeOut(dem[0]), S.write(dem[1], { delay: 0.8 })]);
    S.step('Cứ thêm một nút là thêm ba thanh.', [S.show(nE), S.create(ngoai, { delay: 0.4 }), S.fadeOut(dem[1]), S.write(dem[2], { delay: 0.8 })]);
    S.step('Bắt đầu từ ba nút, ba thanh, nên số thanh là $m = 3j - 6$.', [S.write(ct)]);
    S.step('Mỗi nút cho ba phương trình. Giàn tĩnh định cần $m + r = 3j$, tức là đúng <b>sáu</b> phản lực.', [S.write(ct2), S.indicate(ct2, { delay: 1.2 })]);
    S.step('Bố trí sáu phản lực: khớp cầu $A$ cho ba, gối trên ray $B$ cho hai, gối trượt $C$ cho một.', [S.fadeOut(ngoai.concat([nE, dem[2], ct, ct2])), S.create(rx.concat([rA, rB, rC]), { delay: 0.5 }), S.write(tx.concat([tA, tB, tC]), { delay: 1 }), S.write(p0, { delay: 1 })]);
    S.step('Đặt tải $W$. Lấy mômen quanh trục $AB$: năm phản lực kia đều cắt trục, chỉ còn $C_z$.', [S.create(tai), S.write(tW, { delay: 0.4 }), S.create(t1, { delay: 0.6 }), S.indicate(rC, { delay: 1.2 }), S.write(p1, { delay: 1.2 })]);
    S.step('Lấy mômen quanh trục $x$ qua $A$: thêm được $B_z$.', [S.fadeOut(t1), S.create(t2), S.indicate(rB, { delay: 0.8 }), S.write(p2, { delay: 0.8 })]);
    S.step('Tổng lực đứng cho $A_z$. Không có lực ngang nên $A_x = A_y = B_x = 0$.', [S.fadeOut(t2), S.write(p3), S.set(rx.concat(tx), { opacity: 0.25 }, { delay: 0.8 }), S.indicate(rA, { delay: 0.8 })], { wait: 1.5 });
  }
});
