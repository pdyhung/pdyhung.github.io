/* Hoạt hình ch01 bài 5: kìm, F = 120 N, b = 150 mm, a = 30 mm rồi đổi a; tách một nửa, lấy mômen tại chốt. */
GeoAnim.register('ch01_kim', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var F = 120, b = 150, a = S.value(50), u = 0.038, O = [-2.6, 0.4], q = S.value(4), D = Math.PI / 180, R = function () { return F * b / a.s.v; };
    var qu = function (x, y, sg) { var g = -sg * q.s.v * D, c = Math.cos(g), s = Math.sin(g); return [O[0] + x * c - y * s, O[1] + x * s + y * c]; };
    var nua = function (sg, mau) { return S.polyline(function () { return [[7.2, 1.25 * sg], [0.7, 0.25 * sg], [0, 0], [-0.45, -0.42 * sg], [-3, -0.36 * sg]].map(function (p) { return qu(p[0], p[1], sg); }); }, { color: mau, width: 11 }); };
    var k2 = nua(-1, K.grey), k1 = nua(1, K.white), chot = S.point(O, { color: K.yellow, r: 9 }), nO = S.tex([O[0], O[1] + 0.85], 'O', { color: K.yellow });
    var xa = function () { return O[0] - a.s.v * u; }, xb = O[0] + b * u, vat = S.polygon(function () { var x = xa(); return [[x - 0.25, O[1] - 0.3], [x + 0.25, O[1] - 0.3], [x + 0.25, O[1] + 0.3], [x - 0.25, O[1] + 0.3]]; }, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.6 });
    var yb = function () { return qu(b * u, 0.25 + (b * u - 0.7) * 1 / 6.5, 1)[1]; };
    var f1 = S.arrow(function () { return [xb, yb() + 1.7]; }, function () { return [xb, yb() + 0.2]; }, { color: K.blue, width: 7 }), f2 = S.arrow(function () { return [xb, 2 * O[1] - yb() - 1.7]; }, function () { return [xb, 2 * O[1] - yb() - 0.2]; }, { color: K.blue, width: 7 });
    var n1 = S.tex(function () { return [xb + 0.55, yb() + 1.4]; }, 'F', { color: K.blue }), n2 = S.tex(function () { return [xb + 0.55, 2 * O[1] - yb() - 1.4]; }, 'F', { color: K.blue });
    var lr = function () { return 0.8 + R() * 0.0011; }, r1 = S.arrow(function () { return [xa(), O[1] - 0.55]; }, function () { return [xa(), O[1] - 0.55 - lr()]; }, { color: K.orange, width: 7 }), nr = S.tex(function () { return [xa() - 0.55, O[1] - 0.35 - lr()]; }, 'R', { color: K.orange });
    var o1 = S.arrow([O[0], O[1] - 2.2], [O[0], O[1] - 0.25], { color: K.green, width: 7 }), no = S.tex([O[0] + 0.65, O[1] - 1.9], 'O_y', { color: K.green });
    var da = S.segment(function () { return [xa(), 1.9]; }, [O[0], 1.9], { color: K.pink, width: 4 }), db = S.segment([O[0], -0.6], [xb, -0.6], { color: K.teal, width: 4 }), na = S.tex(function () { return [(xa() + O[0]) / 2, 2.35]; }, 'a', { color: K.pink }), nb = S.tex([(O[0] + xb) / 2, -1.05], 'b', { color: K.teal });
    var m0 = S.tex([0, 4.2], '\\text{cả kìm: } F - F = 0 \\quad (\\text{không thấy } R)', { color: K.red, size: 0.95 }), m1 = S.tex([0, 4.2], '\\sum M_O = 0:\\ R\\,a = F\\,b \\;\\Rightarrow\\; R = F\\,\\dfrac{b}{a}', { color: K.yellow, size: 0.95 });
    var so = S.tex([1.6, -3.1], function () { return 'a = ' + S.fmt(a.s.v, 0) + '\\text{ mm}:\\quad R = \\dfrac{120 \\cdot 150}{' + S.fmt(a.s.v, 0) + '} = ' + S.fmt(R(), 0) + '\\text{ N}'; }, { color: K.orange, size: 0.95 }), ma = S.tex([1.6, -4.4], function () { return 'MA = b/a = ' + S.fmt(b / a.s.v, 1); }, { color: K.green });
    S.step('Cái kìm gồm hai nửa giống hệt nhau, xoay quanh chốt $O$.', [S.create(k2), S.create(k1, { delay: 0.5 }), S.create(chot, { delay: 1.2 }), S.write(nO, { delay: 1.4 }), S.fadeIn(vat, { delay: 1.4 })]);
    S.step('Tay bóp hai cán bằng hai lực $F$. Hàm khép lại, kẹp chặt vật.', [S.set(q, { v: 0 }, { dur: 0.1 }), S.create([f1, f2]), S.write([n1, n2], { delay: 0.6 })]);
    S.step('Nhìn cả cái kìm: hai lực $F$ tự triệt tiêu. Phương trình không nói gì về lực kẹp.', [S.write(m0), S.indicate([f1, f2], { delay: 1 })]);
    S.step('Phải <b>tách</b> kìm ra. Giữ lại một nửa: cán trên và hàm dưới là cùng một thanh.', [S.fadeOut([k2, f2, n2, vat, m0]), S.indicate(k1, { delay: 0.8 })]);
    S.step('Vật kẹp đẩy hàm một lực $R$. Chốt $O$ đỡ lại một lực $O_y$.', [S.create(r1), S.write(nr, { delay: 0.6 }), S.create(o1, { delay: 1 }), S.write(no, { delay: 1.5 })]);
    S.step('Lấy mômen tại $O$: lực chốt biến mất, chỉ còn $R$ với tay đòn $a$ và $F$ với tay đòn $b$.', [S.create([da, db]), S.write([na, nb], { delay: 0.6 }), S.write(m1, { delay: 1.2 })]);
    S.step('Đưa vật vào gần chốt: $a$ giảm, lực kẹp $R$ tăng lên rất nhanh.', [S.write(so), S.set(a, { v: 20 }, { dur: 3, delay: 1 })]);
    S.step('Tỉ số $b/a$ là <b>lợi cơ học</b>. Cán dài, vật sát chốt: bóp nhẹ mà kẹp rất chặt.', [S.write(ma), S.indicate(m1, { delay: 1 })], { wait: 1.5 });
  }
});
