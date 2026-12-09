/* Hoạt hình ch01 bài 1: x tiến tới 1 từ hai phía, f(x) = (x² − 1)/(x − 1) tiến tới 2 */
GeoAnim.register('ch01_gioi_thieu', {
  bbox: [-1.6, 4.4, 7.6, -1.0], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x + 1; };
    var graph = S.graph(f, -1.3, 2.8, { color: K.blue, width: 3 });
    var hole = S.circle([1, 2], 0.09, { color: K.blue, fill: K.bg || '#0f1117', fillOpacity: 1, width: 2.5 });
    var ftex = S.tex([5.6, 3.8], 'f(x) = \\dfrac{x^2 - 1}{x - 1}', { color: K.blue, size: 1 });
    var f1 = S.tex([5.6, 2.75], 'f(1) = \\dfrac{0}{0}\\;\\text{?}', { color: K.red, size: 0.95 });
    var tl = S.value(-0.8), tr = S.value(2.6);
    var PL = S.point(function () { return [tl.s.v, f(tl.s.v)]; }, { color: K.orange, r: 6 });
    var PR = S.point(function () { return [tr.s.v, f(tr.s.v)]; }, { color: K.green, r: 6 });
    var dl = S.segment(function () { return [tl.s.v, 0]; }, function () { return [tl.s.v, f(tl.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var dr = S.segment(function () { return [tr.s.v, 0]; }, function () { return [tr.s.v, f(tr.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var vl = S.tex([5.6, 1.75], function () { return 'x = ' + S.fmt(tl.s.v, 3) + '\\;\\Rightarrow\\; f(x) = ' + S.fmt(f(tl.s.v), 3); }, { color: K.orange, size: 0.85 });
    var vr = S.tex([5.6, 1.05], function () { return 'x = ' + S.fmt(tr.s.v, 3) + '\\;\\Rightarrow\\; f(x) = ' + S.fmt(f(tr.s.v), 3); }, { color: K.green, size: 0.85 });
    var hy = S.segment([-1.3, 2], [1, 2], { color: K.yellow, dash: 8, width: 2 });
    var lim = S.tex([5.6, 3.0], '\\lim_{x \\to 1} f(x) = 2', { color: K.yellow, size: 1.25 });

    S.step('Xét hàm số $f(x) = \\dfrac{x^2 - 1}{x - 1}$. Thay $x = 1$ ta được $\\dfrac{0}{0}$: hàm số <b>không xác định</b> tại $x = 1$.',
      [S.write(ftex), S.write(f1, { delay: 1 })]);
    S.step('Với $x \\ne 1$, ta có $f(x) = x + 1$. Đồ thị là một đường thẳng bị <b>khuyết</b> một điểm tại $x = 1$.',
      [S.create(graph, { dur: 1.6 }), S.create(hole, { delay: 1.4, dur: 0.5 })]);
    S.step('Cho $x$ tiến dần tới $1$ <b>từ bên trái</b>: $x = 0{,}9;\\ 0{,}99;\\ 0{,}999\\ldots$',
      [S.fadeOut(f1, { dur: 0.4 }), S.fadeIn([PL, dl, vl]), S.set(tl, { v: 0.99, dur: 3, delay: 0.6, ease: 'inOut' })]);
    S.step('Cho $x$ tiến dần tới $1$ <b>từ bên phải</b>: $x = 1{,}1;\\ 1{,}01;\\ 1{,}001\\ldots$',
      [S.fadeIn([PR, dr, vr]), S.set(tr, { v: 1.01, dur: 3, delay: 0.4, ease: 'inOut' })]);
    S.step('Từ cả hai phía, giá trị $f(x)$ đều tiến gần tới <b>cùng một số</b>: số $2$.',
      [S.create(hy), S.indicate(hole, { delay: 0.6 })]);
    S.step('Ta viết $\\lim\\limits_{x \\to 1} f(x) = 2$, đọc là “giới hạn của $f(x)$ khi $x$ dần tới $1$ bằng $2$”.',
      [S.write(lim)]);
    S.step('Chú ý: $f(1)$ không tồn tại, nhưng giới hạn vẫn bằng $2$. Giới hạn chỉ quan tâm $f(x)$ khi $x$ <b>gần</b> $1$, không cần $x = 1$.',
      [S.indicate(lim, { dur: 1.2 }), S.indicate(hole, { delay: 0.6 })], { wait: 1.5 });
  }
});
