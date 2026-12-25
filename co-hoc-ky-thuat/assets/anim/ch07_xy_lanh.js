
/* Hoạt hình ch07 bài 4: cần cẩu 5 m, AD = 2 m, B thấp hơn A 1,5 m, tải 8 kN; xi lanh là thanh hai lực. */
GeoAnim.register('ch07_xy_lanh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var th = S.value(30), W = 8, L = 5, d = 2, h = 1.5, A = [-5, -2], k = 1.15, D2R = Math.PI / 180;
    var e = function () { return [Math.cos(th.s.v * D2R), Math.sin(th.s.v * D2R)]; }, P = function (m) { return function () { var u = e(); return [A[0] + k * m * u[0], A[1] + k * m * u[1]]; }; };
    var Bp = [A[0], A[1] - k * h], D = P(d), T = P(L);
    var F = function () { var u = e(), Dm = [d * u[0], d * u[1]], v = CO.unit(CO.sub(Dm, [0, -h])); return W * L * u[0] / CO.M2(Dm, v); };
    var uv = function () { return CO.unit(CO.sub(D(), Bp)); }, cong = function (p, v, c) { return function () { var q = p(), w = typeof v === 'function' ? v() : v; return [q[0] + c * w[0], q[1] + c * w[1]]; }; };
    var tru = S.segment([A[0], -4.6], A, { color: K.grey, width: 10 }), can = S.segment(A, T, { color: K.white, width: 9 }), xl = S.segment(Bp, D, { color: K.teal, width: 8 });
    var pA = S.point(A, { color: K.white, r: 7 }), pB = S.point(Bp, { color: K.white, r: 7 }), pD = S.point(D, { color: K.white, r: 7 });
    var nA = S.tex([A[0] - 0.45, A[1] + 0.25], 'A', { color: K.white }), nB = S.tex([Bp[0] - 0.45, Bp[1]], 'B', { color: K.white }), nD = S.tex(cong(D, [-0.35, 0.45], 1), 'D', { color: K.white });
    var tl = S.arrow(T, cong(T, [0, -1], 1.3), { color: K.blue, width: 6 }), nl = S.tex(cong(T, [0.8, -1], 1), '8\\text{ kN}', { color: K.blue });
    var duong = S.segment(function () { var u = uv(); return [Bp[0] - 0.8 * u[0], Bp[1] - 0.8 * u[1]]; }, cong(D, uv, 2.4), { color: K.yellow, width: 2, dash: 8 });
    var fD = S.arrow(cong(D, uv, -1.3), D, { color: K.orange, width: 6 }), nF = S.tex(cong(D, [1.0, -0.35], 1), 'F_{BD}', { color: K.orange });
    /* thanh xi lanh tách riêng ở bên phải */
    var r0 = [3.2, -3.6], r1 = [4.9, -1.2], v = CO.unit(CO.sub(r1, r0));
    var rieng = S.segment(r0, r1, { color: K.teal, width: 8 }), g1 = S.arrow(CO.add(r0, CO.mul(-1.1, v)), r0, { color: K.orange, width: 6 }), g2 = S.arrow(CO.add(r1, CO.mul(1.1, v)), r1, { color: K.orange, width: 6 });
    var nr = S.tex([5.6, -3.2], '\\text{nén (C)}', { color: K.orange });
    var ct = S.tex([3.4, 3.9], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ \\quad F_{BD} = ' + S.fmt(F(), 1) + '\\text{ kN}'; }, { color: K.orange, size: 1.05 });
    S.step('Cần $AT$ quay quanh khớp $A$, được xi lanh $BD$ đỡ. Đầu cần treo $8$ kN.', [S.create(tru), S.create(can, { delay: 0.4 }), S.create(xl, { delay: 0.9 }), S.show([pA, pB, pD], { delay: 1.2 }), S.write([nA, nB, nD], { delay: 1.2 }), S.create(tl, { delay: 1.5 }), S.write(nl, { delay: 1.9 })]);
    S.step('Xi lanh chỉ bị chốt ở $B$ và $D$, trọng lượng không đáng kể: nó là <b>thanh hai lực</b>.', [S.indicate(xl), S.create(rieng, { delay: 0.6 })]);
    S.step('Muốn cân bằng, hai lực ở hai đầu phải bằng nhau, ngược chiều, cùng nằm trên đường $BD$. Ở đây chúng <b>ép</b> xi lanh.', [S.create([g1, g2]), S.write(nr, { delay: 0.8 })]);
    S.step('Vì vậy lực xi lanh đẩy cần tại $D$ có phương biết trước. Chỉ còn độ lớn là ẩn.', [S.create(duong), S.create(fD, { delay: 0.8 }), S.write(nF, { delay: 1.2 })]);
    S.step('Lấy mômen tại $A$: $F_{BD}$ nhân cánh tay đòn bằng mômen của tải.', [S.write(ct)]);
    S.step('Hạ cần về nằm ngang: mômen của tải lớn nhất, nhưng cánh tay đòn của xi lanh cũng dài nhất.', [S.set(th, { v: 0 }, { dur: 3 })]);
    S.step('Nâng cần lên cao: mômen của tải giảm, nhưng cánh tay đòn của xi lanh giảm còn nhanh hơn. Lực xi lanh lại <b>tăng</b>.', [S.set(th, { v: 60 }, { dur: 3.5 })]);
    var ct2 = S.tex([3.4, 2.7], 'F_{BD} = \\dfrac{W \\cdot AT \\cdot BD}{AD \\cdot AB}', { color: K.yellow });
    S.step('Với $B$ nằm ngay dưới $A$, lực xi lanh tỉ lệ với chiều dài $BD$. Trực giác dễ đoán sai, nên phải tính.', [S.set(th, { v: 30 }, { dur: 1.6 }), S.write(ct2, { delay: 1.7 })], { wait: 1.2 });
  }
});
