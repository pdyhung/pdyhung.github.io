/* Hoạt hình ch06 bài 2: vẽ cardioid r = 2 + 2cosθ rồi hoa hồng ba cánh r = 4cos3θ theo θ. */
(function () {
  var PI = Math.PI, cs = Math.cos, sn = Math.sin;
  function pol(f, t0, t1, n) { var p = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; p.push([f(t) * cs(t), f(t) * sn(t)]); } return p; }
  function grid(S, K, R) { var i, a, o = []; for (i = 1; i <= R; i++) o.push(S.circle([0, 0], i, { color: K.grey, width: 0.8, show: true })); for (i = 0; i < 12; i++) { a = i * PI / 6; o.push(S.segment([0, 0], [R * cs(a), R * sn(a)], { color: K.grey, width: 0.8, show: true })); } o.push(S.segment([-6.2, 0], [6.2, 0], { color: K.muted, width: 1.2, show: true })); o.push(S.segment([0, -3.9], [0, 3.9], { color: K.muted, width: 1.2, show: true })); return o; }

  GeoAnim.register('ch06_do_thi_cuc', {
    bbox: [-6.4, 4, 6.4, -4],
    build: function (S, K) {
      grid(S, K, 4);
      var f = function (t) { return 2 + 2 * cs(t); }, g = function (t) { return 4 * cs(3 * t); };
      var V = S.value(0), W = S.value(0);
      var O = S.point([0, 0], { color: K.white, label: 'O', labelDir: [-0.4, -0.35], show: true });
      var c1 = S.path(function () { return pol(f, 0, Math.max(V.s.v, 1e-4), Math.max(2, Math.round(V.s.v * 40))); }, { color: K.blue, width: 3.5 });
      var P1 = S.point(function () { return [f(V.s.v) * cs(V.s.v), f(V.s.v) * sn(V.s.v)]; }, { color: K.yellow, r: 6 });
      var r1 = S.segment([0, 0], function () { return [f(V.s.v) * cs(V.s.v), f(V.s.v) * sn(V.s.v)]; }, { color: K.red, width: 2.5 });
      var t1 = S.tex([-6.2, 3.3], function () { return '\\theta = ' + S.fmt(V.s.v * 180 / PI, 0) + '^\\circ,\\quad r = ' + S.fmt(f(V.s.v), 2); }, { color: K.yellow, size: 0.85, anchor: 'left' });
      var e1 = S.tex([-6.2, -3.4], 'r = 2 + 2\\cos\\theta', { color: K.blue, size: 0.9, anchor: 'left' });
      var c2 = S.path(function () { return pol(g, 0, Math.max(W.s.v, 1e-4), Math.max(2, Math.round(W.s.v * 60))); }, { color: K.green, width: 3.5 });
      var P2 = S.point(function () { return [g(W.s.v) * cs(W.s.v), g(W.s.v) * sn(W.s.v)]; }, { color: K.yellow, r: 6 });
      var r2 = S.segment([0, 0], function () { return [g(W.s.v) * cs(W.s.v), g(W.s.v) * sn(W.s.v)]; }, { color: K.red, width: 2.5 });
      var t2 = S.tex([-6.2, 3.3], function () { return '\\theta = ' + S.fmt(W.s.v * 180 / PI, 0) + '^\\circ,\\quad r = ' + S.fmt(g(W.s.v), 2); }, { color: K.yellow, size: 0.85, anchor: 'left' });
      var e2 = S.tex([-6.2, -3.4], 'r = 4\\cos 3\\theta', { color: K.green, size: 0.9, anchor: 'left' });
      var e3 = S.tex([-6.2, 2.5], '3\\text{ cánh: } \\theta\\in[0;\\pi]', { color: K.green, size: 0.8, anchor: 'left' });
      S.step('Để vẽ $r = f(\\theta)$: với mỗi góc $\\theta$, ta đi dọc tia góc $\\theta$ một đoạn dài $r = f(\\theta)$. Thử với $r = 2 + 2\\cos\\theta$.', [S.write(e1), S.fadeIn(t1, { delay: 0.5 })]);
      S.step('Khi $\\theta$ tăng từ $0^\\circ$ đến $180^\\circ$, $\\cos\\theta$ giảm từ $1$ xuống $-1$ nên $r$ giảm từ $4$ về $0$: nửa trên của đường cong.', [S.show([c1, P1, r1]), S.set(V, { v: PI }, { dur: 4, ease: 'linear' })]);
      S.step('Từ $180^\\circ$ đến $360^\\circ$ thì $r$ tăng lại, đường cong đối xứng qua trục $Ox$. Đây là <b>cardioid</b> (hình tim) có điểm nhọn tại cực.', [S.set(V, { v: 2 * PI }, { dur: 4, ease: 'linear' })]);
      S.step('Đổi sang hoa hồng $r = 4\\cos 3\\theta$. Số $3$ trong $\\cos 3\\theta$ làm $r$ dao động nhanh gấp ba.', [S.fadeOut([c1, P1, r1, t1, e1]), S.write(e2, { delay: 0.5 }), S.fadeIn(t2, { delay: 0.5 })]);
      S.step('Khi $\\theta$ chạy từ $0$ đến $\\pi$, đường cong vẽ trọn <b>ba cánh</b>; $r$ âm thì điểm nằm phía đối diện tia góc.', [S.show([c2, P2, r2]), S.set(W, { v: PI }, { dur: 6, ease: 'linear' }), S.fadeIn(e3, { delay: 5 })]);
      S.step('Quy tắc: $r = a\\cos k\\theta$ có $k$ cánh nếu $k$ lẻ và $2k$ cánh nếu $k$ chẵn.', [S.indicate(e3, { dur: 1.2 })], { wait: 1.5 });
    }
  });
})();
