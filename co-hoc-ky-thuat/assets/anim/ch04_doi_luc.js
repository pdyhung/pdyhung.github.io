/* Hoạt hình ch04 bài 2: dời lực 500 N từ A sang B bằng cặp lực khử nhau; ngẫu lực 200 N·m xuất hiện. */
GeoAnim.register('ch04_doi_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 1.9, O = [-6, -2.2], m = function (q) { return [O[0] + s * q[0], O[1] + s * q[1]]; }, k = 0.0062, f = [400, 300];
    var A = m([3, 2]), bx = S.value(1), by = S.value(0);
    var B = function () { return m([bx.s.v, by.s.v]); }, M = function () { return CO.M2([3 - bx.s.v, 2 - by.s.v], f); };
    var cong = function (p, h) { return [p[0] + h * k * f[0], p[1] + h * k * f[1]]; };
    var truc = [S.segment(m([-0.3, 0]), m([4.6, 0]), { color: K.grey, width: 1.5 }), S.segment(m([0, -0.6]), m([0, 3.4]), { color: K.grey, width: 1.5 })];
    var a = S.point(A, { color: K.blue, r: 7 }), na = S.tex([A[0] - 0.4, A[1] + 0.45], 'A', { color: K.blue });
    var b = S.point(B, { color: K.purple, r: 7 }), nb = S.tex(function () { var p = B(); return [p[0] - 0.45, p[1] + 0.4]; }, 'B', { color: K.purple });
    var F = S.arrow(A, cong(A, 1), { color: K.blue, width: 6 }), nF = S.tex([cong(A, 1)[0] + 0.45, cong(A, 1)[1] + 0.2], '\\vec F', { color: K.blue });
    var G = S.arrow(B, function () { return cong(B(), 1); }, { color: K.green, width: 6 }), nG = S.tex(function () { var p = cong(B(), 1); return [p[0] + 0.45, p[1]]; }, '\\vec F', { color: K.green });
    var H = S.arrow(B, function () { return cong(B(), -1); }, { color: K.red, width: 6 }), nH = S.tex(function () { var p = cong(B(), -1); return [p[0] - 0.6, p[1]]; }, '-\\vec F', { color: K.red });
    var cung = S.path(function () { var p = B(), v = M(), L = CO.shape.moment(p, 0.9, v); return Math.abs(v) < 6 ? [p, p] : L[0]; }, { color: K.purple, width: 5 });
    var dau = S.path(function () { var p = B(), v = M(), L = CO.shape.moment(p, 0.9, v); return Math.abs(v) < 6 ? [p, p] : L[1]; }, { color: K.purple, width: 5 });
    var T = function (y, t, mau, z) { return S.tex([5.1, y], t, { color: mau, size: z || 0.9 }); };
    var t1 = T(4.3, '\\vec F = 400\\,\\vec i + 300\\,\\vec j\\ \\text{(N)}', K.blue), t2 = T(2.7, function () { return 'M = \\vec r_{BA}\\times\\vec F = ' + S.fmt(M(), 0) + '\\text{ N}\\cdot\\text{m}'; }, K.purple);
    var fin = T(-3.8, '\\vec F\\text{ tại }A \\equiv \\vec F\\text{ tại }B + \\vec M', K.yellow, 0.95);
    S.step('Lực $\\vec F$ đặt tại $A$. Ta muốn chuyển nó sang điểm $B$.', [S.create(truc), S.create(a, { delay: 0.5 }), S.write(na, { delay: 0.6 }), S.create(F, { delay: 0.8 }), S.write(nF, { delay: 1.1 }), S.create(b, { delay: 1.4 }), S.write(nb, { delay: 1.5 }), S.write(t1, { delay: 1.6 })]);
    S.step('Đặt thêm tại $B$ hai lực $\\vec F$ và $-\\vec F$. Chúng khử nhau nên hệ không đổi.', [S.create(G), S.write(nG, { delay: 0.4 }), S.create(H, { delay: 0.8 }), S.write(nH, { delay: 1.2 })]);
    S.step('Nhìn kỹ: $\\vec F$ tại $A$ và $-\\vec F$ tại $B$ bằng nhau, ngược chiều, lệch đường tác dụng. Đó là một <b>ngẫu lực</b>.', [S.indicate(F), S.indicate(H)]);
    S.step('Thay cặp ấy bằng ngẫu lực $\\vec M$. Còn lại lực $\\vec F$ tại $B$.', [S.fadeOut([F, nF, H, nH]), S.create(cung, { delay: 0.6 }), S.create(dau, { delay: 1.2 })]);
    S.step('Độ lớn và chiều của $M$ chính là mômen của lực ban đầu đối với $B$: thuận chiều kim đồng hồ, $200$ N·m.', [S.write(t2)]);
    S.step('Kéo $B$ lên đường tác dụng của lực ban đầu: cánh tay đòn bằng $0$, ngẫu lực biến mất.', [S.set(bx, { v: 1.8 }, { dur: 2.2 }), S.set(by, { v: 1.1 }, { dur: 2.2 })], { wait: 1 });
    S.step('Sang phía bên kia đường ấy thì ngẫu lực đổi chiều.', [S.set(bx, { v: 1 }, { dur: 2 }), S.set(by, { v: 2 }, { dur: 2 })], { wait: 1 });
    S.step('Quy tắc: dời lực đến đâu, thêm ngẫu lực bằng mômen của lực cũ tại đó.', [S.set(by, { v: 0 }, { dur: 1.5 }), S.write(fin, { delay: 1 }), S.indicate(fin, { delay: 2.5 })], { wait: 1 });
  }
});
