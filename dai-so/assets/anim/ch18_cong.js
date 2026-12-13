/* Hoạt hình ch18 bài 7: công thức cộng từ phép quay mặt phẳng (i, j quay đi góc a) */
GeoAnim.register('ch18_cong', {
  bbox: [-6.4, 4, 6.4, -4],
  build: function (S, K) {
    var PI = Math.PI, O = [-3.7, 0], R = 2.6;
    var a = PI / 4, b = PI / 6, cb = Math.cos(b), sb = Math.sin(b);
    var r = S.value(0);
    function ci() { return [Math.cos(r.s.v), Math.sin(r.s.v)]; }
    function cj() { return [-Math.sin(r.s.v), Math.cos(r.s.v)]; }
    function pos(v) { return [O[0] + R * v[0], R * v[1]]; }
    function mid() { var u = ci(), w = cj(); return [cb * u[0] + sb * w[0], cb * u[1] + sb * w[1]]; }
    function foot() { var u = ci(); return [cb * u[0], cb * u[1]]; }
    function deg() { return r.s.v * 180 / PI; }
    var circ = S.circle(O, R, { color: K.muted, width: 2 });
    var axX = S.segment([O[0] - R - 0.3, 0], [O[0] + R + 0.3, 0], { color: K.muted, width: 1.5 });
    var axY = S.segment([O[0], -R - 0.3], [O[0], R + 0.3], { color: K.muted, width: 1.5 });
    var cen = S.point(O, { color: K.white, r: 4 });
    var vi = S.arrow(O, function () { return pos(ci()); }, { color: K.green, width: 3 });
    var vj = S.arrow(O, function () { return pos(cj()); }, { color: K.red, width: 3 });
    var li = S.tex(function () { var u = ci(); return pos([1.14 * u[0], 1.14 * u[1]]); }, function () { return r.s.v > 0.01 ? 'i\'' : 'i'; }, { color: K.green, size: 0.95 });
    var lj = S.tex(function () { var u = cj(); return pos([1.14 * u[0], 1.14 * u[1]]); }, function () { return r.s.v > 0.01 ? 'j\'' : 'j'; }, { color: K.red, size: 0.95 });
    var Q0 = S.point(pos([cb, sb]), { color: K.grey, r: 4 });
    var q0t = S.tex(pos([cb * 1.13, sb * 1.13 - 0.15]), 'Q', { color: K.grey, size: 0.9 });
    var Qv = S.arrow(O, function () { return pos(mid()); }, { color: K.yellow, width: 3.5 });
    var Qp = S.point(function () { return pos(mid()); }, { color: K.yellow, r: 6 });
    var Qt = S.tex(function () { var q = mid(); return pos([q[0] * 1.14, q[1] * 1.14]); }, function () { return r.s.v > 0.01 ? 'Q\'' : 'Q'; }, { color: K.yellow, size: 0.95 });
    var d1 = S.segment(O, function () { return pos(foot()); }, { color: K.green, width: 6 });
    var d2 = S.segment(function () { return pos(foot()); }, function () { return pos(mid()); }, { color: K.red, width: 6 });
    var d1t = S.tex(function () { var f = foot(), w = cj(); return pos([f[0] * 0.78 - 0.14 * w[0], f[1] * 0.78 - 0.14 * w[1]]); }, '\\cos b', { color: K.green, size: 0.8 });
    var d2t = S.tex(function () { var f = foot(), m = mid(), u = ci(); return pos([(f[0] + m[0]) / 2 + 0.2 * u[0], (f[1] + m[1]) / 2 + 0.2 * u[1]]); }, '\\sin b', { color: K.red, size: 0.8 });
    var arcB = S.arc(O, 0.9, 0, b * 180 / PI, { color: K.orange, width: 3 });
    var bT = S.tex([O[0] + 1.25 * Math.cos(b / 2 + 0.05), 1.25 * Math.sin(b / 2 + 0.05)], 'b', { color: K.orange, size: 0.85 });
    var arcA = S.arc(O, 1.3, b * 180 / PI, function () { return b * 180 / PI + deg(); }, { color: K.purple, width: 3 });
    var aT = S.tex(function () { var ang = b + r.s.v / 2; return [O[0] + 1.62 * Math.cos(ang), 1.62 * Math.sin(ang)]; }, 'a', { color: K.purple, size: 0.85 });
    var x0 = -0.5;
    function row(y, tex, col, sz) { return S.tex([x0, y], tex, { color: col || K.white, size: sz || 0.9, anchor: 'left' }); }
    var p1 = row(3.2, 'Q = (\\cos b,\\ \\sin b)', K.white);
    var p2 = row(3.2, 'Q = \\cos b \\cdot \\textcolor{' + K.green + '}{i} + \\sin b \\cdot \\textcolor{' + K.red + '}{j}', K.white);
    var p3 = row(2.2, 'i\' = (\\cos a,\\ \\sin a)', K.green);
    var p4 = row(1.4, 'j\' = (-\\sin a,\\ \\cos a)', K.red);
    var p5 = row(0.4, 'Q\' = \\cos b \\cdot i\' + \\sin b \\cdot j\'', K.yellow);
    var p6 = row(-0.7, '\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b', K.green, 0.75);
    var p7 = row(-1.6, '\\sin(a+b) = \\sin a\\cos b + \\cos a\\sin b', K.red, 0.75);
    var s75 = Math.sin(75 * PI / 180), bad = Math.sin(PI / 4) + 0.5;
    var n1 = row(2.2, 'a = 45^{\\circ},\\ b = 30^{\\circ}', K.white);
    var n2 = row(1.2, '\\sin 75^{\\circ} = \\dfrac{\\sqrt6 + \\sqrt2}{4} \\approx ' + S.fmt(s75, 3), K.yellow);
    var n3 = row(0.1, '\\sin 45^{\\circ} + \\sin 30^{\\circ} \\approx ' + S.fmt(bad, 3) + ' \\gt 1', K.pink);
    var tn = row(-3.0, '\\tan(a+b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a\\tan b}', K.teal, 0.85);

    S.step('Điểm $Q$ trên đường tròn đơn vị ứng với góc $b = 30^{\\circ}$ có tọa độ $(\\cos b,\\ \\sin b)$. Hai vectơ cơ sở $i$, $j$ nằm trên hai trục.',
      [S.create(circ, { dur: 1.2 }), S.create([axX, axY]), S.create(cen), S.create([vi, vj], { delay: 0.5 }), S.write([li, lj], { delay: 0.8 }),
       S.fadeIn([Qp, Qt], { delay: 1 }), S.create(arcB, { delay: 1.2 }), S.write(bT, { delay: 1.4 }), S.write(p1, { delay: 1.2 })]);
    S.step('Ta phân tích $Q = \\cos b \\cdot i + \\sin b \\cdot j$: đi $\\cos b$ theo $i$ rồi $\\sin b$ theo $j$.',
      [S.create(d1), S.create(d2, { delay: 0.8 }), S.write([d1t, d2t], { delay: 1 }), S.create(Qv, { delay: 1.2 }),
       S.fadeOut(p1, { dur: 0.4 }), S.write(p2, { delay: 0.6 })]);
    S.step('Bây giờ <b>quay cả mặt phẳng</b> đi góc $a = 45^{\\circ}$. $i$ và $j$ quay theo, còn điểm $Q$ chạy tới $Q\'$ ứng với góc $a + b$.',
      [S.fadeOut(p2, { dur: 0.4 }), S.fadeIn([Q0, q0t], { dur: 0.1 }), S.create(arcA, { delay: 0.3 }), S.write(aT, { delay: 0.6 }), S.set(r, { v: a, dur: 3.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Hai vectơ cơ sở mới là $i\' = (\\cos a,\\ \\sin a)$ và $j\' = (-\\sin a,\\ \\cos a)$.',
      [S.write(p3), S.write(p4, { delay: 0.8 })]);
    S.step('Phép quay giữ nguyên cách phân tích: $Q\' = \\cos b \\cdot i\' + \\sin b \\cdot j\'$. Khai triển theo tọa độ của $i\'$, $j\'$ ta được tọa độ của $Q\'$.',
      [S.write(p5), S.indicate([d1, d2], { delay: 1 })]);
    S.step('Mặt khác $Q\' = (\\cos(a+b),\\ \\sin(a+b))$. So sánh hai tọa độ, ta có <b>công thức cộng</b>.',
      [S.write(p6, { delay: 0.2 }), S.write(p7, { delay: 1.2 }), S.indicate([Qv, Qp], { delay: 0.5 })], { wait: 1 });
    S.step('Thử với $a = 45^{\\circ}$, $b = 30^{\\circ}$: $\\sin 75^{\\circ} \\approx 0{,}966$, trong khi cộng thẳng $\\sin a + \\sin b \\approx 1{,}207$ là sai (lớn hơn 1).',
      [S.fadeOut([p3, p4, p5], { dur: 0.4 }), S.write(n1, { delay: 0.5 }), S.write(n2, { delay: 1.2 }), S.write(n3, { delay: 2.2 })], { wait: 1 });
    S.step('Tương tự có công thức cộng cho tang. Với $b \\to -b$ ta được công thức trừ. Nhớ: sin cộng thành <b>sin cos + cos sin</b>.',
      [S.write(tn), S.indicate(p7, { delay: 0.8 })], { wait: 1.5 });
  }
});
