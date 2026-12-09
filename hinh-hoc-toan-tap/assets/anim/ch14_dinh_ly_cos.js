/* Hoạt hình ch14: định lý cos — c² = a² + b² − 2ab cos C: mở góc C và xem c² thay đổi quanh a² + b² */
GeoAnim.register('ch14_dinh_ly_cos', {
  bbox: [-7.5, 5, 7.5, -4.5],
  build: function (S, K) {
    var D2R = Math.PI / 180, a = 5, b = 4, Cp = [-3.2, -1.2];
    var tC = S.value(90);
    function lagAt(list, gap, d) { S.lag(list, gap).forEach(function (x) { x.delay = (x.delay || 0) + d; }); return list; }
    function Ap() { var g = tC.s.v * D2R; return [Cp[0] + b * Math.cos(g), Cp[1] + b * Math.sin(g)]; }
    var Bp = [Cp[0] + a, Cp[1]];
    function c2() { var g = tC.s.v * D2R; return a * a + b * b - 2 * a * b * Math.cos(g); }
    function c2geo() { var p = Ap(); return (p[0] - Bp[0]) * (p[0] - Bp[0]) + (p[1] - Bp[1]) * (p[1] - Bp[1]); }

    var C = S.point(Cp, { color: K.white, label: 'C', labelDir: [-0.4, -0.35] });
    var B = S.point(Bp, { color: K.white, label: 'B', labelDir: [0.4, -0.3] });
    var A = S.point(Ap, { color: K.white, label: 'A', labelDir: [0, 0.45] });
    var sa = S.segment(C, B, { color: K.blue, width: 4 });
    var sb = S.segment(C, A, { color: K.green, width: 4 });
    var sc = S.segment(A, B, { color: K.yellow, width: 4 });
    var angC = S.angle(B, C, A, { r: 0.8, color: K.pink, fill: K.pink, fillOpacity: 0.25 });
    var la = S.tex([Cp[0] + 3.9, Cp[1] - 0.5], 'a = ' + a, { color: K.blue, size: 0.9 });
    var lb = S.tex(function () { var p = Ap(); return [(p[0] + Cp[0]) / 2 - 0.55, (p[1] + Cp[1]) / 2 + 0.1]; }, 'b = ' + b, { color: K.green, size: 0.9 });
    var lc = S.tex(function () { var p = Ap(); return [(p[0] + Bp[0]) / 2 + 0.5, (p[1] + Bp[1]) / 2 + 0.35]; }, 'c', { color: K.yellow, size: 1 });
    /* hình vuông trên cạnh c? dùng thanh so sánh diện tích: c^2 so với a^2 + b^2 */
    var px = 2.9;
    var t0 = S.tex([px, 4.2], function () { return '\\widehat{C} = ' + S.fmt(tC.s.v, 0) + '^\\circ'; }, { color: K.pink, anchor: 'left' });
    var t1 = S.tex([px, 3.0], 'a^2 + b^2 = ' + S.fmt(a * a + b * b, 0), { anchor: 'left' });
    var t2 = S.tex([px, 1.8], function () { return 'c^2 = ' + S.fmt(c2geo(), 1); }, { color: K.yellow, anchor: 'left' });
    var t3 = S.tex([px, 0.6], function () { return '-2ab\\cos C = ' + S.fmt(c2() - a * a - b * b, 1); }, { color: K.pink, anchor: 'left' });
    var verdict = S.tex([px, -0.6], function () { var d = c2() - a * a - b * b; return d < -0.05 ? 'c^2 < a^2 + b^2' : d > 0.05 ? 'c^2 > a^2 + b^2' : 'c^2 = a^2 + b^2'; }, { color: K.white, anchor: 'left', size: 0.9 });

    /* chứng minh bằng tọa độ */
    var H = S.point(function () { return [Ap()[0], Cp[1]]; }, { color: K.orange, r: 3.5, label: 'H', labelDir: [0, -0.45] });
    var hA = S.segment(A, H, { color: K.orange, width: 3, dash: 7 });
    var rH = S.angle(B, H, A, { right: true, r: 0.3, color: K.orange, width: 2 });
    var cA = S.tex(function () { var p = Ap(); return [p[0] - 0.2, p[1] + 1.0]; }, 'A(b\\cos C;\\ b\\sin C)', { color: K.green, size: 0.8 });
    var cB = S.tex([Bp[0] + 0.1, Bp[1] - 0.9], 'B(a;\\ 0)', { color: K.blue, size: 0.8 });
    var cC = S.tex([Cp[0] - 0.2, Cp[1] - 0.9], 'C(0;\\ 0)', { color: K.white, size: 0.8 });
    var d1 = S.tex([0.3, -2.7], 'c^2 = (a - b\\cos C)^2 + (b\\sin C)^2', { size: 0.95 });
    var d2 = S.tex([0.3, -3.7], '= a^2 + b^2 - 2ab\\cos C', { color: K.yellow, size: 1.1 });
    var fin = S.tex([px, -2.0], 'c^2 = a^2 + b^2 - 2ab\\cos C', { color: K.yellow, anchor: 'left', size: 0.9 });
    var ext1 = S.tex([px, -3.1], 'C = 0^\\circ \\Rightarrow c = a - b', { anchor: 'left', size: 0.8, color: K.grey });
    var ext2 = S.tex([px, -3.9], 'C = 180^\\circ \\Rightarrow c = a + b', { anchor: 'left', size: 0.8, color: K.grey });

    S.step('Hai cạnh $a = 5$ (xanh dương) và $b = 4$ (xanh lá) cùng xuất phát từ đỉnh $C$ và tạo với nhau góc $C$. Cạnh thứ ba $c$ nối hai đầu mút.',
      [S.create([sa, sb, sc], { dur: 1.2 }), S.lag([S.create(C), S.create(B), S.create(A)], 0.2), S.create(angC, { delay: 1 }), S.write([la, lb, lc], { delay: 1.2 })]);
    S.step('Khi $C = 90^\\circ$, ta có tam giác vuông: $c^2 = a^2 + b^2 = 41$. Đó chính là định lý Pythagore.',
      [S.write(t0), S.write(t1, { delay: 0.4 }), S.write(t2, { delay: 0.8 }), S.write(t3, { delay: 1.2 }), S.write(verdict, { delay: 1.6 })]);
    S.step('Thu hẹp góc $C$ lại: cạnh $c$ ngắn đi, nên $c^2$ <b>nhỏ hơn</b> $a^2 + b^2$. Số hạng hiệu chỉnh $-2ab\\cos C$ trở thành số âm.',
      [S.set(tC, { v: 45 }, { dur: 3 })], { wait: 1 });
    S.step('Mở rộng góc $C$ thành góc tù: $c$ dài ra, $c^2$ <b>lớn hơn</b> $a^2 + b^2$. Lúc này $\\cos C < 0$ nên $-2ab\\cos C$ dương.',
      [S.set(tC, { v: 135 }, { dur: 4 })], { wait: 1 });
    S.step('Vì sao? Đặt $C$ ở gốc tọa độ, $B(a; 0)$. Hạ $AH$ vuông góc với $CB$: $CH = b\\cos C$ và $AH = b\\sin C$, nên $A(b\\cos C;\\ b\\sin C)$.',
      [S.set(tC, { v: 55 }, { dur: 2.5 }), S.fadeOut([t0, t1, t2, t3, verdict], { delay: 0 }), S.create(H, { delay: 2.6 }), S.create(hA, { delay: 2.6 }), S.create(rH, { delay: 3.1 }),
       lagAt([S.write(cC), S.write(cB), S.write(cA)], 0.4, 3.2)]);
    S.step('Áp dụng Pythagore cho tam giác vuông $AHB$ (với $HB = a - b\\cos C$), rồi dùng $\\sin^2 C + \\cos^2 C = 1$.',
      [S.write(d1), S.write(d2, { delay: 1.6 })], { wait: 1.2 });
    S.step('Kết quả: $c^2 = a^2 + b^2 - 2ab\\cos C$. Cho $C$ quét từ $0^\\circ$ đến $180^\\circ$: $c$ chạy từ $a - b$ đến $a + b$, đi qua Pythagore ở $90^\\circ$.',
      [S.fadeOut([cA, cB, cC, H, hA, rH, d1, d2]), S.write(fin, { delay: 0.5 }), S.set(tC, { v: 2 }, { dur: 3, delay: 0.8 }), S.set(tC, { v: 178 }, { dur: 5, delay: 4 }), S.write([ext1, ext2], { delay: 9.5 })], { wait: 0.5 });
    S.step('<b>Định lý cos:</b> $c^2 = a^2 + b^2 - 2ab\\cos C$. Đây là Pythagore “có hiệu chỉnh” cho mọi tam giác; góc $C$ phải là góc xen giữa $a$ và $b$.',
      [S.indicate(fin, { dur: 1.2 }), S.set(tC, { v: 90 }, { dur: 2 })], { wait: 1.5 });
  }
});
