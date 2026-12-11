/* Hoạt hình ch05 bài 5: ném xiên v0 = 20 m/s, góc 45°, g = 10 m/s²: r(t), v = r', a = r''. */
GeoAnim.register('ch05_chuyen_dong', {
  bbox: [-4, 20, 56, -10], axes: true,
  build: function (S, K) {
    var g = 10, vx = 10 * Math.SQRT2, vy = 10 * Math.SQRT2, TF = 2 * vy / g, TA = vy / g, sc = 0.4;
    var X = function (t) { return vx * t; }, Y = function (t) { return vy * t - g * t * t / 2; };
    var T = S.value(0);
    var pts = []; for (var i = 0; i <= 120; i++) { var u = TF * i / 120; pts.push([X(u), Y(u)]); }
    var ghost = S.polyline(pts, { color: K.grey, width: 1.5, dash: 6 });
    var trace = S.polyline(function () { var v = T.s.v, n = Math.max(2, Math.round(v / TF * 120) + 1), a = []; for (var i = 0; i <= n; i++) { var t = v * i / n; a.push([X(t), Y(t)]); } return a; }, { color: K.blue, width: 4 });
    var P = S.point(function () { return [X(T.s.v), Y(T.s.v)]; }, { color: K.yellow, label: 'P', labelDir: [-1.5, 1.2] });
    var vel = S.arrow(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { var t = T.s.v; return [X(t) + vx * sc, Y(t) + (vy - g * t) * sc]; }, { color: K.green, width: 3.5 });
    var acc = S.arrow(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { return [X(T.s.v), Y(T.s.v) - g * sc]; }, { color: K.red, width: 3.5 });
    var e0 = S.tex([20, 17.5], '\\mathbf{r}(t) = \\langle 10\\sqrt2\\,t,\\ 10\\sqrt2\\,t - 5t^2\\rangle', { color: K.blue, size: 1.2, anchor: 'left' });
    var e1 = S.tex([20, 13.5], function () { var t = T.s.v; return 't = ' + S.fmt(t, 2) + '\\text{ s}'; }, { color: K.orange, size: 1.5, anchor: 'left' });
    var e2 = S.tex([20, 10.5], function () { var t = T.s.v; return '\\mathbf{v} = \\langle ' + S.fmt(vx, 2) + ',\\ ' + S.fmt(vy - g * t, 2) + '\\rangle'; }, { color: K.green, size: 1.4, anchor: 'left' });
    var e3 = S.tex([20, 7.3], function () { var t = T.s.v; return '|\\mathbf{v}| = ' + S.fmt(Math.hypot(vx, vy - g * t), 2) + '\\text{ m/s}'; }, { color: K.green, size: 1.4, anchor: 'left' });
    var e4 = S.tex([20, 4.2], '\\mathbf{a} = \\langle 0,\\ -10\\rangle \\text{ (không đổi)}', { color: K.red, size: 1.4, anchor: 'left' });
    var e5 = S.tex([20, -1], '\\text{độ cao cực đại } = ' + S.fmt(vy * vy / (2 * g), 2) + '\\text{ m}', { color: K.yellow, size: 1.3, anchor: 'left' });
    var e6 = S.tex([20, -4], '\\text{tầm xa } = ' + S.fmt(X(TF), 2) + '\\text{ m}', { color: K.yellow, size: 1.3, anchor: 'left' });
    var e7 = S.tex([20, -7.2], '\\mathbf{v} = \\mathbf{r}\',\\quad \\mathbf{a} = \\mathbf{v}\' = \\mathbf{r}\'\'', { color: K.yellow, size: 1.5, anchor: 'left' });
    S.step('Ném một vật từ gốc toạ độ với vận tốc đầu $20$ m/s theo góc $45^\\circ$, lấy $g = 10$ m/s$^2$. Vị trí là một hàm vectơ của thời gian.',
      [S.fadeIn(ghost), S.create(P), S.write(e0, { delay: 0.5 })]);
    S.step('Cho vật bay: quỹ đạo là parabol. Mũi tên xanh lá là <b>vận tốc</b> $\\mathbf{v} = \\mathbf{r}\'$, luôn tiếp xúc quỹ đạo.',
      [S.fadeIn(trace, { dur: 0.01 }), S.create(vel), S.fadeIn([e1, e2], { delay: 0.3 }), S.set(T, { v: 1 }, { dur: 2.5 })], { wait: 0.5 });
    S.step('Mũi tên đỏ là <b>gia tốc</b> $\\mathbf{a} = \\mathbf{v}\'$: luôn hướng xuống, độ lớn $g$, không đổi suốt chuyến bay.',
      [S.create(acc), S.write(e4, { delay: 0.4 })]);
    S.step('Tới đỉnh ($t = \\sqrt2 \\approx 1{,}41$ s): thành phần đứng của $\\mathbf{v}$ bằng $0$, vận tốc nằm ngang, nhưng gia tốc vẫn hướng xuống. Tốc độ nhỏ nhất ở đây.',
      [S.set(T, { v: TA }, { dur: 1.6 }), S.fadeIn(e3, { delay: 0.5 }), S.write(e5, { delay: 1 })], { wait: 1 });
    S.step('Vật chạm đất lúc $t = 2\\sqrt2 \\approx 2{,}83$ s, cách điểm ném $40$ m; tốc độ lúc chạm bằng tốc độ lúc ném ($20$ m/s).',
      [S.set(T, { v: TF }, { dur: 2 }), S.write(e6, { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tóm tắt:</b> vận tốc là đạo hàm của vị trí, gia tốc là đạo hàm của vận tốc; tốc độ là độ dài $|\\mathbf{v}|$.',
      [S.write(e7), S.indicate(e7, { delay: 1.2, dur: 1.2 })], { wait: 1 });
  }
});
