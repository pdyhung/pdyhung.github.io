/* Hoạt hình ch07 bài 2: số đo cung, độ dài cung, radian */
GeoAnim.register('ch07_cung_radian', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = 2, O = [-4.6, 1.6], PI = Math.PI, x0 = -7, yb = -3.3, tx = 3.2;
    function on(d) { var a = d * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var tn = S.value(0);
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.3] });
    var A = S.point(on(0), { color: K.blue, label: 'A', labelDir: [0.35, -0.1] });
    var B = S.point(function () { return on(tn.s.v); }, { color: K.yellow, label: 'B', labelDir: [0.3, 0.35] });
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var OA = S.segment(Op, A, { color: K.orange, width: 3 });
    var OB = S.segment(Op, B, { color: K.orange, width: 3 });
    var ang = S.angle(A, Op, B, { r: 0.7, color: K.purple, fill: K.purple, fillOpacity: 0.3, ccw: true });
    var arcAB = S.arc(O, R, 0, function () { return tn.s.v; }, { color: K.yellow, width: 7 });
    var tdeg = S.tex([tx, 3.4], function () { return '\\text{sđ }\\overset{\\frown}{AB} = \\widehat{AOB} = ' + S.fmt(tn.s.v, 1) + '^\\circ'; }, { color: K.purple, size: 1.1 });
    S.step('Góc ở tâm $\\widehat{AOB}$ chắn cung $AB$. <b>Số đo cung</b> bằng số đo góc ở tâm tương ứng.',
      [S.create(circ), S.create([Op, A]), S.create(OA, { delay: 0.5 }), S.create([B, OB], { delay: 1 }), S.create([ang, arcAB], { delay: 1.4 }), S.write(tdeg, { delay: 1.6 }),
       S.set(tn, { v: 75 }, { dur: 2, delay: 1.2 })]);

    var bar = S.segment([x0, yb], function () { return [x0 + R * PI * tn.s.v / 180, yb]; }, { color: K.yellow, width: 8 });
    var bar0 = S.segment([x0, yb], [x0 + 2 * PI * R + 0.2, yb], { color: K.grey, width: 1.5 });
    var tl = S.tex([tx, 2.0], function () { return 'l = \\dfrac{\\pi r n}{180} = ' + S.fmt(R * PI * tn.s.v / 180, 2); }, { color: K.yellow, size: 1.1 });
    var tr = S.tex([tx, 0.8], 'r = ' + S.fmt(R, 0), { color: K.orange });
    var lab = S.text([x0 + 0.9, yb - 0.55], 'độ dài cung $l$ trải thẳng', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Trải thẳng cung ra: <b>độ dài cung</b> $l$ tỉ lệ với số đo $n^\\circ$. Cả vòng $360^\\circ$ dài $2\\pi r$, nên $l = \\dfrac{\\pi r n}{180}$.',
      [S.create([bar0, bar]), S.write([tl, tr], { delay: 0.6 }), S.fadeIn(lab, { delay: 1 }),
       S.set(tn, { v: 160 }, { dur: 2.2, delay: 0.6 }), S.set(tn, { v: 45 }, { dur: 2.2, delay: 3.2 })], { wait: 0.5 });

    var ticks = [];
    for (var k = 1; k <= 6; k++) (function (k) {
      ticks.push(S.segment([x0 + k * R, yb - 0.25], [x0 + k * R, yb + 0.25], { color: K.orange, width: 3, visible: function () { return R * PI * tn.s.v / 180 >= k * R - 1e-6; } }));
    })(k);
    var trad = S.tex([tx, -0.6], function () { return '\\theta = \\dfrac{l}{r} = ' + S.fmt(tn.s.v * PI / 180, 3) + '\\ \\text{rad}'; }, { color: K.pink, size: 1.1 });
    S.step('Đo cung bằng chính bán kính! Cung dài đúng $r$ ứng với góc ở tâm <b>1 radian</b>, khoảng $57{,}3^\\circ$.',
      [S.create(ticks), S.set(tn, { v: 180 / PI }, { dur: 2.5 }), S.write(trad, { delay: 1.5 }), S.indicate(arcAB, { delay: 2.6 }), S.indicate(bar, { delay: 2.6 })], { wait: 0.5 });

    S.step('Cuộn thêm: $2$ radian, $3$ radian… Cả vòng tròn chứa $2\\pi \\approx 6{,}28$ đoạn bằng bán kính, tức là $360^\\circ = 2\\pi$ rad.',
      [S.set(tn, { v: 359.99 }, { dur: 5, ease: 'linear' }), S.indicate(trad, { delay: 5.2 })], { wait: 0.5 });

    var conv = S.tex([tx, -2.0], '180^\\circ = \\pi\\ \\text{rad},\\quad \\theta_{\\text{rad}} = n\\cdot\\dfrac{\\pi}{180}', { color: K.white });
    S.step('Từ đó có quy tắc đổi đơn vị. Thử vài góc quen thuộc: $180^\\circ = \\pi$, $90^\\circ = \\dfrac{\\pi}{2}$, $60^\\circ = \\dfrac{\\pi}{3}$.',
      [S.write(conv), S.set(tn, { v: 180 }, { dur: 1.5 }), S.set(tn, { v: 90 }, { dur: 1.5, delay: 2.2 }), S.set(tn, { v: 60 }, { dur: 1.5, delay: 4.4 })], { wait: 0.5 });

    var fin = S.tex([tx, -4.25], 'l = r\\theta', { color: K.yellow, size: 1.5 });
    S.step('Tổng kết: nếu góc ở tâm là $\\theta$ radian thì cung bị chắn dài $l = r\\theta$. Công thức gọn hơn hẳn, nên radian được dùng khắp nơi.',
      [S.write(fin), S.set(tn, { v: 114.59 }, { dur: 1.5 }), S.indicate(fin, { delay: 1.2 })], { wait: 1.5 });
  }
});
