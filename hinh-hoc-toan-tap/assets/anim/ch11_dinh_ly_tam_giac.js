/* Hoạt hình ch11 bài 4: tổng ba góc = 180°, góc ngoài, tam giác cân (gấp đôi), đường trung trực */
GeoAnim.register('ch11_dinh_ly_tam_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D2R = Math.PI / 180;
    function sector(c, a0, span, r) {
      var pts = [c], n = 18;
      for (var i = 0; i <= n; i++) { var a = (a0 + span * i / n) * D2R; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
      return pts;
    }
    function dir(p, q) { return Math.atan2(q[1] - p[1], q[0] - p[0]) / D2R; }
    /* ---- phần 1: tổng ba góc và góc ngoài ---- */
    var B = [-6.5, -0.5], C = [-0.5, -0.5], A = [-4, 3.5], rs = 1.3;
    var be = dir(B, A), ga = 180 - dir(C, A);                 // góc B, góc C
    var al = 180 - be - ga;                                    // góc A
    var tri = S.polygon([A, B, C], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [0, 0.45] }), pB = S.point(B, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] }), pC = S.point(C, { color: K.white, label: 'C', labelDir: [0.4, -0.35] });
    var secA = S.polygon(sector(A, dir(A, B), al, rs), { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2 });
    var secB = S.polygon(sector(B, 0, be, rs), { color: K.green, fill: K.green, fillOpacity: 0.55, width: 2 });
    var secC = S.polygon(sector(C, 180 - ga, ga, rs), { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 2 });
    function mid(c, a0, span, r) { var a = (a0 + span / 2) * D2R; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; }
    var Z = [4.5, -2.4];
    var lA = S.tex(mid(A, dir(A, B), al, 0.8), '\\alpha', { color: K.blue, size: 0.9 });
    var lB = S.tex(mid(B, 0, be, 0.8), '\\beta', { color: K.green, size: 0.9 });
    var lC = S.tex(mid(C, 180 - ga, ga, 0.8), '\\gamma', { color: K.orange, size: 0.9 });
    var base = S.segment([Z[0] - 3, Z[1]], [Z[0] + 3, Z[1]], { color: K.grey, width: 3 });
    var vals = S.tex([-3.5, -2.4], '\\alpha = ' + S.fmt(al, 1) + '^\\circ,\\; \\beta = ' + S.fmt(be, 1) + '^\\circ,\\; \\gamma = ' + S.fmt(ga, 1) + '^\\circ', { size: 0.9 });
    var sum = S.tex([4.5, -0.1], '\\alpha + \\beta + \\gamma = ' + S.fmt(al + be + ga, 0) + '^\\circ', { size: 1.2, color: K.yellow });
    var ray = S.segment(C, [3, -0.5], { color: K.white, width: 3 }), px = S.tex([3.4, -0.5], 'x', { size: 0.9 });
    var secE = S.polygon(sector(C, 0, 180 - ga, 0.9), { color: K.pink, fill: K.pink, fillOpacity: 0.45, width: 2 });
    var ext = S.tex([4.5, 2.4], '\\widehat{ACx} = 180^\\circ - \\gamma = ' + S.fmt(180 - ga, 1) + '^\\circ', { size: 0.95, color: K.pink });
    var ext2 = S.tex([4.5, 1.3], '= \\alpha + \\beta = ' + S.fmt(al + be, 1) + '^\\circ', { size: 0.95, color: K.pink });
    var s1 = [tri, pA, pB, pC, secA, secB, secC, lA, lB, lC, base, vals, sum, ray, px, secE, ext, ext2];
    /* ---- phần 2: tam giác cân, gấp đôi ---- */
    var B2 = [-6, -2.6], C2 = [2, -2.6], M = [-2, -2.6], A2 = [-2, 2.4];
    var fc = S.value(1);
    var Bf = S.point(function () { return [M[0] + (B2[0] - M[0]) * fc.s.v, B2[1]]; }, { color: K.green, show: false });
    var tri2 = S.polygon([A2, B2, C2], { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var hl = S.polygon([A2, Bf, M], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var hr = S.polygon([A2, C2, M], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var q2 = [S.point(A2, { color: K.white, label: 'A', labelDir: [0, 0.45] }), S.point(B2, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] }),
      S.point(C2, { color: K.white, label: 'C', labelDir: [0.4, -0.35] }), S.point(M, { color: K.white, label: 'M', labelDir: [0, -0.5] })];
    var tk = [S.ticks(A2, B2, 2, { color: K.yellow }), S.ticks(A2, C2, 2, { color: K.yellow })];
    var rt = S.angle(C2, M, A2, { right: true, r: 0.5, color: K.white, width: 2 });
    var aB2 = S.angle(C2, B2, A2, { r: 0.8, color: K.green, fill: K.green, fillOpacity: 0.35 }), aC2 = S.angle(A2, C2, B2, { r: 0.8, color: K.blue, fill: K.blue, fillOpacity: 0.35 });
    var iso1 = S.tex([5, 2.2], 'AB = AC', { size: 1.1, color: K.yellow });
    var iso2 = S.tex([5, 0.9], function () { return '\\widehat{B} = ' + S.fmt(aB2.measure(), 1) + '^\\circ'; }, { color: K.green });
    var iso3 = S.tex([5, -0.2], function () { return '\\widehat{C} = ' + S.fmt(aC2.measure(), 1) + '^\\circ'; }, { color: K.blue });
    var iso4 = S.tex([5, -1.4], 'AM \\perp BC', { size: 1, color: K.white });
    var s2a = [tri2, hr, hl, tk[0], tk[1]].concat(q2);
    /* ---- phần 3: đường trung trực ---- */
    var u = S.value(3.2);
    var bis = S.line([-2, -3.3], [-2, 3.6], { color: K.purple, dash: 8, width: 2.5 });
    var Pp = S.point(function () { return [-2, u.s.v]; }, { color: K.yellow, label: 'P', labelDir: [0.4, 0.3] });
    var PB = S.segment(Pp, B2, { color: K.green, width: 3 }), PC = S.segment(Pp, C2, { color: K.blue, width: 3 });
    var tb = S.tex([5, 1.8], function () { return 'PB = ' + S.fmt(Math.hypot(-2 - B2[0], u.s.v - B2[1]), 2); }, { color: K.green });
    var tc = S.tex([5, 0.6], function () { return 'PC = ' + S.fmt(Math.hypot(-2 - C2[0], u.s.v - C2[1]), 2); }, { color: K.blue });
    var lt = S.text([5, 3.2], 'trung trực của $BC$', { color: K.purple, size: 0.85 });
    /* ---- tổng kết ---- */
    var f1 = S.tex([0, 2.4], '\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ', { size: 1.4, color: K.yellow });
    var f2 = S.tex([0, 0.9], '\\text{Góc ngoài} = \\text{tổng hai góc trong không kề}', { size: 1.1 });
    var f3 = S.tex([0, -0.5], 'AB = AC \\;\\Leftrightarrow\\; \\widehat{B} = \\widehat{C}', { size: 1.2, color: K.green });
    var f4 = S.tex([0, -1.9], 'M \\in \\text{trung trực } AB \\;\\Leftrightarrow\\; MA = MB', { size: 1.2, color: K.purple });

    S.step('Một tam giác $ABC$ bất kì, với ba góc $\\alpha$, $\\beta$, $\\gamma$ tại $A$, $B$, $C$.',
      [S.create(tri, { dur: 1.2 }), S.create([pA, pB, pC], { delay: 0.8 }), S.create([secA, secB, secC], { delay: 1.4 }), S.write([lA, lB, lC], { delay: 2 }), S.write(vals, { delay: 2.4 })]);
    S.step('Xé ba góc ra rồi đặt chúng <b>kề nhau</b> quanh một điểm trên một đường thẳng…',
      [S.create(base), S.transform(secB, sector(Z, 0, be, rs), { delay: 0.5, dur: 2 }), S.transform(secA, sector(Z, be, al, rs), { delay: 0.8, dur: 2 }), S.transform(secC, sector(Z, be + al, ga, rs), { delay: 1.1, dur: 2 }),
       S.move(lB, mid(Z, 0, be, 0.8), { delay: 0.5, dur: 2 }), S.move(lA, mid(Z, be, al, 0.8), { delay: 0.8, dur: 2 }), S.move(lC, mid(Z, be + al, ga, 0.8), { delay: 1.1, dur: 2 })]);
    S.step('…ba góc lấp đầy <b>góc bẹt</b>. Vậy tổng ba góc của tam giác bằng $180^\\circ$, dù tam giác nhọn hay tù.',
      [S.write(sum), S.indicate([secA, secB, secC], { delay: 0.6 })]);
    S.step('Kéo dài $BC$ về phía $C$: <b>góc ngoài</b> $\\widehat{ACx}$ cùng bù với $\\gamma$, nên bằng $\\alpha + \\beta$.',
      [S.create(ray), S.write(px, { delay: 0.5 }), S.create(secE, { delay: 0.8 }), S.write(ext, { delay: 1.4 }), S.write(ext2, { delay: 2 })]);
    S.step('Tam giác <b>cân</b> $ABC$ có $AB = AC$. Gọi $M$ là trung điểm $BC$ và gấp nửa trái $ABM$ qua $AM$.',
      [S.fadeOut(s1, { dur: 0.6 }), S.create(tri2, { delay: 0.7 }), S.create(q2, { delay: 0.9 }), S.create(tk, { delay: 1.2 }), S.fadeIn([hr, hl], { delay: 1.5 }),
       S.set(fc, { v: -1 }, { dur: 2.2, delay: 2.4 })]);
    S.step('Hai nửa chồng khít: $\\widehat{B} = \\widehat{C}$ (góc đáy bằng nhau) và $AM \\perp BC$. Trung tuyến $AM$ cũng là đường cao, phân giác.',
      [S.create([aB2, aC2, rt]), S.write([iso1, iso2, iso3, iso4], { delay: 0.5 }), S.indicate([aB2, aC2], { delay: 1.5 })]);
    S.step('Đường $AM$ vuông góc với $BC$ tại trung điểm: đó là <b>đường trung trực</b>. Cho $P$ chạy trên nó: $PB = PC$ luôn đúng.',
      [S.fadeOut([iso1, iso2, iso3, iso4, aB2, aC2, hl, hr, tk[0], tk[1]], { dur: 0.5 }), S.create(bis, { delay: 0.6 }), S.create([Pp, PB, PC], { delay: 1 }), S.write([tb, tc, lt], { delay: 1.4 }),
       S.set(u, { v: -0.8 }, { dur: 2.2, delay: 2.2 }), S.set(u, { v: 1.8 }, { dur: 1.8, delay: 4.5 })], { wait: 0.5 });
    S.step('Tóm lại: tổng ba góc $180^\\circ$; tam giác cân có hai góc đáy bằng nhau; điểm trên trung trực cách đều hai đầu đoạn thẳng.',
      [S.fadeOut([tri2, q2, bis, Pp, PB, PC, tb, tc, lt, rt].flat(), { dur: 0.5 }), S.write(f1, { delay: 0.6 }), S.write(f2, { delay: 1.2 }), S.write(f3, { delay: 1.8 }), S.write(f4, { delay: 2.4 }), S.indicate(f1, { delay: 3 })], { wait: 1 });
  }
});
