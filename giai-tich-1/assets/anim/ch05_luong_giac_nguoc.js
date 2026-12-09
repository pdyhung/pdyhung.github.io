/* Hoạt hình ch05 bài 4: (arcsin x)' = 1/√(1 − x²) bằng tam giác vuông */
GeoAnim.register('ch05_luong_giac_nguoc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, L = 4.2, O = [-6.5, -3];
    var ph = S.value(35 * D);
    var A = function () { return [O[0] + L * Math.cos(ph.s.v), O[1]]; };
    var Bp = function () { return [O[0] + L * Math.cos(ph.s.v), O[1] + L * Math.sin(ph.s.v)]; };
    var tri = S.polygon(function () { return [O, A(), Bp()]; }, { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.08 });
    var opp = S.segment(function () { return A(); }, function () { return Bp(); }, { color: K.blue, width: 5 });
    var adj = S.segment(O, function () { return A(); }, { color: K.green, width: 5 });
    var ang = S.arc(O, 1.0, 0, function () { return ph.s.v / D; }, { color: K.orange, width: 3 });
    var lh = S.tex(function () { var b = Bp(); return [O[0] + (b[0] - O[0]) / 2 - 0.5, O[1] + (b[1] - O[1]) / 2 + 0.45]; }, '1', { color: K.white, size: 1 });
    var lo = S.tex(function () { var b = Bp(); return [b[0] + 0.5, (O[1] + b[1]) / 2]; }, 'x', { color: K.blue, size: 1.1 });
    var la = S.tex(function () { var a = A(); return [(O[0] + a[0]) / 2, O[1] - 0.6]; }, '\\sqrt{1 - x^2}', { color: K.green, size: 0.9 });
    var ly = S.tex(function () { return [O[0] + 1.55 * Math.cos(ph.s.v / 2) + 0.2, O[1] + 1.55 * Math.sin(ph.s.v / 2) * 0.8]; }, 'y', { color: K.orange, size: 1 });
    var rd = S.tex([-4.4, -4.4], function () { return 'y = ' + S.fmt(ph.s.v / D, 1) + '^\\circ,\\quad x = \\sin y = ' + S.fmt(Math.sin(ph.s.v), 2); }, { color: K.muted, size: 0.8 });
    var R1 = S.tex([0.4, 4.0], 'y = \\arcsin x \\iff \\sin y = x', { color: K.blue, size: 1, anchor: 'left' });
    var R2 = S.tex([0.4, 2.7], "\\cos y \\cdot y' = 1", { color: K.orange, size: 1.05, anchor: 'left' });
    var R3 = S.tex([0.4, 1.4], "y' = \\dfrac{1}{\\cos y}", { color: K.white, size: 1.05, anchor: 'left' });
    var R4 = S.tex([0.4, 0.1], '\\cos y = \\sqrt{1 - x^2}\\ (\\cos y \\ge 0)', { color: K.green, size: 0.85, anchor: 'left' });
    var R5 = S.tex([0.4, -1.4], "(\\arcsin x)' = \\dfrac{1}{\\sqrt{1 - x^2}}", { color: K.yellow, size: 1.1, anchor: 'left' });
    var R6 = S.tex([0.4, -2.8], "(\\arccos x)' = -\\dfrac{1}{\\sqrt{1 - x^2}}", { color: K.white, size: 0.9, anchor: 'left' });
    var R7 = S.tex([0.4, -4.0], "(\\arctan x)' = \\dfrac{1}{1 + x^2}", { color: K.white, size: 0.9, anchor: 'left' });

    S.step('Đặt $y = \\arcsin x$, tức $\\sin y = x$ với $y \\in \\left[-\\dfrac{\\pi}{2};\\ \\dfrac{\\pi}{2}\\right]$. Vẽ tam giác vuông có cạnh huyền $1$ và góc nhọn $y$: cạnh đối bằng $x$.',
      [S.create(tri, { dur: 1.2 }), S.create([opp, adj, ang], { delay: 0.8 }), S.fadeIn([lh, lo, ly, rd], { delay: 1.2 }), S.write(R1, { delay: 0.6 })]);
    S.step('Thay đổi góc $y$: cạnh đối $x = \\sin y$ thay đổi theo, cạnh huyền luôn bằng $1$.',
      [S.set(ph, { v: 65 * D, dur: 2.5, ease: 'inOut' }), S.set(ph, { v: 35 * D, dur: 2, delay: 2.7, ease: 'inOut' })]);
    S.step('Đạo hàm hai vế của $\\sin y = x$ theo $x$. Vế trái dùng quy tắc dây chuyền: $(\\sin y)\' = \\cos y \\cdot y\'$.',
      [S.write(R2)]);
    S.step('Giải ra $y\' = \\dfrac{1}{\\cos y}$. Còn phải biểu diễn $\\cos y$ qua $x$.',
      [S.write(R3)]);
    S.step('Trong tam giác, cạnh kề (xanh lá) theo Pythagore là $\\sqrt{1 - x^2}$. Vì $y \\in \\left[-\\dfrac{\\pi}{2};\\ \\dfrac{\\pi}{2}\\right]$ nên $\\cos y \\ge 0$, lấy căn dương.',
      [S.indicate(adj, { dur: 1.2 }), S.fadeIn(la), S.write(R4, { delay: 0.6 })]);
    S.step('Kết quả: $(\\arcsin x)\' = \\dfrac{1}{\\sqrt{1 - x^2}}$ với $-1 < x < 1$. Đạo hàm tăng vọt khi $x \\to \\pm 1$ vì tiếp tuyến ngày càng dựng đứng.',
      [S.write(R5), S.indicate(R5, { delay: 1 })]);
    S.step('Làm tương tự cho hai hàm còn lại. Chú ý $\\arccos x$ chỉ khác $\\arcsin x$ ở dấu trừ vì $\\arcsin x + \\arccos x = \\dfrac{\\pi}{2}$.',
      [S.write(R6), S.write(R7, { delay: 1.2 })]);
    S.step('<b>Ghi nhớ:</b> với hàm hợp, nhân thêm $u\'$: $(\\arcsin u)\' = \\dfrac{u\'}{\\sqrt{1 - u^2}}$ và $(\\arctan u)\' = \\dfrac{u\'}{1 + u^2}$.',
      [S.indicate([R5, R7], { dur: 1.2 })], { wait: 1.5 });
  }
});
