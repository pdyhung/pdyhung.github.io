/* Hoạt hình ch02 bài 1: hai lực đã biết, lực thứ ba khép kín đa giác; đổi góc F2 thì F3 đổi theo. 1 đơn vị = 50 N. */
GeoAnim.register('ch02_da_giac', {
  bbox: [-8, 5.5, 8, -5.5],
  build: function (S, K) {
    var O = [-3.6, -0.4], V1 = CO.polar(4, 30), goc = S.value(150), dich = S.value(0), ve = S.value(0);
    var v2 = function () { return CO.polar(3, goc.s.v); };
    var g2 = function () { return CO.add(O, CO.mul(dich.s.v, V1)); }, n2 = function () { return CO.add(g2(), v2()); };
    var dinh = function () { return CO.add(O, V1, v2()); }, v3 = function () { return CO.mul(-1, CO.add(V1, v2())); };
    var g3 = function () { return CO.add(dinh(), CO.mul(ve.s.v, CO.sub(O, dinh()))); }, n3 = function () { return CO.add(g3(), v3()); };
    var dO = S.point(O, { color: K.white, r: 7 });
    var a1 = S.arrow(O, CO.add(O, V1), { color: K.blue, width: 6 }), a2 = S.arrow(g2, n2, { color: K.teal, width: 6 }), a3 = S.arrow(g3, n3, { color: K.green, width: 6 });
    var l1 = S.tex(CO.add(O, CO.mul(0.6, V1), [0.25, -0.55]), '\\vec F_1', { color: K.blue });
    var l2 = S.tex(function () { return CO.add(g2(), CO.mul(0.55, v2()), [dich.s.v > 0.5 ? 0.6 : -0.2, dich.s.v > 0.5 ? 0.25 : -0.55]); }, '\\vec F_2', { color: K.teal });
    var l3 = S.tex(function () { return CO.add(g3(), CO.mul(0.5, v3()), [-0.6, 0]); }, '\\vec F_3', { color: K.green });
    var so = function (x) { return S.fmt(50 * x, 0); };
    var t1 = S.tex([4.4, 3.2], 'F_1 = 200\\text{ N},\\ F_2 = 150\\text{ N}', { size: 0.75 });
    var t2 = S.tex([4.4, -1.2], function () { return '\\vec F_3 = -(\\vec F_1 + \\vec F_2)'; }, { color: K.green, size: 0.8 });
    var t3 = S.tex([4.4, -2.4], function () { return 'F_3 \\approx ' + so(CO.len(v3())) + '\\text{ N}'; }, { color: K.yellow, size: 0.9 });
    var t4 = S.tex([4.4, -3.6], '\\sum \\vec F = \\vec 0', { color: K.yellow, size: 1.1 });
    S.step('Một chiếc vòng chịu hai lực đã biết. Để nó đứng yên, lực thứ ba phải thế nào?', [S.create(dO), S.create(a1, { delay: 0.3 }), S.create(a2, { delay: 0.8 }), S.write(l1, { delay: 0.8 }), S.write(l2, { delay: 1.2 }), S.write(t1, { delay: 1.4 })]);
    S.step('Dời $\\vec F_2$ song song, đặt gốc vào ngọn của $\\vec F_1$.', [S.set(dich, { v: 1 }, { dur: 1.6 })]);
    S.step('Còn một khoảng hở từ ngọn cuối về điểm đầu. Lực thứ ba phải lấp đúng khoảng đó.', [S.create(a3, { dur: 1.4 }), S.write(l3, { delay: 0.9 })]);
    S.step('Đa giác <b>khép kín</b>: đi hết ba mũi tên thì về đúng chỗ cũ. Tổng ba lực bằng $\\vec 0$.', [S.write(t4), S.indicate(dO, { delay: 0.8 })]);
    S.step('Đưa $\\vec F_3$ về đúng điểm đặt: đó là lực giữ chiếc vòng đứng yên.', [S.set(ve, { v: 1 }, { dur: 1.6 }), S.set(dich, { v: 0 }, { dur: 1.6 }), S.write(t2, { delay: 1.2 })]);
    S.step('Đổi hướng $\\vec F_2$. Lực cân bằng phải đổi theo, cả hướng lẫn độ lớn.', [S.set(dich, { v: 0 }), S.write(t3), S.set(goc, { v: 100 }, { dur: 2.2, delay: 0.6 })]);
    S.step('Khi $\\vec F_2$ gần cùng hướng với $\\vec F_1$, lực cần thêm càng lớn. Khi ngược lại, nó nhỏ đi.', [S.set(goc, { v: 45 }, { dur: 2 }), S.set(goc, { v: 185 }, { dur: 2.4, delay: 2.4 })]);
    S.step('Tóm lại: lực còn thiếu bằng và ngược chiều hợp lực của các lực đã biết.', [S.set(goc, { v: 150 }, { dur: 1.4 }), S.indicate(t2, { delay: 1.5 }), S.indicate(t4, { delay: 1.5 })], { wait: 1 });
  }
});
