/* Hoạt hình ch05: định lý Pythagore - ghép bốn tam giác vuông theo hai cách */
GeoAnim.register('ch05_pythagore', {
  bbox: [-1.4, 8.8, 15.8, -1.6],
  build: function (S, K) {
    var a = 3, b = 4, c = Math.sqrt(a * a + b * b), n = a + b;
    var frame = S.polygon([[0, 0], [n, 0], [n, n], [0, n]], { color: K.white, width: 2.5 });
    var T = [
      S.polygon([[0, 0], [b, 0], [0, a]], { color: K.white, fill: K.white, fillOpacity: 0.16, width: 2.5 }),
      S.polygon([[b, 0], [n, 0], [n, b]], { color: K.white, fill: K.white, fillOpacity: 0.16, width: 2.5 }),
      S.polygon([[n, b], [n, n], [a, n]], { color: K.white, fill: K.white, fillOpacity: 0.16, width: 2.5 }),
      S.polygon([[a, n], [0, n], [0, a]], { color: K.white, fill: K.white, fillOpacity: 0.16, width: 2.5 })
    ];
    var rt = S.angle([b, 0], [0, 0], [0, a], { right: true, r: 0.45, color: K.white, width: 2 });
    var lb = S.tex([2, -0.6], 'b = ' + b, { color: K.green, size: 0.85 });
    var la = S.tex([-0.9, 1.5], 'a = ' + a, { color: K.blue, size: 0.85 });
    var lc = S.tex([1.45, 0.95], 'c', { color: K.yellow, size: 0.9 });
    var lab = S.tex([n / 2, n + 0.7], '(a+b) = ' + n, { color: K.white, size: 0.9 });
    var hole = S.polygon([[b, 0], [n, b], [a, n], [0, a]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var hc = S.tex([n / 2, n / 2], 'c^2', { color: K.yellow, size: 1.3 });
    var sqB = S.polygon([[0, 0], [b, 0], [b, b], [0, b]], { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var sqA = S.polygon([[b, b], [n, b], [n, n], [b, n]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var tB = S.tex([b / 2, b / 2], 'b^2', { color: K.green, size: 1.2 });
    var tA = S.tex([b + a / 2, b + a / 2], 'a^2', { color: K.blue, size: 1.2 });
    var px = 11.8;
    var e1 = S.tex([px, 6.6], '(a+b)^2 - 4\\cdot\\tfrac{ab}{2} = c^2', { size: 1 });
    var area = (n * n) - 4 * a * b / 2;
    var e2 = S.tex([px, 5.2], S.fmt(n * n, 0) + ' - ' + S.fmt(4 * a * b / 2, 0) + ' = ' + S.fmt(area, 0), { color: K.yellow, size: 1.1 });
    var e3 = S.tex([px, 3.4], 'a^2 + b^2 = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b), { color: K.white, size: 1.1 });
    var e4 = S.tex([px, 1.6], 'c^2 = a^2 + b^2', { color: K.yellow, size: 1.6 });
    var lad = 1.4, hh = Math.sqrt(25 - lad * lad);
    var e5 = S.tex([px, 0.1], '\\text{thang }5\\text{ m}: \\; h = \\sqrt{5^2 - 1{,}4^2} \\approx ' + S.fmt(hh, 2), { color: K.orange, size: 0.9 });

    S.step('Lấy <b>bốn tam giác vuông bằng nhau</b>, hai cạnh góc vuông $a = 3$, $b = 4$, xếp vào một hình vuông cạnh $a + b = 7$.',
      [S.create(frame, { dur: 1.2 }), S.write(lab, { delay: 0.8 }),
       S.lag(T.map(function (t) { return S.fadeIn(t, { dur: 0.7 }); }), 0.4, 0.8), S.create(rt, { delay: 2 })]);
    S.step('Mỗi tam giác có cạnh huyền $c = \\sqrt{3^2 + 4^2} = 5$.',
      [S.lag([S.write(la), S.write(lb), S.write(lc)], 0.3)]);
    S.step('Cách xếp này chừa một khoảng trống: hình vuông nghiêng cạnh $c$, diện tích $c^2$.',
      [S.fadeOut([la, lb, lc], { dur: 0.4 }), S.create(hole, { delay: 0.3 }), S.write(hc, { delay: 1 })]);
    S.step('Diện tích khoảng trống = hình vuông lớn trừ bốn tam giác: $49 - 24 = 25$.',
      [S.write(e1), S.write(e2, { delay: 1.4 })]);
    S.step('Bây giờ trượt bốn tam giác sang cách xếp khác, vẫn trong hình vuông cũ…',
      [S.fadeOut([hole, hc], { dur: 0.5 }),
       S.transform(T[0], [[0, b], [0, n], [b, n]], { dur: 2, delay: 0.5 }),
       S.transform(T[1], [[0, b], [b, b], [b, n]], { dur: 2, delay: 0.5 }),
       S.transform(T[2], [[b, 0], [n, 0], [b, b]], { dur: 2, delay: 0.5 }),
       S.transform(T[3], [[n, 0], [n, b], [b, b]], { dur: 2, delay: 0.5 })], { wait: 0.3 });
    S.step('…phần trống bây giờ là <b>hai hình vuông</b>: cạnh $b$ (diện tích $16$) và cạnh $a$ (diện tích $9$).',
      [S.create(sqB), S.create(sqA, { delay: 0.4 }), S.write(tB, { delay: 0.8 }), S.write(tA, { delay: 1.1 }), S.write(e3, { delay: 1.4 })]);
    S.step('Cùng một hình vuông lớn, cùng bốn tam giác, nên hai phần trống bằng nhau về diện tích.',
      [S.write(e4, { delay: 0.2 }), S.indicate(e4, { delay: 1.2 })]);
    S.step('Ứng dụng: thang dài $5$ m, chân thang cách tường $1{,}4$ m thì đầu thang chạm tường ở độ cao khoảng $' + S.fmt(hh, 2) + '$ m.',
      [S.write(e5)]);
    S.step('<b>Định lý Pythagore:</b> trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông, $c^2 = a^2 + b^2$.',
      [S.indicate(e4, { dur: 1.2 }), S.indicate([sqA, sqB], { dur: 1.2 })], { wait: 1.5 });
  }
});
