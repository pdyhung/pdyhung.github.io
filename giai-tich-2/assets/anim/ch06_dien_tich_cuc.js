/* Hoạt hình ch06 bài 4: diện tích cardioid r = 2 + 2cosθ bằng các hình quạt. */
(function () {
  var PI = Math.PI, cs = Math.cos, sn = Math.sin;
  function pol(f, t0, t1, n) { var p = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; p.push([f(t) * cs(t), f(t) * sn(t)]); } return p; }
  function grid(S, K, R) { var i, a, o = []; for (i = 1; i <= R; i++) o.push(S.circle([0, 0], i, { color: K.grey, width: 0.8, show: true })); for (i = 0; i < 12; i++) { a = i * PI / 6; o.push(S.segment([0, 0], [R * cs(a), R * sn(a)], { color: K.grey, width: 0.8, show: true })); } o.push(S.segment([-6.2, 0], [6.2, 0], { color: K.muted, width: 1.2, show: true })); o.push(S.segment([0, -3.9], [0, 3.9], { color: K.muted, width: 1.2, show: true })); return o; }

  GeoAnim.register('ch06_dien_tich_cuc', {
    bbox: [-6.4, 4, 6.4, -4],
    build: function (S, K) {
      grid(S, K, 4);
      var f = function (t) { return 2 + 2 * cs(t); };
      var curve = S.path(pol(f, 0, 2 * PI, 160), { color: K.blue, width: 3.5 });
      var sector = function (t0, t1, r, n) { var p = [[0, 0]], i; for (i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n; p.push([r * cs(t), r * sn(t)]); } return p; };
      var N = 12, h = 2 * PI / N, tot = 0, secs = [], i;
      for (i = 0; i < N; i++) { var m = (i + 0.5) * h, r = f(m); tot += 0.5 * r * r * h; secs.push(S.polygon(sector(i * h, (i + 1) * h, r, 8), { color: K.yellow, width: 1.2, fill: K.green, fillOpacity: 0.4 })); }
      var dth = 0.25, tm = 0.9;
      var one = S.polygon(sector(tm, tm + dth, f(tm + dth / 2), 6), { color: K.red, width: 1.5, fill: K.red, fillOpacity: 0.55 });
      var lab = S.tex([-6.2, 3.3], '\\text{quạt: } \\tfrac12 r^2\\,\\Delta\\theta', { color: K.red, size: 0.85, anchor: 'left' });
      var circ = S.tex([-6.2, 2.3], '\\text{(cả vòng } r\\text{ không đổi: } \\tfrac12 r^2\\theta\\text{)}', { color: K.muted, size: 0.7, anchor: 'left' });
      var sum = S.tex([-6.2, -2.4], '\\sum \\tfrac12 r_i^2\\Delta\\theta \\approx ' + S.fmt(tot, 2), { color: K.green, size: 0.9, anchor: 'left' });
      var fin = S.tex([-6.2, -3.4], 'A = \\tfrac12\\int_0^{2\\pi}(2 + 2\\cos\\theta)^2 d\\theta = 6\\pi \\approx ' + S.fmt(6 * PI, 2), { color: K.yellow, size: 0.85, anchor: 'left' });
      var full = S.polygon(pol(f, 0, 2 * PI, 160), { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.3 });
      S.step('Muốn tính diện tích miền bên trong cardioid $r = 2 + 2\\cos\\theta$, ta không cắt thành dải dọc mà cắt thành các <b>hình quạt</b> có đỉnh ở cực.', [S.create(curve)]);
      S.step('Một hình quạt rất hẹp góc $\\Delta\\theta$, bán kính $r$, có diện tích $\\tfrac12 r^2\\Delta\\theta$ (như hình quạt tròn).', [S.create(one), S.write(lab, { delay: 0.5 }), S.fadeIn(circ, { delay: 1 })]);
      S.step('Quét các quạt quanh cực: bán kính của mỗi quạt lấy theo đường cong tại góc giữa quạt.', [S.fadeOut([one, lab, circ]), S.lag(secs.map(function (s) { return S.fadeIn(s, { dur: 0.35 }); }), 0.25)]);
      S.step('Cộng 12 quạt được khoảng $' + S.fmt(tot, 2) + '$. Càng nhiều quạt thì càng sát diện tích thật.', [S.write(sum)]);
      S.step('Cho số quạt tiến ra vô hạn, tổng trở thành tích phân: $A = \\tfrac12\\int_\\alpha^\\beta r^2\\,d\\theta$. Cardioid này có diện tích $6\\pi$.', [S.fadeOut(secs), S.fadeIn(full, { delay: 0.4 }), S.write(fin, { delay: 0.8 }), S.indicate(fin, { delay: 2.2 })], { wait: 1.5 });
    }
  });
})();
