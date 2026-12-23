/* Hoạt hình ch07 bài 4: biến đổi rồi hoàn tác; phép ép dẹt thì không hoàn tác được. */
GeoAnim.register('ch07_ham_nguoc', {
  bbox: [-6.5, 5.2, 11.5, -5.8],
  build: function (S, K) {
    var A = [[2, 1], [1, 1]], N = [[1, 2], [0.5, 1]], I = [[1, 0], [0, 1]];
    var u = S.value(0), w = S.value(0);
    function lerp(P, Q, t) { return P.map(function (r, i) { return r.map(function (a, j) { return a + t * (Q[i][j] - a); }); }); }
    function M() { return w.s.v > 0 ? lerp(I, N, w.s.v) : lerp(I, A, u.s.v); }
    function im(x, y) { var m = M(); return [m[0][0] * x + m[0][1] * y, m[1][0] * x + m[1][1] * y]; }
    var bg = [], grid = [];
    for (var k = -5; k <= 5; k++) bg.push(S.segment([k, -5], [k, 4], { color: K.grey, width: 0.7 }));
    for (var j = -5; j <= 4; j++) bg.push(S.segment([-5, j], [5, j], { color: K.grey, width: 0.7 }));
    for (var i = -1; i <= 1; i++) (function (k) {
      grid.push(S.segment(function () { return im(k, -1); }, function () { return im(k, 1); }, { color: K.teal, width: 2 }));
      grid.push(S.segment(function () { return im(-1, k); }, function () { return im(1, k); }, { color: K.teal, width: 2 }));
    })(i);
    var P = S.point(function () { return im(1, 1); }, { color: K.purple, r: 8 });
    var lp = S.tex(function () { var p = im(1, 1); return [p[0] + 0.4, p[1] + 0.45]; }, '\\vec p', { color: K.purple, visible: function () { return w.s.v === 0; } });
    var Q = S.point(function () { return im(-1, 1); }, { color: K.orange, r: 8 });
    var lq = S.tex(function () { var p = im(-1, 1); return [p[0] - 0.45, p[1] + 0.45]; }, '\\vec q', { color: K.orange, visible: function () { return w.s.v === 0; } });
    var t1 = S.tex([8.4, 3.8], 'A=' + LA.texM(A), { color: K.teal });
    var t2 = S.tex([8.4, 2], 'A\\vec p=' + LA.texV([3, 2]) + ',\\;A\\vec q=' + LA.texV([-1, 0]), { size: 0.9 });
    var t3 = S.tex([8.4, 0.2], 'A^{-1}=' + LA.texM(LA.inv(A)), { color: K.green });
    var t4 = S.tex([8.4, -1.8], 'A^{-1}A=I', { color: K.yellow, size: 1.2 });
    var n1 = S.tex([8.4, 3.8], 'N=' + LA.texM(N), { color: K.red });
    var n2 = S.tex([8.4, 1.4], 'N' + LA.texV([1, 1]) + '=N' + LA.texV([3, 0]) + '=' + LA.texV([3, 1.5]), { color: K.red, size: 0.9 });
    var R2 = S.point([3, 0], { color: K.green, r: 8 }), lr = S.tex([3.4, -0.5], '\\vec r', { color: K.green });
    var mv = S.value(0);
    var lN = S.tex([3, 2.35], 'N\\vec p=N\\vec r', { color: K.yellow });
    var R3 = S.point(function () { return [3, 1.5 * mv.s.v]; }, { color: K.green, r: 8 });

    S.step('Một hình lưới vuông và hai điểm $\\vec p=(1;1)$, $\\vec q=(-1;1)$.', [S.create(bg), S.create(grid, { delay: 0.3 }), S.fadeIn([P, Q], { delay: 1 }), S.write([lp, lq], { delay: 1.2 }), S.write(t1, { delay: 1 })]);
    S.step('$A$ biến đổi cả hình: $\\vec p$ đi tới $(3;2)$, $\\vec q$ đi tới $(-1;0)$.', [S.set(u, { v: 1 }, { dur: 2.5 }), S.write(t2, { delay: 2 })], { wait: 0.6 });
    S.step('Muốn <b>hoàn tác</b>, ta cần phép biến đổi đưa mọi điểm về đúng chỗ cũ: đó là $A^{-1}$.', [S.write(t3), S.set(u, { v: 0 }, { delay: 1.4, dur: 2.5 })], { wait: 0.6 });
    S.step('Đi rồi về, coi như chưa làm gì: $A^{-1}A=I$.', [S.write(t4), S.indicate([P, Q], { delay: 0.8 })]);
    S.step('Giờ thử phép $N$ khác, với điểm thứ ba $\\vec r=(3;0)$.', [S.fadeOut([t1, t2, t3, t4, Q, lq], { dur: 0.6 }), S.fadeIn(R2, { delay: 0.8 }), S.write(lr, { delay: 1 }), S.write(n1, { delay: 1 })]);
    S.step('$N$ <b>ép dẹt</b> mặt phẳng thành một đường thẳng. $\\vec p$ và $\\vec r$ rơi vào cùng một điểm!', [S.set(w, { v: 1 }, { dur: 2.8 }), S.fadeOut([R2, lr]), S.show(R3), S.set(mv, { v: 1 }, { dur: 2.8 }), S.write(n2, { delay: 2.4 }), S.write(lN, { delay: 2.8 })], { wait: 0.8 });
    S.step('Từ điểm chung ấy không thể biết nên quay về $\\vec p$ hay $\\vec r$. Vậy $N$ <b>không khả nghịch</b>.', [S.indicate(P, { color: K.red }), S.indicate(n2, { delay: 0.6 })], { wait: 1 });
  }
});
