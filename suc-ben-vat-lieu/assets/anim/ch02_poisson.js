/* Hoạt hình ch02 bài 5: kéo thanh — dãn dọc, co ngang; ν = −ε_y/ε_x */
GeoAnim.register('ch02_poisson', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var t = S.value(0), nu = 0.3, Lx = 10, Hy = 3, ex = 0.25;     // biến dạng phóng đại
    function W() { return Lx / 2 * (1 + ex * t.s.v); } function H() { return Hy / 2 * (1 - nu * ex * t.s.v); }
    var bar = S.polygon(function () { return [[-W(), 0.8 - H()], [W(), 0.8 - H()], [W(), 0.8 + H()], [-W(), 0.8 + H()]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 2.5 });
    var ghost = S.polygon([[-Lx / 2, 0.8 - Hy / 2], [Lx / 2, 0.8 - Hy / 2], [Lx / 2, 0.8 + Hy / 2], [-Lx / 2, 0.8 + Hy / 2]], { color: K.grey, width: 1.5, dash: 6 });
    var sq = S.polygon(function () { var a = 0.8 * (1 + ex * t.s.v), b = 0.8 * (1 - nu * ex * t.s.v); return [[-a, 0.8 - b], [a, 0.8 - b], [a, 0.8 + b], [-a, 0.8 + b]]; }, { color: K.yellow, width: 2.5 });
    var PR = S.arrow(function () { return [W(), 0.8]; }, function () { return [W() + 1.5, 0.8]; }, { color: K.red, width: 4 });
    var PL = S.arrow(function () { return [-W(), 0.8]; }, function () { return [-W() - 1.5, 0.8]; }, { color: K.red, width: 4 });
    var f1 = S.text([-4, -2.3], '$\\varepsilon_x > 0$ (dãn dọc)', { color: K.green, size: 0.85 });
    var f2 = S.text([3.2, -2.3], '$\\varepsilon_y = \\varepsilon_z < 0$ (co ngang)', { color: K.orange, size: 0.85 });
    var f3 = S.tex([0, -3.6], '\\nu = -\\dfrac{\\varepsilon_y}{\\varepsilon_x}', { color: K.yellow, size: 1.2 });
    S.step('Một thanh và một ô vuông nhỏ vẽ trên mặt thanh.',
      [S.create(bar), S.create(sq, { delay: 0.6 })], { wait: 0.3 });
    S.step('Kéo hai đầu. Thanh dài ra theo phương $x$ và <b>thon lại</b> theo hai phương vuông góc (hình phóng đại).',
      [S.show(ghost), S.create([PR, PL]), S.set(t, { v: 1 }, { dur: 2.5, delay: 0.5 })]);
    S.step('Ô vuông thành hình chữ nhật: dài hơn theo $x$, ngắn hơn theo $y$.',
      [S.indicate(sq), S.write(f1, { delay: 0.6 }), S.write(f2, { delay: 1.4 })]);
    S.step('Tỉ số giữa biến dạng ngang và biến dạng dọc (lấy dấu dương) là <b>hệ số Poisson</b>. Với thép khoảng $0{,}3$.',
      [S.write(f3), S.set(t, { v: 0.3 }, { dur: 1.5, delay: 1.2 }), S.set(t, { v: 1 }, { dur: 1.5, delay: 2.8 })], { wait: 1 });
  }
});
