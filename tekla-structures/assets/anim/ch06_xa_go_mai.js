/* Hoạt hình ch06 b5: xà gồ Z200 trên mái dốc — bước 1 200, xà gồ đỉnh, dY/dZ, tiết diện và sag rod */
GeoAnim.register('ch06_xa_go_mai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var half = 5900, rise = 940, Ls = Math.sqrt(half * half + rise * rise), stp = 1200;
    var th = Math.atan(rise / half), c = Math.cos(th), sn = Math.sin(th), deg = th * 180 / Math.PI;
    var nFull = Math.floor(Ls / stp) + 1, gap = Ls - (nFull - 1) * stp, nTot = nFull + (gap > 1e-6 ? 1 : 0);
    function cnt(s) { var f = Math.floor(Ls / s) + 1; return f + (Ls - (f - 1) * s > 1e-6 ? 1 : 0); }
    var k = 12 / half, x0 = -6, y0 = 0.9;
    function P(s, off) { return [x0 + s * c * k - (off || 0) * sn, y0 + s * sn * k + (off || 0) * c]; }
    var raf = S.segment(P(0), P(Ls), { color: K.white, width: 4 });
    var dh = S.segment([x0, y0], [x0 + 12, y0], { color: K.grey, width: 2, dash: 8 });
    var dv = S.segment([x0 + 12, y0], P(Ls), { color: K.grey, width: 2, dash: 8 });
    var tH = S.tex([0, y0 - 0.45], '5\\,900', { color: K.grey, size: 0.85 });
    var tV = S.tex([x0 + 12.75, y0 + rise * k / 2], '940', { color: K.grey, size: 0.85 });
    var tLs = S.tex([-2.2, y0 + 2.5], 'L = \\sqrt{5\\,900^2 + 940^2} \\approx ' + S.fmt(Ls, 1) + '\\ \\text{mm}', { color: K.white, size: 0.95 });
    var tAng = S.tex([x0 + 2.4, y0 - 0.45], S.fmt(deg, 2) + '^\\circ', { color: K.orange, size: 0.8 });
    /* xà gồ */
    function sq(s, o) {
      var h = 0.17, a = P(s - 0, 0.0), n = [-sn, c], t = [c, sn], q = [a[0], a[1]];
      return S.polygon(function () { return [[q[0] - h * t[0], q[1] - h * t[1]], [q[0] + h * t[0], q[1] + h * t[1]], [q[0] + h * t[0] + 2 * h * n[0], q[1] + h * t[1] + 2 * h * n[1]], [q[0] - h * t[0] + 2 * h * n[0], q[1] - h * t[1] + 2 * h * n[1]]]; }, o);
    }
    var pur = [], i;
    for (i = 0; i < nFull; i++) pur.push(sq(i * stp, { color: K.teal, fill: K.teal, fillOpacity: 0.7, width: 2 }));
    var ridge = sq(Ls, { color: K.red, fill: K.red, fillOpacity: 0.7, width: 2 });
    var dm = [S.arrow(P(0, -0.55), P(stp, -0.55), { color: K.yellow, width: 2 }), S.arrow(P(stp, -0.55), P(0, -0.55), { color: K.yellow, width: 2 })];
    var tdm = S.tex(P(stp / 2, -1.0), '1\\,200', { color: K.yellow, size: 0.9 });
    var lastS = (nFull - 1) * stp;
    var dg = [S.arrow(P(lastS, -0.55), P(Ls, -0.55), { color: K.red, width: 2 }), S.arrow(P(Ls, -0.55), P(lastS, -0.55), { color: K.red, width: 2 })];
    var tdg = S.tex(P((lastS + Ls) / 2, -1.0), S.fmt(gap, 1), { color: K.red, size: 0.9 });
    var tCnt = S.tex([0, -2.3], '(\\text{mỗi mái}):\\ ' + (nFull) + ' \\text{ xà gồ (bước 1 200)} + 1 \\text{ xà gồ đỉnh} = ' + nTot, { color: K.yellow, size: 1.0 });
    var tG = S.tex([0, -1.4], gap > stp ? '' : S.fmt(Ls, 1) + ' - ' + (nFull - 1) + '\\cdot1\\,200 = ' + S.fmt(gap, 1) + ' < 1\\,200', { color: K.red, size: 0.9 });
    var dY = stp * c, dZ = stp * sn;
    var tDy = S.tex([0, -3.0], 'dY = 1\\,200\\cos ' + S.fmt(deg, 2) + '^\\circ \\approx ' + S.fmt(dY, 1) + ',\\qquad dZ = 1\\,200\\sin ' + S.fmt(deg, 2) + '^\\circ \\approx ' + S.fmt(dZ, 1), { color: K.orange, size: 0.95 });
    var tDy2 = S.tex([0, -3.9], '\\text{bước nằm ngang chỉ } ' + S.fmt(dY, 1) + ' < 1\\,200', { color: K.text, size: 0.85 });
    var tAlt = S.tex([0, -4.4], '\\text{bước } 1\\,500: ' + cnt(1500) + ' \\text{ xà gồ};\\quad \\text{bước } 1\\,000: ' + cnt(1000) + ' \\text{ xà gồ}', { color: K.text, size: 0.9 });
    /* tiết diện Z200: 1 đơn vị = 80 mm */
    var u = 80, zx = -4.6, zy = -2.9, h = 200 / u, b1 = 68 / u, b2 = 62 / u, e = 20 / u;
    var zpts = [[zx + b2 - 0.0, zy - h / 2 + e], [zx + b2, zy - h / 2], [zx, zy - h / 2], [zx, zy + h / 2], [zx - b1, zy + h / 2], [zx - b1, zy + h / 2 - e]];
    zpts = [[zx - b2, zy - h / 2 + e], [zx - b2, zy - h / 2], [zx, zy - h / 2], [zx, zy + h / 2], [zx + b1, zy + h / 2], [zx + b1, zy + h / 2 - e]];
    var zsec = S.polyline(zpts, { color: K.green, width: 5 });
    var tZ = [S.tex([zx - 1.5, zy], '200', { color: K.blue, size: 0.85 }), S.tex([zx + 0.9, zy + h / 2 + 0.4], '68', { color: K.green, size: 0.8 }), S.tex([zx - 0.9, zy - h / 2 - 0.4], '62', { color: K.green, size: 0.8 }),
      S.tex([zx + b1 + 0.55, zy + h / 2 - e / 2], '20', { color: K.green, size: 0.8 })];
    var A = 2 * (200 + 68 + 62 + 20 + 20 - 8), kgm = A * 7850e-6;
    var tA1 = S.tex([2.2, -2.2], 'A = t\\,(h + b_1 + b_2 + e_1 + e_2 - 4t)', { color: K.text, size: 0.9 });
    var tA2 = S.tex([2.2, -3.1], '= 2\\,(200+68+62+20+20-8) = ' + A + '\\ \\text{mm}^2', { color: K.text, size: 0.9 });
    var tA3 = S.tex([2.2, -4.0], '\\approx ' + S.fmt(kgm, 2) + '\\ \\text{kg/m}', { color: K.yellow, size: 1.1 });
    /* sag rod */
    var rod = S.polyline(function () { return [P(0, 0.17), P(lastS, 0.17)]; }, { color: K.orange, width: 3, dash: 6 });
    var tRod = S.tex([4.2, y0 + 3.3], '\\text{thanh chống } \\varnothing12', { color: K.orange, size: 0.85 });
    var ldRod = S.segment([4.2, y0 + 3.0], P(lastS - 600, 0.4), { color: K.orange, width: 1.5 });
    var tSum = S.tex([0, y0 + 3.4], '\\lfloor L/1\\,200 \\rfloor + 1 = ' + nFull + ',\\ +1\\ \\text{xà gồ đỉnh}', { color: K.yellow, size: 1.05 });
    var low = [tCnt, tG, dm, tdm, dg, tdg, tDy, tDy2, tAlt, zsec, tZ, tA1, tA2, tA3];

    S.step('Một mái của nhà BT-02 là <b>đường dốc</b>: ngang $5\\,900$, cao $940$, nên dài dọc mái $\\approx ' + S.fmt(Ls, 1) + '$ mm, nghiêng $' + S.fmt(deg, 2) + '^\\circ$.',
      [S.create(raf, { dur: 1.2 }), S.create([dh, dv], { delay: 0.8 }), S.write([tH, tV], { delay: 1.2 }), S.write([tLs, tAng], { delay: 1.6 })]);
    S.step('Xà gồ Z200 gác lên kèo, <b>cách nhau 1 200 đo dọc mái</b>: vị trí $0;\\,1\\,200;\\,2\\,400;\\,3\\,600;\\,4\\,800$.',
      [S.fadeOut([dh, dv, tH, tV], { dur: 0.5 }), S.lag(S.create(pur, { dur: 0.5 }), 0.35, 0.6), S.create(dm, { delay: 1.2 }), S.write(tdm, { delay: 1.5 })]);
    S.step('Phần dư $' + S.fmt(Ls, 1) + ' - ' + (nFull - 1) * stp + ' = ' + S.fmt(gap, 1) + '$ chưa tới một bước, nên cần thêm một <b>xà gồ đỉnh</b> (đỏ). Mỗi mái có ' + nTot + ' xà gồ.',
      [S.create(ridge, { dur: 0.6 }), S.create(dg, { delay: 0.5 }), S.write(tdg, { delay: 0.8 }), S.write(tCnt, { delay: 1.2 })], { wait: 0.6 });
    S.step('Khi copy xà gồ, bước ngang nhỏ hơn bước dọc mái: $dY=1\\,200\\cos\\theta$, $dZ=1\\,200\\sin\\theta$. Bước $1\\,500$ cho ' + cnt(1500) + ' xà gồ, bước $1\\,000$ cho ' + cnt(1000) + '.',
      [S.fadeOut([dm, tdm, dg, tdg, tCnt], { dur: 0.5 }), S.write(tDy, { delay: 0.6 }), S.write(tDy2, { delay: 1.4 }), S.write(tAlt, { delay: 2.2 })], { wait: 0.6 });
    S.step('Mặt cắt Z200: thép mỏng $t=2$ gấp thành chữ Z, cánh $68$ và $62$, mép gấp $20$. Diện tích $A=' + A + '$ mm$^2$, nặng $\\approx ' + S.fmt(kgm, 2) + '$ kg/m.',
      [S.fadeOut([tDy, tDy2, tAlt], { dur: 0.5 }), S.create(zsec, { delay: 0.6, dur: 1 }), S.write(tZ, { delay: 1.4 }), S.write(tA1, { delay: 1.2 }), S.write(tA2, { delay: 2 }), S.write(tA3, { delay: 2.8 })], { wait: 0.6 });
    S.step('Xà gồ rất mỏng dễ xoay theo phương dốc, nên xâu <b>thanh chống (sag rod) $\\varnothing12$</b> qua các xà gồ để giữ chúng thẳng hàng.',
      [S.fadeOut([zsec, tZ, tA1, tA2, tA3], { dur: 0.5 }), S.create(rod, { delay: 0.6 }), S.write(tRod, { delay: 1 }), S.create(ldRod, { delay: 1 })], { wait: 0.6 });
    S.step('<b>Ghi nhớ:</b> số xà gồ mỗi mái $=\\lfloor L/\\text{bước}\\rfloor+1$, còn dư thì thêm xà gồ đỉnh; đo bước dọc mái, copy bằng $dY, dZ$.',
      [S.fadeOut([tRod, ldRod, rod], { dur: 0.5 }), S.write(tSum, { delay: 0.5 }), S.indicate([ridge, pur[0]], { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
