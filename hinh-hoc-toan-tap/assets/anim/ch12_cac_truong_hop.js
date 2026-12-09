/* Hoạt hình ch12 bài 2: ba trường hợp đồng dạng g.g, c.g.c, c.c.c */
GeoAnim.register('ch12_cac_truong_hop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    // tam giác 4-5-6 (AB=4, AC=5, BC=6): B ở gốc, C = (6,0), A = (2,25; 3,307)
    var ax = 2.25, ay = Math.sqrt(16 - 2.25 * 2.25), u = 0.6;
    function P(o, s, x, y) { return [o[0] + s * u * x, o[1] + s * u * y]; }
    var o1 = [-7.2, -0.4], o2 = [-1.2, -0.4], kk = S.value(1.5);
    var B = S.point(o1, { color: K.blue, label: 'B', labelDir: [-0.35, -0.35] });
    var C = S.point(P(o1, 1, 6, 0), { color: K.blue, label: 'C', labelDir: [0.35, -0.35] });
    var A = S.point(P(o1, 1, ax, ay), { color: K.blue, label: 'A', labelDir: [0, 0.4] });
    var E = S.point(o2, { color: K.green, label: 'E', labelDir: [-0.35, -0.35] });
    var F = S.point(function () { return P(o2, kk.s.v, 6, 0); }, { color: K.green, label: 'F', labelDir: [0.35, -0.35] });
    var D = S.point(function () { return P(o2, kk.s.v, ax, ay); }, { color: K.green, label: 'D', labelDir: [0, 0.4] });
    var t1 = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var t2 = S.polygon([D, E, F], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var sAB = S.segment(A, B, { color: K.yellow, width: 5 }), sAC = S.segment(A, C, { color: K.yellow, width: 5 });
    var sDE = S.segment(D, E, { color: K.yellow, width: 5 }), sDF = S.segment(D, F, { color: K.yellow, width: 5 });
    var aB = S.angle(C, B, A, { r: 0.55, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var aE = S.angle(F, E, D, { r: 0.55, color: K.orange, fill: K.orange, fillOpacity: 0.35 });
    var aC = S.angle(B, C, A, { r: 0.55, color: K.pink, fill: K.pink, fillOpacity: 0.35 });
    var aF = S.angle(E, F, D, { r: 0.55, color: K.pink, fill: K.pink, fillOpacity: 0.35 });
    var aA = S.angle(B, A, C, { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.35 });
    var aD = S.angle(E, D, F, { r: 0.55, color: K.purple, fill: K.purple, fillOpacity: 0.35 });
    var f1 = function (n) { return S.fmt(n, 1); };
    var cap1 = S.tex([-4.2, -1.5], '\\triangle ABC', { color: K.blue });
    var cap2 = S.tex([2.4, -1.5], '\\triangle DEF', { color: K.green });
    var g1 = S.tex([0, -2.6], function () { return '\\hat B = \\hat E = ' + f1(aB.measure()) + '^\\circ \\;;\\; \\hat C = \\hat F = ' + f1(aC.measure()) + '^\\circ'; }, { color: K.orange });
    var g2 = S.tex([0, -3.6], function () { return '\\hat A = \\hat D = 180^\\circ - ' + f1(aB.measure()) + '^\\circ - ' + f1(aC.measure()) + '^\\circ = ' + f1(aA.measure()) + '^\\circ'; }, { color: K.purple });
    var r1 = S.tex([0, -2.8], function () { var k = kk.s.v; return '\\dfrac{DE}{AB} = \\dfrac{DF}{AC} = \\dfrac{EF}{BC} = ' + S.fmt(k, 2); }, { color: K.yellow, size: 1.1 });
    var r2 = S.tex([0, -4.2], '\\Rightarrow\\ \\triangle ABC \\sim \\triangle DEF \\ \\text{(c.c.c)}', { color: K.white });
    var cg = S.tex([0, -2.8], '\\dfrac{DE}{AB} = \\dfrac{DF}{AC} \\ \\text{và} \\ \\hat A = \\hat D \\text{ (góc xen giữa)}', { color: K.yellow, size: 1.05 });
    var cg2 = S.tex([0, -4.2], '\\Rightarrow\\ \\triangle ABC \\sim \\triangle DEF \\ \\text{(c.g.c)}', { color: K.white });
    var gg = S.tex([0, -4.6], '\\Rightarrow\\ \\triangle ABC \\sim \\triangle DEF \\ \\text{(g.g)}', { color: K.white });

    S.step('Hai tam giác <b>cùng dáng</b> nhưng to nhỏ khác nhau. Làm sao biết chúng đồng dạng mà không phải đo cả 6 yếu tố?',
      [S.create(t1), S.create(t2, { delay: 0.5 }), S.lag([S.create(A), S.create(B), S.create(C), S.create(D), S.create(E), S.create(F)], 0.12), S.write([cap1, cap2], { delay: 1.2 })]);
    S.step('<b>g.g</b>: chỉ cần hai góc bằng nhau. Ở đây $\\hat B = \\hat E$ và $\\hat C = \\hat F$.',
      [S.create([aB, aE]), S.create([aC, aF], { delay: 0.8 }), S.write(g1, { delay: 1.4 })]);
    S.step('Tổng ba góc là $180^\\circ$ nên góc thứ ba tự động bằng nhau: ba góc đều bằng nhau, hai tam giác cùng dáng.',
      [S.create([aA, aD]), S.write(g2, { delay: 0.6 }), S.write(gg, { delay: 1.8 })], { wait: 0.8 });
    S.step('<b>c.c.c</b>: nếu ba cặp cạnh tương ứng tỉ lệ. Kéo giãn $DEF$: tỉ số đổi nhưng ba tỉ số vẫn luôn bằng nhau, và các góc không đổi.',
      [S.fadeOut([g1, g2, gg, aB, aE, aC, aF, aA, aD], { dur: 0.6 }), S.write(r1, { delay: 0.7 }), S.fadeIn(r2, { delay: 1.1 }),
       S.set(kk, { v: 1 }, { dur: 1.6, delay: 1.4 }), S.set(kk, { v: 2 }, { dur: 1.8, delay: 3.1 }), S.set(kk, { v: 1.5 }, { dur: 1.4, delay: 5 })], { wait: 0.4 });
    S.step('<b>c.g.c</b>: hai cạnh tỉ lệ ($AB$, $AC$ với $DE$, $DF$) và <b>góc xen giữa</b> hai cạnh ấy bằng nhau.',
      [S.fadeOut([r1, r2], { dur: 0.5 }), S.create([sAB, sAC, sDE, sDF], { delay: 0.3 }), S.create([aA, aD], { delay: 0.8 }), S.write(cg, { delay: 1.2 }), S.fadeIn(cg2, { delay: 1.8 })]);
    S.step('Góc <b>không xen giữa</b> thì chưa đủ. Ba cách đều cho cùng kết luận $\\triangle ABC \\sim \\triangle DEF$.',
      [S.indicate([sAB, sAC], { dur: 1.2 }), S.indicate(aA, { delay: 0.3 }), S.indicate(cg2, { delay: 0.8, dur: 1.2 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> g.g (hai góc), c.g.c (hai cạnh tỉ lệ + góc xen giữa), c.c.c (ba cạnh tỉ lệ). Từ đó suy ra các cạnh còn lại cũng tỉ lệ.',
      [S.fadeOut([sAB, sAC, sDE, sDF, aA, aD, cg], { dur: 0.5 }), S.write(r1, { delay: 0.6 }), S.indicate(t2, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
