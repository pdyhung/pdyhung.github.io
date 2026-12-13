/* Hoạt hình ch23 bài 7: từ (độ dài, góc hướng) sang tọa độ (|v|cosθ; |v|sinθ) */
GeoAnim.register('ch23_toa_do_tu_huong', {
  bbox: [-12, 8.5, 12, -8.5], grid: true, axes: true,
  build: function (S, K) {
    var D = 180 / Math.PI, R = 8, O = [0, 0], th0 = 30;
    var T = S.value(th0);
    var tip = function () { var t = T.s.v / D; return [R * Math.cos(t), R * Math.sin(t)]; };
    var v = S.arrow(O, tip, { color: K.yellow, width: 4 });
    var arc = S.arc(O, 2, 0, function () { return T.s.v; }, { color: K.orange, width: 3 });
    var lh = S.tex([6.5, 2.7], '|\\vec{v}| = 8', { color: K.yellow, size: 1.0 });
    var seg1 = S.segment(O, function () { return [tip()[0], 0]; }, { color: K.green, width: 4 });
    var seg2 = S.segment(function () { return [tip()[0], 0]; }, tip, { color: K.red, width: 4 });
    var tx = S.tex([-11.5, 7.4], function () { return 'x = 8\\cos ' + S.fmt(T.s.v % 360, 0) + '^{\\circ} = ' + S.fmt(tip()[0], 2); }, { color: K.green, size: 1.0, anchor: 'left' });
    var ty = S.tex([-11.5, 6.0], function () { return 'y = 8\\sin ' + S.fmt(T.s.v % 360, 0) + '^{\\circ} = ' + S.fmt(tip()[1], 2); }, { color: K.red, size: 1.0, anchor: 'left' });
    var tth = S.tex([-11.5, 4.6], function () { return '\\theta = ' + S.fmt(T.s.v % 360, 0) + '^{\\circ}'; }, { color: K.orange, size: 1.0, anchor: 'left' });
    var gen = S.tex([-11.5, -6.8], '\\vec{v} = (|\\vec{v}|\\cos\\theta;\\; |\\vec{v}|\\sin\\theta)', { color: K.yellow, size: 1.3, anchor: 'left' });
    var info = S.text([-11.5, -7.9], '', { color: K.muted, anchor: 'left' });

    S.step('Cầu thủ sút bóng với tốc độ $8$ theo hướng $30^{\\circ}$ so với trục $Ox$. Ta biết <b>độ dài</b> và <b>góc</b>.',
      [S.fadeIn(v), S.create(arc, { delay: 0.8 }), S.write(lh, { delay: 1 })]);
    S.step('Hạ đường vuông góc xuống trục $Ox$: ta được tam giác vuông, vectơ là cạnh huyền. Hai cạnh góc vuông chính là hai thành phần.',
      [S.fadeIn(seg1, { dur: 1.2 }), S.fadeIn(seg2, { delay: 1.2, dur: 1.2 })]);
    S.step('Trong tam giác vuông: cạnh kề $x = 8\\cos\\theta$ (xanh lá), cạnh đối $y = 8\\sin\\theta$ (đỏ).',
      [S.write([tx, ty], { delay: 0.2 }), S.write(tth, { delay: 1 })]);
    S.step('Tăng góc lên $90^{\\circ}$: thành phần ngang co dần về $0$, thành phần dọc đạt lớn nhất bằng $8$.',
      [S.set(T, { v: 90, dur: 3.5, ease: 'inOut' })]);
    S.step('Đến góc tù $150^{\\circ}$: $\\cos\\theta < 0$ nên $x$ <b>âm</b>, vectơ hướng sang trái.',
      [S.set(T, { v: 150, dur: 2.5, ease: 'inOut' })]);
    S.step('Góc $240^{\\circ}$: cả $\\cos\\theta$ và $\\sin\\theta$ đều âm, $x$ và $y$ đều âm. Dấu tự theo công thức.',
      [S.set(T, { v: 240, dur: 3, ease: 'inOut' })]);
    S.step('Góc $330^{\\circ}$: $x > 0$, $y < 0$. Công thức đúng với mọi góc $\\theta$.',
      [S.set(T, { v: 330, dur: 3, ease: 'inOut' })]);
    S.step('Tổng kết: $\\vec{v} = (|\\vec{v}|\\cos\\theta;\\ |\\vec{v}|\\sin\\theta)$. Luôn phác hình để kiểm tra dấu.',
      [S.write(gen), S.indicate(gen, { delay: 1.5 })], { wait: 1.5 });
  }
});
