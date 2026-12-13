/* Hoạt hình ch12 bài 7: phân tích 2x^2 + 7x + 3 bằng cách tách hạng tử rồi nhóm */
GeoAnim.register('ch12_nhom_hang_tu', {
  bbox: [-3.4, 7.5, 14, -3.5],
  build: function (S, K) {
  function R(x0, y0, x1, y1, c, fo) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: fo || 0.4, width: 2 }); }
  function cl(c, s) { return '\\color{' + K[c] + '}{' + s + '}'; }

    var a = 2, b = 7, c = 3, ac = a * c, m, n, i, j;
    for (i = 1; i <= ac; i++) if (ac % i === 0 && i + ac / i === b) { m = i; n = ac / i; break; }
    // 2x^2 + x + 6x + 3 = (2x + 1)(x + 3)
    var nw = n / a, X = 2.2, u = 0.6, W = X + nw * u, H = a * X + m * u;
    var tiles = [], sqs = [], strips = [], cells = [], k, r, cc;
    for (k = 0; k < a; k++) sqs.push(R(0, k * X, X, (k + 1) * X, K.blue, 0.45));
    for (r = 0; r < a; r++) for (cc = 0; cc < nw; cc++) strips.push(R(X + cc * u, r * X, X + (cc + 1) * u, (r + 1) * X, K.green, 0.45));
    var one = R(0, a * X, X, a * X + m * u, K.orange, 0.5);
    for (r = 0; r < m; r++) for (cc = 0; cc < c; cc++) cells.push(R(X + cc * u, a * X + r * u, X + (cc + 1) * u, a * X + (r + 1) * u, K.yellow, 0.5));
    var x2 = S.tex([X / 2, X], a + 'x^2', { size: 1.15 });
    var nx = S.tex([X + nw * u / 2, X], n + 'x', { size: 1.1 });
    var mx = S.tex([X / 2, a * X + m * u / 2], m === 1 ? 'x' : m + 'x', { size: 0.85 });
    var tc = S.tex([X + nw * u / 2, a * X + m * u / 2], String(c), { size: 0.9 });
    var top = S.tex([10, 6.2], a + 'x^2 + ' + b + 'x + ' + c, { size: 1.4 });
    var tac = S.tex([10, 5], 'ac = ' + a + ' \\cdot ' + c + ' = ' + ac, { size: 1.05, color: K.white });
    var tmn = S.tex([10, 3.9], 'm + n = ' + b + ',\\; mn = ' + ac + ' \\Rightarrow ' + m + ',\\, ' + n, { size: 1.05, color: K.yellow });
    var split = S.tex([10, 2.7], a + 'x^2 + ' + cl('orange', m + 'x') + ' + ' + cl('green', n + 'x') + ' + ' + c, { size: 1.15 });
    var g1 = S.polygon([[-0.1, -0.1], [X + 0.1, -0.1], [X + 0.1, H + 0.1], [-0.1, H + 0.1]], { color: K.orange, dash: 8, width: 2.5 });
    var g2 = S.polygon([[X + 0.15, -0.1], [W + 0.1, -0.1], [W + 0.1, H + 0.1], [X + 0.15, H + 0.1]], { color: K.green, dash: 8, width: 2.5 });
    var gr = S.tex([10, 1.4], 'x(' + a + 'x + ' + m + ') + ' + c + '(' + a + 'x + ' + m + ')', { size: 1.1 });
    var lw = S.tex([W / 2, -0.7], 'x + ' + c, { color: K.green, size: 0.95 }), lh = S.tex([-1.3, H / 2], a + 'x + ' + m, { color: K.blue, size: 0.95 });
    var res = S.tex([10, 0.1], '= (' + a + 'x + ' + m + ')(x + ' + c + ')', { size: 1.3, color: K.yellow });
    var xv = 2, chk = S.tex([10, -1.5], 'x = ' + xv + ':\\; ' + (a * xv * xv + b * xv + c) + ' = ' + (a * xv + m) + ' \\cdot ' + (xv + c) + ' = ' + ((a * xv + m) * (xv + c)) + ' \\;\\checkmark', { size: 0.9, color: K.green });
    S.step('Với $a \\ne 1$, như $' + a + 'x^2 + ' + b + 'x + ' + c + '$, cách đoán ngay khó hơn. Ta dùng phương pháp <b>tách rồi nhóm</b>.',
      [S.write(top)]);
    S.step('Tìm hai số $m$, $n$ có tổng bằng $b = ' + b + '$ và tích bằng $ac = ' + ac + '$: đó là $' + m + '$ và $' + n + '$.',
      [S.write(tac), S.write(tmn, { delay: 1 })]);
    S.step('Tách $' + b + 'x = ' + m + 'x + ' + n + 'x$: đa thức thành bốn hạng tử.',
      [S.write(split)]);
    S.step('Biểu diễn bằng ô: ' + a + ' ô $x^2$, ' + n + 'x gồm ' + n + ' dải, ' + (m === 1 ? 'một dải $x$' : m + ' dải') + ' và ' + c + ' ô đơn vị.',
      [S.lag(sqs.map(function (s2) { return S.fadeIn(s2); }), 0.3), S.lag(strips.map(function (s2) { return S.fadeIn(s2); }), 0.1, 0.8), S.fadeIn(one, { delay: 1.8 }), S.lag(cells.map(function (s2) { return S.fadeIn(s2); }), 0.08, 2), S.lag([S.write(x2), S.write(nx), S.write(mx), S.write(tc)], 0.2, 2.5)]);
    S.step('<b>Nhóm</b> hai hạng tử đầu và hai hạng tử cuối: mỗi nhóm có một nhân tử chung.',
      [S.create(g1), S.create(g2, { delay: 0.5 }), S.write(gr, { delay: 1 })]);
    S.step('Hai nhóm cùng có nhị thức $(' + a + 'x + ' + m + ')$ — chiều cao của hình chữ nhật. Đặt nó ra ngoài.',
      [S.write(lh), S.write(lw, { delay: 0.4 }), S.write(res, { delay: 1 })]);
    S.step('Kiểm tra bằng số: thay $x = ' + xv + '$ vào hai vế.',
      [S.write(chk)]);
    S.step('<b>Tóm lại:</b> $ax^2 + bx + c$: tìm $m + n = b$, $mn = ac$, tách $bx$ rồi nhóm. Cũng nhóm được $ax + ay + bx + by = (x + y)(a + b)$.',
      [S.indicate(res, { dur: 1.2 })], { wait: 1.5 });
  }
});
