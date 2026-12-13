/* Hoạt hình ch18 bài 1: radian (cung dài bằng bán kính) và đường tròn lượng giác */
GeoAnim.register('ch18_radian', {
  bbox: [-4.2, 3.0, 4.6, -3.0],
  build: function (S, K) {
    var PI = Math.PI, O = [-1.8, 0], R = 2.1;
    var th = S.value(0), show = S.value(0);
    function P() { return [O[0] + R * Math.cos(th.s.v), R * Math.sin(th.s.v)]; }
    var deg = function () { return th.s.v * 180 / PI; };
    var circ = S.circle(O, R, { color: K.muted, width: 2 });
    var axX = S.segment([O[0] - R - 0.3, 0], [O[0] + R + 0.3, 0], { color: K.muted, width: 1.5 });
    var axY = S.segment([O[0], -R - 0.3], [O[0], R + 0.3], { color: K.muted, width: 1.5 });
    var cen = S.point(O, { color: K.white, r: 4 });
    var rad0 = S.segment(O, [O[0] + R, 0], { color: K.blue, width: 3 });
    var rlab = S.tex([O[0] + R / 2, -0.35], 'r', { color: K.blue, size: 0.95 });
    var arc = S.arc(O, R, 0, deg, { color: K.yellow, width: 5 });
    var rad1 = S.segment(O, P, { color: K.orange, width: 3 });
    var Pt = S.point(P, { color: K.orange, r: 6 });
    var tA = S.tex([0.9, 2.2], function () { return '\\theta = ' + S.fmt(th.s.v, 2) + '\\ \\text{rad}'; }, { color: K.yellow, size: 1, anchor: 'left' });
    var tB = S.tex([0.9, 1.4], function () { return '\\theta = ' + S.fmt(deg(), 1) + '^{\\circ}'; }, { color: K.white, size: 1, anchor: 'left' });
    var ell = S.tex([0.9, 0.5], '\\ell = r \\Rightarrow \\theta = 1\\ \\text{rad}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var half = S.tex([0.9, 0.5], '\\pi\\ \\text{rad} = 180^{\\circ}', { color: K.yellow, size: 1, anchor: 'left' });
    var full = S.tex([0.9, -0.3], '2\\pi\\ \\text{rad} = 360^{\\circ}', { color: K.yellow, size: 1, anchor: 'left' });
    var conv1 = S.tex([0.9, -1.1], '\\text{rad} = \\text{độ}\\cdot\\dfrac{\\pi}{180}', { color: K.white, size: 0.95, anchor: 'left' });
    var conv2 = S.tex([0.9, -2.0], '60^{\\circ} = \\dfrac{\\pi}{3}', { color: K.yellow, size: 1.05, anchor: 'left' });
    var cx = S.segment(O, function () { return [P()[0], 0]; }, { color: K.green, width: 4 });
    var sy = S.segment(function () { return [P()[0], 0]; }, P, { color: K.red, width: 4 });
    var vc = S.tex([0.9, 0.2], function () { return '\\cos\\theta = ' + S.fmt(Math.cos(th.s.v), 3); }, { color: K.green, size: 0.95, anchor: 'left' });
    var vs = S.tex([0.9, -0.6], function () { return '\\sin\\theta = ' + S.fmt(Math.sin(th.s.v), 3); }, { color: K.red, size: 0.95, anchor: 'left' });
    var vt = S.tex([0.9, -1.4], function () { return '\\tan\\theta = ' + S.fmt(Math.tan(th.s.v), 3); }, { color: K.teal, size: 0.95, anchor: 'left' });
    var coord = S.tex([0.9, 1.4], 'P = (\\cos\\theta;\\ \\sin\\theta)', { color: K.orange, size: 1, anchor: 'left' });
    var quad = S.tex([0.9, -2.2], '\\text{Phần tư II: } \\cos < 0', { color: K.yellow, size: 0.9, anchor: 'left' });
    var sum = S.tex([0.9, 2.3], '\\text{rad} = \\text{độ}\\cdot\\dfrac{\\pi}{180}', { color: K.yellow, size: 1, anchor: 'left' });

    S.step('Vẽ đường tròn tâm $O$ bán kính $r$. Ta sẽ đo góc ở tâm bằng <b>độ dài cung</b> thay vì bằng độ.',
      [S.create(circ, { dur: 1.2 }), S.create([axX, axY], { delay: 0.6 }), S.fadeIn(cen, { delay: 0.8 }), S.create(rad0, { delay: 1 }), S.write(rlab, { delay: 1.3 })]);
    S.step('Lấy cung có độ dài <b>đúng bằng bán kính</b>. Góc ở tâm ứng với cung đó được gọi là <b>1 radian</b> (khoảng $57{,}3^{\\circ}$).',
      [S.fadeIn([arc, rad1, Pt]), S.fadeIn([tA, tB], { delay: 0.3 }), S.set(th, { v: 1, dur: 2.2, delay: 0.3, ease: 'inOut' }), S.write(ell, { delay: 2.4 })]);
    S.step('Cung dài gấp đôi, gấp ba bán kính thì góc là $2$ rad, $3$ rad… Số radian = độ dài cung ÷ bán kính.',
      [S.fadeOut(ell, { dur: 0.3 }), S.set(th, { v: 2, dur: 1.5, ease: 'inOut' }), S.set(th, { v: 3, dur: 1.5, delay: 1.7, ease: 'inOut' })]);
    S.step('Nửa đường tròn có độ dài $\\pi r$ nên góc bẹt là $\\pi$ rad $= 180^{\\circ}$.',
      [S.set(th, { v: PI, dur: 1.4, ease: 'inOut' }), S.write(half, { delay: 1.3 })]);
    S.step('Cả đường tròn có độ dài $2\\pi r$, nên một vòng là $2\\pi$ rad $= 360^{\\circ}$.',
      [S.set(th, { v: 2 * PI, dur: 2.2, ease: 'inOut' }), S.write(full, { delay: 2 })]);
    S.step('Đổi độ sang radian: nhân với $\\dfrac{\\pi}{180}$. Ví dụ $60^{\\circ} = 60\\cdot\\dfrac{\\pi}{180} = \\dfrac{\\pi}{3}$.',
      [S.fadeOut([half, full], { dur: 0.4 }), S.set(th, { v: PI / 3, dur: 2, delay: 0.3, ease: 'inOut' }), S.write(conv1, { delay: 0.6 }), S.write(conv2, { delay: 1.6 })]);
    S.step('Trên đường tròn bán kính $1$, điểm $P$ có tọa độ $(\\cos\\theta;\\ \\sin\\theta)$ và $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$.',
      [S.fadeOut([conv1, conv2, tB], { dur: 0.4 }), S.fadeIn([cx, sy]), S.write(coord, { delay: 0.5 }), S.fadeIn([vc, vs, vt], { delay: 0.8 })]);
    S.step('Quay tới $\\theta = \\dfrac{2\\pi}{3}$ (góc phần tư II): $\\cos$ âm, $\\sin$ dương — dấu của $P$ cho biết dấu các giá trị.',
      [S.set(th, { v: 2 * PI / 3, dur: 2.2, ease: 'inOut' }), S.fadeIn(quad, { delay: 1.8 })]);
    S.step('<b>Tổng kết:</b> $\\text{rad} = \\text{độ}\\cdot\\dfrac{\\pi}{180}$; $\\sin\\theta$, $\\cos\\theta$ là tung độ, hoành độ của điểm trên đường tròn đơn vị.',
      [S.fadeOut([coord, quad, tA], { dur: 0.4 }), S.write(sum, { delay: 0.3 }), S.indicate(sum, { delay: 1.2 })], { wait: 1.5 });
  }
});
