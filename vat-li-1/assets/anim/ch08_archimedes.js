/* Hoạt hình ch08 bài 3: lực đẩy Archimedes — nguồn gốc, nổi/chìm, phần chìm, trọng lượng biểu kiến */
GeoAnim.register('ch08_archimedes', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g = 9.8, rl = 1000, yS = 1.5, yB = -4.2, xL = -7.5, xR = 0.5;
    var water = S.polygon([[xL, yS], [xR, yS], [xR, yB], [xL, yB]], { color: K.blue, fill: K.blue, fillOpacity: 0.22, width: 0 });
    var tank = S.polyline([[xL, yS + 1.4], [xL, yB], [xR, yB], [xR, yS + 1.4]], { color: K.text, width: 3 });
    var surf = S.segment([xL, yS], [xR, yS], { color: K.blue, width: 3 });
    var RX = 1.5; // cột chữ bên phải

    /* --- 1. nguồn gốc: áp suất tăng theo độ sâu --- */
    var s = 1.6, cx = -3.5, top = 0.0, bot = top - s, h1 = yS - top, h2 = yS - bot;
    var blk = S.polygon([[cx - s / 2, bot], [cx + s / 2, bot], [cx + s / 2, top], [cx - s / 2, top]], { color: K.text, fill: K.orange, fillOpacity: 0.3, width: 3 });
    var kk = 0.45;
    var a1 = S.arrow([cx, top + kk * h1], [cx, top], { color: K.orange, width: 4 });
    var a2 = S.arrow([cx, bot - kk * h2], [cx, bot], { color: K.orange, width: 4 });
    var l1 = S.tex([cx + 0.5, top + kk * h1 / 2 + 0.1], 'F_1', { color: K.orange, size: 0.95, anchor: 'left' });
    var l2 = S.tex([cx + 0.5, bot - kk * h2 / 2 - 0.1], 'F_2', { color: K.orange, size: 0.95, anchor: 'left' });
    var fa = S.arrow([cx + 1.6, bot + 0.2], [cx + 1.6, bot + 0.2 + kk * (h2 - h1)], { color: K.yellow, width: 5 });
    var fal = S.tex([cx + 1.9, bot + 0.2 + kk * (h2 - h1) / 2], 'F_A', { color: K.yellow, size: 1.1, anchor: 'left' });
    var eq1 = S.tex([RX, 3.6], 'F_A = F_2 - F_1 = \\rho g (h_2 - h_1) A', { color: K.yellow, size: 0.95, anchor: 'left' });
    var eq2 = S.tex([RX, 2.5], 'F_A = \\rho_{lỏng}\\, V_{chìm}\\, g', { color: K.yellow, size: 1.2, anchor: 'left' });

    /* --- 2. thả hai vật: nổi và chìm --- */
    var u = S.value(0), side = 1.6, rw = 600, rh = 1500;
    function fr(cy) { return Math.max(0, Math.min(1, (yS - (cy - side / 2)) / side)); }
    var cyW = function () { return -1.5 + (yS - side * (rw / rl) + side / 2 - (-1.5)) * u.s.v; };
    var cyH = function () { return -1.5 + (yB + side / 2 - (-1.5)) * u.s.v; };
    var xW = -5.6, xH = -2.4;
    function box(x, cyf, c) {
      return S.polygon(function () { var c0 = cyf(); return [[x - side / 2, c0 - side / 2], [x + side / 2, c0 - side / 2], [x + side / 2, c0 + side / 2], [x - side / 2, c0 + side / 2]]; },
        { color: K.text, fill: c, fillOpacity: 0.35, width: 3 });
    }
    var bW = box(xW, cyW, K.green), bH = box(xH, cyH, K.grey);
    var sc = 1.6;
    function vec(x, cyf, kind, rv) {
      if (kind === 'W') return S.arrow(function () { return [x, cyf()]; }, function () { return [x, cyf() - sc * rv / rl]; }, { color: K.red, width: 4 });
      return S.arrow(function () { return [x + 0.3, cyf()]; }, function () { return [x + 0.3, cyf() + sc * fr(cyf())]; }, { color: K.yellow, width: 4 });
    }
    var wW = vec(xW, cyW, 'W', rw), fW = vec(xW, cyW, 'F', rw), wH = vec(xH, cyH, 'W', rh), fH = vec(xH, cyH, 'F', rh);
    var leg = S.tex([RX, 3.6], '\\textcolor{#f87171}{W = \\rho_{vật} V g}\\ \\ \\ \\textcolor{#fde047}{F_A = \\rho_{lỏng} V_{chìm} g}', { size: 0.8, anchor: 'left' });
    var tW = S.tex([RX, 2.4], '\\rho_{vật} = ' + rw + ' < ' + rl + '\\;\\Rightarrow\\; \\textbf{nổi}', { color: K.green, size: 0.95, anchor: 'left' });
    var tH = S.tex([RX, 1.3], '\\rho_{vật} = ' + rh + ' > ' + rl + '\\;\\Rightarrow\\; \\textbf{chìm}', { color: K.text, size: 0.95, anchor: 'left' });
    var tE = S.tex([RX, 0.2], '\\rho_{vật} = ' + rl + '\\;\\Rightarrow\\; \\textbf{lơ lửng}', { color: K.teal, size: 0.95, anchor: 'left' });

    /* --- 3. phần chìm của vật nổi --- */
    var f1 = rw / rl, f2 = 917 / 1025;
    var t3 = S.tex([RX, -1.3], '\\dfrac{V_{chìm}}{V} = \\dfrac{\\rho_{vật}}{\\rho_{lỏng}} = \\dfrac{' + rw + '}{' + rl + '} = ' + S.fmt(f1 * 100, 0) + '\\%', { color: K.yellow, size: 1.0, anchor: 'left' });
    var t4 = S.tex([RX, -2.8], '\\text{Băng/nước biển: } \\dfrac{917}{1025} = ' + S.fmt(f2 * 100, 1) + '\\%', { color: K.teal, size: 0.9, anchor: 'left' });

    /* --- 4. trọng lượng biểu kiến --- */
    var W0 = 5.4, FA = 2.0, Wbk = W0 - FA, Vv = FA / (rl * g), rho = W0 / (g * Vv);
    var v = S.value(0), bs = 1.4;
    var cyS = function () { return 3.3 - 4.1 * v.s.v; };
    function frS() { return Math.max(0, Math.min(1, (yS - (cyS() - bs / 2)) / bs)); }
    var scale = S.polygon([[-4.6, 4.7], [-2.4, 4.7], [-2.4, 3.9], [-4.6, 3.9]], { color: K.text, fill: K.text, fillOpacity: 0.1, width: 3 });
    var rope = S.segment([-3.5, 3.9], function () { return [-3.5, cyS() + bs / 2]; }, { color: K.text, width: 2 });
    var obj = S.polygon(function () { var c0 = cyS(); return [[-3.5 - bs / 2, c0 - bs / 2], [-3.5 + bs / 2, c0 - bs / 2], [-3.5 + bs / 2, c0 + bs / 2], [-3.5 - bs / 2, c0 + bs / 2]]; }, { color: K.text, fill: K.orange, fillOpacity: 0.35, width: 3 });
    var read = S.tex([-3.5, 4.3], function () { return S.fmt(W0 - FA * frS(), 1) + '\\ \\text{N}'; }, { color: K.yellow, size: 0.95 });
    var wb = S.tex([RX, 3.4], 'W = ' + S.fmt(W0, 1) + '\\ \\text{N}\\ \\ (\\text{trong không khí})', { color: K.red, size: 0.9, anchor: 'left' });
    var wb2 = S.tex([RX, 2.3], 'F_A = ' + S.fmt(rl, 0) + '\\cdot ' + S.fmt(g, 1) + '\\cdot V = ' + S.fmt(FA, 1) + '\\ \\text{N}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var wb3 = S.tex([RX, 1.2], 'W_{bk} = W - F_A = ' + S.fmt(Wbk, 1) + '\\ \\text{N}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var wb4 = S.tex([RX, -0.2], 'V = ' + S.fmt(Vv * 1e6, 0) + '\\ \\text{cm}^3,\\ \\rho_{vật} = ' + S.fmt(rho, 0) + '\\ \\text{kg/m}^3', { color: K.orange, size: 0.85, anchor: 'left' });
    var sum = S.tex([RX, 3.0], '\\rho_{vật} < \\rho_{lỏng}: \\text{nổi}', { color: K.green, size: 1.0, anchor: 'left' });
    var sum2 = S.tex([RX, 1.9], '\\rho_{vật} = \\rho_{lỏng}: \\text{lơ lửng}', { color: K.teal, size: 1.0, anchor: 'left' });
    var sum3 = S.tex([RX, 0.8], '\\rho_{vật} > \\rho_{lỏng}: \\text{chìm}', { color: K.text, size: 1.0, anchor: 'left' });
    var sumF = S.tex([RX, -0.7], 'F_A = \\rho_{lỏng} V_{chìm} g', { color: K.yellow, size: 1.25, anchor: 'left' });

    S.step('Nhúng một khối hộp vào nước. Áp suất tăng theo độ sâu, nên mặt dưới chịu áp suất lớn hơn mặt trên.',
      [S.fadeIn([water, tank], { dur: 0.8 }), S.create(surf, { delay: 0.5 }), S.create(blk, { delay: 1 }), S.lag([S.create(a1), S.create(a2)], 0.6, 1.8), S.lag([S.write(l1), S.write(l2)], 0.3, 2.2)]);
    S.step('Lực đẩy lên mặt dưới $F_2$ lớn hơn lực ép xuống mặt trên $F_1$ (các lực ở mặt bên triệt tiêu): hợp lực hướng lên chính là $F_A$.',
      [S.create(fa), S.write(fal, { delay: 0.6 }), S.write(eq1, { delay: 1.2 })]);
    S.step('Tính ra $F_A = \\rho g V$: <b>lực đẩy Archimedes</b> bằng trọng lượng phần chất lỏng bị vật chiếm chỗ.',
      [S.write(eq2), S.indicate(fa, { delay: 0.8 })]);
    S.step('Nhưng vật nổi hay chìm còn phụ thuộc trọng lượng $W$. Thả khối gỗ ($' + rw + '$ kg/m³) và khối nặng ($' + rh + '$ kg/m³) cùng thể tích.',
      [S.fadeOut([blk, a1, a2, l1, l2, fa, fal, eq1, eq2], { dur: 0.5 }), S.fadeIn([bW, bH], { delay: 0.6 }), S.fadeIn([wW, fW, wH, fH, leg], { delay: 1 }), S.set(u, { v: 1, dur: 4, delay: 2, ease: 'inOut' })]);
    S.step('Gỗ có $F_A > W$ nên đi lên và nổi; khối nặng có $F_A < W$ nên chìm. Khi $\\rho_{vật} = \\rho_{lỏng}$, vật lơ lửng.',
      [S.write(tW), S.write(tH, { delay: 1 }), S.write(tE, { delay: 2 })]);
    S.step('Vật nổi nằm yên thì $F_A = W$, suy ra phần chìm $V_{chìm}/V = \\rho_{vật}/\\rho_{lỏng}$: gỗ chìm $' + S.fmt(f1 * 100, 0) + '\\%$, băng trong nước biển chìm $' + S.fmt(f2 * 100, 1) + '\\%$.',
      [S.write(t3), S.write(t4, { delay: 1.2 }), S.indicate(bW, { delay: 0.5 })]);
    S.step('Treo vật vào lực kế rồi nhúng nước: số chỉ giảm từ $W = ' + S.fmt(W0, 1) + '$ N xuống <b>trọng lượng biểu kiến</b> $W_{bk} = W - F_A = ' + S.fmt(Wbk, 1) + '$ N.',
      [S.fadeOut([bW, bH, wW, fW, wH, fH, leg, tW, tH, tE, t3, t4], { dur: 0.5 }), S.fadeIn([scale, rope, obj, read], { delay: 0.7 }), S.set(v, { v: 1, dur: 3.5, delay: 1.5, ease: 'inOut' }), S.write(wb, { delay: 0.8 }), S.write(wb2, { delay: 2.5 }), S.write(wb3, { delay: 3.5 }), S.write(wb4, { delay: 4.2 })]);
    S.step('<b>Tổng kết:</b> $F_A = \\rho_{lỏng} V_{chìm} g$, hướng lên. So sánh $\\rho_{vật}$ với $\\rho_{lỏng}$ để biết vật nổi, lơ lửng hay chìm.',
      [S.fadeOut([wb, wb2, wb3, wb4], { dur: 0.5 }), S.write(sum, { delay: 0.6 }), S.write(sum2, { delay: 1.2 }), S.write(sum3, { delay: 1.8 }), S.write(sumF, { delay: 2.4 }), S.indicate(sumF, { delay: 3.4 })], { wait: 1.5 });
  }
});
