/* Hoạt hình ch12 bài 1: xoay cơ sở trực chuẩn, tọa độ của x luôn là tích vô hướng x·u1, x·u2. */
GeoAnim.register('ch12_toa_do', {
  bbox: [-4.6, 4.2, 7.4, -3.4], axes: true, grid: false,
  build: function (S, K) {
    var th = S.value(0), X = [3, 2];
    function rad() { return th.s.v * Math.PI / 180; }
    function u1() { return [Math.cos(rad()), Math.sin(rad())]; }
    function u2() { return [-Math.sin(rad()), Math.cos(rad())]; }
    function c1() { var u = u1(); return X[0] * u[0] + X[1] * u[1]; }
    function c2() { var u = u2(); return X[0] * u[0] + X[1] * u[1]; }
    function k(fn, t) { return function () { var u = fn(); return [t * u[0], t * u[1]]; }; }
    function p1() { var u = u1(), c = c1(); return [c * u[0], c * u[1]]; }
    function p2() { var u = u2(), c = c2(); return [c * u[0], c * u[1]]; }
    var l1 = S.segment(k(u1, -3.2), k(u1, 3.9), { color: K.blue, width: 1.5, dash: 8 });
    var l2 = S.segment(k(u2, -3), k(u2, 3.4), { color: K.orange, width: 1.5, dash: 8 });
    var e1 = S.arrow([0, 0], u1, { color: K.blue, width: 5 }), e2 = S.arrow([0, 0], u2, { color: K.orange, width: 5 });
    var t1 = S.tex(function () { var u = u1(), v = u2(); return [1.15 * u[0] - 0.4 * v[0], 1.15 * u[1] - 0.4 * v[1]]; }, '\\hat u_1', { color: K.blue });
    var t2 = S.tex(function () { var u = u1(), v = u2(); return [1.15 * v[0] - 0.45 * u[0], 1.15 * v[1] - 0.45 * u[1]]; }, '\\hat u_2', { color: K.orange });
    var x = S.arrow([0, 0], X, { color: K.purple, width: 5 }), tx = S.tex([3.3, 2.3], '\\vec x', { color: K.purple, size: 1.2 });
    var d1 = S.segment(X, p1, { color: K.grey, width: 2, dash: 5 }), d2 = S.segment(X, p2, { color: K.grey, width: 2, dash: 5 });
    var s1 = S.segment([0, 0], p1, { color: K.blue, width: 9 }), s2 = S.segment(p1, X, { color: K.orange, width: 6 });
    var f1 = S.tex([5.2, 3], function () { return 'c_1=\\vec x\\cdot\\hat u_1=' + S.fmt(c1(), 2); }, { color: K.blue });
    var f2 = S.tex([5.2, 2], function () { return 'c_2=\\vec x\\cdot\\hat u_2=' + S.fmt(c2(), 2); }, { color: K.orange });
    var f3 = S.tex([5.2, 0.4], '\\vec x=c_1\\hat u_1+c_2\\hat u_2', { color: K.purple });
    var f4 = S.tex([5.2, -1], function () { return 'c_1^2+c_2^2=' + S.fmt(c1() * c1() + c2() * c2(), 2); }, { color: K.yellow });
    var f5 = S.tex([5.2, -2], '\\|\\vec x\\|^2=3^2+2^2=13', { color: K.yellow });

    S.step('Cho vectơ $\\vec x = (3; 2)$ và hai vectơ đơn vị <b>vuông góc</b> $\\hat u_1, \\hat u_2$: một <b>cơ sở trực chuẩn</b> của mặt phẳng.',
      [S.create(x), S.write(tx, { delay: 0.4 }), S.create([e1, e2], { delay: 1 }), S.write([t1, t2], { delay: 1.4 }), S.create([l1, l2], { delay: 1.6 })]);
    S.step('Hạ vuông góc từ ngọn $\\vec x$ xuống từng trục mới. Mỗi “bóng” dài bao nhiêu chính là một tọa độ.',
      [S.create([d1, d2]), S.create(s1, { delay: 0.9 })]);
    S.step('Vì $\\hat u_1, \\hat u_2$ có độ dài $1$ và vuông góc, tọa độ chỉ là <b>tích vô hướng</b>. Không cần giải hệ phương trình.',
      [S.write(f1), S.write(f2, { delay: 0.9 })]);
    S.step('Nối đuôi hai thành phần: $c_1\\hat u_1$ rồi $c_2\\hat u_2$ đưa ta đến đúng ngọn của $\\vec x$.',
      [S.create(s2), S.write(f3, { delay: 0.8 })]);
    S.step('Xoay cơ sở đi. Hai tọa độ thay đổi liên tục, nhưng công thức $c_i = \\vec x\\cdot\\hat u_i$ vẫn đúng.',
      [S.set(th, { v: 70 }, { dur: 3 }), S.set(th, { v: -25 }, { delay: 3.4, dur: 3 })], { wait: 0.5 });
    S.step('Điều <b>không đổi</b>: $c_1^2 + c_2^2 = \\|\\vec x\\|^2 = 13$. Đó chính là định lý Pythagore trong hệ trục mới.',
      [S.write(f4), S.write(f5, { delay: 0.7 }), S.set(th, { v: 45 }, { delay: 1.6, dur: 2.5 })], { wait: 0.6 });
    S.step('Khi một trục đi đúng theo $\\vec x$, tọa độ kia bằng $0$: toàn bộ độ dài dồn vào một tọa độ.',
      [S.set(th, { v: Math.atan2(2, 3) * 180 / Math.PI }, { dur: 2 }), S.indicate([f4, f5], { delay: 2.2 })], { wait: 1 });
  }
});
