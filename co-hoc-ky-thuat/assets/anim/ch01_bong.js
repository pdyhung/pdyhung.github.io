/* Hoạt hình ch01 bài 6: hình chiếu của lực F = 5 kN lên một trục là cái bóng của nó; dấu đổi khi góc vượt 90°. */
GeoAnim.register('ch01_bong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var F = 5, k = 0.8, D = Math.PI / 180, th = S.value(40), be = S.value(0), O = [-2.4, -1.4];                      // th: góc giữa F và trục; be: góc nghiêng của trục
    var e = function () { return [Math.cos(be.s.v * D), Math.sin(be.s.v * D)]; }, di = function (p, a, v) { return [p[0] + a * v[0], p[1] + a * v[1]]; };
    var ng = function () { return di(O, k * F, [Math.cos((th.s.v + be.s.v) * D), Math.sin((th.s.v + be.s.v) * D)]); }, p = function () { return F * Math.cos(th.s.v * D); }, H = function () { return di(O, k * p(), e()); };
    var tr = S.arrow(function () { return di(O, -4.9, e()); }, function () { return di(O, 5.2, e()); }, { color: K.grey, width: 2.5 });
    var bo = S.segment(O, H, { color: K.green, width: 10 }), gi = S.segment(ng, H, { color: K.muted, width: 2, dash: 7 });
    var ee = S.arrow(O, function () { return di(O, 1, e()); }, { color: K.yellow, width: 6 }), ne = S.tex(function () { return di(di(O, 0.5, e()), -0.5, [-e()[1], e()[0]]); }, '\\vec e', { color: K.yellow, size: 0.85 });
    var lu = S.arrow(O, ng, { color: K.blue, width: 6 }), nl = S.tex(function () { var q = ng(), u = CO.unit(CO.sub(q, O)); return di(q, 0.45, u); }, '\\vec F', { color: K.blue, size: 0.95 });
    var tia = [-0.5, 0.25, 1].map(function (j) { return S.arrow(function () { return di(di(ng(), j - 0.25, e()), 1.5, [-e()[1], e()[0]]); }, function () { return di(di(ng(), j - 0.25, e()), 0.5, [-e()[1], e()[0]]); }, { color: K.yellow, width: 2 }); });
    var go = S.arc(O, 0.9, function () { return be.s.v; }, function () { return be.s.v + Math.max(0.5, th.s.v); }, { color: K.white, width: 2.5 }), nt = S.tex(function () { var a = (be.s.v + th.s.v / 2) * D; return [O[0] + 1.35 * Math.cos(a), O[1] + 1.35 * Math.sin(a)]; }, '\\theta', { color: K.white, size: 0.8, visible: function () { return th.s.v > 12; } });
    var T = function (y, t, m, z) { return S.tex([5.4, y], t, { color: m, size: z || 0.9 }); };
    var t1 = T(3.9, function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, K.white), t2 = T(2.9, function () { return 'F_\\parallel = 5\\cos\\theta = ' + S.fmt(p(), 2) + '\\text{ kN}'; }, function () { return p() < -0.005 ? K.red : K.green; });
    var fin = S.tex([0, -3.7], 'F_\\parallel = \\vec F \\cdot \\vec e = F_xe_x + F_ye_y + F_ze_z', { color: K.yellow, size: 1.05 });
    S.step('Một lực $\\vec F$ độ lớn $5$ kN và một trục. Vectơ đơn vị $\\vec e$ cho biết chiều dương của trục.', [S.create(tr), S.create(ee, { delay: 0.6 }), S.write(ne, { delay: 0.9 }), S.create(lu, { delay: 1.1 }), S.write(nl, { delay: 1.6 })]);
    S.step('Rọi đèn vuông góc với trục. Lực để lại một <b>cái bóng</b> trên trục: đó là hình chiếu của nó.', [S.create(tia), S.create(gi, { delay: 0.8 }), S.create(bo, { delay: 1.2 })]);
    S.step('Bóng là cạnh kề của góc $\\theta$, nên dài $F\\cos\\theta$.', [S.fadeOut(tia), S.create(go), S.write(nt, { delay: 0.4 }), S.write(t1, { delay: 0.6 }), S.write(t2, { delay: 1.1 })]);
    S.step('Ngả lực sát vào trục: bóng dài nhất, bằng cả lực.', [S.set(th, { v: 0 }, { dur: 2 })]);
    S.step('Dựng lực vuông góc với trục: bóng biến mất. Lực này không kéo gì dọc trục.', [S.set(th, { v: 90 }, { dur: 2.4 })]);
    S.step('Quá $90^\\circ$, bóng đổ sang phía ngược chiều $\\vec e$: hình chiếu mang <b>dấu âm</b>.', [S.set(th, { v: 140 }, { dur: 1.8 })]);
    S.step('Trục nghiêng kiểu gì cũng vậy. Quay cả hình đi, góc $\\theta$ giữ nguyên thì hình chiếu giữ nguyên.', [S.set(th, { v: 40 }, { dur: 1.4 }), S.set(be, { v: 22 }, { delay: 1.5, dur: 1.8 })]);
    S.step('Tích vô hướng tính hình chiếu thẳng từ các thành phần, <b>không cần đo góc</b>. Trong không gian, đó là lợi thế rất lớn.', [S.write(fin), S.indicate(fin, { delay: 1.8 })], { wait: 1 });
  }
});
