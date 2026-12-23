/* Hoạt hình ch08 bài 2: A kéo lưới, A⁻¹ kéo về; det → 0 thì lưới bẹp. */
GeoAnim.register('ch08_luoi', {
  bbox: [-9.6, 6.4, 9.6, -6.4],
  build: function (S, K) {
    var m = [S.value(1), S.value(0), S.value(0), S.value(1)];   // a b c d
    function M(p) { return [m[0].s.v * p[0] + m[1].s.v * p[1], m[2].s.v * p[0] + m[3].s.v * p[1]]; }
    function seg(p, q, main) { return S.segment(function () { return M(p); }, function () { return M(q); }, { color: K.grey, width: main ? 2.5 : 1 }); }
    var grid = [], k;
    for (k = -2; k <= 2; k++) { grid.push(seg([k, -2], [k, 2], k === 0)); grid.push(seg([-2, k], [2, k], k === 0)); }
    var sq = S.polygon(function () { return [M([0, 0]), M([1, 0]), M([1, 1]), M([0, 1])]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.35, width: 2 });
    var u = S.arrow([0, 0], function () { return M([1, 0]); }, { color: K.blue, width: 5 }), v = S.arrow([0, 0], function () { return M([0, 1]); }, { color: K.orange, width: 5 });
    var det = S.tex([-7, 4.8], function () { return '\\det = ' + S.fmt(m[0].s.v * m[3].s.v - m[1].s.v * m[2].s.v, 2); }, { color: K.yellow, size: 1.3 });
    var tA = S.tex([6.6, 4.6], 'A=\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}', { color: K.white, size: 1.05 });
    var tI = S.tex([6, -4.8], 'A^{-1}=\\tfrac13\\begin{bmatrix}2&-1\\\\-1&2\\end{bmatrix}', { color: K.green, size: 1.05 });
    var no = S.tex([-5.8, -4.8], '\\det = 0:\\ \\text{không có } A^{-1}', { color: K.red, size: 1.1 });
    function to(a, b, c, d, o) { return [a, b, c, d].map(function (x, i) { return S.set(m[i], { v: x }, o); }); }

    S.step('Lưới vuông, hai vectơ cơ sở và một ô vuông diện tích $1$.', [S.create(grid), S.create([u, v], { delay: 0.8 }), S.fadeIn(sq, { delay: 1.2 }), S.write(det, { delay: 1.4 })]);
    S.step('Cho $A$ tác động: lưới bị kéo nghiêng, ô vuông thành hình bình hành diện tích $3 = \\det A$.', [S.write(tA)].concat(to(2, 1, 1, 2, { dur: 2.2, delay: 0.4 })));
    S.step('Ma trận nghịch đảo $A^{-1}$ làm đúng việc ngược lại: đưa mọi điểm về chỗ cũ.', [S.write(tI)].concat(to(1, 0, 0, 1, { dur: 2.2, delay: 0.6 })), { wait: 0.6 });
    S.step('Áp $A$ lần nữa, rồi đẩy cột thứ hai dần về cùng phương với cột thứ nhất.', [S.fadeOut(tI)].concat(to(2, 1, 1, 2, { dur: 1.2 }), [S.set(m[1], { v: 1 }, { delay: 1.3, dur: 2 }), S.set(m[3], { v: 0.5 }, { delay: 1.3, dur: 2 }), S.fadeOut(tA, { delay: 0.2 })]), { wait: 0.6 });
    S.step('Khi $\\det = 0$, cả mặt phẳng bị ép xuống một đường thẳng. Nhiều điểm trùng nhau nên không thể “kéo về”.', [S.write(no), S.indicate(det, { delay: 0.8 })]);
    S.step('Kết luận: với ma trận $2 \\times 2$, $A$ khả nghịch đúng khi $\\det A = ad - bc \\neq 0$.', [S.indicate(no, { delay: 0.4 })], { wait: 1.2 });
  }
});
