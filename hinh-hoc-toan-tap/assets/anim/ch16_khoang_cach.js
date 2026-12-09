/* Hoạt hình ch16 b1: khoảng cách và trung điểm trên mặt phẳng tọa độ */
GeoAnim.register('ch16_khoang_cach', {
  bbox: [-2, 11.5, 14.5, -1], grid: true, gridStep: 1, axes: true,
  build: function (S, K) {
    var Ax = 1, Ay = 2;
    var tx = S.value(7), ty = S.value(10);
    function N(x) { return S.fmt(x, Math.abs(x - Math.round(x)) < 0.005 ? 0 : 2); }
    function sq(v) { var neg = v < -0.005; return (neg ? '(' : '') + N(v) + (neg ? ')' : '') + '^2'; }
    function dx() { return tx.s.v - Ax; }
    function dy() { return ty.s.v - Ay; }
    function AB() { return Math.hypot(dx(), dy()); }
    var A = S.point([Ax, Ay], { color: K.white, label: 'A(1;2)', labelDir: [-0.2, -0.55] });
    var B = S.point(function () { return [tx.s.v, ty.s.v]; }, { color: K.yellow, label: 'B', labelDir: [0.35, 0.35] });
    var C = S.point(function () { return [tx.s.v, Ay]; }, { color: K.white, r: 4, label: 'C', labelDir: [0.1, -0.6] });
    var sAC = S.segment(A, C, { color: K.green, width: 4 });
    var sCB = S.segment(C, B, { color: K.blue, width: 4 });
    var sAB = S.segment(A, B, { color: K.yellow, width: 4 });
    var ang = S.angle(A, C, B, { r: 0.6, right: true, color: K.white });
    var sg = function () { return dx() >= 0 ? 1 : -1; };
    var lAC = S.tex(function () { return [(Ax + tx.s.v) / 2, Ay - 0.75]; }, function () { return N(Math.abs(dx())); }, { color: K.green });
    var lCB = S.tex(function () { return [tx.s.v + 0.7 * sg(), (Ay + ty.s.v) / 2]; }, function () { return N(Math.abs(dy())); }, { color: K.blue });
    var lAB = S.tex(function () { return [(Ax + tx.s.v) / 2 - 0.9 * sg(), (Ay + ty.s.v) / 2 + 0.6]; }, function () { return N(AB()); }, { color: K.yellow });
    var px = 8.8;
    var rDx = S.tex([px, 10.3], function () { return '\\Delta x = x_B - x_A = ' + N(dx()); }, { color: K.green, anchor: 'left', size: 0.9 });
    var rDy = S.tex([px, 8.9], function () { return '\\Delta y = y_B - y_A = ' + N(dy()); }, { color: K.blue, anchor: 'left', size: 0.9 });
    var rAB = S.tex([px, 7.2], function () { return 'AB = \\sqrt{' + sq(dx()) + ' + ' + sq(dy()) + '} = ' + N(AB()); }, { color: K.yellow, anchor: 'left', size: 0.95 });
    var M = S.point(function () { return [(Ax + tx.s.v) / 2, (Ay + ty.s.v) / 2]; }, { color: K.red, label: 'M', labelDir: [0.4, -0.5] });
    var rM = S.tex([px, 4.9], function () {
      return 'M = \\left(\\dfrac{' + N(Ax) + '+' + (tx.s.v < 0 ? '(' + N(tx.s.v) + ')' : N(tx.s.v)) + '}{2};\\ \\dfrac{' + N(Ay) + '+' + N(ty.s.v) + '}{2}\\right) = (' + N((Ax + tx.s.v) / 2) + ';\\ ' + N((Ay + ty.s.v) / 2) + ')';
    }, { color: K.red, anchor: 'left', size: 0.78 });
    var walk = S.text([px, 2.6], 'Đi theo ô: $|\\Delta x| + |\\Delta y|$', { color: K.muted, anchor: 'left', size: 0.85 });

    S.step('Trên lưới ô vuông, nhà An ở $A(1;2)$ và trường ở $B(7;10)$. Flycam bay thẳng từ $A$ đến $B$ bao xa?',
      [S.create(A), S.create(B, { delay: 0.4 }), S.create(sAB, { delay: 0.9, dur: 1.4 })]);
    S.step('Đi theo các con phố: sang phải 6 ô rồi lên 8 ô, tổng cộng 14 ô. Đường này dài hơn đường bay thẳng.',
      [S.create(sAC, { dur: 1.3 }), S.write(lAC, { delay: 1.1 }), S.create(C, { delay: 1.2 }), S.create(sCB, { delay: 1.4, dur: 1.5 }), S.write(lCB, { delay: 2.7 })], { wait: 0.6 });
    S.step('Đường bay thẳng $AB$ là cạnh huyền của tam giác $ACB$ vuông tại $C$, hai cạnh góc vuông dài $6$ và $8$.',
      [S.create(ang), S.indicate(sAB, { delay: 0.5 }), S.write(rDx, { delay: 0.8 }), S.write(rDy, { delay: 1.4 })]);
    S.step('Theo định lý Pythagore: $AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ ô, tức $1\\,000$ m.',
      [S.write(rAB, { dur: 1.6 }), S.write(lAB, { delay: 1.2 }), S.indicate(sAB, { delay: 1.8 })]);
    S.step('Với hai điểm bất kỳ cũng vậy: cho $B$ chạy khắp nơi. Kể cả khi $B$ ở bên trái $A$ ($\\Delta x$ âm), độ dài $AB$ vẫn dương vì ta bình phương.',
      [S.set(tx, { v: -1 }, { dur: 2.4 }), S.set(ty, { v: 8 }, { dur: 2.4 }), S.set(tx, { v: 4 }, { dur: 2.4, delay: 3 }), S.set(ty, { v: 5 }, { dur: 2.4, delay: 3 })], { wait: 0.8 });
    S.step('<b>Công thức khoảng cách:</b> $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. Giờ tìm điểm chính giữa $M$: lấy trung bình cộng từng tọa độ.',
      [S.create(M), S.write(rM, { delay: 0.5, dur: 1.8 }), S.set(tx, { v: 6 }, { dur: 2.4, delay: 2.6 }), S.set(ty, { v: 8 }, { dur: 2.4, delay: 2.6 })], { wait: 0.6 });
    S.step('<b>Trung điểm</b> $M\\left(\\frac{x_A + x_B}{2};\\ \\frac{y_A + y_B}{2}\\right)$ luôn nằm giữa $A$ và $B$ dù $B$ đi đâu.',
      [S.indicate(rAB), S.indicate(rM, { delay: 0.6 }), S.indicate(M, { delay: 0.6 })], { wait: 1.2 });
  }
});
