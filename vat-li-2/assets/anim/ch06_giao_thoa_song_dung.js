/* Hoạt hình ch06 bài 6: chồng chất, giao thoa hai nguồn, sóng dừng */
GeoAnim.register('ch06_giao_thoa_song_dung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI, i;
    function range(a, b, n) { var r = []; for (var q = 0; q <= n; q++) r.push(a + (b - a) * q / n); return r; }
    // ---- A: chồng chất hai sóng ----
    var xa = range(-7, 7, 140), kA = 2 * PI / 4.0, tA = S.value(0), dph = S.value(0), AM = 1.1;
    var w1 = S.path(function () { return xa.map(function (x) { return [x, 0.4 + AM * Math.sin(kA * x - tA.s.v)]; }); }, { color: K.blue, width: 3 });
    var w2 = S.path(function () { return xa.map(function (x) { return [x, 0.4 + AM * Math.sin(kA * x - tA.s.v - dph.s.v)]; }); }, { color: K.green, width: 3 });
    var ws = S.path(function () { return xa.map(function (x) { return [x, -2.2 + AM * Math.sin(kA * x - tA.s.v) + AM * Math.sin(kA * x - tA.s.v - dph.s.v)]; }); }, { color: K.yellow, width: 4 });
    var l1 = S.tex([-7.2, 2.4], 'y_1', { color: K.blue, size: 1.1 });
    var l2 = S.tex([-6.2, 2.4], 'y_2', { color: K.green, size: 1.1 });
    var ls = S.tex([-5.0, 3.7], 'y = y_1 + y_2', { color: K.yellow, size: 1.0, anchor: 'left' });
    var amp = S.tex([4.0, 3.7], function () { return 'A_{tổng} = ' + S.fmt(2 * Math.abs(Math.cos(dph.s.v / 2)), 2) + '\\,A'; }, { color: K.yellow, size: 1.05 });
    var base0 = S.segment([-7, -2.2], [7, -2.2], { color: K.muted, width: 1.5, dash: 6 });
    var partA = [w1, w2, ws, l1, l2, ls, amp, base0];
    // ---- B: hai nguồn, điểm P ----
    var lamB = 0.5, d = 2.4, D = 11.5, S1 = [-6.5, d / 2], S2 = [-6.5, -d / 2], xsc = 5, yP = S.value(0);
    function delta(y) { return Math.sqrt(D * D + (y + d / 2) * (y + d / 2)) - Math.sqrt(D * D + (y - d / 2) * (y - d / 2)); }
    var s1 = S.point(S1, { color: K.blue, r: 6, label: 'S_1', labelDir: [-0.6, 0.2] });
    var s2 = S.point(S2, { color: K.green, r: 6, label: 'S_2', labelDir: [-0.6, -0.2] });
    var P = S.point(function () { return [xsc, yP.s.v]; }, { color: K.orange, r: 7, label: 'P', labelDir: [0.5, 0.2] });
    var r1 = S.segment(s1, P, { color: K.blue, width: 2 }), r2 = S.segment(s2, P, { color: K.green, width: 2 });
    var screen = S.segment([xsc, -4.6], [xsc, 4.6], { color: K.grey, width: 3 });
    var frg = S.path(function () { return range(-4.6, 4.6, 180).map(function (y) { return [xsc + 2.4 * Math.pow(Math.cos(PI * delta(y) / lamB), 2), y]; }); }, { color: K.yellow, width: 3 });
    var dtxt = S.tex([-1.5, -3.5], function () { var dl = Math.abs(delta(yP.s.v)); return '\\Delta = |r_2 - r_1| = ' + S.fmt(dl / lamB, 2) + '\\,\\lambda'; }, { color: K.orange, size: 1.05 });
    var verd = S.tex([-1.5, -4.3], function () {
      var q = Math.abs(delta(yP.s.v)) / lamB, fr = Math.abs(q - Math.round(q));
      return fr < 0.06 ? '\\text{cực đại (tăng cường)}' : (Math.abs(fr - 0.5) < 0.06 ? '\\text{cực tiểu (triệt tiêu)}' : '\\text{ở giữa}');
    }, { color: K.yellow, size: 1.0 });
    var partB = [s1, s2, P, r1, r2, screen, frg, dtxt, verd];
    // ---- C: sóng dừng ----
    var xc = range(-6, 6, 160), kC = 2 * PI / 6, tC = S.value(0);
    var c1 = S.path(function () { return xc.map(function (x) { return [x, 1.2 * Math.sin(kC * x - tC.s.v)]; }); }, { color: K.blue, width: 2.5 });
    var c2 = S.path(function () { return xc.map(function (x) { return [x, 1.2 * Math.sin(kC * x + tC.s.v)]; }); }, { color: K.green, width: 2.5 });
    var cs = S.path(function () { return xc.map(function (x) { return [x, 2.4 * Math.sin(kC * x) * Math.cos(tC.s.v)]; }); }, { color: K.yellow, width: 4.5 });
    var lc1 = S.tex([-6.8, 3.9], '\\text{sóng tới}\\ \\rightarrow', { color: K.blue, size: 0.9, anchor: 'left' });
    var lc2 = S.tex([-6.8, 3.2], '\\leftarrow\\ \\text{sóng phản xạ}', { color: K.green, size: 0.9, anchor: 'left' });
    var nodesC = [], k0;
    for (k0 = -1; k0 <= 1; k0++) nodesC.push(S.point([k0 * 3, 0], { color: K.red, r: 5 }));
    var nlab = S.text([0, -3.8], 'các điểm đỏ luôn đứng yên: <b>nút</b>', { color: K.red, size: 0.9 });
    function harm(n) { return S.path(function () { return xc.map(function (x) { return [x, 2.3 * Math.sin(n * PI * (x + 6) / 12) * Math.cos(tC.s.v)]; }); }, { color: K.yellow, width: 4.5 }); }
    var L = 0.85, v = 340, hs = [harm(1), harm(2), harm(3)], ht = [], hp = [];
    for (i = 1; i <= 3; i++) {
      ht.push(S.tex([0, -3.4], 'n = ' + i + ':\\ \\lambda_' + i + ' = \\dfrac{2L}{' + i + '} = ' + S.fmt(2 * L / i, 3) + '\\ \\text{m},\\quad f_' + i + ' = \\dfrac{' + i + 'v}{2L} = ' + S.fmt(i * v / (2 * L), 0) + '\\ \\text{Hz}', { color: K.yellow, size: 1.05 }));
      var pts = [];
      for (k0 = 0; k0 <= i; k0++) pts.push(S.point([-6 + 12 * k0 / i, 0], { color: K.red, r: 5 }));
      hp.push(pts);
    }
    var fix1 = S.point([-6, 0], { color: K.white, r: 6 }), fix2 = S.point([6, 0], { color: K.white, r: 6 });
    var fin = S.tex([0, 4.1], 'L = n\\dfrac{\\lambda}{2},\\qquad f_n = n f_1', { color: K.white, size: 1.2 });

    S.step('Hai sóng cùng đi qua một chỗ: li độ tại đó là <b>tổng</b> hai li độ, $y = y_1 + y_2$. Đường vàng là tổng của hai sóng xanh dương và xanh lá.',
      [S.create([w1, w2], { dur: 1.2 }), S.write(l1, { delay: 0.5 }), S.write(l2, { delay: 0.7 }), S.create(base0, { delay: 1 }), S.create(ws, { delay: 1.4, dur: 1.2 }), S.write(ls, { delay: 1.8 }),
       S.set(tA, { v: 2 * PI }, { dur: 4, ease: 'linear' })], { wait: 0.3 });
    S.step('Hai sóng <b>cùng pha</b>: đỉnh gặp đỉnh, sóng tổng có biên độ gấp đôi, $A_{tổng} = 2A$. Đó là sự <b>tăng cường</b>.',
      [S.write(amp), S.set(tA, { v: 3 * PI }, { dur: 2, ease: 'linear' }), S.indicate(ws, { delay: 0.5 })]);
    S.step('Lệch pha $\\pi$ (ngược pha): đỉnh gặp đáy, hai sóng <b>triệt tiêu</b>, tổng bằng $0$. Hiệu pha tùy ý cho biên độ $2A\\left|\\cos\\dfrac{\\Delta\\varphi}{2}\\right|$.',
      [S.set(dph, { v: PI }, { dur: 3 }), S.set(tA, { v: 4.5 * PI }, { dur: 3, ease: 'linear' })], { wait: 0.8 });
    S.step('Hai nguồn kết hợp $S_1$, $S_2$ cùng pha. Tại điểm $P$ trên màn, hai sóng đi hai quãng đường $r_1$, $r_2$ khác nhau, nên lệch pha vì <b>hiệu đường đi</b> $\\Delta$.',
      [S.fadeOut(partA, { dur: 0.5 }), S.create([s1, s2]), S.create(screen, { delay: 0.5 }), S.create(P, { delay: 0.8 }), S.create([r1, r2], { delay: 1 }), S.write(dtxt, { delay: 1.4 })]);
    S.step('Dời $P$ dọc màn. Khi $\\Delta = m\\lambda$ hai sóng cùng pha: <b>cực đại</b>; khi $\\Delta = (m + \\tfrac12)\\lambda$ ngược pha: <b>cực tiểu</b>. Đường cong vàng là độ sáng/biên độ trên màn.',
      [S.write(verd, { delay: 0.3 }), S.create(frg, { delay: 0.3, dur: 1.5 }), S.set(yP, { v: 4.0 }, { dur: 7, delay: 1.5, ease: 'linear' })], { wait: 0.5 });
    S.step('Cho hai sóng <b>ngược chiều</b> chồng lên nhau: sóng tới (xanh dương) và sóng phản xạ (xanh lá). Tổng (vàng) không còn "chạy" mà chỉ dao động tại chỗ: đó là <b>sóng dừng</b>.',
      [S.fadeOut(partB, { dur: 0.5 }), S.create([c1, c2], { delay: 0.6 }), S.write([lc1, lc2], { delay: 0.8 }), S.create(cs, { delay: 1.4, dur: 1.2 }),
       S.lag(nodesC.map(function (p) { return S.create(p); }), 0.2, 2.8), S.write(nlab, { delay: 3.2 }), S.set(tC, { v: 4 * PI }, { dur: 6, ease: 'linear' })], { wait: 0.3 });
    S.step('Dây dài $L$ có hai đầu cố định (hai nút). Chỉ những sóng có $L = n\\lambda/2$ mới tồn tại. Với $L = 0{,}85$ m và $v = 340$ m/s, $n = 1$ cho $f_1 = ' + S.fmt(v / (2 * L), 0) + '$ Hz.',
      [S.fadeOut([c1, c2, cs, lc1, lc2, nlab].concat(nodesC), { dur: 0.5 }), S.create([fix1, fix2], { delay: 0.5 }), S.create(hs[0], { delay: 0.6 }), S.write(ht[0], { delay: 1 }),
       S.lag(hp[0].map(function (p) { return S.create(p); }), 0.1, 1.2), S.set(tC, { v: 6 * PI }, { dur: 4, ease: 'linear' })], { wait: 0.3 });
    S.step('$n = 2$ và $n = 3$: thêm nút và bụng, tần số tăng thành $2f_1$, $3f_1$ (các họa âm). Có $n + 1$ nút và $n$ bụng.',
      [S.fadeOut([hs[0], ht[0]].concat(hp[0]), { dur: 0.4 }), S.create(hs[1], { delay: 0.5 }), S.write(ht[1], { delay: 0.6 }), S.lag(hp[1].map(function (p) { return S.create(p); }), 0.1, 0.8),
       S.fadeOut([hs[1], ht[1]].concat(hp[1]), { delay: 3.6, dur: 0.4 }), S.create(hs[2], { delay: 4.2 }), S.write(ht[2], { delay: 4.3 }), S.lag(hp[2].map(function (p) { return S.create(p); }), 0.1, 4.5),
       S.set(tC, { v: 10 * PI }, { dur: 7, delay: 0.3, ease: 'linear' })], { wait: 0.3 });
    S.step('<b>Tổng kết:</b> sóng chồng chất cộng li độ; hai nguồn kết hợp cho cực đại khi $\\Delta = m\\lambda$, cực tiểu khi $\\Delta = (m + \\tfrac12)\\lambda$; sóng dừng hai đầu cố định có $L = n\\lambda/2$.',
      [S.write(fin), S.indicate(fin, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
