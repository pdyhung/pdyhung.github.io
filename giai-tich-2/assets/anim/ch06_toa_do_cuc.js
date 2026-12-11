/* Hoạt hình ch06 bài 1: tọa độ cực (r; θ) và công thức chuyển sang (x; y). */
(function () {
  var PI = Math.PI, cs = Math.cos, sn = Math.sin;
  function pol(f, t0, t1, n) { var p = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; p.push([f(t) * cs(t), f(t) * sn(t)]); } return p; }
  function grid(S, K, R) { var i, a, o = []; for (i = 1; i <= R; i++) o.push(S.circle([0, 0], i, { color: K.grey, width: 0.8, show: true })); for (i = 0; i < 12; i++) { a = i * PI / 6; o.push(S.segment([0, 0], [R * cs(a), R * sn(a)], { color: K.grey, width: 0.8, show: true })); } o.push(S.segment([-6.2, 0], [6.2, 0], { color: K.muted, width: 1.2, show: true })); o.push(S.segment([0, -3.9], [0, 3.9], { color: K.muted, width: 1.2, show: true })); return o; }

  GeoAnim.register('ch06_toa_do_cuc', {
    bbox: [-6.4, 4, 6.4, -4],
    build: function (S, K) {
      grid(S, K, 4);
      var R = S.value(4), T = S.value(0), r0 = 4, th0 = PI / 3;
      var O = S.point([0, 0], { color: K.white, label: 'O', labelDir: [-0.4, -0.35], show: true });
      var P = S.point(function () { return [R.s.v * cs(T.s.v), R.s.v * sn(T.s.v)]; }, { color: K.yellow, r: 6, label: 'P', labelDir: [0.35, 0.3] });
      var ray = S.segment([0, 0], function () { return [R.s.v * cs(T.s.v), R.s.v * sn(T.s.v)]; }, { color: K.red, width: 3 });
      var arc = S.arc([0, 0], 1.1, 0, function () { return T.s.v * 180 / PI; }, { color: K.orange, width: 3 });
      var lr = S.tex([0.9, 2.3], 'r = ' + r0, { color: K.red, size: 0.9 });
      var lt = S.tex([1.9, 0.45], '\\theta = 60^\\circ', { color: K.orange, size: 0.9 });
      var px = r0 * cs(th0), py = r0 * sn(th0);
      var vx = S.segment([px, 0], [px, py], { color: K.green, width: 2.5, dash: 6 });
      var vy = S.segment([0, py], [px, py], { color: K.purple, width: 2.5, dash: 6 });
      var ex = S.tex([4.5, 3.2], 'x = r\\cos\\theta = ' + r0 + '\\cdot\\cos 60^\\circ = ' + S.fmt(px, 2), { color: K.green, size: 0.85, anchor: 'left' });
      var ey = S.tex([4.5, 2.3], 'y = r\\sin\\theta = ' + r0 + '\\cdot\\sin 60^\\circ = ' + S.fmt(py, 2), { color: K.purple, size: 0.85, anchor: 'left' });
      var al = S.tex([-6.2, -3.4], '(4;\\ 60^\\circ) = (-4;\\ 240^\\circ)', { color: K.yellow, size: 0.9, anchor: 'left' });
      var fm = S.tex([-6.2, 3.3], 'x^2 + y^2 = r^2,\\quad \\tan\\theta = \\tfrac{y}{x}', { color: K.yellow, size: 0.85, anchor: 'left' });
      S.step('Tọa độ cực không dùng hai khoảng cách đến hai trục, mà dùng <b>khoảng cách</b> và <b>góc</b>. Gốc $O$ là <b>cực</b>, tia $Ox$ là <b>trục cực</b>.', [S.create(O)]);
      S.step('Điểm $P$ nằm trên đường tròn tâm $O$ bán kính $r = 4$.', [S.fadeIn(P), S.fadeIn(ray, { delay: 0.2 }), S.write(lr, { delay: 0.5 })]);
      S.step('Quay tia từ trục cực ngược chiều kim đồng hồ một góc $\\theta = 60^\\circ$ để tới đúng vị trí. Ta viết $P(4;\\ 60^\\circ)$.', [S.set(R, { v: r0 }, { dur: 0.1 }), S.set(T, { v: th0 }, { dur: 1.6 }), S.fadeIn(arc, { delay: 0.2 }), S.write(lt, { delay: 1.4 })]);
      S.step('Chiếu $P$ xuống hai trục: $x$ là cạnh kề, $y$ là cạnh đối của tam giác vuông có cạnh huyền $r$.', [S.create(vx), S.create(vy, { delay: 0.4 })]);
      S.step('Từ đó $x = r\\cos\\theta$ và $y = r\\sin\\theta$. Với $r = 4$, $\\theta = 60^\\circ$: $P(' + S.fmt(px, 2) + ';\\ ' + S.fmt(py, 2) + ')$.', [S.write(ex), S.write(ey, { delay: 0.8 })]);
      S.step('Một điểm có <b>nhiều</b> tọa độ cực. Quay thêm $180^\\circ$ rồi cho $r$ âm: điểm quay lại đúng chỗ cũ.', [S.fadeOut([lr, lt, ex, ey]), S.set(T, { v: th0 + PI }, { dur: 1.4 }), S.set(R, { v: -r0 }, { delay: 1.6, dur: 1.4 }), S.write(al, { delay: 3 })]);
      S.step('Ngược lại, từ $(x;\\ y)$: $r^2 = x^2 + y^2$ và $\\tan\\theta = \\dfrac{y}{x}$ (chọn góc đúng góc phần tư).', [S.write(fm), S.indicate(fm, { delay: 1.2 })], { wait: 1.5 });
    }
  });
})();
