/* Hoạt hình ch08 bài 5: đường cong ẩn x² + xy + y² = 12, y′ = −(2x + y)/(x + 2y) */
GeoAnim.register('ch08_quan_he_an', {
  bbox: [-7.5, 5.6, 7.5, -5.6], axes: 'numbers',
  build: function (S, K) {
    var k = 12;
    var pt = function (deg) { var t = deg * Math.PI / 180, u = Math.sqrt(2 * k / 3) * Math.cos(t), v = Math.sqrt(2 * k) * Math.sin(t); return [(u + v) / Math.SQRT2, (u - v) / Math.SQRT2]; };
    var scan = function (cond) { var best = 0, bv = 1e9; for (var i = 0; i <= 3600; i++) { var p = pt(i / 10), c = Math.abs(cond(p[0], p[1])); if (c < bv) { bv = c; best = i / 10; } } return best; };
    var tH = scan(function (x, y) { return 2 * x + y; });           // tiếp tuyến ngang (gần (2 ; −4) hoặc (−2 ; 4))
    var tV = scan(function (x, y) { return x + 2 * y; });
    var T = S.value(40);
    var pts = []; for (var i = 0; i <= 360; i += 2) pts.push(pt(i));
    var curve = S.path(pts, { color: K.blue, width: 3.5 });
    var cl = S.tex([3.0, 4.6], 'x^2 + xy + y^2 = 12', { color: K.blue, size: 0.95, anchor: 'left' });
    var P = S.point(function () { return pt(T.s.v); }, { color: K.orange, r: 6, label: 'P', labelDir: [-0.6, 0.7] });
    var tg = S.line(P, function () { var p = pt(T.s.v); return [p[0] + (p[0] + 2 * p[1]), p[1] - (2 * p[0] + p[1])]; }, { color: K.orange, width: 2.5 });
    var e1 = S.tex([-7.2, -2.0], '2x + y + x\\,y\' + 2y\\,y\' = 0', { color: K.white, size: 0.85, anchor: 'left' });
    var e2 = S.tex([-7.2, -3.1], 'y\' = -\\dfrac{2x + y}{x + 2y}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var sl = S.tex([-7.2, -0.9], function () { var p = pt(T.s.v), a = 2 * p[0] + p[1], b = p[0] + 2 * p[1]; return Math.abs(b) < 0.02 ? '\\text{tiếp tuyến đứng}' : 'y\' = ' + S.fmt(-a / b, 2); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var H1 = S.point([2, -4], { color: K.green, r: 7, label: '(2;\\,-4)', labelDir: [0.4, -0.65] });
    var H2 = S.point([-2, 4], { color: K.green, r: 7, label: '(-2;\\,4)', labelDir: [-1.0, 0.3] });
    var hl = S.tex([2.6, 3.7], '2x + y = 0 \\Rightarrow x = \\pm 2', { color: K.green, size: 0.8, anchor: 'left' });
    var V1 = S.point([4, -2], { color: K.purple, r: 7, label: '(4;\\,-2)', labelDir: [1.3, -0.2] });
    var V2 = S.point([-4, 2], { color: K.purple, r: 7, label: '(-4;\\,2)', labelDir: [-1.0, 0.5] });
    var vl = S.tex([2.6, 2.8], 'x + 2y = 0 \\Rightarrow y = \\pm 2', { color: K.purple, size: 0.8, anchor: 'left' });

    S.step('Phương trình $x^2 + xy + y^2 = 12$ vẽ ra một đường cong khép kín (elip nghiêng). Nó <b>không</b> là đồ thị của một hàm $y = f(x)$ vì có đường thẳng đứng cắt tại hai điểm.',
      [S.create(curve, { dur: 2.2 }), S.write(cl, { delay: 1.2 })]);
    S.step('Tuy vậy, gần mỗi điểm $P$ (trừ vài điểm đặc biệt) $y$ vẫn là hàm của $x$, nên đường cong có tiếp tuyến. Hãy tìm hệ số góc của nó.',
      [S.create(P), S.create(tg, { delay: 0.6 })]);
    S.step('Lấy đạo hàm hai vế theo $x$, nhớ $y$ phụ thuộc $x$: $2x + y + xy\' + 2yy\' = 0$ (đạo hàm của $xy$ là $y + xy\'$).',
      [S.write(e1)]);
    S.step('Giải ra $y\'$: $y\'(x + 2y) = -(2x + y)$, nên $y\' = -\\dfrac{2x + y}{x + 2y}$ (khi $x + 2y \\ne 0$). Công thức dùng cả $x$ lẫn $y$.',
      [S.write(e2), S.fadeIn(sl, { delay: 1 })]);
    S.step('Cho $P$ chạy dọc đường cong: hệ số góc đổi liên tục, có lúc dương, có lúc âm.',
      [S.set(T, { v: 220, dur: 5, ease: 'inOut' })]);
    S.step('Tiếp tuyến ngang khi $y\' = 0$, tức $2x + y = 0$. Thế $y = -2x$ vào: $x^2 - 2x^2 + 4x^2 = 12$ nên $x = \\pm 2$: hai điểm $(2;\\,-4)$ và $(-2;\\,4)$.',
      [S.set(T, { v: tH, dur: 2, ease: 'inOut' }), S.create([H1, H2], { delay: 1.2 }), S.fadeIn(hl, { delay: 1.5 })]);
    S.step('Tiếp tuyến thẳng đứng khi mẫu $x + 2y = 0$. Thế $x = -2y$: $4y^2 - 2y^2 + y^2 = 12$ nên $y = \\pm 2$: hai điểm $(4;\\,-2)$ và $(-4;\\,2)$.',
      [S.set(T, { v: tV, dur: 2, ease: 'inOut' }), S.create([V1, V2], { delay: 1.2 }), S.fadeIn(vl, { delay: 1.5 })]);
    S.step('Tổng kết: đạo hàm ẩn cho $y\'$ theo cả $x$ và $y$; điểm cực trị theo $y$ ứng với $y\' = 0$ (tử bằng $0$), tiếp tuyến đứng ứng với mẫu bằng $0$.',
      [S.indicate([H1, H2, V1, V2], { color: K.yellow })], { wait: 1.5 });
  }
});
