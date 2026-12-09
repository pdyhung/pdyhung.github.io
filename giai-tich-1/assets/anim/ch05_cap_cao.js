/* Hoạt hình ch05 bài 5: f, f′, f″ của f(x) = x³/3 − x */
GeoAnim.register('ch05_cap_cao', {
  bbox: [-8, 4, 4, -3.5], axes: true,
  build: function (S, K) {
    var f = function (x) { return x * x * x / 3 - x; }, d1 = function (x) { return x * x - 1; }, d2 = function (x) { return 2 * x; };
    var v = S.value(-2);
    var gf = S.graph(f, -2.4, 2.4, { color: K.blue, width: 3 });
    var g1 = S.graph(d1, -2, 2, { color: K.orange, width: 3 });
    var g2 = S.graph(d2, -1.7, 1.7, { color: K.green, width: 3 });
    var Pf = S.point(function () { return [v.s.v, f(v.s.v)]; }, { color: K.blue, r: 5 });
    var P1 = S.point(function () { return [v.s.v, d1(v.s.v)]; }, { color: K.orange, r: 5 });
    var P2 = S.point(function () { return [v.s.v, d2(v.s.v)]; }, { color: K.green, r: 5 });
    var tg = S.segment(function () { var x = v.s.v, m = d1(x), y = f(x); return [x - 0.6, y - 0.6 * m]; }, function () { var x = v.s.v, m = d1(x), y = f(x); return [x + 0.6, y + 0.6 * m]; }, { color: K.yellow, width: 3 });
    var drop = S.segment(function () { return [v.s.v, 0]; }, function () { return [v.s.v, d1(v.s.v)]; }, { color: K.grey, dash: 5, width: 1.2 });
    var U = S.point([0, 0], { color: K.red, r: 6, label: 'U', labelDir: [0.35, -0.4] });
    var T0 = S.tex([-7.8, 3.3], 'f(x) = \\dfrac{x^3}{3} - x', { color: K.blue, size: 1, anchor: 'left' });
    var T1 = S.tex([-7.8, 2.1], "f'(x) = x^2 - 1", { color: K.orange, size: 1, anchor: 'left' });
    var T2 = S.tex([-7.8, 1.0], "f''(x) = 2x", { color: K.green, size: 1, anchor: 'left' });
    var T3 = S.tex([-7.8, -0.1], "f'''(x) = 2", { color: K.purple, size: 1, anchor: 'left' });
    var T4 = S.tex([-7.8, -1.2], 'f^{(4)}(x) = 0', { color: K.red, size: 1, anchor: 'left' });
    var Td = S.tex([-7.8, -2.4], function () {
      var x = v.s.v;
      return "x = " + S.fmt(x, 2) + ":\\ f' = " + S.fmt(d1(x), 2) + ",\\ f'' = " + S.fmt(d2(x), 2);
    }, { color: K.white, size: 0.85, anchor: 'left' });
    var Tc = S.tex([-7.8, -3.1], function () { var x = v.s.v; return Math.abs(x) < 0.05 ? '\\text{đổi chiều cong}' : x > 0 ? "f'' > 0:\\ \\text{cong lên}" : "f'' < 0:\\ \\text{cong xuống}"; }, { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Cho $f(x) = \\dfrac{x^3}{3} - x$. Đạo hàm $f\'$ cho biết <b>hệ số góc tiếp tuyến</b> tại mỗi $x$.',
      [S.create(gf, { dur: 1.5 }), S.write(T0, { delay: 0.5 }), S.fadeIn([Pf, tg], { delay: 1 })]);
    S.step('Kéo điểm chạy dọc đồ thị và ghi lại hệ số góc: ta được một hàm mới $f\'(x) = x^2 - 1$ (đường cam).',
      [S.write(T1), S.fadeIn([P1, drop], { delay: 0.4 }), S.set(v, { v: 2, dur: 5, ease: 'inOut' }), S.create(g1, { dur: 5, ease: 'inOut' })]);
    S.step('$f\'$ cũng là một hàm số, nên ta lại lấy đạo hàm: $f\'\'= (f\')\'$, gọi là <b>đạo hàm cấp hai</b>: $f\'\'(x) = 2x$ (đường xanh lá).',
      [S.write(T2), S.fadeIn(P2, { delay: 0.4 }), S.set(v, { v: -1.7, dur: 5, ease: 'inOut' }), S.create(g2, { dur: 5, ease: 'inOut' })]);
    S.step('$f\'\'$ đo tốc độ thay đổi của hệ số góc. Với $x > 0$: $f\'\' > 0$, hệ số góc tăng dần, đồ thị cong lên. Với $x < 0$: $f\'\' < 0$, đồ thị cong xuống.',
      [S.fadeIn([Td, Tc]), S.set(v, { v: 1.7, dur: 6, ease: 'inOut' })]);
    S.step('Tại $x = 0$, $f\'\'$ đổi dấu: đồ thị đổi chiều cong. Đó là <b>điểm uốn</b> $U(0;0)$.',
      [S.set(v, { v: 0, dur: 2.5, ease: 'inOut' }), S.create(U, { delay: 2 }), S.indicate(U, { delay: 2.5 })]);
    S.step('Cứ tiếp tục: đạo hàm cấp ba $f\'\'\'(x) = 2$ là hằng số.',
      [S.write(T3)]);
    S.step('Đạo hàm cấp bốn $f^{(4)}(x) = 0$, và mọi đạo hàm cấp cao hơn cũng bằng $0$ (đa thức bậc $n$ có $f^{(n+1)} = 0$).',
      [S.write(T4)]);
    S.step('<b>Ký hiệu:</b> $f^{(n)}$ là đạo hàm cấp $n$, $f^{(n)} = \\left(f^{(n-1)}\\right)\'$. Cấp hai đọc là “$f$ hai phẩy”.',
      [S.indicate([T1, T2, T3], { dur: 1.2 })], { wait: 1.5 });
  }
});
