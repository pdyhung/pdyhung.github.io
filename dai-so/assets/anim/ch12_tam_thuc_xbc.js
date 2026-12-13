/* Hoạt hình ch12 bài 6: phân tích x^2 + bx + c bằng cách xếp ô vuông thành hình chữ nhật */
GeoAnim.register('ch12_tam_thuc_xbc', {
  bbox: [-2.5, 7, 16, -4],
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    var bb = 7, cc = 12, X = 3, u = 0.7, p, q, pairs = [], d;
    for (d = 1; d * d <= cc; d++) if (cc % d === 0) pairs.push([d, cc / d]);
    for (d = 0; d < pairs.length; d++) if (pairs[d][0] + pairs[d][1] === bb) { p = pairs[d][0]; q = pairs[d][1]; }
    // p = 3, q = 4: hình chữ nhật (x + q) dài, (x + p) cao
    var sq = R(0, 0, X, X, K.blue, 0.45);
    var sqT = S.tex([X / 2, X / 2], 'x^2', { size: 1.2 });
    var bars = [], units = [], k, r, c;
    function bar(x0, y0, x1, y1) { return R(x0, y0, x1, y1, K.green, 0.45); }
    for (k = 0; k < bb; k++) bars.push(bar(0.8 * k, -3.6, 0.8 * k + u, -3.6 + X));
    for (r = 0; r < p; r++) for (c = 0; c < q; c++) units.push(R(7 + 0.75 * c, 0.4 + 0.75 * r, 7 + 0.75 * c + 0.7, 0.4 + 0.75 * r + 0.7, K.yellow, 0.5));
    var t7 = S.tex([2.8, -4.5 + 0.0], bb + ' \\text{ dải } x \\times 1', { color: K.green, size: 0.8 });
    var t12 = S.tex([8.6, -0.5], cc + ' \\text{ ô } 1 \\times 1', { color: K.yellow, size: 0.8 });
    var top = S.tex([12, 5.8], 'x^2 + ' + bb + 'x + ' + cc, { size: 1.4 });
    var w = X + q * u, h = X + p * u;
    var outline = S.polygon([[0, 0], [w, 0], [w, h], [0, h]], { color: K.white, width: 3 });
    var lw = S.tex([w / 2, -0.55], 'x + ' + q, { color: K.green, size: 0.95 });
    var lh = S.tex([-1, h / 2], 'x + ' + p, { color: K.green, size: 0.95 });
    var tgt = [];
    for (k = 0; k < q; k++) tgt.push([X + k * u, 0, X + (k + 1) * u, X]);
    for (k = 0; k < p; k++) tgt.push([0, X + k * u, X, X + (k + 1) * u]);
    var moves = bars.map(function (m, i) { var t = tgt[i]; return S.transform(m, [[t[0], t[1]], [t[2], t[1]], [t[2], t[3]], [t[0], t[3]]], { dur: 1.6 }); });
    var umoves = units.map(function (m, i) { var cc2 = i % q, rr = Math.floor(i / q); var x0 = X + cc2 * u, y0 = X + rr * u; return S.transform(m, [[x0, y0], [x0 + u, y0], [x0 + u, y0 + u], [x0, y0 + u]], { dur: 1.6 }); });
    var sumRow = S.tex([11.8, 3.8], p + ' + ' + q + ' = ' + (p + q) + ' = b', { color: K.green, size: 1.15 });
    var prodRow = S.tex([11.8, 2.6], p + ' \\cdot ' + q + ' = ' + (p * q) + ' = c', { color: K.yellow, size: 1.15 });
    var tab = pairs.map(function (pr, i) { return S.tex([11.8, 4.2 - i * 1.15], pr[0] + ' \\cdot ' + pr[1] + ' = ' + cc + ':\\;\\; ' + pr[0] + ' + ' + pr[1] + ' = ' + (pr[0] + pr[1]), { size: 0.95, color: pr[0] + pr[1] === bb ? K.yellow : K.muted }); });
    var res = S.tex([11.8, -0.2], 'x^2 + ' + bb + 'x + ' + cc + ' = (x + ' + p + ')(x + ' + q + ')', { size: 1.0, color: K.yellow });
    var rule = S.tex([11.8, -1.8], '(x + p)(x + q) = x^2 + (p + q)x + pq', { size: 0.9 });
    var neg = S.tex([11.8, -3], 'c < 0 \\Rightarrow p, q \\text{ trái dấu}', { size: 0.85, color: K.muted });
    S.step('Phân tích $x^2 + ' + bb + 'x + ' + cc + '$: ta có một ô $x \\times x$, ' + bb + ' dải $x \\times 1$ và ' + cc + ' ô đơn vị.',
      [S.fadeIn(sq), S.write(sqT, { delay: 0.5 }), S.lag(bars.map(function (m) { return S.fadeIn(m); }), 0.1, 0.6), S.lag(units.map(function (m) { return S.fadeIn(m, { scale: 0.3 }); }), 0.05, 1.2), S.write(t7, { delay: 1.5 }), S.write(t12, { delay: 1.8 }), S.write(top, { delay: 0.5 })]);
    S.step('Hãy xếp chúng thành một <b>hình chữ nhật</b>: ' + q + ' dải sang phải, ' + p + ' dải lên trên, các ô đơn vị vào góc.',
      [S.fadeOut([t7, t12], { dur: 0.4 }), S.lag(moves, 0.12), S.lag(umoves, 0.03, 1.5), S.create(outline, { delay: 3 })]);
    S.step('Hình chữ nhật có chiều dài $x + ' + q + '$ và chiều rộng $x + ' + p + '$.',
      [S.write(lw), S.write(lh, { delay: 0.3 })]);
    S.step('Nhìn vào số: ' + p + ' dải + ' + q + ' dải = ' + bb + ' dải, nên $p + q = b$; góc là $' + p + ' \\times ' + q + ' = ' + cc + '$ ô, nên $pq = c$.',
      [S.write(sumRow), S.write(prodRow, { delay: 1 }), S.indicate(prodRow, { delay: 1.8 })]);
    S.step('Làm sao tìm $p$, $q$? Liệt kê các cặp ước của $' + cc + '$ rồi chọn cặp có tổng $' + bb + '$.',
      [S.fadeOut([sumRow, prodRow], { dur: 0.4 }), S.lag(tab.map(function (m) { return S.write(m); }), 0.5, 0.5)]);
    S.step('Cặp $(' + p + ', ' + q + ')$ thỏa mãn, nên $x^2 + ' + bb + 'x + ' + cc + ' = (x + ' + p + ')(x + ' + q + ')$.',
      [S.indicate(tab[pairs.findIndex(function (pr) { return pr[0] + pr[1] === bb; })]), S.write(res, { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> tìm $p$, $q$ có tổng bằng $b$ và tích bằng $c$. Khi $c < 0$ hai số trái dấu.',
      [S.write(rule), S.write(neg, { delay: 0.8 }), S.indicate(res, { delay: 1.2 })], { wait: 1.5 });
  }
});
