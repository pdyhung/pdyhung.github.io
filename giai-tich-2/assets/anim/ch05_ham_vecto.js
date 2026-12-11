/* Hoạt hình ch05 bài 4: hàm vectơ r(t) = <t; t²>; vectơ cát tuyến Δr/h tiến tới r'(t); tiếp tuyến đơn vị; tích phân từng thành phần. */
GeoAnim.register('ch05_ham_vecto', {
  bbox: [-4, 4.8, 8, -2.7], axes: true,
  build: function (S, K) {
    var X = function (t) { return t; }, Y = function (t) { return t * t; };
    var T = S.value(1), H = S.value(1);
    var pts = []; for (var i = 0; i <= 120; i++) { var u = -1.7 + 3.4 * i / 120; pts.push([X(u), Y(u)]); }
    var cur = S.polyline(pts, { color: K.grey, width: 2.5 });
    var O = S.point([0, 0], { color: K.muted, r: 3 });
    var P = S.point(function () { return [X(T.s.v), Y(T.s.v)]; }, { color: K.blue, label: 'r(t)', labelDir: [-0.9, 0.35] });
    var rv = S.arrow([0, 0], function () { return [X(T.s.v), Y(T.s.v)]; }, { color: K.blue, width: 3.5 });
    var Q = S.point(function () { return [X(T.s.v + H.s.v), Y(T.s.v + H.s.v)]; }, { color: K.purple, label: 'r(t+h)', labelDir: [0.3, -0.5] });
    var sec = S.arrow(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { var t = T.s.v, h = H.s.v; return [X(t) + (X(t + h) - X(t)) / h, Y(t) + (Y(t + h) - Y(t)) / h]; }, { color: K.purple, width: 3.5 });
    var dv = S.arrow(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { var t = T.s.v; return [X(t) + 1, Y(t) + 2 * t]; }, { color: K.orange, width: 3.5 });
    var tv = S.arrow(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { var t = T.s.v, n = Math.hypot(1, 2 * t); return [X(t) + 1 / n, Y(t) + 2 * t / n]; }, { color: K.green, width: 3.5 });
    var e0 = S.tex([2.3, 4.2], '\\mathbf{r}(t) = \\langle t,\\ t^2\\rangle', { color: K.blue, size: 0.9, anchor: 'left' });
    var e1 = S.tex([2.3, 3.0], function () { return '\\tfrac{\\Delta \\mathbf{r}}{h} = \\langle ' + S.fmt((X(T.s.v + H.s.v) - X(T.s.v)) / H.s.v, 3) + ',\\ ' + S.fmt((Y(T.s.v + H.s.v) - Y(T.s.v)) / H.s.v, 3) + '\\rangle,\\ h = ' + S.fmt(H.s.v, 3); }, { color: K.purple, size: 0.7, anchor: 'left' });
    var e2 = S.tex([2.3, 1.8], function () { var t = T.s.v; return '\\mathbf{r}\'(t) = \\langle 1,\\ 2t\\rangle = \\langle 1,\\ ' + S.fmt(2 * t, 2) + '\\rangle'; }, { color: K.orange, size: 0.8, anchor: 'left' });
    var e3 = S.tex([2.3, 0.6], function () { var t = T.s.v, n = Math.hypot(1, 2 * t); return '\\mathbf{T}(t) = \\tfrac{\\mathbf{r}\'}{|\\mathbf{r}\'|} = \\langle ' + S.fmt(1 / n, 3) + ',\\ ' + S.fmt(2 * t / n, 3) + '\\rangle'; }, { color: K.green, size: 0.75, anchor: 'left' });
    var e4 = S.tex([2.3, -0.8], '\\int_0^1 \\langle t,\\ t^2\\rangle\\,dt = \\big\\langle \\tfrac{1}{2},\\ \\tfrac{1}{3}\\big\\rangle', { color: K.yellow, size: 0.8, anchor: 'left' });
    var e5 = S.tex([2.3, -1.9], '\\text{đạo hàm, tích phân: làm từng thành phần}', { color: K.yellow, size: 0.65, anchor: 'left' });
    S.step('Hàm vectơ $\\mathbf{r}(t) = \\langle t,\\ t^2\\rangle$ gán cho mỗi $t$ một vectơ vị trí; đầu mút của nó vạch ra parabol.',
      [S.create(cur, { dur: 1.4 }), S.create([O, P, rv], { delay: 0.8 }), S.write(e0, { delay: 1 })]);
    S.step('Đổi $t$ thêm $h = 1$: được $\\mathbf{r}(t + h)$. Vectơ cát tuyến $\\tfrac{\\Delta \\mathbf{r}}{h}$ (tím) chỉ hướng thay đổi trung bình.',
      [S.create([Q, sec]), S.write(e1, { delay: 0.5 })]);
    S.step('Cho $h$ nhỏ dần: $1 \\to 0{,}5 \\to 0{,}1 \\to 0{,}01$. Vectơ tím xoay dần tới một vectơ giới hạn.',
      [S.set(H, { v: 0.5 }, { dur: 0.8 }), S.set(H, { v: 0.1 }, { delay: 1, dur: 0.8 }), S.set(H, { v: 0.01 }, { delay: 2, dur: 0.8 })], { wait: 1 });
    S.step('Giới hạn đó là <b>đạo hàm</b> $\\mathbf{r}\'(t)$ (cam), tính bằng cách đạo hàm từng thành phần: $\\langle 1,\\ 2t\\rangle$.',
      [S.create(dv), S.write(e2, { delay: 0.5 })]);
    S.step('Chia $\\mathbf{r}\'$ cho độ dài của nó: được vectơ tiếp tuyến đơn vị $\\mathbf{T}$ (xanh lá).',
      [S.fadeOut([Q, sec, e1]), S.create(tv), S.write(e3, { delay: 0.5 })]);
    S.step('Cho $t$ chạy từ $1$ đến $-1$: $\\mathbf{r}\'$ và $\\mathbf{T}$ luôn tiếp xúc parabol, hướng đổi liên tục.',
      [S.set(T, { v: -1 }, { dur: 3 })], { wait: 0.8 });
    S.step('Phép toán ngược cũng làm từng thành phần: $\\int_0^1 \\mathbf{r}(t)\\,dt = \\langle \\tfrac12,\\ \\tfrac13\\rangle$.',
      [S.write(e4), S.fadeIn(e5, { delay: 0.8 }), S.indicate(e4, { delay: 1.5, dur: 1.2 })], { wait: 1 });
  }
});
