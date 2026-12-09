/* Hoạt hình ch02 bài 5: tiệm cận ngang của f(x) = (2x² + x)/(x² + 1) */
GeoAnim.register('ch02_tiem_can_ngang', {
  bbox: [-8, 6, 8, -5], axes: true,
  build: function (S, K) {
    var f = function (x) { return (2 * x * x + x) / (x * x + 1); };
    var G = S.graph(f, -8, 8, { color: K.blue, width: 3 });
    var tr = S.value(1), tl = S.value(-1);
    var PR = S.point(function () { return [tr.s.v, f(tr.s.v)]; }, { color: K.green, r: 6 });
    var PL = S.point(function () { return [tl.s.v, f(tl.s.v)]; }, { color: K.orange, r: 6 });
    var rdR = S.tex([-7.6, 5.0], function () { return 'x = ' + S.fmt(tr.s.v, 1) + ',\\ f(x) = ' + S.fmt(f(tr.s.v), 3); }, { color: K.green, size: 0.7, anchor: 'left' });
    var rdL = S.tex([-7.6, 4.1], function () { return 'x = ' + S.fmt(tl.s.v, 1) + ',\\ f(x) = ' + S.fmt(f(tl.s.v), 3); }, { color: K.orange, size: 0.7, anchor: 'left' });
    var as = S.segment([-8, 2], [8, 2], { color: K.yellow, dash: 8, width: 2.5 });
    var asl = S.tex([6.3, 2.7], 'y = 2', { color: K.yellow, size: 0.8 });
    var lR = S.tex([-0.6, 5.0], '\\lim_{x \\to +\\infty} f(x) = 2', { color: K.green, size: 0.75, anchor: 'left' });
    var lL = S.tex([-0.6, 4.1], '\\lim_{x \\to -\\infty} f(x) = 2', { color: K.orange, size: 0.75, anchor: 'left' });
    var alg = S.tex([-7.6, -2.3], 'f(x) = \\dfrac{2 + 1/x}{1 + 1/x^2} \\to \\dfrac{2 + 0}{1 + 0} = 2', { size: 0.72, anchor: 'left' });
    var cr = S.point([2, 2], { color: K.pink, r: 6 });
    var crl = S.tex([2.3, 1.3], 'f(2) = 2', { color: K.pink, size: 0.7, anchor: 'left' });
    var s1 = S.tex([-7.6, -3.9], '\\text{Bậc tử} = \\text{bậc mẫu} \\Rightarrow y = \\dfrac{\\text{hệ số cao nhất của tử}}{\\text{hệ số cao nhất của mẫu}}', { color: K.yellow, size: 0.62, anchor: 'left' });

    S.step('Xét $f(x) = \\dfrac{2x^2 + x}{x^2 + 1}$. Ta quan tâm đồ thị khi $x$ rất lớn, tức là đi ra xa về hai phía.',
      [S.create(G, { dur: 2.5 })]);
    S.step('Cho $x$ lớn dần về bên phải: $f(x)$ càng lúc càng gần $2$.',
      [S.fadeIn(PR), S.write(rdR), S.set(tr, { v: 7.5, dur: 4, delay: 0.3, ease: 'inOut' })]);
    S.step('Ta viết $\\lim\\limits_{x \\to +\\infty} f(x) = 2$ và vẽ đường thẳng $y = 2$: đó là <b>tiệm cận ngang</b> của đồ thị.',
      [S.write(lR), S.create(as, { delay: 0.5 }), S.write(asl, { delay: 1.2 })]);
    S.step('Về bên trái, cho $x \\to -\\infty$: $f(x)$ cũng tiến về $2$, nên $y = 2$ là tiệm cận ngang ở cả hai phía.',
      [S.fadeIn(PL), S.write(rdL), S.set(tl, { v: -7.5, dur: 4, delay: 0.3, ease: 'inOut' }), S.write(lL, { delay: 3.5 })]);
    S.step('Đại số cho cùng kết quả: chia tử và mẫu cho $x^2$, các số hạng $\\dfrac{1}{x}$, $\\dfrac{1}{x^2}$ đều tiến tới $0$.',
      [S.write(alg, { dur: 2 })]);
    S.step('Đồ thị có thể <b>cắt</b> tiệm cận ngang: giải $f(x) = 2$ cho $x = 2$. Tiệm cận ngang chỉ mô tả xu hướng khi $|x|$ rất lớn.',
      [S.fadeIn(cr, { scale: 0.2 }), S.write(crl, { delay: 0.5 }), S.indicate(cr, { delay: 1 })]);
    S.step('<b>Ghi nhớ:</b> với hàm hữu tỉ có bậc tử bằng bậc mẫu, tiệm cận ngang là tỉ số hai hệ số cao nhất.',
      [S.fadeOut([PR, PL, rdR, rdL, alg, cr, crl], { dur: 0.4 }), S.write(s1, { delay: 0.5 }), S.indicate(as, { delay: 1.5 })], { wait: 1.5 });
  }
});
