/* Hoạt hình ch10 bài 1: thanh cứng chân lò xo — P nhỏ: trở về; P = P_cr: phiếm định; P lớn: đổ */
GeoAnim.register('ch10_mat_on_dinh', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var bx = -3, by = -3, H = 5.5, th = S.value(0);
    var tip = function () { return [bx + H * Math.sin(th.s.v), by + H * Math.cos(th.s.v)]; };
    var ground = S.segment([bx - 2, by], [bx + 2, by], { color: K.grey, width: 4 });
    var bar = S.segment([bx, by], tip, { color: K.blue, width: 7 });
    var spring = S.path(function () { var p = []; for (var i = 0; i <= 30; i++) { var a = Math.PI / 2 + th.s.v + i / 30 * Math.PI * 1.5, r = 0.35 + 0.25 * i / 30; p.push([bx + r * Math.cos(a), by + r * Math.sin(a)]); } return p; }, { color: K.green, width: 3 });
    var P = S.arrow(function () { var t = tip(); return [t[0], t[1] + 1.6]; }, function () { var t = tip(); return [t[0], t[1] + 0.15]; }, { color: K.red, width: 3.5 });
    var lP = S.tex(function () { var t = tip(); return [t[0] + 0.6, t[1] + 1.2]; }, 'P', { color: K.red });
    var f = S.tex([4.6, 2.6], 'P_{cr} = \\dfrac{K}{L}', { color: K.yellow, size: 1.2 });
    var t1 = S.text([4.6, 0.8], 'P < P_cr: lò xo kéo thanh về', { color: K.green, size: 0.8 });
    var t2 = S.text([4.6, -0.2], 'P = P_cr: đứng yên ở vị trí lệch', { color: K.yellow, size: 0.8 });
    var t3 = S.text([4.6, -1.2], 'P > P_cr: thanh đổ tiếp', { color: K.red, size: 0.8 });
    var mK = S.tex([4.6, -2.6], 'K\\theta \\;\\lessgtr\\; PL\\theta', { color: K.white, size: 0.9 });
    S.step('Thanh cứng dài $L$, chân khớp có lò xo xoắn độ cứng $K$, đỉnh chịu lực nén $P$.', [S.create([ground, bar]), S.create(spring, { delay: 0.3 }), S.create(P, { delay: 0.6 }), S.write(lP, { delay: 0.8 })], { wait: 0.2 });
    S.step('Đẩy lệch nhẹ rồi thả. Khi $P$ nhỏ, mômen lò xo $K\\theta$ lớn hơn mômen lật $PL\\theta$: thanh trở về.', [S.write(mK), S.set(th, { v: 0.2 }, { dur: 0.8 }), S.set(th, { v: 0 }, { dur: 1.2, delay: 0.9 }), S.write(t1, { delay: 1.2 })]);
    S.step('Khi $P$ đúng bằng $K/L$, hai mômen bằng nhau với mọi góc nhỏ: thanh đứng yên ở vị trí bị đẩy tới. Đây là tải trọng tới hạn.', [S.set(th, { v: 0.2 }, { dur: 0.8 }), S.write([t2, f], { delay: 0.9 })]);
    S.step('Khi $P$ lớn hơn $K/L$, mômen lật thắng: chỉ một xáo trộn nhỏ cũng làm thanh đổ. Cột mảnh chịu nén mất ổn định theo cách tương tự.', [S.set(th, { v: 1.0 }, { dur: 1.6 }), S.write(t3, { delay: 0.6 })], { wait: 1 });
  }
});
