/* Hoạt hình ch03 bài 1: kiểm tra nghiệm của y' = y — thay y = eˣ vào, rồi thử y = x + 1 */
GeoAnim.register('ch03_gioi_thieu', {
  bbox: [-4, 7, 6, -1.5], axes: 'numbers',
  build: function (S, K) {
    var g1 = S.graph(function (x) { return Math.exp(x); }, -4, 1.95, { color: K.blue, width: 3.5 });
    var g2 = S.graph(function (x) { return x + 1; }, -1, 5.5, { color: K.orange, width: 3 });
    var eq = S.tex([-3.8, 6.3], "y' = y", { color: K.yellow, size: 1.2, anchor: 'left' });
    var l1 = S.tex([-3.8, 5.1], 'y = e^{x}', { color: K.blue, size: 1, anchor: 'left' });
    var T = S.value(0);
    var P = S.point(function () { return [T.s.v, Math.exp(T.s.v)]; }, { color: K.blue, r: 6 });
    var tan = S.segment(function () { return [T.s.v - 0.5, Math.exp(T.s.v) * (1 - 0.5)]; }, function () { return [T.s.v + 0.5, Math.exp(T.s.v) * 1.5]; }, { color: K.green, width: 3 });
    var v1 = S.tex([-3.8, 3.9], function () { return "y' = " + S.fmt(Math.exp(T.s.v), 2); }, { color: K.green, size: 0.95, anchor: 'left' });
    var v2 = S.tex([-3.8, 2.9], function () { return 'y = ' + S.fmt(Math.exp(T.s.v), 2); }, { color: K.blue, size: 0.95, anchor: 'left' });
    var ok = S.tex([-3.8, 1.8], "y' - y = 0 \\ \\checkmark", { color: K.yellow, size: 1.05, anchor: 'left' });
    var Q = S.point([1, 2], { color: K.orange, r: 6 });
    var tq = S.segment([0.5, 1.5], [1.5, 2.5], { color: K.green, width: 3 });
    var w1 = S.tex([2.1, 3.3], "y' = 1", { color: K.green, size: 0.95, anchor: 'left' });
    var w2 = S.tex([2.1, 2.3], 'y = 2', { color: K.orange, size: 0.95, anchor: 'left' });
    var bad = S.tex([2.1, 1.0], "y' - y = -1 \\neq 0", { color: K.red, size: 1.0, anchor: 'left' });
    var l2 = S.tex([3.2, 5.9], 'y = x + 1', { color: K.orange, size: 1, anchor: 'left' });
    S.step("Một <b>phương trình vi phân</b> là phương trình chứa hàm chưa biết và đạo hàm của nó. Ở đây: $y' = y$.", [S.write(eq)]);
    S.step("Thử xem $y = e^{x}$ có phải là nghiệm không: vẽ đồ thị, rồi lấy một điểm chạy trên đó.", [S.create(g1, { dur: 1.4 }), S.write(l1, { delay: 0.8 }), S.show(P)]);
    S.step("Tại mỗi điểm, tiếp tuyến (xanh lá) có hệ số góc $y'$. Kéo điểm đi và so hai số: $y'$ và $y$.", [S.create(tan), S.show([v1, v2]), S.set(T, { v: 1.2, dur: 3 })]);
    S.step("Hai số luôn bằng nhau, nên thay vào phương trình ta được $y' - y = 0$ với mọi $x$. Vậy $y = e^{x}$ là một nghiệm.", [S.write(ok), S.indicate(ok, { delay: 1 })]);
    S.step("Bây giờ thử $y = x + 1$. Tại $x = 1$: $y = 2$ nhưng $y' = 1$ (đường thẳng có hệ số góc $1$).", [S.create(g2, { dur: 1.2 }), S.write(l2, { delay: 0.8 }), S.show([Q, tq]), S.fadeIn([w1, w2], { delay: 1.2 })]);
    S.step("Hai vế lệch nhau: $y' - y = -1 \\neq 0$. Chỉ cần sai tại một điểm, $y = x + 1$ không phải là nghiệm.", [S.write(bad), S.indicate(bad, { delay: 1 })]);
    S.step("Muốn kiểm tra nghiệm: <b>tính $y'$, thay cả $y$ lẫn $y'$ vào phương trình, rồi xét hai vế có bằng nhau với mọi $x$ hay không</b>.", [S.indicate(eq, { dur: 1.2 })], { wait: 1.2 });
  }
});
