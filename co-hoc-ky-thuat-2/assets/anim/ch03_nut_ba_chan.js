/* Hoạt hình ch03 bài 2: tách nút D của giá ba chân A(-2;-3;0) B(-2;3;0) C(3;-2;0) D(0;0;6), W = 18 kN; q = N/L. */
GeoAnim.register('ch03_nut_ba_chan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-3.85, -2.7], k = 0.88; var q = function (p) { return [O[0] + k * (0.94 * p[1] - 0.62 * p[0]), O[1] + k * (p[2] - 0.42 * p[0] - 0.12 * p[1])]; };
    var D = [0, 0, 6], ch = [[-2, -3, 0], [-2, 3, 0], [3, -2, 0]], W = 18, v = ch.map(function (c) { return CO.sub(c, D); });
    var Q = CO.solve([0, 1, 2].map(function (i) { return v.map(function (u) { return u[i]; }); }), [0, 0, W]), n = CO.n, N = Q.map(function (x, i) { return x * CO.len(v[i]); });
    var mau = [K.green, K.orange, K.purple], ten = ['A', 'B', 'C'];
    var nen = S.polygon(ch.map(q), { color: K.muted, width: 2, dash: 6, fill: K.muted, fillOpacity: 0.12 });
    var th = ch.map(function (c) { return S.segment(q(D), q(c), { color: K.white, width: 6 }); }), nd = S.point(q(D), { color: K.yellow, r: 8, label: 'D', labelDir: [0.5, 0.15] });
    var nc = ch.map(function (c, i) { return S.point(q(c), { color: K.white, r: 6, label: ten[i], labelDir: i === 0 ? [0.1, -0.45] : i === 1 ? [0.4, 0.1] : [-0.4, -0.2] }); });
    var tai = S.arrow([q(D)[0], q(D)[1] + 1.5], q(D), { color: K.blue, width: 6 }), tW = S.tex([q(D)[0] - 1.6, q(D)[1] + 1.1], 'W = 18\\text{ kN}', { color: K.blue, size: 0.9 });
    var d = S.value(1), dau = function (i, g) { return function () { return q(CO.add(D, CO.mul(0.42 * Math.max(0, g * d.s.v), v[i]))); }; };   // g = 1: ngọn (kéo), g = -1: gốc (nén)
    var luc = v.map(function (u, i) { return S.arrow(dau(i, -1), dau(i, 1), { color: mau[i], width: 7 }); });
    var tN = v.map(function (u, i) { return S.tex(function () { var p = q(CO.add(D, CO.mul(0.42 * Math.max(0.5, Math.abs(d.s.v)), u))); return [p[0] + [0.75, 0.75, -0.75][i], p[1] + [-0.35, 0.15, 0.15][i]]; }, 'N_{D' + ten[i] + '}', { color: mau[i], size: 0.85 }); });
    var X = 3.9, r1 = S.tex([X, 3.9], '\\vec r_{DA} = -2\\vec i - 3\\vec j - 6\\vec k', { color: K.green }), r2 = S.tex([X, 3], 'L = \\sqrt{2^2 + 3^2 + 6^2} = 7\\text{ m}', { color: K.green }), r3 = S.tex([X, 1.95], '\\vec N_{DA} = \\frac{N_{DA}}{7}\\,\\vec r_{DA} = q_A\\,\\vec r_{DA}', { color: K.green });
    var e = ['\\sum F_x:\\ -2q_A - 2q_B + 3q_C = 0', '\\sum F_y:\\ -3q_A + 3q_B - 2q_C = 0', '\\sum F_z:\\ -6q_A - 6q_B - 6q_C - 18 = 0'].map(function (s, i) { return S.tex([X, 0.6 - 0.9 * i], s, { color: K.white, size: 0.95 }); });
    var kq = S.tex([X, -2.3], 'q_A = ' + n(Q[0]) + ',\\ q_B = ' + n(Q[1]) + ',\\ q_C = ' + n(Q[2]), { color: K.yellow, size: 0.95 });
    var kn = S.tex([X, -3.3], 'N_{DA} = ' + n(N[0]) + ',\\ N_{DB} = ' + n(N[1]) + ',\\ N_{DC} = ' + n(N[2]) + '\\text{ kN}', { color: K.yellow, size: 0.8 });
    /* đa giác lực */
    var o = q([0, 0, 0]), s = 0.3, F = v.map(function (u, i) { return CO.mul(Q[i], u); }), P0 = [0, 0, 0], P = [P0], cv = function (p) { return [-3.6 + s * (0.94 * p[1] - 0.62 * p[0]), 3.9 - 0.25 + s * (p[2] - 0.42 * p[0] - 0.12 * p[1])]; };
    P.push([0, 0, -W]); F.forEach(function (f) { P.push(CO.add(P[P.length - 1], f)); });
    var pg = [0, 1, 2, 3].map(function (i) { return S.arrow(cv(P[i]), cv(P[i + 1]), { color: i ? mau[i - 1] : K.blue, width: 6 }); });
    var tp = S.text([-3.6, -2.7], 'Đa giác lực', { color: K.muted, size: 0.9 }), tk = S.tex([X, 3], '\\vec W + \\vec N_{DA} + \\vec N_{DB} + \\vec N_{DC} = \\vec 0', { color: K.yellow });
    S.step('Giá ba chân đỡ máy bơm nặng $18$ kN treo ở đỉnh $D$. Mỗi chân chịu bao nhiêu?', [S.create(nen), S.create(th, { delay: 0.4 }), S.show(nc.concat(nd), { delay: 1 }), S.create(tai, { delay: 1.2 }), S.write(tW, { delay: 1.5 })]);
    S.step('Mỗi chân là thanh hai lực, nên lực của nó chỉ nằm <b>dọc theo thanh</b>. Ẩn chỉ còn độ lớn.', [S.indicate(th[0]), S.indicate(th[1], { delay: 0.5 }), S.indicate(th[2], { delay: 1 })]);
    S.step('Tách nút $D$. Giả thiết cả ba thanh chịu kéo: mũi tên đi <b>ra xa nút</b>.', [S.set(th.concat(nc, [nen]), { opacity: 0.22 }), S.create(luc, { delay: 0.6 }), S.write(tN, { delay: 1.2 })]);
    S.step('Phương của lực lấy từ tọa độ: đi từ $D$ tới $A$, rồi chia cho chiều dài.', [S.indicate(luc[0]), S.write(r1), S.write(r2, { delay: 1 })]);
    S.step('Đặt $q = N/L$ cho gọn. Mỗi thành phần của lực bằng $q$ nhân hiệu tọa độ, không cần tính góc.', [S.write(r3)]);
    S.step('Nút là một chất điểm: ba phương trình cho ba ẩn.', [S.write(e[0]), S.write(e[1], { delay: 0.8 }), S.write(e[2], { delay: 1.6 })]);
    S.step('Giải ra cả ba $q$ đều <b>âm</b>. Nhân lại với $L = 7$ m để có lực thanh.', [S.write(kq), S.write(kn, { delay: 1.2 })]);
    S.step('Dấu âm nghĩa là <b>nén</b>: ba mũi tên lật chiều, ba chân cùng chống đỡ nút $D$.', [S.set(d, { v: -1 }, { dur: 1.6 })], { wait: 1 });
    S.step('Kiểm tra: nối đuôi bốn lực, ngọn cuối trở về đúng điểm đầu.', [S.fadeOut(luc.concat(tN, th, nc, [nen, nd, tai, tW, r1, r2, r3])), S.create(pg[0], { delay: 0.6 }), S.create(pg[1], { delay: 1.2 }), S.create(pg[2], { delay: 1.8 }), S.create(pg[3], { delay: 2.4 }), S.write(tp, { delay: 0.6 }), S.write(tk, { delay: 2.6 })], { wait: 1.5 });
  }
});
