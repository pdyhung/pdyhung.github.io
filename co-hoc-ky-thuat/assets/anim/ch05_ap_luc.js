/* Hoạt hình ch05 bài 5: nước dâng sau tường, biểu đồ áp suất tam giác, hợp lực ở H/3, mômen chân tường tăng theo H^3. Bề rộng w = 1 m, 1 m = 2 đơn vị. */
GeoAnim.register('ch05_ap_luc', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var x = -0.6, y = -3.2, H = S.value(0.01), g = 9.81;
    var Y = function (m) { return y + 2 * m; }, p = function (d) { return 0.14 * g * d; };
    var tuong = S.polygon([[x, y], [x + 0.8, y], [x + 0.8, Y(3.5)], [x, Y(3.5)]], { color: K.white, fill: K.grey, fillOpacity: 0.45, width: 2 });
    var nen = S.segment([-7.5, y], [3, y], { color: K.grey, width: 3 });
    var nuoc = S.polygon(function () { return [[-7.4, y], [x, y], [x, Y(H.s.v)], [-7.4, Y(H.s.v)]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.16, width: 2 });
    var bd = S.polygon(function () { return [[x, Y(H.s.v)], [x - p(H.s.v), y], [x, y]]; }, { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 3 });
    var mt = [];
    [0.25, 0.5, 0.75, 0.97].forEach(function (t) { mt.push(S.arrow(function () { return [x - p(H.s.v * t), Y(H.s.v * (1 - t))]; }, function () { return [x, Y(H.s.v * (1 - t))]; }, { color: K.teal, width: 3, visible: function () { return H.s.v * t > 0.15; } })); });
    var F = S.arrow(function () { return [x - 4.6, Y(H.s.v / 3)]; }, function () { return [x, Y(H.s.v / 3)]; }, { color: K.green, width: 8 });
    var nF = S.tex(function () { return [x - 4.9, Y(H.s.v / 3) + 0.45]; }, 'F', { color: K.green, size: 1.1 });
    var tay = S.segment([x + 1.4, y], function () { return [x + 1.4, Y(H.s.v / 3)]; }, { color: K.yellow, width: 5 });
    var ntay = S.tex(function () { return [x + 2.3, Y(H.s.v / 6)]; }, 'H/3', { color: K.yellow });
    var A = S.tex([x + 0.4, y - 0.45], 'A', { color: K.white });
    var T = function (yy, t, c) { return S.tex([2.4, yy], t, { color: c, anchor: 'left', size: 0.9 }); };
    var t1 = T(3.8, function () { return 'H = ' + S.fmt(H.s.v, 1) + '\\text{ m}'; }, K.blue);
    var t2 = T(2.7, function () { return 'p_{\\text{đáy}} = ' + S.fmt(g * H.s.v, 1) + '\\text{ kPa}'; }, K.teal);
    var t3 = T(1.5, function () { return 'F = \\tfrac12 \\gamma H^2 = ' + S.fmt(g * H.s.v * H.s.v / 2, 1) + '\\text{ kN}'; }, K.green);
    var t4 = T(0.3, function () { return 'M_A = F\\,\\tfrac{H}{3} = ' + S.fmt(g * Math.pow(H.s.v, 3) / 6, 1) + '\\text{ kN}\\cdot\\text{m}'; }, K.yellow);
    S.step('Một bức tường rộng $1$ m. Phía trái, nước bắt đầu dâng lên.', [S.create(nen), S.create(tuong), S.write(A), S.fadeIn(nuoc), S.set(H, { v: 1.5 }, { dur: 2, delay: 0.5 }), S.write(t1, { delay: 1 })]);
    S.step('Càng sâu, áp suất càng lớn: $p = \\gamma h$. Biểu đồ áp suất là một <b>tam giác</b>.', [S.create(bd), S.create(mt, { delay: 0.6 }), S.write(t2, { delay: 1 })]);
    S.step('Hợp lực bằng diện tích biểu đồ, đặt tại trọng tâm: cách đáy $H/3$.', [S.create(F), S.write(nF, { delay: 0.5 }), S.create(tay, { delay: 0.8 }), S.write(ntay, { delay: 1 }), S.write(t3, { delay: 1.2 })]);
    S.step('Mômen làm tường muốn lật quanh chân $A$.', [S.write(t4), S.indicate(t4, { delay: 1 })]);
    S.step('Cho nước dâng gấp đôi, từ $1{,}5$ m lên $3$ m.', [S.set(H, { v: 3 }, { dur: 4, ease: 'linear' })], { wait: 1 });
    S.step('Lực tăng $4$ lần, còn mômen chân tường tăng $8$ lần. Vì thế đáy tường phải dày.', [S.indicate(t3), S.indicate(t4, { delay: 0.8 })], { wait: 1.5 });
  }
});
