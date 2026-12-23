/* Hoạt hình ch10 bài 5: P làm cả mặt phẳng đổ xuống đường thẳng; P² = P; I − P. */
GeoAnim.register('ch10_ma_tran_chieu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-4.2, 0], d = [2, 1];
    function P(c) { return [O[0] + c[0], O[1] + c[1]]; }
    function pr(c) { var t = (c[0] * d[0] + c[1] * d[1]) / 5; return [t * d[0], t * d[1]]; }
    var raw = [];
    for (var i = 0; i < 12; i++) { var th = i * Math.PI / 6 + 0.2; raw.push([1.9 * Math.cos(th) + 0.3, 1.9 * Math.sin(th) + 1.1]); }
    var ln = S.segment(P([-3.4, -1.7]), P([4.6, 2.3]), { color: K.blue, width: 2 }), lV = S.tex(P([3.4, 2.3]), 'V', { color: K.blue, size: 1.1 });
    var lnW = S.segment(P([1.8, -3.6]), P([-2.4, 4.8]), { color: K.green, width: 2, dash: 7 }), lW = S.tex(P([-2.6, 4.2]), 'V^{\\perp}', { color: K.green });
    var dots = raw.map(function (c) { return S.point(P(c), { color: K.purple, r: 6 }); });
    var ghosts = raw.map(function (c) { return S.point(P(c), { color: K.grey, r: 3 }); });
    var drops = raw.map(function (c) { return S.segment(P(c), P(pr(c)), { color: K.grey, width: 1.5, dash: 5 }); });
    var f1 = S.tex([4, 3.6], 'P = \\dfrac{1}{5}\\begin{bmatrix} 4 & 2 \\\\ 2 & 1 \\end{bmatrix}', { color: K.yellow, size: 1.05 });
    var f2 = S.tex([4, 1.6], 'P^2 = P', { color: K.teal, size: 1.35 });
    var f3 = S.tex([4, 0], 'I - P = \\dfrac{1}{5}\\begin{bmatrix} 1 & -2 \\\\ -2 & 4 \\end{bmatrix}', { color: K.green, size: 1.05 });
    var f4 = S.tex([4, -2], 'P(I - P) = 0', { size: 1.1 });
    var f5 = S.tex([4, -3.6], 'P\\vec x + (I - P)\\vec x = \\vec x', { color: K.yellow, size: 1.05 });

    S.step('Đường thẳng $V$ sinh bởi $(2; 1)$ và một vòng các điểm trong mặt phẳng.', [S.create(ln), S.write(lV, { delay: 0.5 }), S.lag(dots.map(function (p) { return S.fadeIn(p); }), 0.08, 0.6)]);
    S.step('Ma trận $P$ đưa mỗi điểm vuông góc xuống $V$. Cả mặt phẳng “đổ” lên một đường thẳng.', [S.write(f1), S.show(ghosts), S.create(drops, { delay: 0.6 })].concat(dots.map(function (p, i) { return S.move(p, P(pr(raw[i])), { delay: 1.6, dur: 2 }); })));
    S.step('Áp dụng $P$ lần nữa: điểm đã ở trên $V$ thì đứng yên. Vì vậy $P^2 = P$.', [S.indicate(dots, { color: K.yellow }), S.write(f2, { delay: 0.6 })], { wait: 0.6 });
    S.step('Còn phần bị bỏ đi là gì? Đưa các điểm về chỗ cũ, rồi nhìn đường thẳng vuông góc $V^{\\perp}$.', [S.fadeOut(drops, { dur: 0.6 }), S.create(lnW, { delay: 1.6 }), S.write(lW, { delay: 2 })].concat(dots.map(function (p, i) { return S.move(p, P(raw[i]), { delay: 0.3, dur: 1.4 }); })));
    var drops2 = raw.map(function (c) { var q = pr(c); return S.segment(P(c), P([c[0] - q[0], c[1] - q[1]]), { color: K.green, width: 1.5, dash: 5 }); });
    S.step('Ma trận $I - P$ giữ đúng phần đó: nó chiếu cả mặt phẳng lên $V^{\\perp}$.', [S.write(f3), S.create(drops2, { delay: 0.6 })].concat(dots.map(function (p, i) { var q = pr(raw[i]); return S.move(p, P([raw[i][0] - q[0], raw[i][1] - q[1]]), { delay: 1.6, dur: 2 }); })));
    S.step('Hai phần bù nhau: chiếu tiếp phần này lên $V$ chỉ còn $\\vec 0$, và cộng hai phần lại được vectơ ban đầu.', [S.write(f4), S.write(f5, { delay: 1 }), S.indicate(f5, { delay: 2.2 })], { wait: 1 });
  }
});
