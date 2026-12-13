/* Hoạt hình ch18 bài 3: sin²x + cos²x = 1 từ tam giác vuông trong đường tròn đơn vị */
GeoAnim.register('ch18_pythagore', {
  bbox: [-6.4, 4, 6.4, -4],
  build: function (S, K) {
    var PI = Math.PI, O = [-2.4, 0], R = 2.4;
    var th = S.value(0.9);
    function c() { return Math.cos(th.s.v); }
    function s() { return Math.sin(th.s.v); }
    function P() { return [O[0] + R * c(), R * s()]; }
    function F() { return [O[0] + R * c(), 0]; }
    var circ = S.circle(O, R, { color: K.muted, width: 2 });
    var axX = S.segment([O[0] - R - 0.4, 0], [O[0] + R + 0.4, 0], { color: K.muted, width: 1.5 });
    var axY = S.segment([O[0], -R - 0.4], [O[0], R + 0.4], { color: K.muted, width: 1.5 });
    var cen = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [0.4, -0.45] });
    var hyp = S.segment(O, P, { color: K.yellow, width: 3.5 });
    var legC = S.segment(O, F, { color: K.green, width: 4.5 });
    var legS = S.segment(F, P, { color: K.red, width: 4.5 });
    var Pt = S.point(P, { color: K.yellow, r: 6, label: 'P', labelDir: [0.3, 0.3] });
    var ra = S.angle(O, F, P, { right: true, r: 0.28, color: K.white, width: 1.5 });
    var l1 = S.tex(function () { return [O[0] + R * c() / 2 - 0.35 * s(), R * s() / 2 + 0.35 * c()]; }, '1', { color: K.yellow, size: 0.9 });
    var lc = S.tex(function () { return [O[0] + R * c() / 2, s() >= 0 ? -0.6 : 0.6]; }, '\\cos\\theta', { color: K.green, size: 0.85 });
    var ls = S.tex(function () { return [O[0] + R * c() + (c() >= 0 ? 0.75 : -0.75), R * s() / 2]; }, '\\sin\\theta', { color: K.red, size: 0.85 });
    var sqC = S.polygon(function () {
      var px = O[0] + R * c(), d = (s() >= 0 ? -1 : 1) * R * Math.abs(c());
      return [[O[0], 0], [px, 0], [px, d], [O[0], d]];
    }, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 1.5 });
    var sqS = S.polygon(function () {
      var px = O[0] + R * c(), e = (c() >= 0 ? 1 : -1) * R * Math.abs(s());
      return [[px, 0], [px + e, 0], [px + e, R * s()], [px, R * s()]];
    }, { color: K.red, fill: K.red, fillOpacity: 0.3, width: 1.5 });
    var x0 = 1.6;
    var rc = S.tex([x0, 3.2], function () { return '\\cos^2\\theta = ' + S.fmt(c() * c(), 3); }, { color: K.green, size: 0.95, anchor: 'left' });
    var rs = S.tex([x0, 2.4], function () { return '\\sin^2\\theta = ' + S.fmt(s() * s(), 3); }, { color: K.red, size: 0.95, anchor: 'left' });
    var barC = S.polygon(function () { var w = 4 * c() * c(); return [[x0, 1.2], [x0 + w, 1.2], [x0 + w, 1.8], [x0, 1.8]]; }, { color: K.green, fill: K.green, fillOpacity: 0.7, width: 0 });
    var barS = S.polygon(function () { var w = 4 * c() * c(); return [[x0 + w, 1.2], [x0 + 4, 1.2], [x0 + 4, 1.8], [x0 + w, 1.8]]; }, { color: K.red, fill: K.red, fillOpacity: 0.7, width: 0 });
    var frame = S.polygon([[x0, 1.2], [x0 + 4, 1.2], [x0 + 4, 1.8], [x0, 1.8]], { color: K.yellow, width: 2, dash: 6 });
    var sum = S.tex([x0, 0.6], function () { return '\\cos^2\\theta + \\sin^2\\theta = ' + S.fmt(c() * c() + s() * s(), 3); }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var big = S.tex([3.8, -0.6], '\\sin^2 x + \\cos^2 x = 1', { color: K.yellow, size: 1.1 });
    var sinV = 0.6, cosV = -Math.sqrt(1 - sinV * sinV), thApp = PI - Math.asin(sinV);
    var Q1 = S.point([O[0] - cosV * R, sinV * R], { color: K.orange, r: 6 });
    var q1t = S.text([O[0] - cosV * R + 0.2, sinV * R + 0.5], 'loại', { color: K.orange });
    var a1 = S.tex([x0, -1.5], '\\cos^2\\theta = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}', { color: K.white, size: 0.9, anchor: 'left' });
    var a2 = S.tex([x0, -2.4], '\\theta \\in \\text{II} \\Rightarrow \\cos\\theta = ' + S.fmt(cosV, 1), { color: K.green, size: 0.9, anchor: 'left' });
    var a3 = S.tex([x0, -3.3], '\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = ' + S.fmt(sinV / cosV, 2), { color: K.teal, size: 0.9, anchor: 'left' });

    S.step('Điểm $P$ chạy trên <b>đường tròn đơn vị</b> (tâm $O$, bán kính 1). Ta xét tọa độ của $P$.',
      [S.create(circ, { dur: 1.2 }), S.create([axX, axY]), S.create(cen), S.create(Pt, { delay: 0.8 })]);
    S.step('Hạ $P$ xuống trục hoành: được <b>tam giác vuông</b> có cạnh huyền $OP = 1$, hai cạnh góc vuông là $|\\cos\\theta|$ và $|\\sin\\theta|$.',
      [S.create(hyp), S.create(legC, { delay: 0.5 }), S.create(legS, { delay: 1 }), S.create(ra, { delay: 1.4 }),
       S.lag([S.write(l1), S.write(lc), S.write(ls)], 0.3, 1.2)]);
    S.step('Dựng hình vuông trên mỗi cạnh góc vuông. Các diện tích là $\\cos^2\\theta$ và $\\sin^2\\theta$, và cạnh huyền 1 nên tổng bằng $1^2$.',
      [S.fadeIn([sqC, sqS], { dur: 0.8 }), S.write(rc, { delay: 0.5 }), S.write(rs, { delay: 0.8 }),
       S.create([frame, barC, barS], { delay: 1.1 }), S.write(sum, { delay: 1.6 })]);
    S.step('Cho $P$ chạy một vòng: hai phần $\\cos^2$ (xanh lá) và $\\sin^2$ (đỏ) thay đổi, nhưng <b>tổng luôn bằng 1</b>, kể cả khi $\\cos$ hay $\\sin$ âm.',
      [S.set(th, { v: 0.9 + 2 * PI, dur: 7, ease: 'linear' })]);
    S.step('Đó chính là đẳng thức Pythagore lượng giác, đúng với mọi góc $x$.',
      [S.write(big), S.indicate(big, { delay: 1.2 })]);
    S.step('Ứng dụng: biết $\\sin\\theta = \\dfrac{3}{5}$ và $\\theta$ ở góc phần tư II. Giải $\\cos^2\\theta = \\dfrac{16}{25}$ được hai điểm; góc phần tư II có $\\cos < 0$ nên $\\cos\\theta = -\\dfrac{4}{5}$.',
      [S.set(th, { v: thApp, dur: 2.2, ease: 'inOut' }), S.fadeIn(Q1, { delay: 1.5 }), S.write(q1t, { delay: 1.8 }),
       S.write(a1, { delay: 1 }), S.write(a2, { delay: 2 }), S.write(a3, { delay: 3 })], { wait: 1 });
    S.step('Tóm lại: $\\sin^2 x + \\cos^2 x = 1$. Biết một giá trị, tìm giá trị còn lại bằng cách lấy căn rồi <b>chọn dấu theo góc phần tư</b>.',
      [S.indicate(big, { dur: 1.2 }), S.indicate(a2, { delay: 0.5 })], { wait: 1.5 });
  }
});
