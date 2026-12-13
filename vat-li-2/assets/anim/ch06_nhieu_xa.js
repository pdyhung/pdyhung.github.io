/* Hoạt hình ch06 bài 7: nhiễu xạ qua khe, mức độ phụ thuộc a/λ, nhiễu xạ ánh sáng một khe */
GeoAnim.register('ch06_nhieu_xa', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI, i;
    function range(a, b, n) { var r = []; for (var q = 0; q <= n; q++) r.push(a + (b - a) * q / n); return r; }
    // ---- A: sóng nước qua khe (λ = 1) ----
    var xb = -3, u = S.value(0), aV = S.value(4.5);
    function w() { return u.s.v % 1; }
    var bar1 = S.segment(function () { return [xb, aV.s.v / 2]; }, [xb, 4.9], { color: K.grey, width: 7 });
    var bar2 = S.segment(function () { return [xb, -aV.s.v / 2]; }, [xb, -4.9], { color: K.grey, width: 7 });
    var fr = [];
    for (i = 0; i < 4; i++) {
      (function (j) {
        fr.push(S.segment(function () { return [xb - (1 - w()) - j, -4.9]; }, function () { return [xb - (1 - w()) - j, 4.9]; }, { color: K.blue, width: 2.5 }));
      })(i);
    }
    for (i = 0; i < 9; i++) {
      (function (j) {
        fr.push(S.path(function () {
          var s = w() + j, a = aV.s.v, phi = Math.asin(Math.min(1, 1 / a)), pts = [], q, th;
          for (q = 0; q <= 14; q++) { th = -phi + phi * q / 14; pts.push([xb + s * Math.cos(th), -a / 2 + s * Math.sin(th)]); }
          for (q = 0; q <= 14; q++) { th = phi * q / 14; pts.push([xb + s * Math.cos(th), a / 2 + s * Math.sin(th)]); }
          return pts;
        }, { color: K.blue, width: 2.5, visible: function () { return w() + j > 0.02; } }));
      })(i);
    }
    var ratio = S.tex([5.3, 4.2], function () { return 'a / \\lambda = ' + S.fmt(aV.s.v, 1); }, { color: K.yellow, size: 1.2 });
    var gA = S.segment([xb + 0.3, -0.0], [xb + 0.3, 0], { color: K.yellow, width: 0 });
    var aBr = S.segment(function () { return [xb - 0.5, -aV.s.v / 2]; }, function () { return [xb - 0.5, aV.s.v / 2]; }, { color: K.yellow, width: 2.5 });
    var aTx = S.tex([xb - 1.2, 0], 'a', { color: K.yellow, size: 1.1 });
    var hy = S.text([-4.6, -4.4], 'nguồn thứ cấp (Huygens)', { color: K.muted, size: 0.9 });
    var partA = [bar1, bar2, ratio, aBr, aTx, hy].concat(fr);
    // ---- B: ánh sáng qua một khe ----
    var lam = 600e-9, D = 2.0, aL = S.value(0.06), xsl = -5.5, xscr = 2.2, kY = 0.6;
    function Iy(ycm) { var x = PI * aL.s.v * 1e-3 * ycm * 1e-2 / (lam * D); return Math.abs(x) < 1e-9 ? 1 : Math.pow(Math.sin(x) / x, 2); }
    function y1cm() { return lam * D / (aL.s.v * 1e-3) * 100; }
    var slitTop = S.segment([xsl, 0.35], [xsl, 4.9], { color: K.grey, width: 7 });
    var slitBot = S.segment([xsl, -0.35], [xsl, -4.9], { color: K.grey, width: 7 });
    var inc = S.arrow([-7.8, 0], [xsl - 0.2, 0], { color: K.yellow, width: 2.5 });
    var scr = S.segment([xscr, -4.9], [xscr, 4.9], { color: K.grey, width: 3 });
    var curve = S.path(function () { return range(-8.2, 8.2, 240).map(function (y) { return [xscr + 5 * Iy(y), y * kY]; }); }, { color: K.yellow, width: 3.5 });
    var pT = S.point(function () { return [xscr, y1cm() * kY]; }, { color: K.red, r: 5 });
    var pB = S.point(function () { return [xscr, -y1cm() * kY]; }, { color: K.red, r: 5 });
    var rT = S.segment([xsl, 0], pT, { color: K.red, width: 1.5, dash: 6 }), rB = S.segment([xsl, 0], pB, { color: K.red, width: 1.5, dash: 6 });
    var wBr = S.segment(function () { return [xscr - 0.4, -y1cm() * kY]; }, function () { return [xscr - 0.4, y1cm() * kY]; }, { color: K.green, width: 3 });
    var wTx = S.tex([-0.7, 0], function () { return 'w = 2y_1 = ' + S.fmt(2 * y1cm(), 1) + '\\ \\text{cm}'; }, { color: K.green, size: 1.0 });
    var y1Tx = S.tex([-3.0, 3.6], function () { return 'y_1 = \\dfrac{\\lambda D}{a} = ' + S.fmt(y1cm(), 1) + '\\ \\text{cm}'; }, { color: K.red, size: 1.0 });
    var par = S.tex([-1.8, -3.7], function () { return '\\lambda = 600\\ \\text{nm},\\ D = 2{,}0\\ \\text{m},\\ a = ' + S.fmt(aL.s.v, 3) + '\\ \\text{mm}'; }, { color: K.white, size: 0.8 });
    var law = S.tex([-1.3, -4.6], 'a\\sin\\theta = m\\lambda\\ \\ (\\text{cực tiểu})', { color: K.white, size: 1.1 });
    var partB = [slitTop, slitBot, inc, scr, curve, pT, pB, rT, rB, wBr, wTx, y1Tx, par, law];

    S.step('Sóng nước có bước sóng $\\lambda$ tới một khe rộng $a = 4{,}5\\lambda$. Các mặt sóng thẳng đi qua gần như nguyên vẹn, chỉ hơi cong ở hai mép.',
      [S.create([bar1, bar2], { dur: 0.8 }), S.create(aBr, { delay: 0.5 }), S.write(aTx, { delay: 0.7 }), S.fadeIn(fr, { delay: 0.6 }), S.write(ratio, { delay: 0.8 }), S.set(u, { v: 3 }, { dur: 4, ease: 'linear' })], { wait: 0.3 });
    S.step('Thu hẹp khe lại: sóng bắt đầu <b>lan rộng</b> vào vùng sau khe. Mức lan đo bởi góc cực tiểu đầu tiên, $\\sin\\theta = \\lambda / a$.',
      [S.set(aV, { v: 2 }, { dur: 3 }), S.set(u, { v: 6.5 }, { dur: 4.5, ease: 'linear' })], { wait: 0.3 });
    S.step('Khi $a$ xấp xỉ $\\lambda$ hoặc nhỏ hơn, khe thành <b>nguồn điểm</b> và sóng tỏa thành các nửa đường tròn. Khe càng nhỏ so với $\\lambda$, nhiễu xạ càng rõ.',
      [S.set(aV, { v: 0.9 }, { dur: 3 }), S.set(u, { v: 10 }, { dur: 5, ease: 'linear' }), S.write(hy, { delay: 1.5 })], { wait: 0.3 });
    S.step('Ánh sáng cũng nhiễu xạ, nhưng $\\lambda$ chỉ cỡ $0{,}6\\ \\mu$m nên chỉ thấy khi khe rất hẹp. Chiếu ánh sáng $600$ nm qua khe $a = 0{,}060$ mm lên màn cách $D = 2{,}0$ m.',
      [S.fadeOut(partA, { dur: 0.5 }), S.create([slitTop, slitBot, inc, scr], { delay: 0.6 }), S.write(par, { delay: 1.2 })]);
    S.step('Trên màn xuất hiện <b>vân sáng trung tâm</b> rộng và nhạt dần ra hai bên, xen các vân tối. Đường cong là cường độ sáng.',
      [S.create(curve, { dur: 2 })], { wait: 0.8 });
    S.step('Cực tiểu thứ nhất ($m = 1$) có $a\\sin\\theta = \\lambda$, tức $y_1 = \\lambda D / a = ' + S.fmt(lam * D / 60e-6 * 100, 1) + '$ cm. Vân sáng trung tâm rộng $w = 2y_1 = ' + S.fmt(2 * lam * D / 60e-6 * 100, 1) + '$ cm.',
      [S.create([rT, rB]), S.create([pT, pB], { delay: 0.3 }), S.write(y1Tx, { delay: 0.5 }), S.create(wBr, { delay: 1 }), S.write(wTx, { delay: 1.3 }), S.write(law, { delay: 1.8 })], { wait: 0.5 });
    S.step('Thu hẹp khe còn $0{,}030$ mm: vân trung tâm <b>rộng ra gấp đôi</b>, $w = 2\\lambda D/a$. Khe càng hẹp, ánh sáng càng loe rộng.',
      [S.set(aL, { v: 0.03 }, { dur: 4 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> sóng nhiễu xạ mạnh khi $a$ cỡ $\\lambda$ hoặc nhỏ hơn; một khe cho cực tiểu tại $a\\sin\\theta = m\\lambda$ và vân trung tâm rộng $w = 2\\lambda D/a$.',
      [S.indicate(law, { dur: 1.2 }), S.indicate(wTx, { delay: 0.5 }), S.indicate(wBr, { delay: 0.5 })], { wait: 1.5 });
  }
});
