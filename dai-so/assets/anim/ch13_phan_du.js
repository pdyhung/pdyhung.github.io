/* Hoạt hình ch13 bài 3: định lý phần dư P(a) và tam giác Pascal */
GeoAnim.register('ch13_phan_du', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = function (x) { return x * x * x - 2 * x * x - 5 * x + 6; };
    var X0 = -3.4, sx = 1.4, ky = 3.2;
    var gx = function (x) { return X0 + sx * x; }, gy = function (y) { return y / ky; };
    var xax = S.arrow([-7.2, 0], [1.3, 0], { color: K.grey, width: 1.5 });
    var yax = S.arrow([X0, -4.5], [X0, 4.6], { color: K.grey, width: 1.5 });
    var xl = S.tex([1.3, -0.4], 'x', { color: K.grey, size: 0.9 });
    var tk = [-2, 1, 3].map(function (r) { return S.tex([gx(r), -0.45], String(r), { color: K.grey, size: 0.8 }); });
    var gr = S.graph(function (X) { return gy(P((X - X0) / sx)); }, gx(-2.2), gx(3.6), { color: K.blue, width: 3 });
    var Pt = S.tex([5.0, 3.9], 'P(x) = x^3 - 2x^2 - 5x + 6', { color: K.blue, size: 1 });
    var a = S.value(-1);
    var A = S.point(function () { return [gx(a.s.v), gy(P(a.s.v))]; }, { color: function () { return Math.abs(P(a.s.v)) < 1e-6 ? K.green : K.orange; }, r: 6 });
    var drop = S.segment(function () { return [gx(a.s.v), 0]; }, function () { return [gx(a.s.v), gy(P(a.s.v))]; }, { color: K.orange, dash: 6, width: 2 });
    var val = S.tex([5.0, 2.6], function () { return 'a = ' + S.fmt(a.s.v, 1) + ',\\ P(a) = ' + S.fmt(P(a.s.v), 1); }, { color: K.orange, size: 1 });
    var id1 = S.tex([5.0, 1.2], 'P(x) = (x-a)\\,Q(x) + R', { color: K.white, size: 1 });
    var id2 = S.tex([5.0, 0], 'P(a) = 0\\cdot Q(a) + R = R', { color: K.yellow, size: 0.85 });
    var id3 = S.tex([5.0, -1.4], 'R = P(a)', { color: K.yellow, size: 1.4 });
    var fac = S.tex([5.0, -2.8], 'P(3) = 0 \\Rightarrow (x-3)\\ \\text{là nhân tử}', { color: K.green, size: 0.8 });
    var gfx = [xax, yax, xl, gr].concat(tk);
    // Pascal
    var rows = [], cells = [], cx = 0, y0 = 3.9, dy = 1.15, dxp = 1.5;
    for (var n = 0; n <= 5; n++) {
      var row = [];
      for (var k = 0; k <= n; k++) {
        var v = n === 0 ? 1 : (k > 0 ? rows[n - 1][k - 1] : 0) + (k < n ? rows[n - 1][k] : 0);
        row.push(v);
      }
      rows.push(row);
    }
    rows.forEach(function (row, n) {
      var line = row.map(function (v, k) {
        return S.tex([cx + (k - n / 2) * dxp, y0 - n * dy], String(v), { color: K.white, size: 1.1 });
      });
      cells.push(line);
    });
    var hdr = S.text([-6.6, 3.9], '$n=0$', { color: K.muted });
    var nlab = rows.map(function (r, n) { return S.tex([-6.4, y0 - n * dy], 'n=' + n, { color: K.muted, size: 0.8 }); });
    var sumAns = S.tex([4.6, y0 - 4 * dy], '3 + 3 = 6', { color: K.yellow, size: 1.2 });
    var ex4 = S.tex([0, -3.0], '(x+y)^4 = x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4', { color: K.white, size: 1 });
    var cb = S.tex([0, -4.2], '\\binom{4}{2} = \\dfrac{4!}{2!\\,2!} = ' + (24 / (2 * 2)), { color: K.yellow, size: 1.1 });

    S.step('Chia $P(x)=x^3-2x^2-5x+6$ cho $x-a$ thì dư bao nhiêu? Hãy nhìn đồ thị: lấy điểm trên đồ thị có hoành độ $a$.',
      [S.create(xax), S.create(yax), S.fadeIn([xl].concat(tk)), S.create(gr, { dur: 1.8 }), S.write(Pt, { delay: 1 })]);
    S.step('Cho $a$ chạy tới $2$: điểm có tung độ $P(2) = ' + P(2) + '$. Ta sẽ thấy đây chính là số dư.',
      [S.fadeIn([A, drop, val]), S.set(a, { v: 2, dur: 2.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Vì sao? Phép chia cho $x-a$ có số dư là hằng số $R$: $P(x) = (x-a)Q(x) + R$ đúng với mọi $x$.',
      [S.write(id1)]);
    S.step('Thay $x=a$: thừa số $(x-a)$ bằng $0$, chỉ còn $R$. Vậy <b>số dư $R = P(a)$</b> — không cần đặt tính chia.',
      [S.write(id2), S.write(id3, { delay: 1.2 }), S.indicate(A, { delay: 1.2 })]);
    S.step('Cho $a$ chạy tới $3$: $P(3) = ' + P(3) + '$. Điểm nằm đúng trên trục hoành, dư $0$ nên $x-3$ là <b>nhân tử</b>.',
      [S.set(a, { v: 3, dur: 2.5, ease: 'inOut' }), S.write(fac, { delay: 2.2 })]);
    S.step('Bài toán thứ hai: khai triển $(x+y)^n$. Các hệ số xếp thành <b>tam giác Pascal</b>: hai đầu là $1$.',
      [S.fadeOut([A, drop, val, id1, id2, id3, fac, Pt].concat(gfx), { dur: 0.6 }),
       S.lag(cells.map(function (l) { return S.lag(l.map(function (c) { return S.fadeIn(c, { shift: [0, 0.3] }); }), 0.08); }), 0.35, 0.8),
       S.fadeIn(nlab, { delay: 0.8 })], { wait: 0.8 });
    S.step('Mỗi số ở giữa bằng <b>tổng hai số phía trên</b>: ở hàng $4$, số $6 = 3 + 3$.',
      [S.indicate(cells[4][2], { color: K.yellow }), S.indicate(cells[3][1], { color: K.orange, delay: 0.3 }), S.indicate(cells[3][2], { color: K.orange, delay: 0.3 }), S.write(sumAns, { delay: 1 })]);
    S.step('Hàng $4$ cho hệ số của $(x+y)^4$: $1, 4, 6, 4, 1$.',
      [S.write(ex4), S.indicate(cells[4], { color: K.yellow, delay: 0.5 })]);
    S.step('Vì sao? Để có $x^2y^2$ ta chọn $2$ trong $4$ thừa số lấy $y$: $\\binom42 = 6$ cách. Hệ số = số cách chọn (tổ hợp).',
      [S.write(cb), S.indicate(cells[4][2], { color: K.green, delay: 0.5 })]);
    S.step('<b>Tóm lại:</b> số dư khi chia cho $x-a$ là $P(a)$; $(x+y)^n=\\sum\\binom nk x^{n-k}y^k$ với hệ số lấy từ hàng $n$ của tam giác Pascal.',
      [S.indicate(cb), S.indicate(ex4, { delay: 0.4 })], { wait: 1.2 });
  }
});
