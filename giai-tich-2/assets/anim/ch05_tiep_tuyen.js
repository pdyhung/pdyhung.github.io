/* Hoạt hình ch05 bài 2: tiếp tuyến của x = t² − 1, y = t³ − 3t; dy/dx = (dy/dt)/(dx/dt). */
GeoAnim.register('ch05_tiep_tuyen', {
  bbox: [-3, 4.8, 13, -4.8], axes: true,
  build: function (S, K) {
    var X = function (t) { return t * t - 1; }, Y = function (t) { return t * t * t - 3 * t; };
    var DX = function (t) { return 2 * t; }, DY = function (t) { return 3 * t * t - 3; };
    var T = S.value(1.5);
    var pts = []; for (var i = 0; i <= 160; i++) { var u = -2.1 + 4.2 * i / 160; pts.push([X(u), Y(u)]); }
    var cur = S.polyline(pts, { color: K.blue, width: 3.5 });
    var P = S.point(function () { return [X(T.s.v), Y(T.s.v)]; }, { color: K.yellow, label: 'P', labelDir: [0.35, 0.35] });
    var len = function () { var t = T.s.v, n = Math.hypot(DX(t), DY(t)) || 1; return [DX(t) / n * 1.8, DY(t) / n * 1.8]; };
    var vec = S.arrow(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { var l = len(); return [X(T.s.v) + l[0], Y(T.s.v) + l[1]]; }, { color: K.green, width: 3.5 });
    var tan = S.line(function () { return [X(T.s.v), Y(T.s.v)]; }, function () { var l = len(); return [X(T.s.v) + l[0], Y(T.s.v) + l[1]]; }, { color: K.orange, width: 2.5 });
    var eq = S.tex([4.6, 3.9], '\\begin{cases} x = t^2 - 1 \\\\ y = t^3 - 3t \\end{cases}', { color: K.blue, size: 0.85, anchor: 'left' });
    var tt = S.tex([4.6, 2.3], function () { return 't = ' + S.fmt(T.s.v, 2); }, { color: K.yellow, size: 0.85, anchor: 'left' });
    var d1 = S.tex([4.6, 1.2], function () { var t = T.s.v; return '\\tfrac{dx}{dt} = 2t = ' + S.fmt(DX(t), 2) + ',\\quad \\tfrac{dy}{dt} = 3t^2 - 3 = ' + S.fmt(DY(t), 2); }, { color: K.green, size: 0.7, anchor: 'left' });
    var sl = S.tex([4.6, -0.4], function () { var t = T.s.v, dx = DX(t); return '\\tfrac{dy}{dx} = ' + (Math.abs(dx) < 1e-6 ? '\\text{không xác định (đứng)}' : S.fmt(DY(t) / dx, 3)); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var fm = S.tex([4.6, -2.2], '\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\quad (dx/dt \\ne 0)', { color: K.yellow, size: 0.9, anchor: 'left' });
    var h1 = S.text([4.6, -3.7], 'Ngang: $dy/dt = 0$; đứng: $dx/dt = 0$', { color: K.teal, size: 0.7, anchor: 'left' });
    S.step('Đường cong $x = t^2 - 1$, $y = t^3 - 3t$ tự cắt chính nó tạo thành một vòng.',
      [S.create(cur, { dur: 1.6 }), S.write(eq, { delay: 0.8 })]);
    S.step('Tại $t = 1{,}5$ điểm $P$ chuyển động với vận tốc $(x\'; y\')$ — vectơ xanh lá, luôn <b>nằm dọc tiếp tuyến</b>.',
      [S.create(P), S.fadeIn(tt), S.create(vec, { delay: 0.5 }), S.write(d1, { delay: 0.8 })]);
    S.step('Đường thẳng đi qua $P$ theo hướng đó chính là tiếp tuyến; hệ số góc của nó là $\\tfrac{\\Delta y}{\\Delta x}$.',
      [S.create(tan), S.write(sl, { delay: 0.6 })]);
    S.step('Chia cả tử và mẫu của $\\tfrac{\\Delta y}{\\Delta x}$ cho $\\Delta t$ rồi cho $\\Delta t \\to 0$: ta được công thức dưới đây.',
      [S.write(fm), S.indicate(fm, { delay: 1.2, dur: 1.2 })]);
    S.step('Cho $t$ giảm về $1$: $\\tfrac{dy}{dt} = 0$ nên tiếp tuyến <b>nằm ngang</b> (hệ số góc $0$).',
      [S.set(T, { v: 1 }, { dur: 2.2 })], { wait: 0.8 });
    S.step('Cho $t$ về $0$: $\\tfrac{dx}{dt} = 0$ còn $\\tfrac{dy}{dt} = -3 \\ne 0$ nên tiếp tuyến <b>thẳng đứng</b>.',
      [S.set(T, { v: 0 }, { dur: 2.2 }), S.fadeIn(h1, { delay: 1 })], { wait: 0.8 });
    S.step('<b>Ghi nhớ:</b> $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$; tiếp tuyến ngang khi tử bằng $0$, đứng khi mẫu bằng $0$ (và tử khác $0$).',
      [S.indicate(fm, { dur: 1.2 })], { wait: 1 });
  }
});
