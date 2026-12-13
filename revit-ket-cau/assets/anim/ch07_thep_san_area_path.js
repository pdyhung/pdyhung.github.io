/* Hoạt hình ch07 bài 2: Area Reinforcement (hai phương) và Path Reinforcement (thép mũ) */
GeoAnim.register('ch07_thep_san_area_path', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Lx = 3980, Ly = 3380, cv = 20, d = 8, sa = 150, sb = 200;
    var nMaj = Math.floor((Ly - 2 * cv) / sa) + 1, lMaj = Lx - 2 * cv, nMin = Math.floor((Lx - 2 * cv) / sb) + 1, lMin = Ly - 2 * cv;
    var kgm = 0.00617 * d * d, kg = (nMaj * lMaj + nMin * lMin) / 1000 * kgm, area = Lx * Ly / 1e6, ks = kg / area;
    var nPath = Math.floor(3980 / 200) + 1, kgPath = nPath * 1.0 * 0.00617 * 100;
    var k = 1.5 / 1000, cx = -3.4, w = Lx * k, h = Ly * k, X0 = cx - w / 2, X1 = cx + w / 2, Y0 = -h / 2, Y1 = h / 2, i;
    function rect(a, b, c, e) { return [[a, b], [c, b], [c, e], [a, e]]; }
    var beams = S.polygon(rect(X0 - 0.22, Y0 - 0.22, X1 + 0.22, Y1 + 0.22), { color: K.grey, width: 3 });
    var slab = S.polygon(rect(X0, Y0, X1, Y1), { color: K.white, fill: K.white, fillOpacity: 0.08, width: 2.5 });
    var tDim = S.tex([cx, Y0 - 0.6], '3980 \\times 3380', { color: K.white, size: 0.75 });
    var tName = S.tex([cx, Y1 + 0.65], '\\text{Ô sàn S1, } c = 20', { color: K.white, size: 0.8 });
    var sk = S.polygon(rect(X0 + 0.04, Y0 + 0.04, X1 - 0.04, Y1 - 0.04), { color: K.yellow, width: 2.5, dash: 8 });
    var arr = S.arrow([X0 + 0.5, Y0 + 0.35], [X0 + 1.9, Y0 + 0.35], { color: K.blue, width: 4 });
    var tArr = S.tex([X0 + 1.2, Y0 + 0.7], '\\text{Major}', { color: K.blue, size: 0.7 });
    var maj = [], mnr = [], pth = [];
    for (i = 0; i < nMaj; i++) { var y = Y0 + (cv + i * sa) * k; maj.push(S.segment([X0 + cv * k, y], [X1 - cv * k, y], { color: K.blue, width: 2 })); }
    for (i = 0; i < nMin; i++) { var x = X0 + (cv + i * sb) * k; mnr.push(S.segment([x, Y0 + cv * k], [x, Y1 - cv * k], { color: K.green, width: 2 })); }
    for (i = 0; i < nPath; i++) { var xp = X0 + (i * 200) * k; pth.push(S.segment([xp, Y1], [xp, Y1 - 1.0 * 1.5], { color: K.orange, width: 3.5 })); }
    var pathLine = S.segment([X0, Y1], [X1, Y1], { color: K.orange, width: 3, dash: 8 });
    var px = 0.9;
    var tA = S.tex([px, 4.2], '\\textbf{Area Reinforcement}', { color: K.white, size: 0.85, anchor: 'left' });
    var g1 = S.tex([px, 3.0], 'n_{\\text{Major}} = \\lfloor 3340/150 \\rfloor + 1 = ' + nMaj, { color: K.blue, size: 0.8, anchor: 'left' });
    var g2 = S.tex([px, 2.1], '\\ell = 3980 - 40 = ' + lMaj + '\\ \\text{mm}', { color: K.blue, size: 0.8, anchor: 'left' });
    var g3 = S.tex([px, 0.9], 'n_{\\text{Minor}} = \\lfloor 3940/200 \\rfloor + 1 = ' + nMin, { color: K.green, size: 0.8, anchor: 'left' });
    var g4 = S.tex([px, 0], '\\ell = 3380 - 40 = ' + lMin + '\\ \\text{mm}', { color: K.green, size: 0.8, anchor: 'left' });
    var g5 = S.tex([px, -1.3], 'm \\approx ' + S.fmt(kg, 1) + '\\ \\text{kg} \\approx ' + S.fmt(ks, 2) + '\\ \\text{kg/m}^2', { color: K.yellow, size: 0.85, anchor: 'left' });
    var h1 = S.tex([px, 4.2], '\\textbf{Path Reinforcement}', { color: K.orange, size: 0.85, anchor: 'left' });
    var h2 = S.tex([px, 3.0], 'n = \\lfloor 3980/200 \\rfloor + 1 = ' + nPath, { color: K.orange, size: 0.8, anchor: 'left' });
    var h3 = S.tex([px, 2.0], 'm = ' + nPath + ' \\cdot 1{,}0 \\cdot 0{,}617 = ' + S.fmt(kgPath, 2) + '\\ \\text{kg}', { color: K.orange, size: 0.8, anchor: 'left' });
    var cmp1 = S.text([px, -0.2], '<b>Area</b>: hai phương Major/Minor', { color: K.blue, anchor: 'left', size: 0.8 });
    var cmp2 = S.text([px, -1.2], '<b>Path</b>: thanh vuông góc đường phác', { color: K.orange, anchor: 'left', size: 0.8 });

    S.step('Một ô sàn $3980 \\times 3380$ mm cần hàng chục thanh mỗi phương: không ai đặt từng thanh bằng tay.',
      [S.create(beams), S.create(slab), S.write(tDim, { delay: 0.6 }), S.write(tName, { delay: 0.8 })]);
    S.step('<b>Area Reinforcement</b>: vẽ một đường biên phác quanh vùng, rồi đặt mũi tên <b>phương chính</b> (Major).',
      [S.create(sk), S.create(arr, { delay: 0.8 }), S.write(tArr, { delay: 1.2 }), S.write(tA, { delay: 0.5 })]);
    S.step('Thép phương chính song song trục $X$, bước $150$: $n = \\lfloor 3340/150 \\rfloor + 1 = ' + nMaj + '$ thanh, mỗi thanh dài $' + lMaj + '$ mm.',
      [S.lag(S.create(maj, { dur: 0.4 }), 0.1), S.write(g1, { delay: 1.5 }), S.write(g2, { delay: 2.3 })]);
    S.step('Thép phương phụ (Minor) vuông góc, bước $200$: $n = ' + nMin + '$ thanh, mỗi thanh dài $' + lMin + '$ mm.',
      [S.lag(S.create(mnr, { dur: 0.4 }), 0.1), S.write(g3, { delay: 1.5 }), S.write(g4, { delay: 2.3 })]);
    S.step('Khối lượng $(' + nMaj + ' \\cdot 3{,}94 + ' + nMin + ' \\cdot 3{,}34) \\cdot 0{,}39488 \\approx ' + S.fmt(kg, 1) + '$ kg, tức $' + S.fmt(ks, 2) + '$ kg/m² sàn.',
      [S.write(g5), S.indicate(g5, { delay: 1 })]);
    S.step('<b>Path Reinforcement</b> khác: đặt các thanh <b>vuông góc</b> với một đường phác, hợp với thép mũ dọc mép dầm. Thép mũ Ø10, dài $1000$ mm, bước $200$.',
      [S.fadeOut([g1, g2, g3, g4, g5, tA, tArr, arr, sk], { dur: 0.5 }), S.set(maj.concat(mnr), { opacity: 0.2, dur: 0.6 }),
       S.write(h1, { delay: 0.6 }), S.create(pathLine, { delay: 0.6 }), S.lag(S.create(pth, { dur: 0.4 }), 0.1, 1.2)]);
    S.step('Dọc đường dài $3980$ mm: $n = \\lfloor 3980/200 \\rfloor + 1 = ' + nPath + '$ thanh, nặng $' + S.fmt(kgPath, 2) + '$ kg.',
      [S.write(h2), S.write(h3, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> Area rải thép trong cả vùng theo hai phương; Path đặt thép dạng dải vuông góc đường phác. Số thanh $= \\lfloor (\\text{cạnh} - 2c)/s \\rfloor + 1$.',
      [S.set(maj.concat(mnr), { opacity: 1, dur: 0.6 }), S.fadeOut([h1, h2, h3], { dur: 0.4 }), S.write(cmp1, { delay: 0.6 }), S.write(cmp2, { delay: 1.4 })], { wait: 1.5 });
  }
});
