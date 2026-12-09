/* Hoạt hình ch15 bài 7: phương trình đường tròn từ công thức khoảng cách */
GeoAnim.register('ch15_phuong_trinh', {
  bbox: [-7, 6.5, 11, -7.5],
  axes: 'numbers', grid: true, gridStep: 1,
  build: function (S, K) {
    var PI = Math.PI, D2R = PI / 180;
    var tA = S.value(2), tB = S.value(1), tR = S.value(3), tM = S.value(35);
    function I() { return [tA.s.v, tB.s.v]; }
    function Mp() { var a = tM.s.v * D2R; return [tA.s.v + tR.s.v * Math.cos(a), tB.s.v + tR.s.v * Math.sin(a)]; }
    var Ip = S.point(I, { color: K.purple, label: 'I', labelDir: [-0.45, -0.45] });
    var circ = S.circle(I, function () { return tR.s.v; }, { color: K.blue, width: 3 });
    var M = S.point(Mp, { color: K.yellow, label: 'M(x;y)', labelDir: [1.0, -0.15] });
    var IM = S.segment(Ip, M, { color: K.purple, width: 3 });
    var H = S.point(function () { return [Mp()[0], tB.s.v]; }, { color: K.white, r: 0.01 });
    var legX = S.segment(Ip, H, { color: K.blue, width: 3, dash: 8 }), legY = S.segment(H, M, { color: K.green, width: 3, dash: 8 });
    var rt = S.angle(Ip, H, M, { r: 0.5, color: K.white, right: true });
    var cx = 7.6, lx = -6.6;
    var t1 = S.tex([lx, 3.0], 'IM = r = 3', { color: K.purple, anchor: 'left', size: 0.95 });
    var t2 = S.tex([lx, -2.4], function () { return 'x - a = ' + S.fmt(Mp()[0] - tA.s.v, 2); }, { color: K.blue, anchor: 'left', size: 0.95 });
    var t3 = S.tex([lx, -3.4], function () { return 'y - b = ' + S.fmt(Mp()[1] - tB.s.v, 2); }, { color: K.green, anchor: 'left', size: 0.95 });
    var t4 = S.tex([lx, -4.7], function () { var dx = Mp()[0] - tA.s.v, dy = Mp()[1] - tB.s.v; return '(' + S.fmt(dx, 2) + ')^2+(' + S.fmt(dy, 2) + ')^2 = ' + S.fmt(dx * dx + dy * dy, 1); }, { color: K.white, anchor: 'left', size: 0.85 });
    var eq1 = S.tex([lx, 5.8], '(x - 2)^2 + (y - 1)^2 = 9', { color: K.teal, anchor: 'left', size: 1.15 });
    var eq2 = S.tex([lx, 4.9], 'x^2 + y^2 - 4x - 2y - 4 = 0', { color: K.orange, anchor: 'left', size: 1.05 });
    function d2(p) { return (p[0] - 2) * (p[0] - 2) + (p[1] - 1) * (p[1] - 1); }
    var pa = [3, 2], pb = [5, 1], pc = [-3, -2];
    var PA = S.point(pa, { color: K.green, label: 'A', labelDir: [0.3, 0.35] }), PB = S.point(pb, { color: K.yellow, label: 'B', labelDir: [0.4, 0.35] }), PC = S.point(pc, { color: K.red, label: 'C', labelDir: [-0.4, -0.4] });
    var ra = S.text([lx, -3.4], 'A: $IA^2 = ' + d2(pa) + ' < 9$, nằm <b>trong</b>', { color: K.green, anchor: 'left', size: 0.85 });
    var rb = S.text([lx, -4.5], 'B: $IB^2 = ' + d2(pb) + ' = 9$, nằm <b>trên</b>', { color: K.yellow, anchor: 'left', size: 0.85 });
    var rc = S.text([lx, -5.6], 'C: $IC^2 = ' + d2(pc) + ' > 9$, nằm <b>ngoài</b>', { color: K.red, anchor: 'left', size: 0.85 });
    var g1 = S.tex([lx, 5.8], 'x^2 + y^2 - 6x + 4y - 12 = 0', { color: K.orange, anchor: 'left', size: 1.05 });
    var g2 = S.tex([lx, 4.9], '(x^2 - 6x + 9) + (y^2 + 4y + 4)', { color: K.white, anchor: 'left', size: 0.9 });
    var g2b = S.tex([lx, 4.1], '= 12 + 9 + 4', { color: K.white, anchor: 'left', size: 0.9 });
    var g3 = S.tex([lx, 3.2], '(x - 3)^2 + (y + 2)^2 = 25', { color: K.teal, anchor: 'left', size: 1.15 });
    var g4 = S.text([-6.6, 2.3], 'tâm $I(3; -2)$, bán kính $r = 5$', { color: K.purple, anchor: 'left', size: 0.9 });
    var f1 = S.tex([lx, 5.8], '(x - a)^2 + (y - b)^2 = r^2', { color: K.teal, anchor: 'left', size: 1.2 });
    var f2 = S.text([lx, 4.8], 'tâm $I(a; b)$, bán kính $r$', { color: K.purple, anchor: 'left', size: 0.95 });
    var f3 = S.tex([lx, 3.7], 'x^2 + y^2 + Dx + Ey + F = 0', { color: K.orange, anchor: 'left', size: 0.95 });

    S.step('Đặt đường tròn vào hệ trục tọa độ: tâm $I(2; 1)$. Điểm $M$ chạy trên đường tròn thì $IM$ luôn bằng bán kính $r = 3$.',
      [S.create(Ip), S.create(circ, { delay: 0.4, dur: 1.5 }), S.create(M, { delay: 1.6 }), S.create(IM, { delay: 1.8 }), S.write(t1, { delay: 2.2 }),
       S.set(tM, { v: 120 }, { dur: 1.6, delay: 2.8 }), S.set(tM, { v: 250 }, { dur: 2, delay: 4.6 }), S.set(tM, { v: 35 }, { dur: 2, delay: 6.8 })], { wait: 0.5 });
    S.step('Gọi $M(x; y)$. Hạ vuông góc: hai cạnh góc vuông dài $x - a$ và $y - b$. Theo định lý Pythagore, bình phương hai cạnh cộng lại luôn bằng $r^2 = 9$.',
      [S.create([legX, legY]), S.create(rt, { delay: 0.6 }), S.write([t2, t3], { delay: 0.8 }), S.write(t4, { delay: 1.6 }),
       S.set(tM, { v: 130 }, { dur: 2, delay: 2.4 }), S.set(tM, { v: 215 }, { dur: 2, delay: 4.6 }), S.set(tM, { v: 320 }, { dur: 2, delay: 6.8 })], { wait: 0.5 });
    S.step('Vậy mọi điểm của đường tròn thỏa <b>phương trình chuẩn</b> $(x - a)^2 + (y - b)^2 = r^2$; ở đây $(x - 2)^2 + (y - 1)^2 = 9$.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.write(eq1, { delay: 0.2, dur: 1.6 }), S.indicate(eq1, { delay: 2 }), S.set(tM, { v: 35 }, { dur: 1.6, delay: 0.5 })], { wait: 0.5 });
    S.step('Khai triển hết ra, ta có <b>dạng khai triển</b> $x^2 + y^2 - 4x - 2y - 4 = 0$ (với $D = -2a$, $E = -2b$, $F = a^2 + b^2 - r^2$).'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([legX, legY, rt, t1, t2, t3, t4]), S.fadeIn(eq2, { delay: 0.4, shift: [0, -0.4] }), S.indicate(eq2, { delay: 1.4 })], { wait: 0.5 });
    S.step('Điểm nằm ở đâu? So $IM^2$ với $r^2 = 9$: nhỏ hơn thì <b>trong</b>, bằng thì <b>trên</b>, lớn hơn thì <b>ngoài</b>.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([M, IM]), S.create([PA, PB, PC], { delay: 0.5, dur: 0.6 }), S.write(ra, { delay: 1.2 }), S.write(rb, { delay: 2.4 }), S.write(rc, { delay: 3.6 })], { wait: 1 });
    S.step('Ngược lại, từ dạng khai triển, <b>hoàn thành bình phương</b> để đọc tâm và bán kính. Ví dụ $x^2 + y^2 - 6x + 4y - 12 = 0$ cho $(x - 3)^2 + (y + 2)^2 = 25$.'.replace(/</g, '<').replace(/>/g, '>'),
      [S.fadeOut([PA, PB, PC, ra, rb, rc, eq1, eq2]), S.write(g1, { delay: 0.4 }), S.write([g2, g2b], { delay: 1.6 }), S.write(g3, { delay: 3 }), S.write(g4, { delay: 4 }),
       S.set(tA, { v: 3 }, { dur: 2.6, delay: 3 }), S.set(tB, { v: -2 }, { dur: 2.6, delay: 3 }), S.set(tR, { v: 5 }, { dur: 2.6, delay: 3 })], { wait: 0.8 });
    S.step('Tổng kết: tâm $I(a; b)$ bán kính $r$ có phương trình $(x - a)^2 + (y - b)^2 = r^2$; dạng khai triển có $r^2 = \\dfrac{D^2}{4} + \\dfrac{E^2}{4} - F$.',
      [S.fadeOut([g1, g2, g2b, g3, g4]), S.write([f1, f2, f3], { delay: 0.4 }), S.indicate(f1, { delay: 2, dur: 1.2 })], { wait: 1.5 });
  }
});
