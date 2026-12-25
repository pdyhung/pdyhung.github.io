
/* Hoạt hình ch07 bài 3: khung ba khớp nhịp 6 m, cao 4 m, lực 12 kN cách mép trái 1,5 m; tách tại C. */
GeoAnim.register('ch07_ba_khop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 1.2, d = S.value(0), L = function (p) { return function () { return [-3.6 + p[0] * s - d.s.v, -3 + p[1] * s]; }; }, R = function (p) { return function () { return [-3.6 + p[0] * s + d.s.v, -3 + p[1] * s]; }; };
    var duong = function (f, l) { return S.polyline(function () { return l.map(function (p) { return f(p)(); }); }, { color: K.white, width: 9 }); };
    var trai = duong(L, [[0, 0], [0, 4], [3, 4]]), phai = duong(R, [[3, 4], [6, 4], [6, 0]]);
    var chot = S.point(L([3, 4]), { color: K.yellow, r: 8 }), chot2 = S.point(R([3, 4]), { color: K.yellow, r: 8 });
    var nA = S.tex(L([0.45, 0.35]), 'A', { color: K.white }), nB = S.tex(R([5.55, 0.35]), 'B', { color: K.white }), nC = S.tex(function () { return [0, 2.5]; }, 'C', { color: K.yellow });
    var cong = function (f, p, dx, dy) { return function () { var q = f(p)(); return [q[0] + dx, q[1] + dy]; }; };
    var mui = function (f, p, v, col) { return S.arrow(cong(f, p, -v[0], -v[1]), f(p), { color: col, width: 6 }); };
    var tl = mui(L, [1.5, 4], [0, -1.3], K.blue), ntl = S.tex(cong(L, [1.5, 4], 0, 1.7), '12\\text{ kN}', { color: K.blue });
    var ax = mui(L, [0, 0], [1.1, 0], K.orange), ay = mui(L, [0, 0], [0, 1.2], K.orange), bx = mui(R, [6, 0], [-1.1, 0], K.orange), by = mui(R, [6, 0], [0, 1.2], K.orange);
    var tA = S.tex(cong(L, [0, 0], -1.9, 0), 'A_x', { color: K.orange }), tAy = S.tex(cong(L, [0, 0], 0, -1.6), 'A_y', { color: K.orange }), tB = S.tex(cong(R, [6, 0], 1.9, 0), 'B_x', { color: K.orange }), tBy = S.tex(cong(R, [6, 0], 0, -1.6), 'B_y', { color: K.orange });
    /* lực tại khớp: nửa phải chịu (-Bx, -By) = (+2,25; -3) */
    var c1 = S.arrow(R([3, 4]), cong(R, [3, 4], 1.1, 0), { color: K.green, width: 6 }), c2 = S.arrow(R([3, 4]), cong(R, [3, 4], 0, -1.3), { color: K.green, width: 6 });
    var c3 = S.arrow(L([3, 4]), cong(L, [3, 4], -1.1, 0), { color: K.green, width: 6 }), c4 = S.arrow(L([3, 4]), cong(L, [3, 4], 0, 1.3), { color: K.green, width: 6 });
    var tc = [S.tex(cong(R, [3, 4], 1.2, 0.45), 'C_x', { color: K.green }), S.tex(cong(R, [3, 4], 0.55, -1.2), 'C_y', { color: K.green }), S.tex(cong(L, [3, 4], -1.2, -0.45), 'C_x', { color: K.green }), S.tex(cong(L, [3, 4], 0.55, 1.2), 'C_y', { color: K.green })];
    var m1 = S.tex([0, 4.4], '\\sum M_A = 0:\\ 6B_y = 12 \\cdot 1{,}5 \\Rightarrow B_y = 3,\\ A_y = 9', { color: K.yellow });
    var m2 = S.tex([0, -0.6], '\\begin{gathered}\\sum M_C^{\\text{phải}} = 0\\\\ 3B_y + 4B_x = 0 \\Rightarrow B_x = -2{,}25\\end{gathered}', { color: K.yellow, size: 0.85 });
    S.step('Khung ba khớp: hai chân $A$, $B$ là khớp cố định, giữa xà có thêm khớp $C$.', [S.create([trai, phai]), S.show([chot, chot2], { delay: 0.8 }), S.write([nA, nB, nC], { delay: 1 }), S.create(tl, { delay: 1.2 }), S.write(ntl, { delay: 1.6 })]);
    S.step('Hai khớp cố định cho <b>bốn</b> ẩn, mà cả khung chỉ có <b>ba</b> phương trình.', [S.create([ax, ay, bx, by]), S.write([tA, tAy, tB, tBy], { delay: 0.8 })]);
    S.step('Vẫn xét cả khung trước: mômen tại $A$ cho ngay $B_y$, rồi $A_y$.', [S.write(m1)]);
    S.step('Muốn biết $B_x$, ta <b>tách</b> khung tại khớp $C$.', [S.fadeOut(nC), S.set(d, { v: 1.5 }, { dur: 2 })]);
    S.step('Cắt ở đâu thì lộ lực ở đó. Hai nửa nhận hai cặp lực <b>bằng nhau, ngược chiều</b>.', [S.create([c1, c2, c3, c4]), S.write(tc, { delay: 0.8 })]);
    S.step('Nửa phải: lấy mômen tại $C$ để khử $C_x$, $C_y$. Dấu âm: $B_x$ hướng sang <b>trái</b>.', [S.indicate(phai), S.write(m2, { delay: 0.6 })]);
    S.step('Ghép lại: hai chân khung đều đẩy vào trong, $A_x = +2{,}25$ kN và $B_x = -2{,}25$ kN.', [S.fadeOut([c1, c2, c3, c4].concat(tc)), S.set(d, { v: 0 }, { dur: 1.6, delay: 0.4 })], { wait: 1.5 });
  }
});
