/* Hoạt hình ch05 bài 4: tải gãy khúc → hai lực R1, R2 → dời về ngàm O, mỗi lần dời sinh một mômen → F_R và M_O. 1 m = 2 đơn vị. */
GeoAnim.register('ch05_thu_gon', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var x0 = -5, y0 = 0.2, X = function (m) { return x0 + 2 * m; };
    var dam = S.polygon([[x0, y0], [X(5), y0], [X(5), y0 - 0.4], [x0, y0 - 0.4]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var tuong = [S.segment([x0, y0 - 1.5], [x0, y0 + 1.1], { color: K.white, width: 4 })];
    for (var i = 0; i < 6; i++) tuong.push(S.segment([x0 - 0.4, y0 - 1.5 + i * 0.45], [x0, y0 - 1.15 + i * 0.45], { color: K.grey, width: 2 }));
    var a = S.polygon([[x0, y0], [x0, y0 + 1.8], [X(3), y0 + 1.8], [X(3), y0]], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var b = S.polygon([[X(3), y0], [X(3), y0 + 1.8], [X(5), y0]], { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 3 });
    var nq = S.tex([X(1.5), y0 + 0.9], '4\\text{ kN/m}', { color: K.white, size: 0.85 });
    var x1 = S.value(1.5), x2 = S.value(11 / 3);
    var R1 = S.arrow(function () { return [X(x1.s.v), y0 + 3.6]; }, function () { return [X(x1.s.v), y0]; }, { color: K.blue, width: 7 });
    var R2 = S.arrow(function () { return [X(x2.s.v), y0 + 2.6]; }, function () { return [X(x2.s.v), y0]; }, { color: K.teal, width: 7 });
    var n1 = S.tex(function () { return [X(x1.s.v) + 1.15, y0 + 3.6]; }, 'R_1 = 12', { color: K.blue, size: 0.9 });
    var n2 = S.tex(function () { return [X(x2.s.v) + 1.15, y0 + 2.6]; }, 'R_2 = 4', { color: K.teal, size: 0.9 });
    var cung = function (r, c, d0, d1) { var p = []; for (var j = 0; j <= 30; j++) { var t = (d1 + (d0 - d1) * j / 30) * Math.PI / 180; p.push([x0 + r * Math.cos(t), y0 - 0.2 + r * Math.sin(t)]); } var u = p[30], w = p[27], dx = u[0] - w[0], dy = u[1] - w[1], l = Math.hypot(dx, dy); dx /= l; dy /= l; return [S.path(p, { color: c, width: 4 }), S.path([[u[0] - 0.35 * dx - 0.18 * dy, u[1] - 0.35 * dy + 0.18 * dx], u, [u[0] - 0.35 * dx + 0.18 * dy, u[1] - 0.35 * dy - 0.18 * dx]], { color: c, width: 4 })]; };
    var M = cung(1.5, K.purple, 225, 340);
    var nM = S.tex([x0 + 1.9, y0 - 1.65], 'M_O \\approx 32{,}7\\text{ kN}\\cdot\\text{m}', { color: K.purple, anchor: 'left', size: 0.9 });
    var R = S.arrow([x0, y0 + 4.3], [x0, y0], { color: K.green, width: 9 }), nR = S.tex([x0 + 1.7, y0 + 4.3], 'F_R = 16\\text{ kN}', { color: K.green });
    var t1 = S.tex([0, -2.9], 'M_O = -12 \\cdot 1{,}5 - 4 \\cdot 3{,}67 \\approx -32{,}7', { color: K.purple }), t2 = S.tex([0, -3.9], 'F_R = 12 + 4 = 16\\text{ kN}', { color: K.green });
    var d1 = S.tex([X(0.75), y0 - 0.9], '1{,}5\\text{ m}', { color: K.blue, size: 0.8 }), d2 = S.tex([X(3.2), y0 - 0.9], '3{,}67\\text{ m từ O}', { color: K.teal, size: 0.8 });
    S.step('Dầm công xôn gắn vào tường tại $O$, mang tải đều nối tải tam giác.', [S.create(dam), S.create(tuong), S.create(a, { delay: 0.6 }), S.create(b, { delay: 1 }), S.write(nq, { delay: 1.4 })]);
    S.step('Mỗi mảnh tải cho một lực đặt tại <b>trọng tâm</b> của mảnh: $R_1 = 12$ kN, $R_2 = 4$ kN.', [S.create(R1), S.create(R2, { delay: 0.7 }), S.write(n1, { delay: 0.6 }), S.write(n2, { delay: 1.3 }), S.fadeOut(nq)]);
    S.step('Cánh tay đòn của mỗi lực đối với $O$: khoảng cách từ $O$ tới trọng tâm mảnh.', [S.fadeOut([a, b]), S.write(d1, { delay: 0.5 }), S.write(d2, { delay: 1 })]);
    S.step('Cả hai lực làm dầm quay cùng chiều kim đồng hồ quanh $O$. Cộng hai mômen.', [S.write(t1)], { wait: 1 });
    S.step('Dời cả hai lực về $O$. Để không đổi tác dụng, phải <b>bù một ngẫu lực</b> $M_O$.', [S.fadeOut([d1, d2, n1, n2]), S.set(x1, { v: 0 }, { dur: 1.8, delay: 0.4 }), S.set(x2, { v: 0 }, { dur: 1.8, delay: 0.4 }), S.create(M, { delay: 2.2 }), S.write(nM, { delay: 2.8 })]);
    S.step('Hai lực cùng phương gộp làm một: $F_R = 16$ kN.', [S.fadeOut([R1, R2]), S.create(R), S.write(nR, { delay: 0.6 }), S.write(t2, { delay: 0.8 })]);
    S.step('Hệ tương đương tại $O$: <b>một lực</b> và <b>một ngẫu lực</b>. Ngàm phải chống lại đúng hai thứ này.', [S.indicate(nR), S.indicate(nM, { delay: 0.8 })], { wait: 1.5 });
  }
});
