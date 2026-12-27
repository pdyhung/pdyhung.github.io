/* Hoạt hình ch04: đo chiều cao cây bằng bóng nắng; hình chữ nhật vàng cắt mãi vẫn đồng dạng */
GeoAnim.register('ch04_ung_dung_dong_dang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function f(x, n) { return S.fmt(x, n === undefined ? 2 : n); }
    /* ---- Phần 1: bóng nắng ---- */
    var gy = -3.6, h = 1.6, H = 4.8, xs = -6.2, xt = -1.4;
    var tm = S.value(0.8); /* độ dốc tia nắng = chiều cao / chiều dài bóng */
    var ground = S.segment([-7.6, gy], [7.6, gy], { color: K.grey, width: 3 });
    var stake = S.segment([xs, gy], [xs, gy + h], { color: K.green, width: 6 });
    var tree = S.segment([xt, gy], [xt, gy + H], { color: K.green, width: 6 });
    var crown = S.polygon([[xt - 0.9, gy + 2.2], [xt + 0.9, gy + 2.2], [xt, gy + H + 0.5]], { color: K.green, fill: K.green, fillOpacity: 0.3, width: 2 });
    var sTop = S.point([xs, gy + h], { color: K.green, r: 4 });
    var tTop = S.point([xt, gy + H], { color: K.green, r: 4 });
    var sEnd = S.point(function () { return [xs + h / tm.s.v, gy]; }, { color: K.orange, r: 4 });
    var tEnd = S.point(function () { return [xt + H / tm.s.v, gy]; }, { color: K.orange, r: 4 });
    var shS = S.segment([xs, gy], sEnd, { color: K.orange, width: 5 });
    var shT = S.segment([xt, gy], tEnd, { color: K.orange, width: 5 });
    var rayS = S.segment(sTop, sEnd, { color: K.yellow, width: 2.5 });
    var rayT = S.segment(tTop, tEnd, { color: K.yellow, width: 2.5 });
    var triS = S.polygon(function () { return [[xs, gy], [xs, gy + h], [xs + h / tm.s.v, gy]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 0 });
    var triT = S.polygon(function () { return [[xt, gy], [xt, gy + H], [xt + H / tm.s.v, gy]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 0 });
    var angS = S.angle([xs - 1, gy], function () { return [xs + h / tm.s.v, gy]; }, sTop, { r: 0.7, color: K.pink, fill: K.pink, fillOpacity: 0.4 });
    var tH = S.tex([xt - 0.9, gy + 2.2 - 0.0], 'H = ?', { color: K.green, size: 1.1 });
    var th = S.tex([xs - 0.8, gy + h / 2], 'h = ' + f(h, 1), { color: K.green, size: 0.9 });
    var ts = S.tex(function () { return [xs + h / tm.s.v / 2, gy - 0.5]; }, function () { return 's = ' + f(h / tm.s.v, 1); }, { color: K.orange, size: 0.9 });
    var tS = S.tex(function () { return [xt + H / tm.s.v / 2, gy - 0.5]; }, function () { return 'S = ' + f(H / tm.s.v, 1); }, { color: K.orange, size: 0.9 });
    var X = -6.8, Y = 4.2;
    var tR = S.tex([-3.2, 4.2], function () { return '\\dfrac{S}{s} = ' + f((H / tm.s.v) / (h / tm.s.v)); }, { color: K.yellow, size: 1.05 });
    var tForm = S.tex([2.6, 4.2], '\\dfrac{H}{h} = \\dfrac{S}{s} \\Rightarrow H = \\dfrac{S\\,h}{s}', { color: K.yellow, size: 1.05 });
    var sNum = H / 0.8; /* S ban đầu */
    var tCalc = S.tex([4.8, 2.5], function () { return 'H = \\dfrac{' + f(sNum, 1) + '\\cdot' + f(h, 1) + '}{' + f(h / 0.8, 1) + '} = ' + f(sNum * h / (h / 0.8), 1) + '\\text{ m}'; }, { color: K.white, size: 0.95 });
    var part1 = [ground, stake, tree, crown, sTop, tTop, sEnd, tEnd, shS, shT, rayS, rayT, triS, triT, angS, tH, th, ts, tS, tR, tForm, tCalc];
    /* ---- Phần 2: hình chữ nhật vàng ---- */
    var phi = (1 + Math.sqrt(5)) / 2, hh = 4.4, ww = phi * hh;
    var x0 = -7.4, y0 = -2.2;
    var rect = S.polygon([[x0, y0], [x0 + ww, y0], [x0 + ww, y0 + hh], [x0, y0 + hh]], { color: K.blue, width: 3.5, fill: K.blue, fillOpacity: 0.12 });
    var ra = S.tex([x0 + ww / 2, y0 - 0.55], 'a', { color: K.blue });
    var rb = S.tex([x0 - 0.45, y0 + hh / 2], 'b', { color: K.blue });
    var sq = S.polygon([[x0, y0], [x0 + hh, y0], [x0 + hh, y0 + hh], [x0, y0 + hh]], { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.25 });
    var rest = S.polygon([[x0 + hh, y0], [x0 + ww, y0], [x0 + ww, y0 + hh], [x0 + hh, y0 + hh]], { color: K.yellow, width: 3.5, fill: K.yellow, fillOpacity: 0.25 });
    var tsq = S.tex([x0 + hh / 2, y0 + hh / 2], 'b \\times b', { color: K.orange, size: 1.0 });
    var trest = S.tex([x0 + (hh + ww) / 2, y0 + hh / 2], 'b \\times (a-b)', { color: K.yellow, size: 0.75 });
    var X2 = 4.4;
    var q1 = S.tex([X2, 3.5], '\\dfrac{a}{b} = ' + f(phi, 3), { color: K.blue, size: 1.05 });
    var q2 = S.tex([X2, 1.8], '\\dfrac{b}{a-b} = ' + f(hh / (ww - hh), 3), { color: K.yellow, size: 1.05 });
    var q3 = S.tex([X2, 0.2], '\\text{Hai hình đồng dạng}', { color: K.white, size: 0.9 });
    /* các hình vuông tiếp theo và đường xoắn ốc */
    var sqs = [], arcs = [];
    var R = [x0, y0, ww, hh];
    var cols = [K.orange, K.green, K.teal, K.purple, K.pink, K.red];
    for (var i = 0; i < 7; i++) {
      var x = R[0], y = R[1], w = R[2], hgt = R[3], s, c, a0, a1, nr, sx, sy;
      var m = i % 4;
      if (m === 0) { s = hgt; sx = x; sy = y; c = [x + s, y + s]; a0 = Math.PI; a1 = 1.5 * Math.PI; nr = [x + s, y, w - s, hgt]; }
      else if (m === 1) { s = w; sx = x; sy = y; c = [x, y + s]; a0 = 1.5 * Math.PI; a1 = 2 * Math.PI; nr = [x, y + s, w, hgt - s]; }
      else if (m === 2) { s = hgt; sx = x + w - s; sy = y; c = [x + w - s, y]; a0 = 0; a1 = 0.5 * Math.PI; nr = [x, y, w - s, hgt]; }
      else { s = w; sx = x; sy = y + hgt - s; c = [x + s, y + hgt - s]; a0 = 0.5 * Math.PI; a1 = Math.PI; nr = [x, y, w, hgt - s]; }
      if (i > 0) sqs.push(S.polygon([[sx, sy], [sx + s, sy], [sx + s, sy + s], [sx, sy + s]], { color: cols[i % cols.length], width: 2.5, fill: cols[i % cols.length], fillOpacity: 0.25 }));
      arcs.push(S.path(S.circlePts(c, s, a0, a1, 24), { color: K.white, width: 3.5 }));
      R = nr;
    }
    var tPhi = S.tex([X2, -1.6], '\\varphi = \\dfrac{1+\\sqrt5}{2} \\approx ' + f(phi, 3), { color: K.yellow, size: 1.2 });
    var tEq = S.tex([X2, -3.2], 'r^2 - r - 1 = 0,\\ r = \\dfrac ab', { color: K.white, size: 0.9 });

    S.step('Làm sao đo chiều cao $H$ của một cái cây mà không phải trèo? Cắm một cọc cao $h = ' + f(h, 1) + '$ m cạnh nó.',
      [S.create(ground), S.create(tree, { delay: 0.3 }), S.create(crown, { delay: 0.5 }), S.create(stake, { delay: 0.8 }), S.write(tH, { delay: 1.4 }), S.write(th, { delay: 1.6 })]);
    S.step('Nắng chiếu xuống: cọc và cây đều đổ bóng. Tia nắng song song nên cùng nghiêng một góc.',
      [S.create([sTop, tTop]), S.create([rayS, rayT], { delay: 0.5, dur: 1.4 }), S.create([shS, shT], { delay: 1.2 }), S.create([sEnd, tEnd], { delay: 1.8 }), S.write(ts, { delay: 2 }), S.write(tS, { delay: 2 })]);
    S.step('Hai tam giác vuông (cọc và bóng, cây và bóng) có góc nhọn bằng nhau, nên <b>đồng dạng</b> (g.g).',
      [S.fadeIn([triS, triT], { dur: 1 }), S.create(angS, { delay: 0.6 })]);
    S.step('Tỉ số đồng dạng cho $\\dfrac{H}{h} = \\dfrac{S}{s}$, vậy $H = \\dfrac{S\\,h}{s} = ' + f(sNum * h / (h / 0.8), 1) + '$ m.',
      [S.write(tForm), S.write(tCalc, { delay: 1.2 }), S.indicate(tCalc, { delay: 2.2 })]);
    S.step('Mặt trời thấp xuống, bóng dài ra, nhưng tỉ số $\\dfrac Ss$ vẫn không đổi.',
      [S.write(tR), S.set(tm, { v: 0.5 }, { dur: 2.4, delay: 0.6 }), S.set(tm, { v: 1.2 }, { dur: 3, delay: 3.2 })], { wait: 0.6 });
    S.step('Ví dụ khác: <b>hình chữ nhật vàng</b>. Chiều dài $a$, chiều rộng $b$.',
      [S.fadeOut(part1, { dur: 0.8 }), S.create(rect, { delay: 1, dur: 1.3 }), S.write(ra, { delay: 2 }), S.write(rb, { delay: 2.2 })]);
    S.step('Cắt đi hình vuông cạnh $b$: phần còn lại $b \\times (a-b)$ có cùng “dáng” với hình ban đầu, tức là đồng dạng.',
      [S.create(sq, { dur: 1 }), S.write(tsq, { delay: 0.6 }), S.create(rest, { delay: 1.2 }), S.write(trest, { delay: 1.6 })]);
    S.step('Đồng dạng nghĩa là $\\dfrac ab = \\dfrac{b}{a-b}$: hai tỉ số cùng bằng $' + f(phi, 3) + '$.',
      [S.write(q1), S.write(q2, { delay: 0.8 }), S.write(q3, { delay: 1.6 })]);
    S.step('Cứ cắt mãi: mỗi lần phần còn lại lại là hình chữ nhật vàng. Nối các cung ta được đường xoắn ốc vàng.',
      [S.lag(S.create(sqs), 0.5), S.lag(S.create(arcs), 0.5, 0.3)], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> đồng dạng giúp đo điều không thể đo trực tiếp, và giải thích tỉ lệ vàng $\\varphi = \\dfrac{1+\\sqrt5}{2}$.',
      [S.write(tPhi), S.write(tEq, { delay: 0.8 }), S.indicate(tPhi, { delay: 1.6 })], { wait: 1.2 });
  }
});
