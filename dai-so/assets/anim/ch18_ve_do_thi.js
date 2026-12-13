/* Hoạt hình ch18 bài 5: dựng đồ thị y = 2 sin(2(x − π/4)) + 1 từ y = sin x, rồi đọc ngược A, B, C, D */
GeoAnim.register('ch18_ve_do_thi', {
  bbox: [-1.8, 4.8, 10.8, -2.6],
  build: function (S, K) {
    var PI = Math.PI;
    var A = S.value(1), B = S.value(1), C = S.value(0), D = S.value(0);
    function f(x) { return D.s.v + A.s.v * Math.sin(B.s.v * (x - C.s.v)); }
    var axX = S.arrow([-0.6, 0], [7.1, 0], { color: K.muted, width: 1.8 });
    var axY = S.arrow([0, -2.4], [0, 4.2], { color: K.muted, width: 1.8 });
    var ticks = [];
    [[PI / 2, '\\frac{\\pi}{2}'], [PI, '\\pi'], [3 * PI / 2, '\\frac{3\\pi}{2}'], [2 * PI, '2\\pi']].forEach(function (q) {
      ticks.push(S.tex([q[0], -0.55], q[1], { color: K.muted, size: 0.75 }));
    });
    [[1, '1'], [2, '2'], [3, '3'], [-1, '-1']].forEach(function (q) {
      ticks.push(S.tex([-0.4, q[0]], q[1], { color: K.muted, size: 0.75 }));
    });
    var base = S.graph(Math.sin, 0, 6.3, { color: K.grey, dash: 6, width: 2 });
    var curve = S.path(function () { var p = [], i; for (i = 0; i <= 200; i++) { var x = 6.3 * i / 200; p.push([x, f(x)]); } return p; }, { color: K.blue, width: 4 });
    var form = S.tex([3.4, 4.25], 'y = \\sin x', { color: K.white, size: 1.05 });
    var rd = S.tex([3.4, -2.1], function () {
      return '\\textcolor{' + K.green + '}{A = ' + S.fmt(A.s.v, 1) + '}\\quad \\textcolor{' + K.purple + '}{B = ' + S.fmt(B.s.v, 1) + '}\\quad \\textcolor{' + K.orange + '}{C = ' + S.fmt(C.s.v, 2) + '}\\quad \\textcolor{' + K.yellow + '}{D = ' + S.fmt(D.s.v, 1) + '}';
    }, { color: K.white, size: 0.9 });
    var Cc = PI / 4, T = PI, Dd = 1, Aa = 2;
    var midL = S.segment([0, Dd], [6.3, Dd], { color: K.yellow, dash: 8, width: 2 });
    var xs = [0, 1, 2, 3, 4].map(function (k) { return Cc + k * T / 4; });
    var ys = [Dd, Dd + Aa, Dd, Dd - Aa, Dd];
    var labs = ['(\\frac{\\pi}{4};\\,1)', '(\\frac{\\pi}{2};\\,3)', '(\\frac{3\\pi}{4};\\,1)', '(\\pi;\\,-1)', '(\\frac{5\\pi}{4};\\,1)'];
    var dirs = [[0.95, -0.5], [0, 0.55], [0.95, 0.55], [0, -0.6], [0.95, -0.5]];
    var pts = xs.map(function (x, i) { return S.point([x, ys[i]], { color: K.white, r: 6 }); });
    var plabs = xs.map(function (x, i) { return S.tex([x + dirs[i][0], ys[i] + dirs[i][1]], labs[i], { color: K.white, size: 0.7 }); });
    var r1 = S.tex([6.8, 3.4], 'D = \\dfrac{3 + (-1)}{2} = 1', { color: K.yellow, size: 0.75, anchor: 'left' });
    var r2 = S.tex([6.8, 2.4], 'A = \\dfrac{3 - (-1)}{2} = 2', { color: K.green, size: 0.75, anchor: 'left' });
    var r3 = S.tex([6.8, 1.4], 'T = \\pi \\Rightarrow B = \\dfrac{2\\pi}{\\pi} = 2', { color: K.purple, size: 0.75, anchor: 'left' });
    var r4 = S.tex([6.8, 0.4], 'C = \\dfrac{\\pi}{4}', { color: K.orange, size: 0.75, anchor: 'left' });

    S.step('Xuất phát từ đồ thị $y = \\sin x$: dao động giữa $-1$ và $1$, chu kỳ $2\\pi$.',
      [S.create([axX, axY]), S.fadeIn(ticks, { delay: 0.4 }), S.create(base, { delay: 0.5 }), S.create(curve, { delay: 0.5, dur: 1.8 }), S.write(form, { delay: 1 })]);
    S.step('Nhân với $A = 2$: đồ thị <b>giãn theo chiều dọc</b> gấp 2 lần, biên độ thành 2.',
      [S.fadeIn(rd), S.set(A, { v: 2, dur: 2.5, ease: 'inOut' }), S.retex(form, 'y = 2\\sin x', { delay: 1.5 })]);
    S.step('Thay $x$ bằng $Bx$ với $B = 2$: đồ thị <b>co lại theo chiều ngang</b>, chu kỳ $T = \\dfrac{2\\pi}{B} = \\pi$.',
      [S.set(B, { v: 2, dur: 2.5, ease: 'inOut' }), S.retex(form, 'y = 2\\sin 2x', { delay: 1.5 })]);
    S.step('Thay $x$ bằng $x - C$ với $C = \\dfrac{\\pi}{4}$: đồ thị <b>tịnh tiến sang phải</b> $\\dfrac{\\pi}{4}$.',
      [S.set(C, { v: Cc, dur: 2.5, ease: 'inOut' }), S.retex(form, 'y = 2\\sin\\Bigl(2\\bigl(x - \\tfrac{\\pi}{4}\\bigr)\\Bigr)', { delay: 1.5 })]);
    S.step('Cộng $D = 1$: đồ thị <b>tịnh tiến lên</b> 1 đơn vị, đường trung bình là $y = 1$.',
      [S.set(D, { v: Dd, dur: 2.5, ease: 'inOut' }), S.create(midL, { delay: 2 }),
       S.retex(form, 'y = 2\\sin\\Bigl(2\\bigl(x - \\tfrac{\\pi}{4}\\bigr)\\Bigr) + 1', { delay: 1.5 })]);
    S.step('Cách vẽ nhanh: chia một chu kỳ $T = \\pi$ thành 4 phần, bắt đầu từ $x = C$. <b>Năm điểm</b>: trung bình, cực đại, trung bình, cực tiểu, trung bình.',
      [S.lag(pts.map(function (p, i) { return S.fadeIn([p, plabs[i]], { scale: 0.3 }); }), 0.5)], { wait: 1 });
    S.step('Ngược lại, từ đồ thị: $D$ là trung bình của max và min, $A$ là nửa hiệu, $B = \\dfrac{2\\pi}{T}$, $C$ là hoành độ điểm cắt đường trung bình đang đi lên.',
      [S.lag([S.write(r1), S.write(r2), S.write(r3), S.write(r4)], 0.8)], { wait: 1 });
    S.step('Vậy $y = 2\\sin\\bigl(2(x - \\tfrac{\\pi}{4})\\bigr) + 1$. Biết $A, B, C, D$ là vẽ được đồ thị; biết đồ thị là tìm được $A, B, C, D$.',
      [S.indicate(form, { dur: 1.2 }), S.indicate(curve, { delay: 0.4 })], { wait: 1.5 });
  }
});
