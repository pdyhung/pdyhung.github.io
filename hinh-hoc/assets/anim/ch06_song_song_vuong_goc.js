/* Hoạt hình ch06 bài 4: hệ số góc, đường thẳng song song và vuông góc */
GeoAnim.register('ch06_song_song_vuong_goc', {
  bbox: [-8, 7, 12, -6.5], axes: 'numbers',
  build: function (S, K) {
    var O = [0, 0], Q = [3, 0], T = [3, 2];
    var d = S.segment([-6, -4], [6, 4], { color: K.blue, width: 3.5 });
    var dl = S.tex([6.4, 4.2], 'd', { color: K.blue, size: 0.9 });
    var run = S.segment(O, Q, { color: K.green, width: 4 });
    var rise = S.segment(Q, T, { color: K.red, width: 4 });
    var tO = S.point(O, { color: K.white, r: 5 });
    var rT = S.tex([1.5, -0.55], '3', { color: K.green, size: 0.9 });
    var sT = S.tex([3.5, 1], '2', { color: K.red, size: 0.9 });
    var slope = S.tex([-7.8, 4.2], 'a = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{2}{3}', { color: K.yellow, size: 1, anchor: 'left' });
    // song song
    var d2 = S.segment([-3, -4], [6, 2], { color: K.teal, width: 3.5 });
    var run2 = S.segment([3, 0], [6, 0], { color: K.green, width: 3 });
    var rise2 = S.segment([6, 0], [6, 2], { color: K.red, width: 3 });
    var par = S.tex([-7.8, 3.2], 'a\' = \\dfrac{2}{3} = a\\ \\Rightarrow\\ d\' \\parallel d', { color: K.teal, size: 0.95, anchor: 'left' });
    // quay 90 độ
    var phi = S.value(0), th0 = Math.atan2(2, 3) * 0;
    function rot(p) { var c = Math.cos(phi.s.v * Math.PI / 180), s = Math.sin(phi.s.v * Math.PI / 180); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
    var Rq = S.point(function () { return rot(Q); }, { color: K.green, r: 4 });
    var Rt = S.point(function () { return rot(T); }, { color: K.red, r: 4 });
    var rtri = S.polygon(function () { return [O, rot(Q), rot(T)]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.18, width: 2.5 });
    var perp = S.segment(function () { var t = rot(T); return [-t[0] * 4 / Math.hypot(t[0], t[1]) * 1.4, -t[1] * 4 / Math.hypot(t[0], t[1]) * 1.4]; },
      function () { var t = rot(T); return [t[0] * 4 / Math.hypot(t[0], t[1]) * 1.4, t[1] * 4 / Math.hypot(t[0], t[1]) * 1.4]; }, { color: K.orange, width: 3.5 });
    var ang = S.angle(T, O, function () { return rot(T); }, { r: 0.9, color: K.yellow, width: 2.5 });
    var angT = S.tex([-6.8, 2.2], function () { return '\\text{góc quay} = ' + S.fmt(Math.round(phi.s.v), 0) + '^\\circ'; }, { color: K.yellow, size: 0.95, anchor: 'left' });
    var a2 = -3 / 2, prod = (2 / 3) * a2;
    if (Math.abs(prod + 1) > 1e-9) throw new Error('tích khác -1');
    var rotT = S.tex([3.4, -1.3], '\\text{sang phải } 3,\\ \\text{lên } 2 \\to \\text{sang trái } 2,\\ \\text{lên } 3', { color: K.orange, size: 0.7, anchor: 'left' });
    var a2T = S.tex([3.4, -2.4], 'a_\\perp = \\dfrac{3}{-2} = -\\dfrac{3}{2}', { color: K.orange, size: 0.95, anchor: 'left' });
    var prodT = S.tex([3.4, -3.5], 'a\\cdot a_\\perp = \\dfrac{2}{3}\\cdot\\left(-\\dfrac{3}{2}\\right) = -1', { color: K.yellow, size: 0.95, anchor: 'left' });
    var sum1 = S.tex([-7.8, 4.2], '\\text{song song: } a = a\'', { color: K.teal, size: 1, anchor: 'left' });
    var sum2 = S.tex([-7.8, 3.2], '\\text{vuông góc: } a\\cdot a\' = -1', { color: K.orange, size: 1, anchor: 'left' });

    S.step('Biển báo "dốc" đo độ dốc của đường. Với đường thẳng $d$, đi ngang $3$ thì đi lên $2$.',
      [S.create(d, { dur: 1.5 }), S.fadeIn([tO, dl], { delay: 0.5 }), S.create([run, rise], { delay: 1.2 }), S.write([rT, sT], { delay: 2 })]);
    S.step('Tỉ số đó là <b>hệ số góc</b>: $a = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{2}{3}$.',
      [S.write(slope)]);
    S.step('Tịnh tiến $d$ sang một vị trí khác: đường mới $d\'$ có cùng độ dốc $\\dfrac{2}{3}$, nên không bao giờ cắt $d$: hai đường <b>song song</b>.',
      [S.create(d2, { dur: 1.5 }), S.create([run2, rise2], { delay: 1 }), S.write(par, { delay: 1.8 })]);
    S.step('Còn đường vuông góc? Quay "tam giác độ dốc" đi $90^\\circ$ quanh gốc.',
      [S.fadeOut([d2, run2, rise2, par, slope, run, rise, rT, sT]), S.fadeIn([Rq, Rt, rtri, perp, ang, angT], { delay: 0.8 }), S.set(phi, { v: 90, dur: 3.5, delay: 1.2 })], { wait: 0.8 });
    S.step('Bước "sang phải $3$" thành "lên $3$", bước "lên $2$" thành "sang trái $2$". Hệ số góc mới: $a_\\perp = \\dfrac{3}{-2} = -\\dfrac{3}{2}$.',
      [S.fadeOut(angT), S.write(rotT), S.write(a2T, { delay: 1 })]);
    S.step('Tích hai hệ số góc: $\\dfrac{2}{3}\\cdot\\left(-\\dfrac{3}{2}\\right) = -1$. Lật ngược phân số rồi đổi dấu!',
      [S.write(prodT), S.indicate(prodT, { delay: 1 })]);
    S.step('<b>Tổng kết:</b> song song khi $a = a\'$; vuông góc khi $a\\cdot a\' = -1$.',
      [S.fadeOut([rotT, a2T]), S.write([sum1, sum2], { delay: 0.5 }), S.indicate(prodT, { delay: 1.5 })], { wait: 1.5 });
  }
});
