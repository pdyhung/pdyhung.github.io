/* Hoạt hình ch06 bài 5: miền trong r = 3sinθ, ngoài r = 1 + sinθ. */
(function () {
  var PI = Math.PI, cs = Math.cos, sn = Math.sin;
  function pol(f, t0, t1, n) { var p = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; p.push([f(t) * cs(t), f(t) * sn(t)]); } return p; }
  function grid(S, K, R) { var i, a, o = []; for (i = 1; i <= R; i++) o.push(S.circle([0, 0], i, { color: K.grey, width: 0.8, show: true })); for (i = 0; i < 12; i++) { a = i * PI / 6; o.push(S.segment([0, 0], [R * cs(a), R * sn(a)], { color: K.grey, width: 0.8, show: true })); } o.push(S.segment([-6.2, 0], [6.2, 0], { color: K.muted, width: 1.2, show: true })); o.push(S.segment([0, -3.9], [0, 3.9], { color: K.muted, width: 1.2, show: true })); return o; }

  GeoAnim.register('ch06_giua_hai_cuc', {
    bbox: [-6.4, 4.2, 6.4, -3.8],
    build: function (S, K) {
      grid(S, K, 4);
      var f = function (t) { return 3 * sn(t); }, g = function (t) { return 1 + sn(t); };
      var a = PI / 6, b = 5 * PI / 6, n = 400, A = 0, i;
      for (i = 0; i < n; i++) { var m = a + (i + 0.5) * (b - a) / n; A += 0.5 * (f(m) * f(m) - g(m) * g(m)) * (b - a) / n; }
      var c1 = S.path(pol(f, 0, PI, 120), { color: K.blue, width: 3.5 });
      var c2 = S.path(pol(g, 0, 2 * PI, 160), { color: K.orange, width: 3.5 });
      var l1 = S.tex([2.3, 3.2], 'r = 3\\sin\\theta', { color: K.blue, size: 0.85, anchor: 'left' });
      var l2 = S.tex([2.3, 2.3], 'r = 1 + \\sin\\theta', { color: K.orange, size: 0.85, anchor: 'left' });
      var I1 = S.point([f(a) * cs(a), f(a) * sn(a)], { color: K.yellow, label: 'A', labelDir: [0.4, 0.2] });
      var I2 = S.point([f(b) * cs(b), f(b) * sn(b)], { color: K.yellow, label: 'B', labelDir: [-0.45, 0.2] });
      var eq = S.tex([-6.2, 3.2], '3\\sin\\theta = 1 + \\sin\\theta \\Rightarrow \\sin\\theta = \\tfrac12', { color: K.yellow, size: 0.8, anchor: 'left' });
      var eq2 = S.tex([-6.2, 2.3], '\\theta = \\tfrac{\\pi}{6},\\ \\tfrac{5\\pi}{6}', { color: K.yellow, size: 0.8, anchor: 'left' });
      var reg = [], tt;
      var k = 24, h = (b - a) / k;
      for (i = 0; i < k; i++) { var t0 = a + i * h, t1 = t0 + h, p = pol(f, t0, t1, 4).concat(pol(g, t1, t0, 4)); reg.push(S.polygon(p, { color: K.green, width: 0.8, fill: K.green, fillOpacity: 0.45 })); }
      var td = 1.1, dt = 0.18;
      var sl = S.polygon(pol(f, td, td + dt, 5).concat(pol(g, td + dt, td, 5)), { color: K.red, width: 1.5, fill: K.red, fillOpacity: 0.7 });
      var e1 = S.tex([-6.2, -2.2], '\\Delta A \\approx \\tfrac12\\big(R^2 - r^2\\big)\\Delta\\theta', { color: K.red, size: 0.85, anchor: 'left' });
      var e2 = S.tex([-6.2, -3.3], 'A = \\tfrac12\\int_{\\pi/6}^{5\\pi/6}\\big[(3\\sin\\theta)^2 - (1+\\sin\\theta)^2\\big]d\\theta = ' + S.fmt(A, 4), { color: K.yellow, size: 0.8, anchor: 'left' });
      S.step('Hai đường cong cực: đường tròn $r = 3\\sin\\theta$ (xanh) và $r = 1 + \\sin\\theta$ (cam). Ta tìm diện tích phần <b>trong</b> đường xanh, <b>ngoài</b> đường cam.', [S.create(c1), S.create(c2, { delay: 0.5 }), S.fadeIn([l1, l2], { delay: 1.2 })]);
      S.step('Giao điểm: giải $r_1 = r_2$, được $\\sin\\theta = \\tfrac12$, tức $\\theta = \\tfrac\\pi6$ và $\\tfrac{5\\pi}6$. Đó là hai cận góc.', [S.write(eq), S.write(eq2, { delay: 0.8 }), S.create(I1, { delay: 1.2 }), S.create(I2, { delay: 1.5 })]);
      S.step('Cắt miền bằng các tia từ cực. Trên mỗi tia, miền nằm giữa bán kính trong $r$ (cam) và bán kính ngoài $R$ (xanh).', [S.fadeOut([eq, eq2]), S.fadeIn(sl, { delay: 0.3 }), S.write(e1, { delay: 0.6 })]);
      S.step('Mỗi mảnh là hiệu hai hình quạt, nên $\\Delta A \\approx \\tfrac12(R^2 - r^2)\\Delta\\theta$. Lát kín miền từ $\\tfrac\\pi6$ đến $\\tfrac{5\\pi}6$.', [S.fadeOut(sl), S.lag(reg.map(function (s) { return S.fadeIn(s, { dur: 0.25 }); }), 0.1, 0.3)]);
      S.step('Cộng vô hạn mảnh: $A = \\tfrac12\\int (R^2 - r^2)\\,d\\theta$. Ở đây kết quả bằng $\\pi \\approx ' + S.fmt(A, 4) + '$.', [S.fadeOut(e1), S.write(e2, { delay: 0.3 }), S.indicate(e2, { delay: 1.8 })], { wait: 1.5 });
    }
  });
})();
