/* Hoạt hình ch01 bài 5: tỉ lệ vàng — điểm vàng trên đoạn thẳng, hình chữ nhật vàng, đường xoắn, φ^2 = φ + 1, Fibonacci */
GeoAnim.register('ch01_ti_le_vang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PHI = (1 + Math.sqrt(5)) / 2, L = 10, i;
    /* ---- Pha 1: điểm vàng trên đoạn thẳng ---- */
    var y = 2.2, x0 = -5, tC = S.value(5);
    var A = S.point([x0, y], { color: K.white, label: 'A', labelDir: [0, 0.6] }), B = S.point([x0 + L, y], { color: K.white, label: 'B', labelDir: [0, 0.6] });
    var C = S.point(function () { return [x0 + tC.s.v, y]; }, { color: K.yellow, r: 6, label: 'C', labelDir: [0, 0.6] });
    var sAC = S.segment(A, C, { color: K.blue, width: 7 }), sCB = S.segment(C, B, { color: K.orange, width: 7 });
    var r1 = S.tex([-3.2, -0.4], function () { return '\\dfrac{AB}{AC} = ' + S.fmt(L / tC.s.v, 3); }, { color: K.blue, size: 1.2 });
    var r2 = S.tex([3.2, -0.4], function () { return '\\dfrac{AC}{CB} = ' + S.fmt(tC.s.v / (L - tC.s.v), 3); }, { color: K.orange, size: 1.2 });
    var eq = S.tex([0, -2.4], function () { return Math.abs(L / tC.s.v - tC.s.v / (L - tC.s.v)) < 0.0005 ? '\\text{hai tỉ số bằng nhau!}' : '\\text{chưa bằng nhau}'; }, { color: K.muted, size: 1.1 });
    var gold = L / PHI;
    var lens = S.tex([0, -3.8], 'AC = ' + S.fmt(gold, 2) + ',\\quad CB = ' + S.fmt(L - gold, 2) + ',\\quad \\dfrac{AB}{AC} = \\dfrac{AC}{CB} = \\varphi \\approx ' + S.fmt(PHI, 3), { color: K.yellow, size: 1 });
    S.step('Cho đoạn $AB = ' + L + '$ và một điểm $C$ trên đó. So sánh hai tỉ số: “cả đoạn so với phần lớn” $\\frac{AB}{AC}$ và “phần lớn so với phần nhỏ” $\\frac{AC}{CB}$.',
      [S.create([A, B], { delay: 0.2 }), S.create([sAC, sCB], { delay: 0.8 }), S.create(C, { delay: 1.2 }), S.write(r1, { delay: 1.6 }), S.write(r2, { delay: 1.8 })], { wait: 0.5 });
    S.step('Kéo $C$: hai tỉ số thay đổi nhưng hầu như luôn <b>khác nhau</b>. Có vị trí nào làm chúng bằng nhau không?',
      [S.fadeIn(eq, { delay: 0.2 }), S.set(tC, { v: 7.6 }, { dur: 2.4 }), S.set(tC, { v: 5.6 }, { dur: 2.4, delay: 2.6 })], { wait: 0.3 });
    S.step('Có đúng một vị trí: $AC \\approx 0{,}618 \\cdot AB$. Hai tỉ số cùng bằng $\\varphi \\approx ' + S.fmt(PHI, 3) + '$: đó là <b>tỉ lệ vàng</b>, và $C$ là điểm vàng.',
      [S.set(tC, { v: gold }, { dur: 2 }), S.write(lens, { delay: 2.2 }), S.indicate([r1, r2], { delay: 2.4 })], { wait: 1 });
    /* ---- Pha 2: hình chữ nhật vàng ---- */
    var h = 6, w = h * PHI, rx0 = -7.5, ry0 = -3;
    var rect = S.polygon([[rx0, ry0], [rx0 + w, ry0], [rx0 + w, ry0 + h], [rx0, ry0 + h]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.08, width: 3.5 });
    var ratio = S.tex([5.4, 2.8], '\\dfrac{\\text{dài}}{\\text{rộng}} = \\varphi', { color: K.yellow, size: 1.2 });
    /* chia dần: cắt hình vuông, phần còn lại lại là hình chữ nhật vàng */
    var cols = [K.blue, K.green, K.orange, K.purple, K.teal, K.pink];
    var r = { x0: rx0, y0: ry0, x1: rx0 + w, y1: ry0 + h }, squares = [], arcs = [];
    for (i = 0; i < 6; i++) {
      var wv = r.x1 - r.x0, hv = r.y1 - r.y0, s, sq, p0, p1, c;
      switch (i % 4) {
        case 0: s = hv; sq = [[r.x0, r.y0], [r.x0 + s, r.y0], [r.x0 + s, r.y1], [r.x0, r.y1]]; p0 = [r.x0, r.y0]; p1 = [r.x0 + s, r.y1]; c = [r.x0 + s, r.y0]; r.x0 += s; break;
        case 1: s = wv; sq = [[r.x0, r.y1 - s], [r.x1, r.y1 - s], [r.x1, r.y1], [r.x0, r.y1]]; p0 = [r.x0, r.y1]; p1 = [r.x1, r.y1 - s]; c = [r.x0, r.y1 - s]; r.y1 -= s; break;
        case 2: s = hv; sq = [[r.x1 - s, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x1 - s, r.y1]]; p0 = [r.x1, r.y1]; p1 = [r.x1 - s, r.y0]; c = [r.x1 - s, r.y1]; r.x1 -= s; break;
        default: s = wv; sq = [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y0 + s], [r.x0, r.y0 + s]]; p0 = [r.x1, r.y0]; p1 = [r.x0, r.y0 + s]; c = [r.x1, r.y0 + s]; r.y0 += s;
      }
      var a0 = Math.atan2(p0[1] - c[1], p0[0] - c[0]), a1 = Math.atan2(p1[1] - c[1], p1[0] - c[0]), dd = a1 - a0;
      while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI;
      squares.push(S.polygon(sq, { color: cols[i], fill: cols[i], fillOpacity: 0.28, width: 2.5 }));
      arcs.push(S.path(S.circlePts(c, s, a0, a0 + dd, 30), { color: K.yellow, width: 4 }));
    }
    var sqA = squares.map(function (q, k) { return S.create(q, { dur: 0.7, delay: 0.5 + k * 0.9 }); });
    var arcA = arcs.map(function (q, k) { return S.create(q, { dur: 0.7, delay: 0.9 + k * 0.9 }); });
    var old = [A, B, C, sAC, sCB, r1, r2, eq, lens];
    S.step('<b>Hình chữ nhật vàng</b>: tỉ số cạnh dài : cạnh ngắn bằng $\\varphi$. Ta cắt đi hình vuông có cạnh bằng cạnh ngắn…',
      [S.fadeOut(old, { dur: 0.8 }), S.create(rect, { delay: 0.8, dur: 1.4 }), S.write(ratio, { delay: 1.6 })], { wait: 0.5 });
    S.step('…phần còn lại <b>lại là</b> hình chữ nhật vàng! Cứ cắt mãi, các hình vuông nhỏ dần theo tỉ số $\\varphi$, và các cung nối nhau thành đường xoắn ốc vàng.',
      sqA.concat(arcA), { wait: 1 });
    /* ---- Pha 3: φ² = φ + 1 và Fibonacci ---- */
    var al1 = S.tex([5.4, 0.4], '\\varphi^2 = \\varphi + 1', { color: K.yellow, size: 1.25 });
    var al2 = S.tex([5.4, -1.0], '\\varphi = \\dfrac{1 + \\sqrt{5}}{2} \\approx ' + S.fmt(PHI, 3), { color: K.white, size: 1.05 });
    var al3 = S.tex([5.4, -2.4], '\\dfrac{1}{\\varphi} = \\varphi - 1 \\approx ' + S.fmt(PHI - 1, 3), { color: K.white, size: 1.05 });
    S.step('Vì sao? Đặt $CB = 1$, $AC = \\varphi$ thì $AB = \\varphi + 1$, và $\\dfrac{\\varphi + 1}{\\varphi} = \\varphi$, tức $\\varphi^2 = \\varphi + 1$. Giải phương trình ta được $\\varphi \\approx ' + S.fmt(PHI, 3) + '$.',
      [S.fadeOut(ratio), S.write(al1, { delay: 0.5 }), S.write(al2, { delay: 1.6 }), S.write(al3, { delay: 2.8 })], { wait: 1 });
    var fib = [1, 1], fr = [];
    while (fib.length < 8) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    var fibT = S.tex([5.4, 3.7], fib.join(',\\ ') + ',\\dots', { color: K.text, size: 0.85 });
    var fl = [];
    for (i = 4; i < 8; i++) fl.push(S.tex([5.4, 2.8 - (i - 4) * 0.85 + 0.2], '\\dfrac{' + fib[i] + '}{' + fib[i - 1] + '} = ' + S.fmt(fib[i] / fib[i - 1], 3), { color: K.teal, size: 0.85 }));
    S.step('Dãy Fibonacci $1, 1, 2, 3, 5, 8, 13, 21,\\dots$ cũng ẩn chứa tỉ lệ vàng: thương hai số liên tiếp tiến dần đến $\\varphi$.',
      [S.fadeOut([al1, al2, al3], { dur: 0.7 }), S.write(fibT, { delay: 0.8 }), S.lag(fl.map(function (x) { return S.write(x); }), 0.7, { delay: 1.6 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> $\\dfrac{AB}{AC} = \\dfrac{AC}{CB} = \\varphi = \\dfrac{1 + \\sqrt 5}{2} \\approx ' + S.fmt(PHI, 3) + '$, và $\\varphi^2 = \\varphi + 1$.',
      [S.indicate(rect, { dur: 1.2 }), S.indicate(arcs, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
