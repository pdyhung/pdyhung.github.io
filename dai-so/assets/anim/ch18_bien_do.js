/* Hoạt hình ch18 bài 4: đường trung bình, biên độ, chu kỳ của hàm dạng sin (mực nước thủy triều) */
GeoAnim.register('ch18_bien_do', {
  bbox: [-3.2, 9.4, 15.4, -2.4], axes: 'numbers',
  build: function (S, K) {
    var PI = Math.PI;
    var A = S.value(2), D = S.value(3), T = S.value(12);
    function fm(v) { return S.fmt(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : 1); }
    function f(x) { return D.s.v + A.s.v * Math.sin(2 * PI / T.s.v * x); }
    function top() { return D.s.v + A.s.v; }
    function bot() { return D.s.v - A.s.v; }
    function yb() { return top() + 1.2; }
    var curve = S.path(function () { var p = [], i; for (i = 0; i <= 180; i++) { var x = 15 * i / 180; p.push([x, f(x)]); } return p; }, { color: K.blue, width: 4 });
    var maxL = S.segment(function () { return [0, top()]; }, function () { return [15, top()]; }, { color: K.grey, dash: 8, width: 2 });
    var minL = S.segment(function () { return [0, bot()]; }, function () { return [15, bot()]; }, { color: K.grey, dash: 8, width: 2 });
    var maxT = S.tex(function () { return [-1.7, top()]; }, function () { return 'y_{\\max} = ' + fm(top()); }, { color: K.white, size: 0.85 });
    var minT = S.tex(function () { return [-1.7, bot()]; }, function () { return 'y_{\\min} = ' + fm(bot()); }, { color: K.white, size: 0.85 });
    var pMax = S.point(function () { return [T.s.v / 4, top()]; }, { color: K.white, r: 6 });
    var pMin = S.point(function () { return [3 * T.s.v / 4, bot()]; }, { color: K.white, r: 6 });
    var mid = S.segment(function () { return [0, D.s.v]; }, function () { return [15, D.s.v]; }, { color: K.yellow, dash: 8, width: 3 });
    var midT = S.tex(function () { return [-1.7, D.s.v]; }, function () { return 'y = ' + fm(D.s.v); }, { color: K.yellow, size: 0.9 });
    var amp = S.segment(function () { return [T.s.v / 4, D.s.v]; }, function () { return [T.s.v / 4, top()]; }, { color: K.green, width: 6 });
    var ampT = S.tex(function () { return [T.s.v / 4 + 0.95, top() + 0.5]; }, function () { return 'A = ' + fm(A.s.v); }, { color: K.green, size: 0.95 });
    var bL = S.segment(function () { return [T.s.v / 4, top()]; }, function () { return [T.s.v / 4, yb() + 0.2]; }, { color: K.purple, dash: 5, width: 2 });
    var bR = S.segment(function () { return [5 * T.s.v / 4, top()]; }, function () { return [5 * T.s.v / 4, yb() + 0.2]; }, { color: K.purple, dash: 5, width: 2 });
    var bar1 = S.arrow(function () { return [3 * T.s.v / 4, yb()]; }, function () { return [T.s.v / 4, yb()]; }, { color: K.purple, width: 3 });
    var bar2 = S.arrow(function () { return [3 * T.s.v / 4, yb()]; }, function () { return [5 * T.s.v / 4, yb()]; }, { color: K.purple, width: 3 });
    var perT = S.tex(function () { return [3 * T.s.v / 4, yb() + 0.55]; }, function () { return 'T = ' + fm(T.s.v); }, { color: K.purple, size: 0.95 });
    var yb0 = 5, ya0 = 2;
    var f3 = S.tex([6.5, -1.3], 'D = \\dfrac{y_{\\max} + y_{\\min}}{2} = \\dfrac{5 + 1}{2} = 3', { color: K.yellow, size: 0.95 });
    var f4 = S.tex([6.5, -1.3], 'A = \\dfrac{y_{\\max} - y_{\\min}}{2} = \\dfrac{5 - 1}{2} = 2', { color: K.green, size: 0.95 });
    var f5 = S.tex([6.5, -1.3], 'T = 12 \\;\\Rightarrow\\; B = \\dfrac{2\\pi}{T} = \\dfrac{\\pi}{6}', { color: K.purple, size: 0.95 });
    var rd = S.tex([6.5, -1.3], function () { return 'A = ' + fm(A.s.v) + ',\\quad D = ' + fm(D.s.v) + ',\\quad T = ' + fm(T.s.v) + ',\\quad B = \\dfrac{2\\pi}{T}'; }, { color: K.white, size: 0.95 });
    var s1 = S.text([2.6, -2.0], 'Đường trung bình y = D', { color: K.yellow });
    var s2 = S.text([8.0, -2.0], 'Biên độ |A|', { color: K.green });
    var s3 = S.text([12.6, -2.0], 'Chu kỳ T = 2π/B', { color: K.purple });
    var gen = S.tex([6.5, -1.15], 'y = A\\sin\\bigl(B(x - C)\\bigr) + D', { color: K.white, size: 1.0 });

    S.step('Mực nước ở một cảng theo giờ $x$ dao động đều và lặp lại. Đồ thị có dạng <b>hình sin</b>.',
      [S.create(curve, { dur: 2.2 })]);
    S.step('Đánh dấu điểm cao nhất $y_{\\max} = 5$ và thấp nhất $y_{\\min} = 1$ bằng hai đường nét đứt.',
      [S.create([maxL, minL]), S.create([pMax, pMin], { delay: 0.6 }), S.write(maxT, { delay: 0.8 }), S.write(minT, { delay: 1 })]);
    S.step('Đường nằm giữa hai đường đó là <b>đường trung bình</b> $y = D$, với $D = \\dfrac{5 + 1}{2} = 3$.',
      [S.create(mid), S.write(midT, { delay: 0.6 }), S.write(f3, { delay: 0.8 })]);
    S.step('Khoảng cách từ đường trung bình tới điểm cao nhất là <b>biên độ</b> $A = \\dfrac{5 - 1}{2} = 2$.',
      [S.fadeOut(f3, { dur: 0.4 }), S.create(amp), S.write(ampT, { delay: 0.5 }), S.write(f4, { delay: 0.6 })]);
    S.step('<b>Chu kỳ</b> $T$ là khoảng cách giữa hai cực đại liên tiếp: $T = 12$ giờ, nên $B = \\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6}$.',
      [S.fadeOut(f4, { dur: 0.4 }), S.create([bL, bR]), S.create([bar1, bar2], { delay: 0.4 }), S.write(perT, { delay: 0.8 }), S.write(f5, { delay: 0.8 })]);
    S.step('Tăng $D$ từ $3$ lên $4$: cả đồ thị tịnh tiến lên cùng đường trung bình, biên độ và chu kỳ giữ nguyên.',
      [S.fadeOut(f5, { dur: 0.4 }), S.fadeIn(rd, { delay: 0.4 }), S.set(D, { v: 4, dur: 2.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Thử tăng biên độ $A$ từ $2$ lên $3$: đồ thị cao và thấp hơn, nhưng đường trung bình và chu kỳ <b>không đổi</b>.',
      [S.set(A, { v: 3, dur: 2.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Giảm chu kỳ $T$ từ $12$ xuống $6$: đồ thị co lại theo chiều ngang, $B$ tăng gấp đôi.',
      [S.set(T, { v: 6, dur: 2.5, ease: 'inOut' })]);
    S.step('Tổng kết với $y = A\\sin\\bigl(B(x - C)\\bigr) + D$: $D$ là đường trung bình, $|A|$ là biên độ, $T = \\dfrac{2\\pi}{B}$ là chu kỳ ($C$ chỉ dịch ngang).',
      [S.fadeOut(rd, { dur: 0.4 }), S.fadeIn([s1, s2, s3], { delay: 0.4 }), S.write(gen, { delay: 0.6 }), S.indicate(gen, { delay: 1.8 })], { wait: 1.5 });
  }
});
