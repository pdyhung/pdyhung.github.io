/* Hoạt hình ch23 bài 6: góc hướng của vectơ qua bốn góc phần tư */
GeoAnim.register('ch23_do_dai_va_huong', {
  bbox: [-9, 6.5, 9, -6.5], grid: true, axes: true,
  build: function (S, K) {
    var D = 180 / Math.PI, R = 5, O = [0, 0];
    var ang = function (x, y) { return (Math.atan2(y, x) * D + 360) % 360; };
    var q = [[4, 3], [-3, 4], [-4, -3], [3, -4]];
    var th = ang(q[0][0], q[0][1]);
    var T = S.value(th);
    var tip = function () { var t = T.s.v / D; return [R * Math.cos(t), R * Math.sin(t)]; };
    var v = S.arrow(O, tip, { color: K.yellow, width: 4 });
    var ox = S.arrow(O, [R + 1, 0], { color: K.white, width: 2, dash: 6 });
    var arc = S.arc(O, 1.3, 0, function () { return T.s.v; }, { color: K.orange, width: 3 });
    var tt = S.tex([-8.5, 5.6], function () { return '\\theta = ' + S.fmt(T.s.v % 360, 1) + '^{\\circ}'; }, { color: K.orange, size: 1.2, anchor: 'left' });
    var pt = S.tex([-8.5, 4.4], function () { var p = tip(); return '\\vec{v} = (' + S.fmt(p[0], 1) + ';\\; ' + S.fmt(p[1], 1) + ')'; }, { color: K.white, size: 1.0, anchor: 'left' });
    var qI = S.tex([6.4, 5.4], '\\text{I}', { color: K.muted, size: 1.1 });
    var qII = S.tex([-6.4, 5.4], '\\text{II}', { color: K.muted, size: 1.1 });
    var qIII = S.tex([-6.4, -5.4], '\\text{III}', { color: K.muted, size: 1.1 });
    var qIV = S.tex([6.4, -5.4], '\\text{IV}', { color: K.muted, size: 1.1 });
    var al = function (p) { return Math.atan(Math.abs(p[1] / p[0])) * D; };
    var r1 = S.tex([-8.5, -3.6], '\\alpha = \\arctan\\left|\\dfrac{b}{a}\\right| = ' + S.fmt(al(q[1]), 1) + '^{\\circ}', { color: K.teal, size: 0.95, anchor: 'left' });
    var f2 = S.tex([-8.5, -4.9], '\\theta = 180^{\\circ} - \\alpha = ' + S.fmt(ang(q[1][0], q[1][1]), 1) + '^{\\circ}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var f3 = S.tex([-8.5, -4.9], '\\theta = 180^{\\circ} + \\alpha = ' + S.fmt(ang(q[2][0], q[2][1]), 1) + '^{\\circ}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var f4 = S.tex([-8.5, -4.9], '\\theta = 360^{\\circ} - \\alpha = ' + S.fmt(ang(q[3][0], q[3][1]), 1) + '^{\\circ}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var f1 = S.tex([-8.5, -4.9], '\\theta = \\alpha = ' + S.fmt(al(q[0]), 1) + '^{\\circ}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var sum = S.tex([-8.5, -3.6], '|\\vec{v}| = \\sqrt{a^2 + b^2} = 5,\\quad \\theta \\in [0^{\\circ};\\,360^{\\circ})', { color: K.yellow, size: 1.0, anchor: 'left' });
    var a1 = S.tex([-8.5, -3.6], '\\alpha = \\arctan\\left|\\dfrac{b}{a}\\right| = ' + S.fmt(al(q[0]), 1) + '^{\\circ}', { color: K.teal, size: 0.95, anchor: 'left' });
    var a3 = S.tex([-8.5, -3.6], '\\alpha = \\arctan\\left|\\dfrac{b}{a}\\right| = ' + S.fmt(al(q[2]), 1) + '^{\\circ}', { color: K.teal, size: 0.95, anchor: 'left' });
    var a4 = S.tex([-8.5, -3.6], '\\alpha = \\arctan\\left|\\dfrac{b}{a}\\right| = ' + S.fmt(al(q[3]), 1) + '^{\\circ}', { color: K.teal, size: 0.95, anchor: 'left' });
    var lab = [qI, qII, qIII, qIV];

    S.step('Góc hướng $\\theta$ của vectơ là góc quay từ tia $Ox$ dương, <b>ngược chiều kim đồng hồ</b>, đến vectơ. Với $(4; 3)$ ta có $\\theta \\approx ' + S.fmt(th, 1) + '^{\\circ}$.',
      [S.create(ox), S.fadeIn(v, { delay: 0.5 }), S.create(arc, { delay: 1 }), S.write([tt, pt], { delay: 1.5 }), S.write(lab, { delay: 1.5 })]);
    S.step('Góc phần tư I: góc nhọn $\\alpha = \\arctan\\left|\\dfrac{b}{a}\\right|$ chính là $\\theta$.',
      [S.write(a1), S.write(f1, { delay: 1.2 })]);
    S.step('Quay vectơ sang góc phần tư II, vectơ $(-3; 4)$: góc tham chiếu $\\alpha$ vẫn nhọn, nhưng $\\theta = 180^{\\circ} - \\alpha$.',
      [S.fadeOut([a1, f1]), S.set(T, { v: ang(q[1][0], q[1][1]), dur: 3, ease: 'inOut' }), S.write(r1, { delay: 3.2 }), S.write(f2, { delay: 4 })], { wait: 1 });
    S.step('Góc phần tư III, vectơ $(-4; -3)$: $\\theta = 180^{\\circ} + \\alpha$.',
      [S.fadeOut([r1, f2]), S.set(T, { v: ang(q[2][0], q[2][1]), dur: 3, ease: 'inOut' }), S.write(a3, { delay: 3.2 }), S.write(f3, { delay: 4 })], { wait: 1 });
    S.step('Góc phần tư IV, vectơ $(3; -4)$: $\\theta = 360^{\\circ} - \\alpha$.',
      [S.fadeOut([a3, f3]), S.set(T, { v: ang(q[3][0], q[3][1]), dur: 3, ease: 'inOut' }), S.write(a4, { delay: 3.2 }), S.write(f4, { delay: 4 })], { wait: 1 });
    S.step('Tổng kết: độ dài $\\sqrt{a^2 + b^2}$ và góc hướng $\\theta$ (nhớ chỉnh theo góc phần tư) cho ta dạng độ dài – hướng của vectơ.',
      [S.fadeOut([a4, f4]), S.write(sum, { delay: 0.6 }), S.indicate(arc, { delay: 1.5 })], { wait: 1.5 });
  }
});
