/* Hoạt hình ch03 bài 6: ngẫu lực 200 N, d = 0,6 m (đơn vị hình: 5 đơn vị = 1 m). Điểm P di chuyển, tổng mômen không đổi. */
GeoAnim.register('ch03_ngau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 5, F = 200, x0 = -6, px = S.value(-6), py = S.value(-1.8), dy = S.value(0), dx = S.value(0);
    var A = function () { return [x0 + k * 0.6 + dx.s.v, dy.s.v]; }, B = function () { return [x0 + k * 1.2 + dx.s.v, dy.s.v]; }, P = function () { return [px.s.v, py.s.v]; };
    var xA = function () { return (A()[0] - px.s.v) / k; }, xB = function () { return (B()[0] - px.s.v) / k; };
    var thanh = S.polygon(function () { return [[-7, -0.15 + dy.s.v * 0], [3, -0.15], [3, 0.15], [-7, 0.15]]; }, { color: K.grey, fill: K.grey, fillOpacity: 0.3 });
    var fa = S.arrow(A, function () { var a = A(); return [a[0], a[1] + 2.4]; }, { color: K.blue, width: 7 }), fb = S.arrow(B, function () { var b = B(); return [b[0], b[1] - 2.4]; }, { color: K.blue, width: 7 });
    var na = S.tex(function () { var a = A(); return [a[0] - 0.55, a[1] + 2.1]; }, '\\vec F', { color: K.blue }), nb = S.tex(function () { var b = B(); return [b[0] + 0.7, b[1] - 2.1]; }, '-\\vec F', { color: K.blue });
    var dA = S.point(A, { color: K.white, r: 5, label: 'A', labelDir: [-0.3, -0.45] }), dB = S.point(B, { color: K.white, r: 5, label: 'B', labelDir: [0.3, 0.45] });
    var pt = S.point(P, { color: K.orange, r: 7, label: 'P', labelDir: [-0.4, -0.4] }), la = S.segment(P, A, { color: K.orange, width: 2, dash: 6 }), lb = S.segment(P, B, { color: K.orange, width: 2, dash: 6 });
    var dim = S.segment(function () { return [A()[0], -3.2]; }, function () { return [B()[0], -3.2]; }, { color: K.yellow, width: 4 }), nd = S.tex(function () { return [(A()[0] + B()[0]) / 2, -3.7]; }, 'd = 0{,}6\\text{ m}', { color: K.yellow, size: 0.85 });
    var X = 4.9, T = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.85 }); };
    var ma = T(3.8, function () { return 'M_P(\\vec F) = ' + S.fmt(F * xA(), 0); }, K.blue), mb = T(2.8, function () { return 'M_P(-\\vec F) = ' + S.fmt(-F * xB(), 0); }, K.blue), mt = T(1.4, function () { return '\\sum = ' + S.fmt(F * (xA() - xB()), 0) + '\\ \\text{N}\\cdot\\text{m}'; }, K.purple, 1.05);
    var fin = T(-4.4, 'M = F\\,d \\text{ (vectơ tự do)}', K.yellow, 0.9);
    S.step('Hai lực $200$ N, ngược chiều, đặt tại $A$ và $B$. Đó là một <b>ngẫu lực</b>.', [S.create(thanh), S.create(fa, { delay: 0.5 }), S.create(fb, { delay: 0.9 }), S.write(na, { delay: 1 }), S.write(nb, { delay: 1.3 }), S.create([dA, dB], { delay: 1 })]);
    S.step('Chọn một điểm $P$ bất kì rồi tính mômen của từng lực đối với $P$.', [S.create(pt), S.create(la, { delay: 0.4 }), S.create(lb, { delay: 0.6 }), S.write(ma, { delay: 1 }), S.write(mb, { delay: 1.5 })]);
    S.step('Cộng lại được $-120\\ \\text{N}\\cdot\\text{m}$: quay cùng chiều kim đồng hồ.', [S.write(mt)]);
    S.step('Di chuyển $P$ đi nơi khác. Từng số hạng đổi mạnh, tổng vẫn đứng yên.', [S.set(px, { v: 2.5 }, { dur: 3, ease: 'inOut' }), S.set(py, { v: 2.8 }, { dur: 3 })]);
    S.step('Kể cả khi $P$ nằm giữa hai lực, tổng vẫn là $-120$.', [S.set(px, { v: -1.5 }, { dur: 2.5 }), S.set(py, { v: -2 }, { dur: 2.5 })]);
    S.step('Tổng chỉ phụ thuộc khoảng cách giữa hai lực: $M = F\\,d = 200\\cdot 0{,}6$.', [S.create(dim), S.write(nd, { delay: 0.6 })]);
    S.step('Dời cả cặp lực đi chỗ khác: mômen không đổi. Ta gọi đó là <b>vectơ tự do</b>.', [S.fadeOut([pt, la, lb, ma, mb]), S.set(dx, { v: -2.6 }, { dur: 2.5, delay: 0.4 }), S.set(dx, { v: 2 }, { dur: 2.5, delay: 3 }), S.write(fin, { delay: 3 })], { wait: 1 });
  }
});
