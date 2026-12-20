/* Vòng Mohr (đơn vị 100 kN/m²) lớn dần tới khi chạm đường phá hoại τ = σ·tanφ′ (c′ = 0, φ′ = 30°) */
GeoAnim.register('ch02_mohr', {
  bbox: [-0.7, 2.8, 5.6, -0.9],
  build: function (S, K) {
    var s1 = S.value(2), s3 = 1, ph = Math.PI / 6;
    function cen() { return (s1.s.v + s3) / 2; } function R() { return (s1.s.v - s3) / 2; }
    function touch() { return R() >= cen() * Math.sin(ph) - 0.004; }
    var ax = S.arrow([-0.3, 0], [5.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, -0.2], [0, 2.6], { color: K.grey, width: 2 });
    var tx = S.tex([5.3, -0.35], "\\sigma'", { color: K.grey }), ty = S.tex([0.3, 2.5], '\\tau', { color: K.grey });
    var p3 = S.point([s3, 0], { color: K.blue, r: 6 }), p1 = S.point(function () { return [s1.s.v, 0]; }, { color: K.blue, r: 6 });
    var l3 = S.tex([s3, -0.4], "\\sigma'_3", { color: K.blue }), l1 = S.tex(function () { return [s1.s.v, -0.4]; }, "\\sigma'_1", { color: K.blue });
    var circ = S.polyline(function () { var a = [], i; for (i = 0; i <= 60; i++) { var t = Math.PI * i / 60; a.push([cen() + R() * Math.cos(t), R() * Math.sin(t)]); } return a; }, { color: function () { return touch() ? K.red : K.green; }, width: 4 });
    var env = S.segment([0, 0], [4.6, 4.6 * Math.tan(ph)], { color: K.red, width: 3 }), lenv = S.tex([5.4, 1.0], "\\tau_f = \\sigma'\\tan\\varphi'", { color: K.red, size: 0.95, anchor: 'right' });
    var pt = S.point(function () { return [cen() - R() * Math.sin(ph), R() * Math.cos(ph)]; }, { color: K.yellow, r: 7 });
    var th = S.tex([3.3, 0.45], "\\theta_f = 60^\\circ", { color: K.yellow, size: 1.1, anchor: 'left' });
    var su = S.tex([2.0, -0.75], "\\varphi = 0:\\ \\tau_f = s_u\\ (\\text{sét không thoát nước})", { color: K.teal, size: 0.95 });
    S.step('Đồ thị $(\\sigma\', \\tau)$: trục ngang là ứng suất pháp, trục dọc là ứng suất tiếp.', [S.create([ax, ay]), S.write(tx), S.write(ty)]);
    S.step('Một điểm đất chịu hai ứng suất chính: $\\sigma\'_3$ nhỏ nhất và $\\sigma\'_1$ lớn nhất.', [S.create([p3, p1]), S.write(l3), S.write(l1, { delay: 0.2 })]);
    S.step('Mọi mặt cắt qua điểm đó có $(\\sigma\', \\tau)$ nằm trên <b>vòng Mohr</b> có đường kính nối $\\sigma\'_3$ và $\\sigma\'_1$.', [S.create(circ, { dur: 1.6 })]);
    S.step('Đường phá hoại Mohr–Coulomb: $\\tau_f = c\' + \\sigma\'\\tan\\varphi\'$. Ở đây cát với $c\' = 0$, $\\varphi\' = 30^\\circ$.', [S.create(env), S.write(lenv, { delay: 0.5 })]);
    S.step('Tăng $\\sigma\'_1$ mà giữ $\\sigma\'_3$: vòng to ra và tiến đến đường phá hoại.', [S.set(s1, { v: 3 }, { dur: 3 })]);
    S.step('Vòng chạm đường (đỏ): đất phá hoại. Điểm tiếp xúc cho biết mặt trượt, nghiêng $45^\\circ + \\varphi\'/2$.', [S.fadeIn(pt), S.write(th, { delay: 0.5 })]);
    S.step('Với sét không thoát nước, đường phá hoại nằm ngang: $\\varphi = 0$ và sức chống cắt là $s_u$.', [S.write(su)], { wait: 1.5 });
  }
});
