/* Hoạt hình ch15 bài 7: đồ thị y = 2^x, phép biến đổi, đối xứng qua y = x với y = log_2 x, và y = log_2(x+3) - 1 */
GeoAnim.register('ch15_do_thi_mu_log', {
  bbox: [-6, 6, 10, -4], axes: true,
  build: function (S, K) {
    var YL = 6.4, YB = -4.4;
    function curve(f, x0, x1, n) {
      var pts = [];
      for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (y < YL && y > YB) pts.push([x, y]); }
      return pts;
    }
    var h = S.value(0), k = S.value(0);
    var expF = function (x) { return Math.pow(2, x); };
    var logF = function (x) { return Math.log(x) / Math.LN2; };
    // pha 1: hàm mũ và phép dịch
    var e0 = S.path(curve(expF, -6, 2.7, 120), { color: K.blue, width: 3 });
    var e0l = S.tex([-3, 3.4], 'y = 2^x', { color: K.blue, size: 1 });
    var as0 = S.segment([-6, 0], [10, 0], { color: K.muted, dash: 6, width: 2 });
    var p1 = S.point([0, 1], { color: K.blue, r: 5 });
    var e1 = S.path(function () { return curve(function (x) { return expF(x - h.s.v) + k.s.v; }, -6, 6, 160); }, { color: K.green, width: 3 });
    var as1 = S.segment(function () { return [-6, k.s.v]; }, function () { return [10, k.s.v]; }, { color: K.yellow, dash: 6, width: 2 });
    var e1l = S.tex([-2.8, 5.1], function () { return 'y = 2^{x-' + S.fmt(h.s.v, 0) + '} + ' + S.fmt(k.s.v, 0); }, { color: K.green, size: 1 });
    var asl = S.tex([8.2, 2.7], function () { return 'y = ' + S.fmt(k.s.v, 0); }, { color: K.yellow, size: 0.95 });
    var p2 = S.point(function () { return [h.s.v, 1 + k.s.v]; }, { color: K.green, r: 6 });
    var yi = S.point([0, expF(-1) + 2], { color: K.orange, r: 6 });
    var yil = S.tex([1.9, expF(-1) + 2 - 0.55], '(0;\\,' + S.fmt(expF(-1) + 2, 1) + ')', { color: K.orange, size: 0.85 });
    // pha 2: đối xứng
    var diag = S.segment([-4, -4], [6, 6], { color: K.muted, dash: 8, width: 2 });
    var dl = S.tex([5.6, 4.9], 'y = x', { color: K.muted, size: 0.95 });
    var lg0 = S.path(curve(logF, 0.01, 10, 300), { color: K.teal, width: 3 });
    var lgl = S.tex([8.2, 1.6], 'y = \\log_2 x', { color: K.teal, size: 1 });
    var t = S.value(-1);
    var P = S.point(function () { return [t.s.v, expF(t.s.v)]; }, { color: K.blue, r: 6, label: 'P', labelDir: [-0.6, 0.2] });
    var Q = S.point(function () { return [expF(t.s.v), t.s.v]; }, { color: K.teal, r: 6, label: 'Q', labelDir: [0.3, -0.5] });
    var pq = S.segment(P, Q, { color: K.pink, dash: 5, width: 2 });
    var va = S.segment([0, -4.4], [0, 6.4], { color: K.red, dash: 6, width: 2.5 });
    var val = S.tex([-1.9, -3.2], 'x = 0', { color: K.red, size: 0.95 });
    var a1 = S.point([1, 0], { color: K.yellow, r: 6 });
    var a2 = S.point([2, 1], { color: K.yellow, r: 6 });
    var a1l = S.tex([1.6, -0.55], '(1;\\,0)', { color: K.yellow, size: 0.85 });
    var a2l = S.tex([3.2, 0.7], '(2;\\,1)', { color: K.yellow, size: 0.85 });
    // pha 3: lô-ga-rit dịch
    var lg1 = S.path(curve(function (x) { return logF(x + 3) - 1; }, -2.99, 10, 300), { color: K.orange, width: 3 });
    var lg1l = S.tex([2.2, 3.6], 'y = \\log_2 (x+3) - 1', { color: K.orange, size: 0.95 });
    var va3 = S.segment([-3, -4.4], [-3, 6.4], { color: K.yellow, dash: 6, width: 2.5 });
    var va3l = S.tex([-4.6, 4.8], 'x = -3', { color: K.yellow, size: 0.95 });
    var z = S.point([-1, 0], { color: K.yellow, r: 6 });
    var zl = S.tex([-1.1, 0.7], '(-1;\\,0)', { color: K.yellow, size: 0.85 });
    var sum1 = S.tex([2, 2.2], 'y = b^x \\ \\longleftrightarrow\\ y = \\log_b x', { color: K.white, size: 1.3 });
    var sum2 = S.tex([2, 0.9], '\\text{đối xứng qua } y = x', { color: K.yellow, size: 1.2 });

    S.step('Bắt đầu với hàm mũ $y = 2^x$: đồ thị đi qua $(0;1)$, đồng biến và tiến sát trục $Ox$ khi $x$ rất âm.',
      [S.create(e0, { dur: 1.6 }), S.write(e0l, { delay: 1 }), S.create(as0, { delay: 0.6 }), S.create(p1, { delay: 1.4 })], { wait: 1 });
    S.step('Dịch sang phải $1$ và lên $2$: $y = 2^{x-1} + 2$. Tiệm cận ngang dời theo thành $y = 2$.',
      [S.fadeIn([e1, e1l, as1, asl, p2], { delay: 0.1 }), S.set(h, { v: 1, dur: 1.8, ease: 'inOut' }), S.set(k, { v: 2, dur: 1.8, ease: 'inOut' })], { wait: 0.5 });
    S.step('Giao với $Oy$: $x = 0$ cho $y = 2^{-1} + 2 = ' + S.fmt(expF(-1) + 2, 1) + '$. Tập giá trị là $y > 2$.',
      [S.create(yi), S.write(yil, { delay: 0.4 }), S.indicate(as1, { delay: 0.8 })], { wait: 1.5 });
    S.step('Bây giờ lấy đối xứng qua đường $y = x$: mọi điểm $P(t;\\,2^t)$ trở thành $Q(2^t;\\,t)$.',
      [S.fadeOut([e1, e1l, as1, asl, p2, yi, yil, as0, p1], { dur: 0.6 }), S.create(diag, { delay: 0.7 }), S.write(dl, { delay: 1 }), S.fadeIn([P, Q, pq], { delay: 1.4 })], { wait: 0.3 });
    S.step('Cho $P$ chạy dọc đồ thị mũ, $Q$ vẽ nên đồ thị $y = \\log_2 x$: hai hàm là ngược nhau.',
      [S.write(lgl, { delay: 0.3 }), S.create(lg0, { dur: 1.2 }), S.set(t, { v: 2.3, dur: 3.2, ease: 'inOut' })], { wait: 2.5 });
    S.step('Từ đó $y = \\log_2 x$ đi qua $(1;0)$, $(2;1)$ và có <b>tiệm cận đứng</b> $x = 0$ (miền xác định $x > 0$).',
      [S.fadeOut([P, Q, pq, e0, e0l, diag, dl], { dur: 0.5 }), S.create(va, { delay: 0.5 }), S.write(val, { delay: 0.7 }), S.create([a1, a2], { delay: 1.1 }), S.write([a1l, a2l], { delay: 1.3 })], { wait: 2.5 });
    S.step('Với $y = \\log_2 (x+3) - 1$: dịch sang <b>trái</b> $3$ và xuống $1$. Tiệm cận đứng thành $x = -3$; cắt $Ox$ tại $x = -1$ vì $\\log_2 2 = 1$.',
      [S.fadeOut([va, val, a1, a2, a1l, a2l], { dur: 0.5 }), S.create(lg1, { delay: 0.6, dur: 1.4 }), S.write(lg1l, { delay: 1.4 }), S.create(va3, { delay: 1.0 }), S.write(va3l, { delay: 1.2 }), S.create(z, { delay: 2.2 }), S.write(zl, { delay: 2.4 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> $y = b^x$ và $y = \\log_b x$ đối xứng qua $y = x$; mũ có tiệm cận ngang, lô-ga-rit có tiệm cận đứng.',
      [S.fadeOut([lg1, lg1l, va3, va3l, z, zl, lg0, lgl], { dur: 0.6 }), S.write(sum1, { delay: 0.8 }), S.write(sum2, { delay: 1.5 }), S.indicate([sum1, sum2], { delay: 2.4 })], { wait: 2 });
  }
});
