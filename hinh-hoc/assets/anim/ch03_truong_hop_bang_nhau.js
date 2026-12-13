/* Hoạt hình ch03 b2: các trường hợp bằng nhau c.c.c, c.g.c, g.c.g và phản ví dụ c.c.g */
GeoAnim.register('ch03_truong_hop_bang_nhau', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = Math.PI / 180;
    function pol(c, r, deg) { return [c[0] + r * Math.cos(deg * R), c[1] + r * Math.sin(deg * R)]; }
    var Ap = [-4.5, -1], Bp = [1.5, -1], c = 6;
    var A = S.point(Ap, { color: K.blue, label: 'A', labelDir: [-0.4, -0.35] });
    var B = S.point(Bp, { color: K.blue, label: 'B', labelDir: [0.4, -0.35] });
    var AB = S.segment(A, B, { color: K.blue, width: 4 });
    var cl = S.tex([-1.5, -1.8], 'c = ' + c, { color: K.blue, size: 0.9 });
    var tag = S.tex([5.4, 3.7], '', { color: K.yellow, size: 1.5 });

    /* --- c.c.c: b = 4,5 ; a = 5 --- */
    var b1 = 4.5, a1 = 5;
    var th = Math.acos((b1 * b1 + c * c - a1 * a1) / (2 * b1 * c)) / R;
    var ph = Math.acos((a1 * a1 + c * c - b1 * b1) / (2 * a1 * c)) / R;
    var C1 = pol(Ap, b1, th), C1m = pol(Ap, b1, -th);
    var arcA1 = S.arc(Ap, b1, -th - 25, th + 25, { color: K.green, width: 2.5 });
    var arcB1 = S.arc(Bp, a1, 180 - ph - 25, 180 + ph + 25, { color: K.orange, width: 2.5 });
    var Cu = S.point(C1, { color: K.yellow, label: 'C', labelDir: [0, 0.45] });
    var Cd = S.point(C1m, { color: K.pink, label: "C'", labelDir: [0, -0.5] });
    var tri1 = S.polygon([Ap, Bp, C1], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var tri1m = S.polygon([Ap, Bp, C1m], { color: K.pink, fill: K.pink, fillOpacity: 0.15, width: 3, dash: 8 });
    var bl = S.tex([-3.6, 1.2], 'b = ' + S.fmt(b1, 1), { color: K.green, size: 0.9 });
    var al = S.tex([2.3, 1.2], 'a = ' + a1, { color: K.orange, size: 0.9 });

    /* --- c.g.c: góc A thay đổi --- */
    var b2 = 4, tA = S.value(30);
    var C2 = S.point(function () { return pol(Ap, b2, tA.s.v); }, { color: K.yellow, label: 'C', labelDir: [0, 0.45] });
    var AC2 = S.segment(A, C2, { color: K.green, width: 4 });
    var BC2 = S.segment(B, C2, { color: K.orange, width: 3 });
    var ang2 = S.angle(B, A, C2, { r: 0.9, color: K.purple, fill: K.purple, fillOpacity: 0.3, label: '' });
    var angTx = S.tex([-1.5, 3.7], function () { return '\\widehat{A} = ' + S.fmt(tA.s.v, 0) + '^\\circ,\\quad BC = ' + S.fmt(Math.hypot(C2.s.pos[0] - Bp[0], C2.s.pos[1] - Bp[1]), 2); }, { size: 1 });
    var tri2 = S.polygon(function () { return [Ap, Bp, pol(Ap, b2, tA.s.v)]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.15, width: 0 });

    /* --- g.c.g: hai góc kề cạnh AB --- */
    var gA = 60, gB = 50, bb = c * Math.sin(gB * R) / Math.sin((gA + gB) * R);
    var C3 = pol(Ap, bb, gA);
    var r3a = S.segment(Ap, pol(Ap, 6.2, gA), { color: K.green, width: 3 });
    var r3b = S.segment(Bp, pol(Bp, 6.2, 180 - gB), { color: K.orange, width: 3 });
    var angA3 = S.angle(B, A, pol(Ap, 1, gA), { r: 0.9, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var angB3 = S.angle(pol(Bp, 1, 180 - gB), B, A, { r: 0.9, color: K.orange, fill: K.orange, fillOpacity: 0.3 });
    var C3p = S.point(C3, { color: K.yellow, label: 'C', labelDir: [0, 0.45] });
    var tri3 = S.polygon([Ap, Bp, C3], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var t3 = S.tex([4.8, 1.2], '\\widehat{A} = ' + gA + '^\\circ,\\ \\widehat{B} = ' + gB + '^\\circ', { size: 0.9 });

    /* --- c.c.g: A = 30°, AB = 6, BC = 4 --- */
    var gg = 30, ar = 4;
    var disc = Math.sqrt(c * c * Math.cos(gg * R) * Math.cos(gg * R) - (c * c - ar * ar));
    var tA1 = c * Math.cos(gg * R) + disc, tA2 = c * Math.cos(gg * R) - disc;
    var Cx1 = pol(Ap, tA1, gg), Cx2 = pol(Ap, tA2, gg);
    var rayA = S.segment(Ap, pol(Ap, 9.2, gg), { color: K.green, width: 3 });
    var angA4 = S.angle(B, A, pol(Ap, 1, gg), { r: 1.2, color: K.green, fill: K.green, fillOpacity: 0.3 });
    var ang1 = Math.atan2(Cx1[1] - Bp[1], Cx1[0] - Bp[0]) / R, ang2b = Math.atan2(Cx2[1] - Bp[1], Cx2[0] - Bp[0]) / R;
    var arc4 = S.arc(Bp, ar, ang1 - 22, ang2b + 22, { color: K.orange, width: 2.5 });
    var X1 = S.point(Cx1, { color: K.yellow, label: 'C_1', labelDir: [0.1, 0.5] });
    var X2 = S.point(Cx2, { color: K.pink, label: 'C_2', labelDir: [-0.1, 0.5] });
    var tr41 = S.polygon([Ap, Bp, Cx1], { color: K.yellow, fill: K.yellow, fillOpacity: 0.18, width: 3 });
    var tr42 = S.polygon([Ap, Bp, Cx2], { color: K.pink, fill: K.pink, fillOpacity: 0.25, width: 3 });
    var t4 = S.tex([5.4, 0.2], 'AC_1 = ' + S.fmt(tA1, 2) + '\\\\ AC_2 = ' + S.fmt(tA2, 2), { size: 0.9 });
    var t4b = S.tex([5.4, -1.6], '\\text{hai tam giác khác nhau!}', { color: K.red, size: 0.85 });

    S.step('Muốn làm một tam giác giống hệt tam giác mẫu, ta có cần biết cả 6 yếu tố không? Hãy bắt đầu với đoạn $AB = ' + c + '$.',
      [S.create(AB), S.lag([S.create(A), S.create(B)], 0.2, 0.4), S.write(cl, { delay: 0.9 })]);
    S.step('&lt;b&gt;c.c.c:&lt;/b&gt; biết ba cạnh. Vẽ cung tâm $A$ bán kính $b = ' + S.fmt(b1, 1) + '$ và cung tâm $B$ bán kính $a = ' + a1 + '$: chúng cắt nhau tại $C$.',
      [S.write(tag.retexNow ? tag : tag), S.retex(tag, '\\text{c.c.c}'), S.create(arcA1, { dur: 1.2 }), S.create(arcB1, { dur: 1.2, delay: 0.8 }), S.lag([S.write(bl), S.write(al)], 0.3, 1.4), S.create(Cu, { delay: 2 }), S.create(tri1, { delay: 2.3 })]);
    S.step('Giao điểm thứ hai $C\'$ nằm đối xứng với $C$ qua $AB$: tam giác $ABC\'$ chỉ là &lt;b&gt;lật&lt;/b&gt; của $ABC$, nên vẫn bằng nhau. Ba cạnh xác định tam giác duy nhất (sai khác phép dời hình).',
      [S.create(Cd), S.create(tri1m, { delay: 0.4 }), S.indicate(tri1, { delay: 1.2 })]);
    S.step('Dọn bảng. &lt;b&gt;c.g.c:&lt;/b&gt; biết hai cạnh $c$, $b = ' + b2 + '$ và góc xen giữa $\\widehat{A}$. Đổi góc $\\widehat{A}$ thì $BC$ đổi theo…',
      [S.fadeOut([arcA1, arcB1, Cu, Cd, tri1, tri1m, bl, al]), S.retex(tag, '\\text{c.g.c}'), S.create([C2, AC2, BC2, tri2], { delay: 0.5 }), S.create(ang2, { delay: 0.8 }), S.write(angTx, { delay: 1 }),
       S.set(tA, { v: 80 }, { dur: 2, delay: 1.6 }), S.set(tA, { v: 45 }, { dur: 1.5, delay: 3.8 })]);
    S.step('…nhưng khi góc xen giữa đã cho, cả ba yếu tố cố định thì $C$ cũng cố định: tam giác hoàn toàn xác định.',
      [S.indicate([ang2, AC2], { dur: 1.2 }), S.indicate(BC2, { delay: 0.8, dur: 1.2 })]);
    S.step('&lt;b&gt;g.c.g:&lt;/b&gt; biết cạnh $AB$ và hai góc kề $\\widehat{A} = ' + gA + '^\\circ$, $\\widehat{B} = ' + gB + '^\\circ$. Hai tia chỉ cắt nhau tại đúng một điểm $C$.',
      [S.fadeOut([C2, AC2, BC2, ang2, angTx, tri2]), S.retex(tag, '\\text{g.c.g}'), S.create([r3a, r3b], { delay: 0.6, dur: 1.4 }), S.create([angA3, angB3], { delay: 1.2 }), S.write(t3, { delay: 1.5 }), S.create(C3p, { delay: 2.2 }), S.create(tri3, { delay: 2.5 })]);
    S.step('Còn &lt;b&gt;c.c.g&lt;/b&gt;, hai cạnh và góc &lt;i&gt;không&lt;/i&gt; xen giữa: với $\\widehat{A} = 30^\\circ$, $AB = 6$, $BC = 4$, cung tâm $B$ cắt tia $Ax$ tại &lt;b&gt;hai&lt;/b&gt; điểm.',
      [S.fadeOut([r3a, r3b, angA3, angB3, t3, C3p, tri3]), S.retex(tag, '\\text{c.c.g}'), S.create(rayA, { delay: 0.5 }), S.create(angA4, { delay: 0.8 }), S.create(arc4, { delay: 1.4, dur: 1.2 }), S.lag([S.create(X1), S.create(X2)], 0.4, 2.7)]);
    S.step('Hai tam giác $ABC_1$ và $ABC_2$ cùng thỏa mãn các số liệu nhưng $AC_1 \\neq AC_2$: không bằng nhau. Vậy c.c.g &lt;b&gt;không&lt;/b&gt; là trường hợp bằng nhau.',
      [S.create(tr41), S.create(tr42, { delay: 0.5 }), S.write(t4, { delay: 1 }), S.write(t4b, { delay: 1.6 })]);
    S.step('&lt;b&gt;Tổng kết:&lt;/b&gt; c.c.c, c.g.c (góc &lt;i&gt;xen giữa&lt;/i&gt;), g.c.g và g.g.c cho tam giác bằng nhau; c.c.g thì không.',
      [S.indicate(tag, { dur: 1.2 })], { wait: 1.5 });
  }
});
