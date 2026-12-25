/* Hoạt hình ch04 bài 1: tấm cân bằng — đổi điểm lấy mômen P, ΣM_P vẫn bằng 0; làm yếu F3 thì ΣM_P đổi theo P. */
GeoAnim.register('ch04_can_bang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 1.6, O = [-7.2, -2.2], m = function (q) { return [O[0] + s * q[0], O[1] + s * q[1]]; }, k = 0.022;
    var lam = S.value(1), px = S.value(1), py = S.value(2.4);
    var P = function () { return [px.s.v, py.s.v]; };
    var luc = function () { return [{ p: [0, 1.5], F: [80, 0] }, { p: [4, 0], F: [0, 60] }, { p: [2, 0], F: [-80 * lam.s.v, -60 * lam.s.v] }]; };
    var tong = function () { return CO.reduce(luc(), [], P()); };
    var mui = function (i, mau) { return S.arrow(function () { return m(luc()[i].p); }, function () { var q = m(luc()[i].p), f = luc()[i].F; return [q[0] + k * f[0], q[1] + k * f[1]]; }, { color: mau, width: 6 }); };
    var tam = S.polygon([m([0, 0]), m([4, 0]), m([4, 3]), m([0, 3])], { color: K.white, fill: K.white, fillOpacity: 0.1 });
    var f1 = mui(0, K.blue), f2 = mui(1, K.blue), f3 = mui(2, K.teal);
    var n1 = S.tex([O[0] + 0.9, O[1] + 2.85], '80\\text{ N}', { color: K.blue, size: 0.85 }), n2 = S.tex([m([4, 0])[0] + 0.75, O[1] + 0.9], '60\\text{ N}', { color: K.blue, size: 0.85 }), n3 = S.tex(function () { return [m([2, 0])[0] - 1.7, m([2, 0])[1] - 1.35]; }, '\\vec F_3', { color: K.teal, size: 0.85 });
    var diem = S.point(function () { return m(P()); }, { color: K.pink, r: 8 }), np = S.tex(function () { var q = m(P()); return [q[0] + 0.45, q[1] + 0.35]; }, 'P', { color: K.pink });
    var T = function (y, t, mau) { return S.tex([4.3, y], t, { color: mau, size: 0.9 }); };
    var t1 = T(3.6, function () { return '\\sum F_x = ' + S.fmt(tong().F[0], 0) + '\\text{ N}'; }, K.white), t2 = T(2.5, function () { return '\\sum F_y = ' + S.fmt(tong().F[1], 0) + '\\text{ N}'; }, K.white);
    var t3 = T(1.1, function () { return '\\sum M_P = ' + S.fmt(tong().M, 0) + '\\text{ N}\\cdot\\text{m}'; }, K.yellow);
    var fin = S.tex([4.3, -3.6], '\\sum\\vec F = \\vec 0,\\ \\ \\sum\\vec M_P = \\vec 0', { color: K.yellow, size: 0.95 });
    S.step('Một tấm phẳng chịu ba lực trong mặt phẳng.', [S.create(tam), S.create(f1, { delay: 0.6 }), S.create(f2, { delay: 0.9 }), S.create(f3, { delay: 1.2 }), S.write(n1, { delay: 1 }), S.write(n2, { delay: 1.3 }), S.write(n3, { delay: 1.6 })]);
    S.step('Cộng các thành phần: cả hai tổng đều bằng $0$. Tấm không bị đẩy đi đâu cả.', [S.write(t1), S.write(t2, { delay: 0.6 })]);
    S.step('Còn quay thì sao? Chọn một điểm $P$ và cộng mômen của ba lực đối với nó.', [S.create(diem), S.write(np, { delay: 0.4 }), S.write(t3, { delay: 0.9 })]);
    S.step('Cho $P$ đi khắp nơi. $\\sum M_P$ vẫn bằng $0$.', [S.set(px, { v: 3.6 }, { dur: 1.5 }), S.set(py, { v: 0.6 }, { dur: 1.5 }), S.set(px, { v: -0.4 }, { dur: 1.8, delay: 1.5 }), S.set(py, { v: 3.4 }, { dur: 1.8, delay: 1.5 })], { wait: 1 });
    S.step('Bây giờ làm $\\vec F_3$ yếu đi một nửa. Tổng lực khác $0$.', [S.set(lam, { v: 0.5 }, { dur: 1.5 }), S.indicate(t1, { delay: 1.6 })]);
    S.step('Lúc này $\\sum M_P$ thay đổi theo vị trí của $P$, vì $\\sum M_Q = \\sum M_P + \\vec r_{QP}\\times\\sum\\vec F$.', [S.set(px, { v: 3.6 }, { dur: 2 }), S.set(py, { v: 0.6 }, { dur: 2 })], { wait: 1 });
    S.step('Trả $\\vec F_3$ về đúng. Cân bằng: tổng lực bằng $0$ và tổng mômen bằng $0$ tại mọi điểm.', [S.set(lam, { v: 1 }, { dur: 1.5 }), S.write(fin, { delay: 1.2 }), S.indicate(fin, { delay: 2.6 })], { wait: 1 });
  }
});
