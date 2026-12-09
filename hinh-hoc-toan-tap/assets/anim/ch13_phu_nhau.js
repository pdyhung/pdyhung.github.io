/* Hoạt hình ch13 bài 4: sin góc này = cos góc kia (hai góc nhọn phụ nhau) */
GeoAnim.register('ch13_phu_nhau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, B0 = [-7, -3.6], L = 6.5;
    var tA = S.value(35);
    function cx() { return L * Math.cos(tA.s.v * D); }
    function cy() { return L * Math.sin(tA.s.v * D); }
    function sn() { return Math.sin(tA.s.v * D); }
    function cs() { return Math.cos(tA.s.v * D); }
    function be() { return 90 - tA.s.v; }
    var B = S.point(B0, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] });
    var A = S.point(function () { return [B0[0] + cx(), B0[1]]; }, { color: K.white, label: 'A', labelDir: [0.4, -0.35] });
    var C = S.point(function () { return [B0[0] + cx(), B0[1] + cy()]; }, { color: K.white, label: 'C', labelDir: [0.35, 0.4] });
    var tri = S.polygon([B, A, C], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var sAB = S.segment(B, A, { color: K.green, width: 5 });
    var sAC = S.segment(A, C, { color: K.blue, width: 5 });
    var sBC = S.segment(B, C, { color: K.yellow, width: 5 });
    var right = S.angle(C, A, B, { right: true, r: 0.45, color: K.white, width: 2 });
    var aB = S.angle(A, B, C, { r: 1.2, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '\\alpha' });
    var aC = S.angle(B, C, A, { r: 0.9, color: K.purple, fill: K.purple, fillOpacity: 0.25, label: '\\beta' });
    var lAB = S.tex(function () { return [B0[0] + cx() / 2, B0[1] - 0.55]; }, 'AB', { color: K.green, size: 0.85 });
    var lAC = S.tex(function () { return [B0[0] + cx() + 0.65, B0[1] + cy() / 2]; }, 'AC', { color: K.blue, size: 0.85 });
    var lBC = S.tex(function () { return [B0[0] + cx() / 2 - 0.6, B0[1] + cy() / 2 + 0.4]; }, 'BC', { color: K.yellow, size: 0.85 });
    var px = 0.6;
    var sum = S.tex([px, 4.0], function () { return '\\alpha + \\beta = ' + S.fmt(tA.s.v, 0) + '^\\circ + ' + S.fmt(be(), 0) + '^\\circ = 90^\\circ'; }, { color: K.white, size: 0.95, anchor: 'left' });
    var e1 = S.tex([px, 2.6], function () { return '\\sin B = \\dfrac{AC}{BC} = ' + S.fmt(sn(), 3); }, { color: K.blue, size: 0.95, anchor: 'left' });
    var e2 = S.tex([px, 1.2], function () { return '\\cos C = \\dfrac{AC}{BC} = ' + S.fmt(Math.cos(be() * D), 3); }, { color: K.blue, size: 0.95, anchor: 'left' });
    var e3 = S.tex([px, -0.3], function () { return '\\cos B = \\dfrac{AB}{BC} = ' + S.fmt(cs(), 3) + ' = \\sin C = ' + S.fmt(Math.sin(be() * D), 3); }, { color: K.green, size: 0.85, anchor: 'left' });
    var e4 = S.tex([px, -1.9], function () { return '\\tan B \\cdot \\tan C = ' + S.fmt(sn() / cs(), 2) + ' \\cdot ' + S.fmt(cs() / sn(), 2) + ' = ' + S.fmt(Math.tan(tA.s.v * D) * Math.tan(be() * D), 2); }, { color: K.purple, size: 0.85, anchor: 'left' });
    var th = S.tex([px, -3.4], '\\sin\\alpha = \\cos(90^\\circ - \\alpha),\\ \\cos\\alpha = \\sin(90^\\circ - \\alpha)', { color: K.yellow, size: 0.8, anchor: 'left' });

    S.step('Tam giác $ABC$ vuông tại $A$ có hai góc nhọn $\\alpha = \\widehat{B}$ và $\\beta = \\widehat{C}$. Hai góc này luôn <b>phụ nhau</b>: tổng bằng $90^\\circ$.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.create(B), S.create(A), S.create(C)], 0.2), S.create(right, { delay: 1 }), S.create(aB, { delay: 1.3 }), S.create(aC, { delay: 1.6 }), S.write(sum, { delay: 1.8 })]);
    S.step('Cạnh $AC$ (xanh dương) là cạnh <b>đối</b> của góc $B$, nên $\\sin B = \\dfrac{AC}{BC}$.',
      [S.create(sBC), S.create(sAC, { delay: 0.6 }), S.lag([S.write(lAC), S.write(lBC)], 0.2, { delay: 0.6 }), S.write(e1, { delay: 1.2 })]);
    S.step('Nhưng nhìn từ góc $C$, cạnh $AC$ lại là cạnh <b>kề</b>! Nên $\\cos C = \\dfrac{AC}{BC}$ — <b>cùng một tỉ số</b>.',
      [S.indicate(sAC), S.write(e2, { delay: 0.6 }), S.indicate(e1, { delay: 1.5 }), S.indicate(e2, { delay: 1.5 })]);
    S.step('Cạnh $AB$ (xanh lá) thì ngược lại: kề với $B$, đối với $C$. Vậy $\\cos B = \\sin C$.',
      [S.create(sAB), S.write(lAB, { delay: 0.5 }), S.write(e3, { delay: 1 })]);
    S.step('Hãy kéo góc $\\alpha$ thay đổi: dù tam giác thế nào, các cặp giá trị vẫn <b>luôn bằng nhau</b>.',
      [S.set(tA, { v: 70 }, { dur: 3 }), S.set(tA, { v: 20 }, { dur: 3.5, delay: 3.1 }), S.set(tA, { v: 55 }, { dur: 2, delay: 6.7 })], { wait: 0.5 });
    S.step('Đổi vai đối và kề cũng cho $\\tan B = \\dfrac{AC}{AB}$ và $\\tan C = \\dfrac{AB}{AC}$: hai số này <b>nghịch đảo</b>, tích bằng $1$.',
      [S.write(e4)]);
    S.step('Ví dụ: $\\alpha = 20^\\circ$ thì $\\beta = 70^\\circ$ và $\\sin 20^\\circ = \\cos 70^\\circ \\approx ' + S.fmt(Math.sin(20 * D), 3) + '$.',
      [S.set(tA, { v: 20 }, { dur: 2.5 })]);
    S.step('<b>Định lý:</b> $\\sin\\alpha = \\cos(90^\\circ-\\alpha)$, $\\cos\\alpha = \\sin(90^\\circ-\\alpha)$ và $\\tan\\alpha\\cdot\\tan(90^\\circ-\\alpha)=1$.',
      [S.write(th), S.indicate(e1), S.indicate(e2, { delay: 0.4 }), S.indicate(e4, { delay: 0.8 })], { wait: 1.5 });
  }
});
