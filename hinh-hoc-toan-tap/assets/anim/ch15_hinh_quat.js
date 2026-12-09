/* Hoạt hình ch15 bài 4: hình quạt tròn - diện tích S = (1/2) l r */
GeoAnim.register('ch15_hinh_quat', {
  bbox: [-7.2, 4.2, 7.2, -4.4],
  build: function (S, K) {
    var R = 3, O = [-2, 0], tx = 4.6, PI = Math.PI;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var tN = S.value(45);
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.35] });
    var sec = S.polygon(function () { return [O].concat(S.circlePts(O, R, 0, tN.s.v * PI / 180, 48)); }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var arcl = S.arc(O, R, 0, function () { return tN.s.v; }, { color: K.yellow, width: 6 });
    var lr = S.tex(function () { var a = tN.s.v * PI / 180 / 2; return [O[0] + (R + 0.55) * Math.cos(a), O[1] + (R + 0.55) * Math.sin(a)]; }, 'l', { color: K.yellow });
    var rr = S.tex([-0.5, -0.42], 'r', { color: K.purple });
    var A = S.point(on(0), { color: K.purple, label: 'A', labelDir: [0.4, -0.2] });
    var Bp = S.point(function () { return on(tN.s.v); }, { color: K.purple, label: 'B', labelDir: [-0.1, 0.5] });
    var fr = S.tex([tx, 1.8], '\\dfrac{n}{360} = \\dfrac{45}{360} = \\dfrac{1}{8}', { color: K.blue });
    var fr2 = S.text([tx, 0.5], 'một miếng = $\\dfrac{1}{8}$ hình tròn', { color: K.blue, size: 0.9 });
    var sN = S.tex([tx, 2.4], function () { return 'n = ' + S.fmt(tN.s.v, 0) + '^\\circ'; }, { color: K.blue });
    var sF = S.tex([tx, 1.2], function () { return '\\dfrac{n}{360} = ' + S.fmt(tN.s.v / 360, 3); }, { color: K.white, size: 0.95 });
    var sS = S.tex([tx, -0.1], function () { return 'S = \\dfrac{n}{360}\\,\\pi r^2 = ' + S.fmt(PI * R * R * tN.s.v / 360, 2); }, { color: K.teal, size: 0.9 });
    var sP = S.tex([tx, -1.3], 'S_{\\text{tròn}} = \\pi r^2 = ' + S.fmt(PI * R * R, 2), { color: K.grey, size: 0.85 });
    /* hình quạt 120° tĩnh -> tam giác */
    var N = 48, n0 = 120, L = 2 * PI * R * n0 / 360;
    var secPts = [O].concat(S.circlePts(O, R, 0, n0 * PI / 180, N));
    var triPts = [[O[0], O[1]]];
    for (var i = 0; i <= N; i++) triPts.push([O[0] + L / 2 - L * i / N, O[1] + R]);
    var secS = S.polygon(secPts, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var hR = S.segment(O, [O[0], O[1] + R], { color: K.purple, width: 3, dash: 8 });
    var tl = S.tex([O[0], O[1] + R + 0.45], 'l', { color: K.yellow });
    var th = S.tex([O[0] + 0.35, O[1] + R / 2], 'r', { color: K.purple });
    var f1 = S.tex([tx, 1.8], 'S = \\dfrac{1}{2}\\, l\\, r', { color: K.teal, size: 1.2 });
    var f1n = S.tex([tx, 0.5], 'l = ' + S.fmt(L, 2) + ',\\ r = 3', { color: K.yellow, size: 0.9 });
    var f1v = S.tex([tx, -0.7], 'S = ' + S.fmt(0.5 * L * R, 2) + ' = 3\\pi', { color: K.teal, size: 0.95 });
    var rad = S.tex([tx, -2.0], 'l = r\\theta \\Rightarrow S = \\dfrac{1}{2}\\, r^2\\theta', { color: K.orange, size: 0.9 });
    var per = S.tex([tx, 1.8], 'P = 2r + l', { color: K.yellow, size: 1.1 });
    var perv = S.tex([tx, 0.6], 'P = 6 + ' + S.fmt(L, 2) + ' = ' + S.fmt(6 + L, 2), { color: K.yellow, size: 0.95 });
    var S4 = 0.5 * 400 * PI / 4;
    var ex1 = S.tex([tx, 1.8], 'r = 20,\\ \\theta = \\dfrac{\\pi}{4}', { color: K.blue, size: 0.95 });
    var ex2 = S.tex([tx, 0.5], 'S = \\dfrac{1}{2}\\cdot 20^2 \\cdot \\dfrac{\\pi}{4} \\approx ' + S.fmt(S4, 2), { color: K.teal, size: 0.9 });
    var fin1 = S.tex([tx, 2.3], 'S = \\dfrac{\\pi r^2 n}{360}', { color: K.teal, size: 1 });
    var fin2 = S.tex([tx, 1.0], 'S = \\dfrac{1}{2}\\, l\\, r', { color: K.teal, size: 1 });
    var fin3 = S.tex([tx, -0.3], 'S = \\dfrac{1}{2}\\, r^2\\theta', { color: K.teal, size: 1 });
    var fin4 = S.tex([tx, -1.5], 'P = 2r + l', { color: K.yellow, size: 1 });

    S.step('Pizza bán kính $15$ cm cắt thành 8 miếng bằng nhau. Mỗi miếng là một <b>hình quạt tròn</b>: chiếm $\\dfrac{1}{8}$ hình tròn.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.create(circ, { dur: 1.2 }), S.create(Op, { delay: 0.5 }), S.create(sec, { delay: 1.2, dur: 1.2 }), S.create([A, Bp], { delay: 2 }), S.write(fr, { delay: 2.4 }), S.write(fr2, { delay: 3 })]);
    S.step('Hình quạt giới hạn bởi hai bán kính $OA$, $OB$ và cung $AB$ dài $l$, ứng với góc ở tâm $n^\\circ$.',
      [S.fadeOut([fr, fr2]), S.write(rr, { delay: 0.4 }), S.create(arcl, { delay: 0.5 }), S.write(lr, { delay: 1 })], { wait: 0.5 });
    S.step('Mở rộng góc: hình quạt chiếm $\\dfrac{n}{360}$ hình tròn, nên <b>diện tích tỉ lệ với $n$</b>: $S = \\dfrac{n}{360}\\,\\pi r^2$.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.write([sN, sF], { delay: 0.2 }), S.write(sP, { delay: 0.8 }), S.write(sS, { delay: 1.2 }), S.set(tN, { v: 90 }, { dur: 1.8, delay: 1.5 }), S.set(tN, { v: 240 }, { dur: 2.6, delay: 3.6 }), S.set(tN, { v: 120 }, { dur: 2, delay: 6.4 })], { wait: 0.5 });
    S.step('Cách nhìn khác: cắt hình quạt thành nhiều lát mỏng rồi duỗi cung thẳng ra, ta được <b>tam giác</b> đáy $l$, đường cao $r$.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([sN, sF, sS, sP, rr, lr, A, Bp]), S.hide(sec), S.hide(arcl), S.show(secS), S.set(circ, { opacity: 0.25 }, { dur: 0.6 }), S.transform(secS, triPts, { dur: 2.8, delay: 0.5 }),
       S.create(hR, { delay: 3.4 }), S.write([tl, th], { delay: 3.6 })], { wait: 0.5 });
    S.step('Diện tích tam giác $=\\dfrac{1}{2}\\cdot$ đáy $\\cdot$ cao, vậy $S = \\dfrac{1}{2}\\, l\\, r$. Với $l = ' + S.fmt(L, 2) + '$, $r = 3$ ta được $S = 3\\pi$, đúng bằng $\\dfrac{1}{3}$ hình tròn.',
      [S.write(f1, { delay: 0.3 }), S.write(f1n, { delay: 1 }), S.write(f1v, { delay: 1.8 }), S.indicate(secS, { delay: 2.6 })], { wait: 0.8 });
    S.step('Nếu góc đo bằng radian thì $l = r\\theta$, nên $S = \\dfrac{1}{2}\\, r^2\\theta$.',
      [S.write(rad, { delay: 0.4 }), S.indicate(rad, { delay: 1.6 })], { wait: 0.8 });
    S.step('Chu vi hình quạt gồm <b>hai bán kính cộng cung</b>: $P = 2r + l$.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([f1, f1n, f1v, rad, hR, tl, th]), S.transform(secS, secPts, { dur: 2 }), S.set(circ, { opacity: 1 }, { dur: 1 }), S.write(per, { delay: 1.5 }), S.write(perv, { delay: 2.2 })], { wait: 0.8 });
    S.step('Ví dụ: quạt giấy bán kính $20$ cm, góc mở $\\dfrac{\\pi}{4}$ rad có diện tích khoảng $' + S.fmt(S4, 2) + '$ cm$^2$.',
      [S.fadeOut([per, perv]), S.write([ex1, ex2], { delay: 0.4 }), S.indicate(ex2, { delay: 1.6 })], { wait: 0.8 });
    S.step('Tổng kết: ba công thức diện tích tương đương và chu vi hình quạt.',
      [S.fadeOut([ex1, ex2]), S.write([fin1, fin2, fin3, fin4], { delay: 0.4, dur: 1.4 }), S.indicate(fin2, { delay: 2.5 })], { wait: 1.5 });
  }
});
