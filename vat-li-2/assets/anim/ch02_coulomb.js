/* Hoạt hình ch02 bài 1: định luật Coulomb — hút/đẩy, F ~ 1/r^2, chồng chất lực */
GeoAnim.register('ch02_coulomb', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var kC = 8.99e9, QA = 2e-6;
    var d = S.value(4), sg = S.value(1);            // d: khoảng cách (m); sg = +1 cùng dấu, -1 trái dấu
    var Fm = function () { return kC * QA * QA / (d.s.v * d.s.v) * 1e3; };   // mN
    var len = function () { return 0.5 * Fm(); };
    var P1 = S.point(function () { return [-d.s.v / 2, 0]; }, { color: K.red, r: 13, label: '+q_1', labelDir: [0, 0.9] });
    var P2 = S.point(function () { return [d.s.v / 2, 0]; }, { color: function () { return sg.s.v > 0 ? K.red : K.blue; }, r: 13 });
    var s2 = S.tex(function () { return [d.s.v / 2, 0.95]; }, function () { return sg.s.v > 0 ? '+q_2' : '-q_2'; }, { color: function () { return sg.s.v > 0 ? K.red : K.blue; }, size: 0.9 });
    var a1 = S.arrow(function () { return [-d.s.v / 2, -1.4]; }, function () { return [-d.s.v / 2 - sg.s.v * len(), -1.4]; }, { color: K.yellow, width: 4 });
    var a2 = S.arrow(function () { return [d.s.v / 2, -1.4]; }, function () { return [d.s.v / 2 + sg.s.v * len(), -1.4]; }, { color: K.yellow, width: 4 });
    var l1 = S.tex(function () { return [-d.s.v / 2 - sg.s.v * len() / 2, -2.2]; }, '\\vec F_{21}', { color: K.yellow, size: 0.85 });
    var l2 = S.tex(function () { return [d.s.v / 2 + sg.s.v * len() / 2, -2.2]; }, '\\vec F_{12}', { color: K.yellow, size: 0.85 });
    var rr = S.segment(function () { return [-d.s.v / 2, 0.0]; }, function () { return [d.s.v / 2, 0.0]; }, { color: K.grey, dash: 6, width: 1.5 });
    var rl = S.tex(function () { return [0, 0.5]; }, function () { return 'r = ' + S.fmt(d.s.v, 0) + '\\ \\text{m}'; }, { color: K.white, size: 0.85 });
    var ro = S.tex([-6.6, 4.1], function () { return 'F = ' + S.fmt(Fm(), 2) + '\\ \\text{mN}'; }, { color: K.yellow, size: 1.1, anchor: 'left' });
    var law = S.tex([0, -4.0], 'F = k\\dfrac{|q_1 q_2|}{r^2}', { color: K.yellow, size: 1.4 });
    var kind = S.tex([6.6, 4.1], function () { return sg.s.v > 0 ? '\\text{đẩy}' : '\\text{hút}'; }, { color: K.white, size: 1.1, anchor: 'right' });
    // cảnh ba điện tích (ví dụ 1)
    var q1 = S.point([-3, 0], { color: K.red, r: 13, label: '+4\\,\\mu C', labelDir: [-0.2, -1.0] });
    var q2 = S.point([0, 0], { color: K.red, r: 11, label: '+2\\,\\mu C', labelDir: [-0.9, -0.8] });
    var q3 = S.point([0, 4], { color: K.blue, r: 12, label: '-3\\,\\mu C', labelDir: [1.2, 0] });
    var F1 = kC * 4e-6 * 2e-6 / 9 * 1e3, F3 = kC * 2e-6 * 3e-6 / 16 * 1e3, sc = 0.5;
    var Fr = Math.hypot(F1, F3);
    var b1 = S.arrow([0, 0], [sc * F1, 0], { color: K.red, width: 4 });
    var b3 = S.arrow([0, 0], [0, sc * F3], { color: K.blue, width: 4 });
    var par = S.polyline([[sc * F1, 0], [sc * F1, sc * F3], [0, sc * F3]], { color: K.grey, dash: 6, width: 1.5 });
    var bs = S.arrow([0, 0], [sc * F1, sc * F3], { color: K.yellow, width: 5 });
    var t1 = S.tex([sc * F1 / 2 + 0.4, 0.5], 'F_1 = ' + S.fmt(F1, 2) + '\\ \\text{mN}', { color: K.red, size: 0.85 });
    var t3 = S.tex([-0.2, sc * F3 / 2 + 0.2], 'F_3 = ' + S.fmt(F3, 2) + '\\ \\text{mN}', { color: K.blue, size: 0.85, anchor: 'right' });
    var ts = S.tex([4.2, 2.4], 'F = \\sqrt{F_1^2 + F_3^2} = ' + S.fmt(Fr, 2) + '\\ \\text{mN}', { color: K.yellow, size: 1.0 });
    var nm = S.tex([-6.6, 4.1], '\\vec F = \\vec F_1 + \\vec F_3', { color: K.white, size: 1.2, anchor: 'left' });
    var grp = [P1, P2, s2, a1, a2, l1, l2, rr, rl, ro, kind, law];

    S.step('Hai điện tích điểm <b>cùng dấu</b> $+q_1$ và $+q_2$ đặt cách nhau $r$. Chúng <b>đẩy</b> nhau.',
      [S.create([P1, P2]), S.fadeIn(s2, { delay: 0.3 }), S.create(rr, { delay: 0.5 }), S.write(rl, { delay: 0.6 }),
       S.create([a1, a2], { delay: 1.2 }), S.fadeIn([l1, l2], { delay: 1.6 }), S.fadeIn(kind, { delay: 1.2 })]);
    S.step('Đổi $q_2$ thành điện tích <b>âm</b>: hai điện tích <b>trái dấu</b>, hai lực đổi chiều thành <b>hút</b>.',
      [S.set(sg, { v: -1, dur: 1.2 })]);
    S.step('Độ lớn lực với $q_1 = |q_2| = 2\\ \\mu$C, $r = 4$ m là $F = k|q_1q_2|/r^2$.',
      [S.write(ro), S.write(law, { delay: 0.6 })]);
    S.step('<b>Tăng gấp đôi</b> khoảng cách ($r = 8$ m): lực giảm đúng <b>4 lần</b>.',
      [S.set(d, { v: 8, dur: 2, ease: 'inOut' }), S.indicate(ro, { delay: 2 })]);
    S.step('<b>Giảm còn một nửa</b> ($r = 2$ m): lực tăng <b>4 lần</b> so với lúc đầu. Lực tỉ lệ nghịch với $r^2$.',
      [S.set(d, { v: 2, dur: 2.5, ease: 'inOut' }), S.indicate(ro, { delay: 2.5 })]);
    S.step('Hai lực $\\vec F_{12}$ và $\\vec F_{21}$ luôn <b>cùng độ lớn, ngược chiều</b> (định luật III Newton).',
      [S.set(d, { v: 4, dur: 1.2 }), S.indicate([a1, a2], { delay: 1.2 })]);
    S.step('Với nhiều điện tích, ta <b>chồng chất lực</b>: tìm lực $\\vec F_1$ của $+4\\ \\mu$C (đẩy, $r = 3$ m) và $\\vec F_3$ của $-3\\ \\mu$C (hút, $r = 4$ m) lên $+2\\ \\mu$C.',
      [S.fadeOut(grp, { dur: 0.6 }), S.create([q1, q2, q3], { delay: 0.7 }), S.write(nm, { delay: 1.2 }),
       S.create(b1, { delay: 1.6 }), S.create(b3, { delay: 2.0 }), S.fadeIn([t1, t3], { delay: 2.4 })]);
    S.step('Hai lực vuông góc, nên hợp lực là đường chéo hình chữ nhật: $F = \\sqrt{F_1^2 + F_3^2}$.',
      [S.create(par), S.create(bs, { delay: 0.6 }), S.write(ts, { delay: 1.2 })]);
    S.step('<b>Tổng kết:</b> $F = k\\dfrac{|q_1q_2|}{r^2}$; cùng dấu đẩy, trái dấu hút; lực tổng hợp là tổng <b>vectơ</b> các lực thành phần.',
      [S.indicate([bs, ts], { dur: 1.2 })], { wait: 1.5 });
  }
});
