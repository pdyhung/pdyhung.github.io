/* Hoạt hình ch05 bài 1: đường tham số x = 3cos t, y = 2sin t — điểm P chạy theo t, vẽ dần elip, rồi khử tham số. */
GeoAnim.register('ch05_gioi_thieu', {
  bbox: [-6.5, 5, 9.5, -5], axes: true,
  build: function (S, K) {
    var PI = Math.PI;
    var X = function (t) { return 3 * Math.cos(t); }, Y = function (t) { return 2 * Math.sin(t); };
    var T = S.value(0);
    var pts = []; for (var i = 0; i <= 120; i++) { var u = 2 * PI * i / 120; pts.push([X(u), Y(u)]); }
    var ghost = S.polyline(pts, { color: K.grey, width: 1.5, dash: 6 });
    var trace = S.polyline(function () { var v = T.s.v, n = Math.max(2, Math.round(v / (2 * PI) * 120) + 1), a = []; for (var i = 0; i <= n; i++) { var t = v * i / n; a.push([X(t), Y(t)]); } return a; }, { color: K.blue, width: 4 });
    var P = S.point(function () { return [X(T.s.v), Y(T.s.v)]; }, { color: K.yellow, label: 'P', labelDir: [0.35, 0.35] });
    var tt = S.tex([3.9, 4.0], function () { return 't = ' + S.fmt(T.s.v, 2); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var cd = S.tex([3.9, 3.0], function () { return '(x;\\,y) = (' + S.fmt(X(T.s.v), 2) + ';\\,' + S.fmt(Y(T.s.v), 2) + ')'; }, { color: K.yellow, size: 0.8, anchor: 'left' });
    var eq = S.tex([3.9, 1.3], '\\begin{cases} x = 3\\cos t \\\\ y = 2\\sin t \\end{cases}', { color: K.blue, size: 0.9, anchor: 'left' });
    var el = S.tex([3.9, -0.9], '\\tfrac{x^2}{9} + \\tfrac{y^2}{4} = \\cos^2 t + \\sin^2 t = 1', { color: K.green, size: 0.8, anchor: 'left' });
    var dir = S.tex([3.9, -2.4], '\\text{chiều: } t \\text{ tăng} \\Rightarrow \\text{ngược kim đồng hồ}', { color: K.teal, size: 0.7, anchor: 'left' });
    S.step('Một con ong bay trong mặt phẳng: vị trí của nó phụ thuộc thời gian $t$. Biến phụ $t$ gọi là <b>tham số</b>.',
      [S.create([P, tt, cd])]);
    S.step('Hai hàm $x(t) = 3\\cos t$ và $y(t) = 2\\sin t$ cho toạ độ của $P$ tại mỗi thời điểm $t$.',
      [S.write(eq)]);
    S.step('Cho $t$ tăng từ $0$ đến $\\tfrac{\\pi}{2}$: $P$ vạch ra một cung, đi từ $(3; 0)$ lên $(0; 2)$.',
      [S.fadeIn(trace, { dur: 0.01 }), S.set(T, { v: PI / 2 }, { dur: 3 })], { wait: 0.5 });
    S.step('Tiếp tục đến $t = 2\\pi$: $P$ đi hết một vòng và quay về điểm xuất phát.',
      [S.set(T, { v: 2 * PI }, { dur: 4 }), S.fadeIn(dir, { delay: 3 })], { wait: 0.5 });
    S.step('Khử tham số: từ $\\cos t = \\tfrac{x}{3}$, $\\sin t = \\tfrac{y}{2}$ và $\\cos^2 t + \\sin^2 t = 1$ ta được phương trình elip.',
      [S.fadeIn(ghost), S.write(el, { delay: 0.5 })]);
    S.step('<b>Tóm lại:</b> đường tham số là tập các điểm $(x(t); y(t))$. Khử $t$ cho phương trình dạng $F(x; y) = 0$, nhưng tham số còn cho biết thêm <b>chiều</b> đi.',
      [S.indicate(eq, { dur: 1.2 }), S.indicate(el, { delay: 1.2, dur: 1.2 })], { wait: 1 });
  }
});
