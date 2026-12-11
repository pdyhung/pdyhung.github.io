/* Hoạt hình ch06 bài 3: tiếp tuyến của cardioid r = 2 + 2cosθ. */
(function () {
  var PI = Math.PI, cs = Math.cos, sn = Math.sin;
  function pol(f, t0, t1, n) { var p = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; p.push([f(t) * cs(t), f(t) * sn(t)]); } return p; }
  function grid(S, K, R) { var i, a, o = []; for (i = 1; i <= R; i++) o.push(S.circle([0, 0], i, { color: K.grey, width: 0.8, show: true })); for (i = 0; i < 12; i++) { a = i * PI / 6; o.push(S.segment([0, 0], [R * cs(a), R * sn(a)], { color: K.grey, width: 0.8, show: true })); } o.push(S.segment([-6.2, 0], [6.2, 0], { color: K.muted, width: 1.2, show: true })); o.push(S.segment([0, -3.9], [0, 3.9], { color: K.muted, width: 1.2, show: true })); return o; }

  GeoAnim.register('ch06_dao_ham_cuc', {
    bbox: [-6.4, 4, 6.4, -4],
    build: function (S, K) {
      grid(S, K, 4);
      var f = function (t) { return 2 + 2 * cs(t); }, d = function (t) { return -2 * sn(t); };
      var dx = function (t) { return d(t) * cs(t) - f(t) * sn(t); }, dy = function (t) { return d(t) * sn(t) + f(t) * cs(t); };
      var V = S.value(PI / 2);
      var xy = function () { var t = V.s.v; return [f(t) * cs(t), f(t) * sn(t)]; };
      var dir = function () { var t = V.s.v, a = dx(t), b = dy(t), n = Math.sqrt(a * a + b * b); return n < 1e-9 ? [cs(t), sn(t)] : [a / n, b / n]; };
      var curve = S.path(pol(f, 0, 2 * PI, 160), { color: K.blue, width: 3.5 });
      var P = S.point(xy, { color: K.yellow, r: 6 });
      var tg = S.segment(function () { var p = xy(), u = dir(); return [p[0] - 3.2 * u[0], p[1] - 3.2 * u[1]]; }, function () { var p = xy(), u = dir(); return [p[0] + 3.2 * u[0], p[1] + 3.2 * u[1]]; }, { color: K.orange, width: 3 });
      var e1 = S.tex([-6.2, 3.3], 'x = r\\cos\\theta,\\quad y = r\\sin\\theta', { color: K.white, size: 0.85, anchor: 'left' });
      var e2 = S.tex([-6.2, 2.3], '\\dfrac{dy}{dx} = \\dfrac{r\' \\sin\\theta + r\\cos\\theta}{r\' \\cos\\theta - r\\sin\\theta}', { color: K.yellow, size: 0.85, anchor: 'left' });
      var e3 = S.tex([-6.2, -3.3], function () { var a = dx(V.s.v), b = dy(V.s.v); return '\\theta = ' + S.fmt(V.s.v * 180 / PI, 0) + '^\\circ:\\ \\dfrac{dy}{dx} = ' + (Math.abs(a) < 0.05 ? '\\text{thẳng đứng}' : S.fmt(b / a, 2)); }, { color: K.orange, size: 0.85, anchor: 'left' });
      S.step('Cho cardioid $r = 2 + 2\\cos\\theta$. Ta muốn tìm <b>tiếp tuyến</b> tại một điểm $P$ trên nó.', [S.create(curve)]);
      S.step('Đặt $x = r\\cos\\theta$, $y = r\\sin\\theta$ với $r = f(\\theta)$: đây là đường cong tham số theo $\\theta$.', [S.write(e1)]);
      S.step('Quy tắc đạo hàm hàm tham số cho $\\dfrac{dy}{dx} = \\dfrac{dy/d\\theta}{dx/d\\theta}$. Thay $r\' = \\dfrac{dr}{d\\theta}$ vào.', [S.write(e2), S.indicate(e2, { delay: 1.2 })]);
      S.step('Tại $\\theta = 90^\\circ$: $r = 2$, $r\' = -2$, nên $dy/d\\theta = -2$, $dx/d\\theta = -2$ và hệ số góc bằng $1$.', [S.fadeIn(P), S.fadeIn(tg, { delay: 0.3 }), S.fadeIn(e3, { delay: 0.5 })]);
      S.step('Cho $P$ chạy theo $\\theta$ tới $60^\\circ$: tiếp tuyến <b>nằm ngang</b> ($dy/d\\theta = 0$), $P$ là điểm cao nhất.', [S.set(V, { v: PI / 3 }, { dur: 2.2 })]);
      S.step('Tới $120^\\circ$ và $0^\\circ$: $dx/d\\theta = 0$ nên tiếp tuyến <b>thẳng đứng</b>.', [S.set(V, { v: 2 * PI / 3 }, { dur: 2 }), S.set(V, { v: 0.0001 }, { delay: 2.6, dur: 2.4 })]);
      S.step('Tại cực ($\\theta = 180^\\circ$, $r = 0$) tiếp tuyến chính là đường $\\theta = 180^\\circ$.', [S.set(V, { v: PI }, { dur: 2.4 })], { wait: 1.5 });
    }
  });
})();
