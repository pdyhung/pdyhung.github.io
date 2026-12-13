/* Hoạt hình ch22 bài 8: quy nạp toán học (domino) và tổng bình phương 1^2 + ... + n^2 */
GeoAnim.register('ch22_binh_phuong', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var ND = 10, w = 0.5, h = 2.4, y0 = 4.4, i;
    var th = [], dom = [], plab = [];
    for (i = 0; i < ND; i++) (function (i) {
      var px = 1.5 + 1.35 * i + w;
      th.push(S.value(0));
      dom.push(S.polygon(function () {
        var a = th[i].s.v * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
        return [[-w, 0], [0, 0], [0, h], [-w, h]].map(function (p) { return [px + p[0] * c + p[1] * s, y0 - p[0] * s + p[1] * c]; });
      }, { color: function () { return th[i].s.v > 5 ? K.green : K.blue; }, fill: function () { return th[i].s.v > 5 ? K.green : K.blue; }, fillOpacity: 0.5, width: 2 }));
      plab.push(S.tex([px - w / 2, y0 - 0.6], 'P_{' + (i + 1) + '}', { color: K.orange, size: 0.85 }));
    })(i);
    var floor = S.segment([0.8, y0], [15.2, y0], { color: K.grey, width: 2 });
    var cap1 = S.tex([8, 8.8], '\\text{Bước cơ sở: } P(1) \\text{ đúng}', { color: K.yellow, size: 1.2 });
    var cap2 = S.tex([8, 7.8], '\\text{Bước quy nạp: } P(k) \\Rightarrow P(k+1)', { color: K.green, size: 1.2 });
    var cap3 = S.tex([8, 6.8], '\\Rightarrow P(n) \\text{ đúng với mọi } n \\ge 1', { color: K.yellow, size: 1.2 });

    var N = 5, sx = 1.4, gap = 0.3, base = 1.6, u = 0.8, sq = [], sl = [], pos = [];
    var x = sx;
    for (i = 1; i <= N; i++) {
      var s = i * u;
      sq.push(S.polygon([[x, base], [x + s, base], [x + s, base + s], [x, base + s]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 }));
      sl.push(S.tex([x + s / 2, base + s / 2], i + '^2', { color: K.white, size: 0.75 + 0.05 * i }));
      x += s + gap;
    }
    function ssq(m) { var t = 0; for (var k = 1; k <= m; k++) t += k * k; return t; }
    function form(m) { return m * (m + 1) * (2 * m + 1) / 6; }
    for (i = 1; i <= 8; i++) if (ssq(i) !== form(i)) throw new Error('form');
    var run = S.value(0);
    var tot = S.tex([8, 9.0], function () {
      var m = Math.min(N, Math.max(0, Math.ceil(run.s.v - 1e-9)));
      var parts = []; for (var k = 1; k <= m; k++) parts.push(k * k);
      return m ? parts.join('+') + ' = ' + ssq(m) : '';
    }, { color: K.yellow, size: 1.2 });
    var chk = S.tex([8, 7.8], '\\dfrac{5\\cdot 6\\cdot 11}{6} = ' + form(5), { color: K.green, size: 1.15 });
    var stepQ = S.tex([8, 6.7], 'S_4 + 5^2 = ' + ssq(4) + ' + 25 = ' + ssq(5) + ' = \\dfrac{5\\cdot 6\\cdot 11}{6}', { color: K.orange, size: 1.0 });
    var fin = S.tex([8, 8.6], '\\sum_{k=1}^{n} k^2 = \\dfrac{n(n+1)(2n+1)}{6}', { color: K.yellow, size: 1.45 });

    S.step('Xếp một hàng quân domino. $P_n$ là mệnh đề “quân thứ $n$ đổ”. Làm sao biết <b>cả hàng</b> đều đổ?',
      [S.create(floor), S.lag(S.create(dom, { dur: 0.4 }), 0.12), S.lag(S.fadeIn(plab), 0.12)]);
    S.step('<b>Bước cơ sở:</b> quân đầu tiên đổ, tức $P(1)$ đúng.',
      [S.write(cap1), S.set(th[0], { v: 75, dur: 1.2, ease: 'inOut', delay: 0.6 })]);
    S.step('<b>Bước quy nạp:</b> nếu quân $k$ đổ thì nó đẩy quân $k+1$ đổ theo, với mọi $k$.',
      [S.write(cap2), S.lag(th.slice(1).map(function (t) { return S.set(t, { v: 75, dur: 0.7, ease: 'inOut' }); }), 0.55, 1)]);
    S.step('Hai bước ghép lại: $P(1)$ đúng $\\Rightarrow P(2)$ đúng $\\Rightarrow P(3)$ đúng $\\Rightarrow \\dots$ Mọi quân đều đổ!',
      [S.write(cap3), S.indicate(dom, { dur: 1.2 })]);
    S.step('Ta dùng quy nạp để chứng minh tổng bình phương. Xếp các hình vuông cạnh $1, 2, 3, 4, 5$ đơn vị.',
      [S.fadeOut([dom, plab, floor, cap1, cap2, cap3], { dur: 0.8 }), S.lag(S.create(sq, { dur: 0.6 }), 0.4, 0.9), S.lag(S.fadeIn(sl), 0.4, 0.9)]);
    S.step('Cộng diện tích dần: $1 + 4 + 9 + 16 + 25 = ' + ssq(5) + '$.',
      [S.fadeIn(tot), S.lag(sq.map(function (m) { return S.set(m, { color: K.yellow, fill: K.yellow, fillOpacity: 0.5, dur: 0.4 }); }), 0.7), S.set(run, { v: N, dur: 0.7 * N, ease: 'linear' })]);
    S.step('Công thức $\\dfrac{n(n+1)(2n+1)}{6}$ với $n = 5$ cho đúng $' + form(5) + '$. Bước quy nạp: $S_4 + 5^2$ cũng ra đúng giá trị đó.',
      [S.write(chk), S.write(stepQ, { delay: 1 })]);
    S.step('<b>Tóm lại:</b> bằng quy nạp ta chứng minh được $1^2 + 2^2 + \\dots + n^2 = \\dfrac{n(n+1)(2n+1)}{6}$ với mọi $n$.',
      [S.fadeOut([chk, stepQ, tot], { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 2 })], { wait: 1.5 });
  }
});
