/* Hoạt hình ch10 bài 6: đọc ngược bảng đạo hàm: cos x có nguyên hàm sin x; bảng nguyên hàm */
GeoAnim.register('ch10_nguyen_ham_thuong', {
  bbox: [-2, 3.2, 8.5, -3.7], axes: false,
  build: function (S, K) {
    var T = S.value(0);
    var ax = S.arrow([-0.6, 0], [7.9, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -2.4], [0, 2.9], { color: K.muted, width: 1.5 });
    var lp = S.tex([Math.PI, -0.4], '\\pi', { color: K.muted, size: 0.8 }), l2p = S.tex([2 * Math.PI, -0.4], '2\\pi', { color: K.muted, size: 0.8 });
    var gc = S.graph(function (x) { return Math.cos(x); }, 0, 7, { color: K.blue, width: 3 });
    var gs = S.graph(function (x) { return Math.sin(x); }, 0, 7, { color: K.purple, width: 3 });
    var lc = S.tex([7.3, 1.0], '\\cos x', { color: K.blue, size: 0.9, anchor: 'left' });
    var ls = S.tex([7.3, -0.6], '\\sin x', { color: K.purple, size: 0.9, anchor: 'left' });
    var pS = S.point(function () { return [T.s.v, Math.sin(T.s.v)]; }, { color: K.purple, r: 6 });
    var tg = S.segment(function () { var x = T.s.v, m = Math.cos(x), d = 0.7 / Math.sqrt(1 + m * m); return [x - d, Math.sin(x) - m * d]; }, function () { var x = T.s.v, m = Math.cos(x), d = 0.7 / Math.sqrt(1 + m * m); return [x + d, Math.sin(x) + m * d]; }, { color: K.orange, width: 3 });
    var pC = S.point(function () { return [T.s.v, Math.cos(T.s.v)]; }, { color: K.blue, r: 6 });
    var link = S.segment(function () { return [T.s.v, Math.sin(T.s.v)]; }, function () { return [T.s.v, Math.cos(T.s.v)]; }, { color: K.yellow, dash: 6, width: 1.5 });
    var rd = S.tex([-1.8, -3.0], function () { return '\\text{hệ số góc tại } x=' + S.fmt(T.s.v, 1) + ':\\ ' + S.fmt(Math.cos(T.s.v), 2) + ' = \\cos x'; }, { color: K.orange, size: 0.85, anchor: 'left' });
    var c1 = S.tex([-1.8, 2.7], '\\int \\cos x\\,dx = \\sin x + C', { color: K.yellow, size: 1, anchor: 'left' });
    var tab = [
      ['\\int \\sin x\\,dx = -\\cos x + C', K.red],
      ['\\int e^x\\,dx = e^x + C', K.green],
      ['\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C', K.teal],
      ['\\int a^x\\,dx = \\dfrac{a^x}{\\ln a} + C', K.orange],
      ['\\int \\dfrac{1}{\\cos^2 x}\\,dx = \\tan x + C', K.pink],
      ['\\int \\dfrac{1}{1+x^2}\\,dx = \\arctan x + C', K.blue]
    ].map(function (r, i) { return S.tex([-1.5, 2.55 - 0.9 * i], r[0], { color: r[1], size: 0.85, anchor: 'left' }); });
    var lin = S.tex([-1.5, -3.0], '\\int \\cos(kx)\\,dx = \\dfrac{\\sin(kx)}{k} + C\\ (k \\ne 0)', { color: K.yellow, size: 0.9, anchor: 'left' });
    S.step('Mỗi công thức đạo hàm đọc ngược là một công thức nguyên hàm. Ta tìm nguyên hàm của $\\cos x$ (đồ thị xanh dương).',
      [S.create([ax, ay], { dur: 0.6 }), S.fadeIn([lp, l2p], { delay: 0.4 }), S.create(gc, { dur: 1.2 }), S.fadeIn(lc, { delay: 0.8 })]);
    S.step('Thử hàm $\\sin x$. Cho một điểm chạy trên đồ thị $\\sin x$, tiếp tuyến tại đó có hệ số góc là giá trị $\\cos x$ ở cùng hoành độ.',
      [S.create(gs, { dur: 1.2 }), S.fadeIn(ls, { delay: 0.8 }), S.show([pS, tg, pC, link, rd]), S.set(T, { v: 6.2, dur: 6, delay: 0.8, ease: 'linear' })]);
    S.step('Hệ số góc của $\\sin x$ luôn bằng $\\cos x$, tức $(\\sin x)\' = \\cos x$. Vậy $\\sin x$ là một nguyên hàm của $\\cos x$ và ta cộng thêm $C$.',
      [S.write(c1, { delay: 0.3 }), S.indicate(gs, { delay: 1 })]);
    S.step('Làm tương tự với các đạo hàm quen thuộc, ta được bảng nguyên hàm. Chú ý dấu trừ ở $\\sin x$.',
      [S.fadeOut([ax, ay, lp, l2p, gc, gs, lc, ls, pS, tg, pC, link, rd, c1], { dur: 0.5 }), S.lag(tab.map(function (t) { return S.write(t, { dur: 0.9 }); }), 0.55, 0.7)], { wait: 2 });
    S.step('Kiểm tra dấu trừ: $(-\\cos x)\' = -(-\\sin x) = \\sin x$. Còn $e^x$ đặc biệt: đạo hàm của nó chính là nó, nên nguyên hàm cũng là $e^x$.',
      [S.indicate(tab[0], { dur: 1.2 }), S.indicate(tab[1], { delay: 1.6, dur: 1.2 })], { wait: 1 });
    S.step('Khi biến là $kx$ thì chia thêm cho $k$, vì đạo hàm của $\\sin(kx)$ có thừa số $k$.',
      [S.write(lin, { delay: 0.2 }), S.indicate(lin, { delay: 1.2 })], { wait: 1.5 });
  }
});
