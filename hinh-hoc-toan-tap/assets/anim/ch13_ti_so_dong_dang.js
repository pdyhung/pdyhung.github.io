/* Hoạt hình ch13 bài 1: phóng to, thu nhỏ tam giác vuông giữ nguyên góc nhọn thì các tỉ số cạnh không đổi */
GeoAnim.register('ch13_ti_so_dong_dang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, B0 = [-7, -4];
    var tL = S.value(3), tA = S.value(35);
    function cx() { return tL.s.v * Math.cos(tA.s.v * D); }
    function cy() { return tL.s.v * Math.sin(tA.s.v * D); }
    var B = S.point(B0, { color: K.white, label: 'B', labelDir: [-0.4, -0.35] });
    var A = S.point(function () { return [B0[0] + cx(), B0[1]]; }, { color: K.white, label: 'A', labelDir: [0.4, -0.35] });
    var C = S.point(function () { return [B0[0] + cx(), B0[1] + cy()]; }, { color: K.white, label: 'C', labelDir: [0.1, 0.45] });
    var tri = S.polygon([B, A, C], { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var ghost = S.polygon([B0, [B0[0] + 3 * Math.cos(35 * D), B0[1]], [B0[0] + 3 * Math.cos(35 * D), B0[1] + 3 * Math.sin(35 * D)]], { color: K.grey, dash: 7, width: 2 });
    var sK = S.segment(B, A, { color: K.green, width: 5 });
    var sD = S.segment(A, C, { color: K.blue, width: 5 });
    var sH = S.segment(B, C, { color: K.yellow, width: 5 });
    var right = S.angle(C, A, B, { right: true, r: 0.45, color: K.white, width: 2 });
    var alpha = S.angle(A, B, C, { r: 1.1, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '\\alpha' });
    var lK = S.tex(function () { return [B0[0] + cx() / 2, B0[1] - 0.55]; }, '\\text{kề}', { color: K.green, size: 0.8 });
    var lD = S.tex(function () { return [B0[0] + cx() + 0.75, B0[1] + cy() / 2]; }, '\\text{đối}', { color: K.blue, size: 0.8 });
    var lH = S.tex(function () { return [B0[0] + cx() / 2 - 0.85, B0[1] + cy() / 2 + 0.35]; }, '\\text{huyền}', { color: K.yellow, size: 0.8 });
    var px = 0.8;
    var r1 = S.tex([px, 3.4], function () { var a = tL.s.v * Math.sin(tA.s.v * D), c = tL.s.v; return '\\dfrac{\\text{đối}}{\\text{huyền}} = \\dfrac{' + S.fmt(a, 2) + '}{' + S.fmt(c, 2) + '} = ' + S.fmt(a / c, 3); }, { color: K.text, size: 0.85, anchor: 'left' });
    var r2 = S.tex([px, 2.0], function () { var b = tL.s.v * Math.cos(tA.s.v * D), c = tL.s.v; return '\\dfrac{\\text{kề}}{\\text{huyền}} = \\dfrac{' + S.fmt(b, 2) + '}{' + S.fmt(c, 2) + '} = ' + S.fmt(b / c, 3); }, { color: K.text, size: 0.85, anchor: 'left' });
    var r3 = S.tex([px, 0.6], function () { var a = tL.s.v * Math.sin(tA.s.v * D), b = tL.s.v * Math.cos(tA.s.v * D); return '\\dfrac{\\text{đối}}{\\text{kề}} = \\dfrac{' + S.fmt(a, 2) + '}{' + S.fmt(b, 2) + '} = ' + S.fmt(a / b, 3); }, { color: K.text, size: 0.85, anchor: 'left' });
    var ang = S.tex([px, -1.0], function () { return '\\alpha = ' + S.fmt(tA.s.v, 0) + '^\\circ'; }, { color: K.orange, size: 1.0, anchor: 'left' });
    var gg = S.text([px, -2.4], 'Cùng góc $\\alpha$ và góc vuông', { color: K.orange, size: 0.85, anchor: 'left' });
    var gg2 = S.tex([px, -3.3], '\\Rightarrow\\ \\text{đồng dạng (g.g)}\\Rightarrow \\text{cạnh tỉ lệ}', { color: K.white, size: 0.85, anchor: 'left' });

    S.step('Một <b>tam giác vuông</b> $ABC$ vuông tại $A$. Ta xét góc nhọn $\\alpha$ tại đỉnh $B$.',
      [S.create(tri, { dur: 1.4 }), S.lag([S.create(B), S.create(A), S.create(C)], 0.2), S.create(right, { delay: 1.2 }), S.create(alpha, { delay: 1.5 })]);
    S.step('Gọi tên ba cạnh theo góc $\\alpha$: <b>cạnh huyền</b> (vàng), <b>cạnh đối</b> (xanh dương), <b>cạnh kề</b> (xanh lá).',
      [S.create(sH), S.create(sD, { delay: 0.6 }), S.create(sK, { delay: 1.2 }), S.lag([S.write(lH), S.write(lD), S.write(lK)], 0.4, { delay: 0.6 })]);
    S.step('Giữ nguyên góc $\\alpha$, <b>phóng to</b> tam giác: cả ba cạnh dài ra. Bảng bên phải ghi các tỉ số của cạnh.',
      [S.fadeIn(ghost, { dur: 0.5 }), S.set(tL, { v: 7 }, { dur: 3, delay: 0.5 }), S.lag([S.write(r1), S.write(r2), S.write(r3), S.write(ang)], 0.4, { delay: 0.8 })], { wait: 0.5 });
    S.step('Rồi <b>thu nhỏ</b> lại… các cạnh đổi liên tục nhưng ba tỉ số vẫn <b>đứng yên</b>!',
      [S.set(tL, { v: 1.8 }, { dur: 2.5 }), S.set(tL, { v: 5 }, { dur: 2, delay: 2.6 })], { wait: 0.5 });
    S.step('Vì sao? Hai tam giác vuông có cùng góc nhọn $\\alpha$ thì có hai cặp góc bằng nhau nên <b>đồng dạng</b>, và các cạnh tương ứng tỉ lệ.',
      [S.write(gg), S.write(gg2, { delay: 0.8 }), S.indicate(alpha, { delay: 0.3 }), S.indicate(ghost, { delay: 1.2, color: K.orange })]);
    S.step('Bây giờ <b>đổi góc</b> $\\alpha$: tam giác xám (góc $35^\\circ$) giữ nguyên, còn tỉ số của tam giác mới đã khác!',
      [S.set(tA, { v: 60 }, { dur: 2.5 }), S.set(tA, { v: 20 }, { dur: 3, delay: 2.6 })], { wait: 0.5 });
    S.step('Trả góc về $35^\\circ$: tỉ số lại trùng với tam giác xám.',
      [S.set(tA, { v: 35 }, { dur: 2 }), S.set(tL, { v: 3 }, { dur: 2 })]);
    S.step('<b>Kết luận:</b> các tỉ số $\\dfrac{\\text{đối}}{\\text{huyền}}$, $\\dfrac{\\text{kề}}{\\text{huyền}}$, $\\dfrac{\\text{đối}}{\\text{kề}}$ chỉ phụ thuộc vào góc nhọn $\\alpha$, không phụ thuộc kích thước tam giác.',
      [S.indicate(r1), S.indicate(r2, { delay: 0.4 }), S.indicate(r3, { delay: 0.8 })], { wait: 1.5 });
  }
});
