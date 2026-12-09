/* Hoạt hình ch15 bài 3: radian = cuộn bán kính quanh đường tròn */
GeoAnim.register('ch15_radian', {
  bbox: [-7.2, 4.2, 7.2, -4.4],
  build: function (S, K) {
    var R = 3, O = [-2, 0], tx = 4.6, PI = Math.PI, D = 180 / PI;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    function onr(t) { return on(t * D); }
    var tU = S.value(0), tR = S.value(1);
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    var A = S.point(on(0), { color: K.blue, label: 'A', labelDir: [0.4, -0.15] });
    var OA = S.segment(Op, A, { color: K.purple, width: 3 });
    var rl = S.tex([-0.5, -0.42], 'r', { color: K.purple });
    var rope = S.path(function () {
      var t = tU.s.v, pts = S.circlePts(O, R, 0, t, 30), e = onr(t), rem = R * (1 - t);
      pts.push([e[0] - rem * Math.sin(t), e[1] + rem * Math.cos(t)]);
      return pts;
    }, { color: K.yellow, width: 6 });
    var ropeEnd = S.point(function () { var e = onr(tU.s.v), rem = R * (1 - tU.s.v); return [e[0] - rem * Math.sin(tU.s.v), e[1] + rem * Math.cos(tU.s.v)]; }, { color: K.yellow, r: 5 });
    var B = S.point(function () { return onr(tR.s.v); }, { color: K.blue, label: 'B', labelDir: [-0.1, 0.5] });
    var OB = S.segment(Op, B, { color: K.purple, width: 3 });
    var trace = S.arc(O, R, 0, function () { return tR.s.v * D; }, { color: K.yellow, width: 6 });
    var ang = S.angle(A, Op, B, { r: 0.7, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var marks = [];
    for (var k = 1; k <= 6; k++) { var a = k * 1; marks.push(S.point(onr(k), { color: K.white, r: 4, label: String(k), labelDir: [0.42 * Math.cos(k), 0.42 * Math.sin(k)] })); }
    var one = S.tex([tx, 2.4], '1\\ \\mathrm{rad} \\approx ' + S.fmt(D, 1) + '^\\circ', { color: K.yellow });
    var th = S.tex([tx, 1.4], function () { return '\\theta = ' + S.fmt(tR.s.v, 2) + '\\ \\mathrm{rad}'; }, { color: K.yellow });
    var dg = S.tex([tx, 0.3], function () { return '\\theta = ' + S.fmt(tR.s.v * D, 1) + '^\\circ'; }, { color: K.blue });
    var full = S.tex([tx, -1.0], '2\\pi \\approx ' + S.fmt(2 * PI, 2) + '\\ \\text{bán kính}', { color: K.teal, size: 0.9 });
    var pi1 = S.tex([tx, -1.0], '2\\pi\\ \\mathrm{rad} = 360^\\circ', { color: K.teal });
    var pi2 = S.tex([tx, -2.1], '\\pi\\ \\mathrm{rad} = 180^\\circ', { color: K.orange });
    var cv = S.tex([tx, -1.1], '\\theta^\\circ \\cdot \\dfrac{\\pi}{180} = \\theta\\ \\mathrm{rad}', { color: K.white, size: 0.95 });
    var ll = S.tex([tx, -1.1], function () { return 'l = r\\theta = 3 \\cdot ' + S.fmt(tR.s.v, 2) + ' = ' + S.fmt(R * tR.s.v, 2); }, { color: K.teal, size: 0.95 });
    var lf = S.tex([tx, -2.3], 'l = r\\theta', { color: K.teal, size: 1.15 });
    var theta = S.tex([tx, 3.1], '\\theta = \\dfrac{l}{r}', { color: K.yellow, size: 1.05 });

    S.step('Lấy một sợi dây dài đúng bằng bán kính $r$ của đĩa, dựng thẳng tại $A$.',
      [S.create(circ, { dur: 1.2 }), S.create(Op, { delay: 0.5 }), S.create(A, { delay: 0.7 }), S.create(OA, { delay: 0.9 }), S.write(rl, { delay: 1.2 }), S.show(rope, { delay: 1.6 }), S.show(ropeEnd, { delay: 1.6 })], { wait: 0.5 });
    S.step('Cuộn sợi dây ôm theo viền đĩa. Điểm cuối rơi vào $B$: góc $\\widehat{AOB}$ chắn cung dài đúng $r$ gọi là <b>1 radian</b>.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.set(tU, { v: 1 }, { dur: 3, ease: 'inOut' }), S.create(B, { delay: 3.1 }), S.create(OB, { delay: 3.1 }), S.create(ang, { delay: 3.4 }), S.write(one, { delay: 3.8 })], { wait: 0.5 });
    S.step('Đĩa to hay nhỏ cũng vậy: góc đó chỉ phụ thuộc tỉ số $\\dfrac{\\text{cung}}{\\text{bán kính}} = 1$. Tiếp tục đặt các đoạn dài $r$ nối nhau quanh đường tròn.',
      [S.fadeOut([rope, ropeEnd, ang, rl]), S.show(trace), S.write(th, { delay: 0.3 }),
       S.set(tR, { v: 2 * PI }, { dur: 3.6, delay: 0.8, ease: 'linear' })].concat([1, 2, 3, 4, 5, 6].map(function (k) { return S.create(marks[k - 1], { delay: 0.8 + (k - 1) * 0.6815 }); })).concat([S.write(full, { delay: 4.4 })]), { wait: 0.5 });
    S.step('Cả đường tròn chứa $2\\pi \\approx 6{,}28$ bán kính, nên $2\\pi$ rad $= 360^\\circ$ và <b>$\\pi$ rad $= 180^\\circ$</b>.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([full, one]), S.fadeOut(marks, { delay: 0.2 }), S.set(tR, { v: PI }, { dur: 2.2, delay: 0.4 }), S.write(dg, { delay: 0.4 }), S.write(pi1, { delay: 0.8 }), S.write(pi2, { delay: 1.6 }), S.indicate(pi2, { delay: 3 })], { wait: 0.5 });
    S.step('Đổi độ sang radian: nhân với $\\dfrac{\\pi}{180}$. Xem vài góc quen thuộc: $60^\\circ$, $45^\\circ$, $90^\\circ$.',
      [S.fadeOut(pi1), S.fadeOut(pi2), S.fadeIn(cv, { delay: 0.5 }), S.set(tR, { v: PI / 3 }, { dur: 1.6 }), S.fadeIn(ang, { delay: 1.6 }),
       S.set(tR, { v: PI / 4 }, { dur: 1.6, delay: 3.2 }), S.set(tR, { v: PI / 2 }, { dur: 1.6, delay: 5.6 })], { wait: 0.6 });
    S.step('Từ $\\theta = \\dfrac{l}{r}$ suy ra độ dài cung $l = r\\theta$ (θ tính bằng radian). Với $r = 3$, $\\theta = 2{,}5$: $l = ' + S.fmt(3 * 2.5, 1) + '$.',
      [S.fadeOut(cv), S.write(theta, { delay: 0.3 }), S.set(tR, { v: 2.5 }, { dur: 2, delay: 0.5 }), S.write(ll, { delay: 1.2 }), S.indicate(trace, { delay: 2.6 })], { wait: 0.8 });
    S.step('Tổng kết: $\\pi$ rad $= 180^\\circ$, $1$ rad $\\approx 57{,}3^\\circ$ và $l = r\\theta$.',
      [S.fadeOut(ll), S.write(lf, { delay: 0.4 }), S.indicate(lf, { delay: 1.4, dur: 1.2 }), S.indicate(dg, { delay: 1.4 })], { wait: 1.5 });
  }
});
