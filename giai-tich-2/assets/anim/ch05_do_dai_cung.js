/* Hoạt hình ch05 bài 3: độ dài một nhịp cycloid x = t − sin t, y = 1 − cos t (0 ≤ t ≤ 2π) bằng đường gấp khúc; L = 8. */
GeoAnim.register('ch05_do_dai_cung', {
  bbox: [-1, 4.4, 13, -2.4], axes: true,
  build: function (S, K) {
    var PI = Math.PI;
    var X = function (t) { return t - Math.sin(t); }, Y = function (t) { return 1 - Math.cos(t); };
    var Ln = function (n) { var h = 2 * PI / n, s = 0; for (var i = 0; i < n; i++) s += Math.hypot(X((i + 1) * h) - X(i * h), Y((i + 1) * h) - Y(i * h)); return s; };
    var N = S.value(1);
    var pts = []; for (var i = 0; i <= 160; i++) { var u = 2 * PI * i / 160; pts.push([X(u), Y(u)]); }
    var cur = S.polyline(pts, { color: K.blue, width: 4 });
    var A = S.point([0, 0], { color: K.green, label: 'A', labelDir: [-0.3, 0.35] });
    var B = S.point([2 * PI, 0], { color: K.green, label: 'B', labelDir: [0.3, 0.35] });
    var poly = S.polyline(function () { var n = Math.max(1, Math.round(N.s.v)), p = []; for (var i = 0; i <= n; i++) { var t = 2 * PI * i / n; p.push([X(t), Y(t)]); } return p; }, { color: K.orange, width: 2.5 });
    var e1 = S.tex([7.0, 3.6], function () { var n = Math.max(1, Math.round(N.s.v)); return 'L_{' + n + '} = ' + S.fmt(Ln(n), 4); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var t0 = 1.9, t1 = 2.7;
    var tri = S.polygon([[X(t0), Y(t0)], [X(t1), Y(t0)], [X(t1), Y(t1)]], { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.15 });
    var hyp = S.segment([X(t0), Y(t0)], [X(t1), Y(t1)], { color: K.orange, width: 3.5 });
    var ldx = S.tex([(X(t0) + X(t1)) / 2, Y(t0) - 0.3], '\\Delta x', { color: K.yellow, size: 0.7 });
    var ldy = S.tex([X(t1) + 0.4, (Y(t0) + Y(t1)) / 2], '\\Delta y', { color: K.yellow, size: 0.7 });
    var e2 = S.tex([6.6, 2.5], '\\Delta s \\approx \\sqrt{x\'(t)^2 + y\'(t)^2}\\,\\Delta t', { color: K.yellow, size: 0.8, anchor: 'left' });
    var e3 = S.tex([6.6, 1.3], 'x\'^2 + y\'^2 = (1 - \\cos t)^2 + \\sin^2 t = 4\\sin^2\\tfrac{t}{2}', { color: K.teal, size: 0.7, anchor: 'left' });
    var e4 = S.tex([6.6, 0.0], 'L = \\int_0^{2\\pi} 2\\sin\\tfrac{t}{2}\\,dt = \\big[-4\\cos\\tfrac{t}{2}\\big]_0^{2\\pi} = 8', { color: K.yellow, size: 0.75, anchor: 'left' });
    var e5 = S.tex([6.6, -1.5], 'L = \\int_a^b \\sqrt{\\big(\\tfrac{dx}{dt}\\big)^2 + \\big(\\tfrac{dy}{dt}\\big)^2}\\,dt', { color: K.yellow, size: 0.8, anchor: 'left' });
    S.step('Một nhịp cycloid: vết của một điểm trên vành bánh xe lăn thẳng, ứng với $0 \\le t \\le 2\\pi$. Ta muốn đo độ dài cung $AB$.',
      [S.create(cur, { dur: 1.6 }), S.create([A, B], { delay: 1 })]);
    S.step('Cách thô nhất: dây cung $AB$ ($n = 1$), dài $2\\pi \\approx 6{,}28$. Luôn ngắn hơn cung.',
      [S.create(poly), S.write(e1, { delay: 0.5 })]);
    S.step('Chia khoảng $t$ thành $n$ phần bằng nhau, nối các điểm thành đường gấp khúc: $n = 2, 4, 8, 16$. Độ dài tăng dần và tiến tới một giá trị.',
      [S.set(N, { v: 2 }, { dur: 0.01 }), S.set(N, { v: 4 }, { delay: 0.9, dur: 0.01 }), S.set(N, { v: 8 }, { delay: 1.8, dur: 0.01 }), S.set(N, { v: 16 }, { delay: 2.7, dur: 0.01 })], { wait: 1.5 });
    S.step('Mỗi đoạn nhỏ là cạnh huyền của tam giác vuông có hai cạnh $\\Delta x \\approx x\'\\,\\Delta t$ và $\\Delta y \\approx y\'\\,\\Delta t$.',
      [S.fadeOut(poly), S.create(tri), S.create(hyp, { delay: 0.4 }), S.fadeIn([ldx, ldy], { delay: 0.8 }), S.write(e2, { delay: 1 })]);
    S.step('Cộng các đoạn rồi cho $\\Delta t \\to 0$: ta được một tích phân. Với cycloid, $x\'^2 + y\'^2 = 4\\sin^2\\tfrac{t}{2}$.',
      [S.fadeOut([tri, hyp, ldx, ldy]), S.write(e3, { delay: 0.3 })]);
    S.step('Nên $L = \\int_0^{2\\pi} 2\\sin\\tfrac{t}{2}\\,dt = 8$ — đúng bằng $4$ lần đường kính bánh xe ($=2$).',
      [S.write(e4), S.indicate(e4, { delay: 1.5, dur: 1.2 })], { wait: 1 });
    S.step('<b>Công thức tổng quát</b> cho độ dài cung của đường tham số $x = x(t)$, $y = y(t)$, $a \\le t \\le b$:',
      [S.write(e5), S.indicate(e5, { delay: 1.2, dur: 1.2 })], { wait: 1.5 });
  }
});
