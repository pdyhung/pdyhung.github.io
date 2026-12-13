/* Hoạt hình ch22 bài 6: chuỗi nhân vô hạn — 1/2 + 1/4 + ... = 1, tổng riêng hội tụ khi |q| < 1 */
GeoAnim.register('ch22_nhan_vo_han', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var L = 13, x0 = 1.5, y0 = 5.2, y1 = 6.8, M = 8, i;
    var frame = S.polygon([[x0, y0], [x0 + L, y0], [x0 + L, y1], [x0, y1]], { color: K.white, width: 2.5 });
    var one = S.tex([x0 + L / 2, 4.3], '1 \\text{ chiếc bánh}', { color: K.white, size: 0.9 });
    var segs = [], labs = [];
    for (i = 1; i <= M; i++) {
      var xa = x0 + L * (1 - Math.pow(0.5, i - 1)), xb = x0 + L * (1 - Math.pow(0.5, i)), c = i % 2 ? K.blue : K.green;
      segs.push(S.polygon([[xa, y0], [xb, y0], [xb, y1], [xa, y1]], { color: c, fill: c, fillOpacity: 0.5, width: 2 }));
      if (i <= 4) labs.push(S.tex([(xa + xb) / 2, y1 + 0.5], '\\dfrac{1}{' + Math.pow(2, i) + '}', { color: c, size: 0.85 }));
    }
    var run = S.value(0);
    var sn = S.tex([8, 3.0], function () {
      var m = Math.min(M, Math.max(0, Math.ceil(run.s.v - 1e-9)));
      return 'S_{' + m + '} = 1 - \\dfrac{1}{2^{' + m + '}} = ' + S.fmt(1 - Math.pow(0.5, m), 5);
    }, { color: K.yellow, size: 1.1 });
    var lim = S.tex([8, 9.0], '\\dfrac12+\\dfrac14+\\dfrac18+\\dots = 1', { color: K.yellow, size: 1.35 });

    var a1 = 1, q = S.value(0.5), NN = 12, bx = 1.2, bdx = 1.1, by = 1.2, bs = 0.6;
    function Sp(m) { var qq = q.s.v; return Math.abs(qq - 1) < 1e-9 ? m : (1 - Math.pow(qq, m)) / (1 - qq); }
    var dots = [], ax;
    for (i = 1; i <= NN; i++) (function (m) {
      dots.push(S.point(function () { return [bx + bdx * m, Math.min(7.4, by + bs * Sp(m))]; }, { color: K.blue, r: 5 }));
    })(i);
    ax = S.segment([0.6, by], [14.8, by], { color: K.grey, width: 2 });
    var lineY = S.segment(function () { return [0.8, by + bs * a1 / (1 - q.s.v)]; }, function () { return [14.6, by + bs * a1 / (1 - q.s.v)]; },
      { color: K.yellow, dash: 8, width: 2, visible: function () { return Math.abs(q.s.v) < 0.999; } });
    var qtex = S.tex([0.4, 9.3], function () {
      var v = q.s.v;
      return 'q = ' + S.fmt(v, 2) + (Math.abs(v) < 1 ? '\\;\\Rightarrow\\; S = \\dfrac{1}{1-q} = ' + S.fmt(1 / (1 - v), 3) : '\\;\\Rightarrow\\; \\text{phân kỳ}');
    }, { color: K.white, size: 1.05, anchor: 'left' });
    var formula = S.tex([12, 9.0], 'S = \\dfrac{a_1}{1-q} \\quad (|q| < 1)', { color: K.yellow, size: 1.1 });
    var trick = S.tex([12, 7.9], 'qS = S - a_1', { color: K.orange, size: 0.9 });

    S.step('Một chiếc bánh: lấy một nửa, rồi một nửa của phần còn lại, rồi lại một nửa… mãi mãi.',
      [S.create(frame, { dur: 1.2 }), S.write(one, { delay: 0.8 })]);
    S.step('Các phần lấy: $\\frac12, \\frac14, \\frac18, \\dots$ Tổng riêng $S_n = 1 - \\frac{1}{2^n}$ <b>càng lúc càng gần 1</b>.',
      [S.lag(S.create(segs, { dur: 0.5 }), 0.8), S.lag(S.fadeIn(labs), 0.8), S.fadeIn(sn, { delay: 0.2 }), S.set(run, { v: M, dur: 0.8 * M, ease: 'linear' })]);
    S.step('Dù cộng vô hạn số hạng, tổng không bao giờ vượt quá 1 và tiến tới đúng 1: chuỗi <b>hội tụ</b>.',
      [S.write(lim), S.indicate(frame, { delay: 0.8 })]);
    S.step('Bây giờ xét chuỗi $1 + q + q^2 + \\dots$ và vẽ các tổng riêng $S_n$. Với $q = 0{,}5$, các điểm chạm tới đường $S = 2$.',
      [S.fadeOut([frame, one, segs, labs, sn, lim], { dur: 0.6 }), S.create(ax, { delay: 0.5 }), S.lag(S.create(dots), 0.1, 0.6), S.create(lineY, { delay: 1.8 }), S.fadeIn(qtex, { delay: 1 })]);
    S.step('Mẹo: $S = a_1 + qS$, nên $S(1-q) = a_1$ và $S = \\dfrac{a_1}{1-q}$. Khi $q \\to 1^-$ tổng lớn dần: với $q = 0{,}8$, $S = 5$.',
      [S.write(trick), S.fadeIn(formula, { delay: 0.8 }), S.set(q, { v: 0.8, dur: 2.5, ease: 'inOut', delay: 0.6 })]);
    S.step('Với $q = -0{,}6$: các tổng riêng <b>dao động</b> quanh giá trị $\\dfrac{1}{1-q} = 0{,}625$ và vẫn hội tụ.',
      [S.set(q, { v: -0.6, dur: 2.5, ease: 'inOut' })]);
    S.step('Với $q = 1{,}1$ ($|q| \\ge 1$): tổng riêng tăng mãi, không có giới hạn — chuỗi <b>phân kỳ</b>.',
      [S.set(q, { v: 1.1, dur: 2.5, ease: 'inOut' })]);
    S.step('<b>Tóm lại:</b> chuỗi nhân vô hạn hội tụ khi và chỉ khi $|q| < 1$, khi đó $S = \\dfrac{a_1}{1-q}$.',
      [S.fadeOut(trick, { dur: 0.4 }), S.indicate(formula, { dur: 1.2 })], { wait: 1.5 });
  }
});
