/* Hoạt hình ch13 bài 2: sin, cos, tan của góc nhọn; hai hệ thức cơ bản */
GeoAnim.register('ch13_sin_cos_tan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, B0 = [-7, -3.6], L = 6.5;
    var tA = S.value(35);
    function cx() { return L * Math.cos(tA.s.v * D); }
    function cy() { return L * Math.sin(tA.s.v * D); }
    function sn() { return Math.sin(tA.s.v * D); }
    function cs() { return Math.cos(tA.s.v * D); }
    var B = S.point(B0, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] });
    var A = S.point(function () { return [B0[0] + cx(), B0[1]]; }, { color: K.white, label: 'A', labelDir: [0.4, -0.35] });
    var C = S.point(function () { return [B0[0] + cx(), B0[1] + cy()]; }, { color: K.white, label: 'C', labelDir: [0.1, 0.45] });
    var tri = S.polygon([B, A, C], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var sK = S.segment(B, A, { color: K.green, width: 5 });
    var sD = S.segment(A, C, { color: K.blue, width: 5 });
    var sH = S.segment(B, C, { color: K.yellow, width: 5 });
    var right = S.angle(C, A, B, { right: true, r: 0.45, color: K.white, width: 2 });
    var alpha = S.angle(A, B, C, { r: 1.1, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '\\alpha' });
    var lK = S.tex(function () { return [B0[0] + cx() / 2, B0[1] - 0.55]; }, '\\text{kề}', { color: K.green, size: 0.8 });
    var lD = S.tex(function () { return [B0[0] + cx() + 0.75, B0[1] + cy() / 2]; }, '\\text{đối}', { color: K.blue, size: 0.8 });
    var lH = S.tex(function () { return [B0[0] + cx() / 2 - 0.85, B0[1] + cy() / 2 + 0.35]; }, '\\text{huyền}', { color: K.yellow, size: 0.8 });
    var px = 0.6;
    var ang = S.tex([px, 4.0], function () { return '\\alpha = ' + S.fmt(tA.s.v, 0) + '^\\circ'; }, { color: K.orange, size: 1.0, anchor: 'left' });
    var fs = S.tex([px, 2.7], function () { return '\\sin\\alpha = \\dfrac{\\text{đối}}{\\text{huyền}} = ' + S.fmt(sn(), 3); }, { color: K.blue, size: 0.95, anchor: 'left' });
    var fc = S.tex([px, 1.2], function () { return '\\cos\\alpha = \\dfrac{\\text{kề}}{\\text{huyền}} = ' + S.fmt(cs(), 3); }, { color: K.green, size: 0.95, anchor: 'left' });
    var ft = S.tex([px, -0.3], function () { return '\\tan\\alpha = \\dfrac{\\text{đối}}{\\text{kề}} = ' + S.fmt(sn() / cs(), 3); }, { color: K.purple, size: 0.95, anchor: 'left' });
    var memo = S.text([px, -1.9], '“Sin đi học, Cos không hư, Tan đoàn kết”', { color: K.yellow, size: 0.85, anchor: 'left' });
    var id1 = S.tex([px, 1.9], function () { return '\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\dfrac{' + S.fmt(sn(), 3) + '}{' + S.fmt(cs(), 3) + '}'; }, { color: K.white, size: 0.85, anchor: 'left' });
    var id2 = S.tex([px, 0.3], function () { return '\\sin^2\\alpha + \\cos^2\\alpha = ' + S.fmt(sn() * sn(), 3) + ' + ' + S.fmt(cs() * cs(), 3) + ' = ' + S.fmt(sn() * sn() + cs() * cs(), 3); }, { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Cho tam giác vuông $ABC$ và góc nhọn $\\alpha$ tại $B$. Cạnh huyền vàng, cạnh đối xanh dương, cạnh kề xanh lá.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.create(B), S.create(A), S.create(C)], 0.2), S.create(right, { delay: 0.8 }), S.create(alpha, { delay: 1 }), S.create(sH, { delay: 0.5 }), S.create(sD, { delay: 1 }), S.create(sK, { delay: 1.5 }), S.lag([S.write(lH), S.write(lD), S.write(lK)], 0.3)]);
    S.step('Ở bài trước ta biết tỉ số các cạnh chỉ phụ thuộc $\\alpha$. Tỉ số <b>đối : huyền</b> được đặt tên là $\\sin\\alpha$.',
      [S.write(ang), S.write(fs, { delay: 0.5 }), S.indicate(sD, { delay: 0.3 }), S.indicate(sH, { delay: 1 })]);
    S.step('Tỉ số <b>kề : huyền</b> gọi là $\\cos\\alpha$.',
      [S.write(fc), S.indicate(sK, { delay: 0.3 }), S.indicate(sH, { delay: 1 })]);
    S.step('Tỉ số <b>đối : kề</b> gọi là $\\tan\\alpha$.',
      [S.write(ft), S.indicate(sD, { delay: 0.3 }), S.indicate(sK, { delay: 1 })]);
    S.step('Mẹo nhớ: <b>Sin</b> đi học (đối / huyền), <b>Cos</b> không hư (kề / huyền), <b>Tan</b> đoàn kết (đối / kề).',
      [S.fadeIn(memo, { shift: [0, -0.3] })], { wait: 1 });
    S.step('Thay đổi góc $\\alpha$: cạnh đối cao dần, $\\sin\\alpha$ tăng còn $\\cos\\alpha$ giảm. Các giá trị tự cập nhật.',
      [S.fadeOut(memo, { dur: 0.4 }), S.set(tA, { v: 70 }, { dur: 3, delay: 0.4 }), S.set(tA, { v: 20 }, { dur: 3.5, delay: 3.6 }), S.set(tA, { v: 40 }, { dur: 2, delay: 7.2 })], { wait: 0.5 });
    S.step('Hệ thức 1: $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$, vì $\\dfrac{a/c}{b/c} = \\dfrac{a}{b}$. Hệ thức 2: theo Pythagore $a^2+b^2=c^2$, chia cho $c^2$ ta được $\\sin^2\\alpha + \\cos^2\\alpha = 1$.',
      [S.fadeOut([fs, fc, ft], { dur: 0.5 }), S.write(id1, { delay: 0.7 }), S.write(id2, { delay: 1.6 }), S.set(tA, { v: 65 }, { dur: 2.5, delay: 2.5 })], { wait: 0.5 });
    S.step('<b>Tóm lại:</b> $\\sin\\alpha=\\dfrac{\\text{đối}}{\\text{huyền}}$, $\\cos\\alpha=\\dfrac{\\text{kề}}{\\text{huyền}}$, $\\tan\\alpha=\\dfrac{\\text{đối}}{\\text{kề}}$; luôn có $\\sin^2\\alpha+\\cos^2\\alpha=1$.',
      [S.indicate(id1), S.indicate(id2, { delay: 0.5 })], { wait: 1.5 });
  }
});
