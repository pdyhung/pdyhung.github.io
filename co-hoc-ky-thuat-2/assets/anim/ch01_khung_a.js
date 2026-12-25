/* Hoạt hình ch01 bài 3: thang chữ A cao 2,4 m, chân rộng 1,5 m, giằng ở 0,8 m, người 720 N cách A 0,5 m theo phương ngang. */
GeoAnim.register('ch01_khung_a', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = 720, b = 0.75, h = 2.4, xw = 0.5, dd = S.value(0.8), NB = W * xw / (2 * b), NA = W - NB, T = function () { return NB * b / (h - dd.s.v); };
    var k = 2.4, y0 = -2.6, g = S.value(0), tr = function (y) { return function () { var v = typeof y === 'function' ? y() : y; return [-b * (1 - v / h) * k * 1.5 - g.s.v, y0 + v * k]; }; }, ph = function (y) { return function () { var v = typeof y === 'function' ? y() : y; return [b * (1 - v / h) * k * 1.5 + g.s.v, y0 + v * k]; }; };
    var cg = function (p, dx, dy) { return function () { var q = p(); return [q[0] + dx, q[1] + dy]; }; }, yd = function () { return dd.s.v; }, yw = h * xw / b;
    var c1 = S.segment(tr(0), tr(h), { color: K.white, width: 9 }), c2 = S.segment(ph(0), ph(h), { color: K.white, width: 9 }), gi = S.segment(tr(yd), ph(yd), { color: K.teal, width: 6 });
    var san = S.segment([-4.5, y0 - 0.12], [4.5, y0 - 0.12], { color: K.muted, width: 3 }), dinh = [S.point(tr(h), { color: K.yellow, r: 7 }), S.point(ph(h), { color: K.yellow, r: 7 })];
    var nA = S.tex(cg(tr(0), -0.6, 0.2), 'A', { color: K.white }), nB = S.tex(cg(ph(0), 0.6, 0.2), 'B', { color: K.white }), nC = S.tex([0, y0 + h * k + 0.6], 'C', { color: K.yellow });
    var w = S.arrow(cg(tr(yw), 0, 1.5), cg(tr(yw), 0, 0.12), { color: K.blue, width: 6 }), nw = S.tex(cg(tr(yw), -1.15, 1.2), '720\\text{ N}', { color: K.blue });
    var na = S.arrow(cg(tr(0), 0, -1.35), cg(tr(0), 0, -0.1), { color: K.orange, width: 6 }), nb = S.arrow(cg(ph(0), 0, -1.35), cg(ph(0), 0, -0.1), { color: K.orange, width: 6 });
    var tna = S.tex(cg(tr(0), -1.2, -0.95), 'N_A', { color: K.orange }), tnb = S.tex(cg(ph(0), 1.2, -0.95), 'N_B', { color: K.orange });
    var t1 = S.arrow(tr(yd), cg(tr(yd), 1.2, 0), { color: K.teal, width: 6 }), t2 = S.arrow(ph(yd), cg(ph(yd), -1.2, 0), { color: K.teal, width: 6 }), tt = [S.tex(cg(tr(yd), 0.9, 0.45), 'T', { color: K.teal }), S.tex(cg(ph(yd), -0.9, 0.45), 'T', { color: K.teal })];
    var cx1 = S.arrow(tr(h), cg(tr(h), -1.2, 0), { color: K.yellow, width: 5 }), cy1 = S.arrow(tr(h), cg(tr(h), 0, 1.2), { color: K.yellow, width: 5 }), cx2 = S.arrow(ph(h), cg(ph(h), 1.2, 0), { color: K.yellow, width: 5 }), cy2 = S.arrow(ph(h), cg(ph(h), 0, -1.3), { color: K.yellow, width: 5 });
    var tc = [S.tex(cg(tr(h), -1.65, 0), 'C_x', { color: K.yellow }), S.tex(cg(tr(h), 0.5, 1), 'C_y', { color: K.yellow }), S.tex(cg(ph(h), 1.65, 0), 'C_x', { color: K.yellow }), S.tex(cg(ph(h), -0.5, -1.1), 'C_y', { color: K.yellow })];
    var m1 = S.tex([5.3, 3.9], '\\begin{gathered}N_B = ' + S.fmt(NB, 0) + '\\text{ N}\\\\ N_A = ' + S.fmt(NA, 0) + '\\text{ N}\\end{gathered}', { color: K.orange, size: 0.9 });
    var m2 = S.tex([5.75, 0.9], 'T = \\dfrac{N_B\\, b}{h - d}', { color: K.teal, size: 0.95 }), m3 = S.tex([5.75, -0.7], function () { return 'T = ' + S.fmt(T(), 1) + '\\text{ N}'; }, { color: K.teal, size: 0.95 }), m4 = S.tex([-5.6, -0.6], function () { return 'd = ' + S.fmt(dd.s.v, 2) + '\\text{ m}'; }, { color: K.teal, size: 0.9 });
    S.step('Thang gấp: hai chân nối nhau ở đỉnh $C$, có thanh giằng giữ cho chân khỏi trượt ra.', [S.create(san), S.create([c1, c2], { delay: 0.3 }), S.create(gi, { delay: 1.1 }), S.show(dinh, { delay: 1.2 }), S.write([nA, nB, nC], { delay: 1.2 })]);
    S.step('Một người nặng $720$ N đứng trên chân trái.', [S.create(w), S.write(nw, { delay: 0.6 })]);
    S.step('Xét cả thang: chỉ thấy phản lực sàn. Lấy mômen tại $A$ rồi cộng lực đứng, ta được $N_B$ và $N_A$.', [S.fadeOut(san), S.create([na, nb], { delay: 0.4 }), S.write([tna, tnb], { delay: 0.9 }), S.write(m1, { delay: 1.3 })]);
    S.step('Lực giằng là nội lực, muốn thấy nó phải <b>tách</b> hai chân ra.', [S.fadeOut([gi, nC]), S.set(g, { v: 1.7 }, { dur: 1.8, delay: 0.4 })]);
    S.step('Thanh giằng kéo hai chân vào nhau bằng lực $T$. Đỉnh $C$ truyền cặp lực ngược chiều nhau.', [S.create([t1, t2]), S.write(tt, { delay: 0.6 }), S.create([cx1, cy1, cx2, cy2], { delay: 1.2 }), S.write(tc, { delay: 1.8 })]);
    S.step('Chân phải không có người, dễ giải nhất. Mômen tại $C$: $N_B$ có tay đòn $b$, $T$ có tay đòn $h - d$.', [S.indicate(c2), S.write(m2, { delay: 0.7 }), S.write(m3, { delay: 1.6 })]);
    S.step('Dời giằng lên cao: tay đòn ngắn lại, $T$ tăng vọt.', [S.fadeIn(m4), S.set(dd, { v: 1.5 }, { dur: 2.6, delay: 0.4 }), S.indicate(m3, { delay: 3.1 })]);
    S.step('Hạ giằng xuống thấp: $T$ nhỏ lại. Vì thế giằng thường được đặt ở nửa dưới của thang.', [S.set(dd, { v: 0.4 }, { dur: 2.6 }), S.indicate(m3, { delay: 2.7 })], { wait: 1.5 });
  }
});
