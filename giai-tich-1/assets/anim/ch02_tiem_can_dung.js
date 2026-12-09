/* Hoạt hình ch02 bài 4: giới hạn vô cực và tiệm cận đứng với 1/x và 1/x² */
GeoAnim.register('ch02_tiem_can_dung', {
  bbox: [-6, 5, 6, -5], axes: true,
  build: function (S, K) {
    var gR = S.graph(function (x) { return 1 / x; }, 0.2, 5.9, { color: K.blue, width: 3 });
    var gL = S.graph(function (x) { return 1 / x; }, -5.9, -0.2, { color: K.blue, width: 3 });
    var tr = S.value(4), tl = S.value(-4);
    var PR = S.point(function () { return [tr.s.v, 1 / tr.s.v]; }, { color: K.green, r: 6 });
    var PL = S.point(function () { return [tl.s.v, 1 / tl.s.v]; }, { color: K.orange, r: 6 });
    var rd1 = S.tex([1.6, 4.4], function () { return 'x = ' + S.fmt(tr.s.v, 2) + ',\\ \\ f(x) = ' + S.fmt(1 / tr.s.v, 2); }, { color: K.green, size: 0.72, anchor: 'left' });
    var rd2 = S.tex([-5.8, -3.4], function () { return 'x = ' + S.fmt(tl.s.v, 2) + ',\\ \\ f(x) = ' + S.fmt(1 / tl.s.v, 2); }, { color: K.orange, size: 0.72, anchor: 'left' });
    var l1 = S.tex([1.6, 3.5], '\\lim_{x \\to 0^+} \\dfrac{1}{x} = +\\infty', { color: K.green, size: 0.8, anchor: 'left' });
    var l2 = S.tex([-5.8, -2.5], '\\lim_{x \\to 0^-} \\dfrac{1}{x} = -\\infty', { color: K.orange, size: 0.8, anchor: 'left' });
    var as = S.segment([0, -4.8], [0, 4.8], { color: K.yellow, dash: 8, width: 2.5 });
    var asl = S.tex([0.2, -4.5], 'x = 0', { color: K.yellow, size: 0.8, anchor: 'left' });
    var qR = S.graph(function (x) { return 1 / (x * x); }, 0.45, 5.9, { color: K.purple, width: 3 });
    var qL = S.graph(function (x) { return 1 / (x * x); }, -5.9, -0.45, { color: K.purple, width: 3 });
    var q1 = S.tex([1.8, 3.6], '\\lim_{x \\to 0} \\dfrac{1}{x^2} = +\\infty', { color: K.purple, size: 0.8, anchor: 'left' });
    var q2 = S.tex([1.8, 2.5], '\\text{cả hai phía đều } +\\infty', { color: K.purple, size: 0.65, anchor: 'left' });
    var df = S.tex([-5.8, 4.2], '\\lim_{x \\to a^{\\pm}} f(x) = \\pm\\infty \\Rightarrow x = a\\ \\text{là tiệm cận đứng}', { color: K.yellow, size: 0.62, anchor: 'left' });

    S.step('Xét $f(x) = \\dfrac{1}{x}$. Đồ thị gồm hai nhánh nằm hai bên trục tung, không cắt trục tung vì $f(0)$ không xác định.',
      [S.create(gR, { dur: 1.5 }), S.create(gL, { delay: 0.8, dur: 1.5 })]);
    S.step('Cho $x$ tiến tới $0$ từ <b>bên phải</b>: $x$ càng nhỏ thì $\\dfrac{1}{x}$ càng lớn, vượt mọi số cho trước.',
      [S.fadeIn(PR), S.write(rd1), S.set(tr, { v: 0.22, dur: 4, delay: 0.3, ease: 'inOut' })]);
    S.step('Ta viết $\\lim\\limits_{x \\to 0^+} \\dfrac{1}{x} = +\\infty$. Đây là giới hạn vô cực: $f(x)$ không dần tới một số thực nào.',
      [S.write(l1), S.indicate(PR, { delay: 0.6 })]);
    S.step('Cho $x$ tiến tới $0$ từ <b>bên trái</b>: $\\dfrac{1}{x}$ âm và có giá trị tuyệt đối ngày càng lớn, nên tiến tới $-\\infty$.',
      [S.fadeIn(PL), S.write(rd2), S.set(tl, { v: -0.22, dur: 4, delay: 0.3, ease: 'inOut' }), S.write(l2, { delay: 3.5 })]);
    S.step('Đồ thị tiến sát đường thẳng đứng $x = 0$ mà không bao giờ chạm tới. Đường này là <b>tiệm cận đứng</b>.',
      [S.create(as), S.write(asl, { delay: 0.8 })]);
    S.step('Với $f(x) = \\dfrac{1}{x^2}$, bình phương làm mất dấu: cả hai phía đều tiến tới $+\\infty$, đường $x = 0$ vẫn là tiệm cận đứng.',
      [S.fadeOut([gR, gL, PR, PL, rd1, rd2, l1, l2], { dur: 0.5 }), S.create(qR, { delay: 0.6 }), S.create(qL, { delay: 0.9 }), S.write(q1, { delay: 1.5 }), S.write(q2, { delay: 2 })]);
    S.step('<b>Ghi nhớ:</b> nếu giới hạn một phía của $f$ tại $a$ là $+\\infty$ hoặc $-\\infty$ thì đường thẳng $x = a$ là tiệm cận đứng của đồ thị.',
      [S.write(df), S.indicate([as, asl], { delay: 0.6 })], { wait: 1.5 });
  }
});
