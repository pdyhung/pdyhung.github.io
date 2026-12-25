/* Hoạt hình ch04 bài 4: F = 100 N hướng xuống tại O và ngẫu lực 200 N·m thuận KĐH; dời lực sang phải 2 m thì không cần ngẫu lực. */
GeoAnim.register('ch04_hop_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 2.2, x0 = -4, d = S.value(0);
    var at = function () { return [x0 + s * d.s.v, 0]; }, du = function () { return 200 - 100 * d.s.v; };
    var thanh = CO.anim(S, CO.shape.bar([-7, 0], [4, 0], 0.3), { color: K.white });
    var o = S.point([x0, 0], { color: K.white, r: 7 }), no = S.tex([x0 - 0.1, -0.65], 'O', { color: K.white });
    var F = S.arrow(function () { var p = at(); return [p[0], 2.8]; }, function () { var p = at(); return [p[0], 0.18]; }, { color: K.blue, width: 7 });
    var nF = S.tex(function () { return [at()[0], 3.35]; }, '100\\text{ N}', { color: K.blue, size: 0.9 });
    var cung = [0, 1].map(function (i) { return S.path(function () { var v = du(); if (v < 4) return [[x0, 0], [x0, 0]]; return CO.shape.moment([x0, 0], 0.6 + 0.6 * v / 200, -1)[i]; }, { color: K.purple, width: 5 }); });
    var nM = S.tex([x0, -2], function () { return S.fmt(du(), 0) + '\\text{ N}\\cdot\\text{m}'; }, { color: K.purple, size: 0.85, visible: function () { return du() >= 4; } });
    var kt = CO.anim(S, CO.shape.dim([x0, 0], [x0 + 2 * s, 0], -1.9), { color: K.grey, width: 2 }), nk = S.tex([x0 + s, -2.5], 'd = \\dfrac{M}{F} = 2\\text{ m}', { color: K.yellow, size: 0.9 });
    var T = function (y, t, c) { return S.tex([4.9, y], t, { color: c, size: 0.85 }); };
    var t1 = T(2.6, function () { return 'M_O\\text{ do lực} = ' + S.fmt(100 * d.s.v, 0); }, K.blue), t2 = T(1.6, function () { return '\\text{ngẫu lực còn lại} = ' + S.fmt(du(), 0); }, K.purple);
    var fin = S.tex([0, -4.1], 'F_R\\text{ tại } d = \\dfrac{|M_{RO}|}{F_R}\\ \\equiv\\ \\text{lực tại } O + M_{RO}', { color: K.yellow, size: 0.95 });
    S.step('Sau khi thu gọn về $O$ ta có lực $100$ N hướng xuống và ngẫu lực $200$ N·m thuận chiều kim đồng hồ.', [S.create(thanh), S.create(o, { delay: 0.5 }), S.write(no, { delay: 0.6 }), S.create(F, { delay: 0.8 }), S.write(nF, { delay: 1.1 }), S.create(cung, { delay: 1.4 }), S.write(nM, { delay: 1.8 })]);
    S.step('Có thể để chính lực $100$ N lo luôn việc quay không? Hãy dời nó sang chỗ khác.', [S.write(t1), S.write(t2, { delay: 0.6 })]);
    S.step('Dời sang phải $1$ m: lực tự gây $100$ N·m thuận chiều, ngẫu lực cần bù chỉ còn $100$.', [S.set(d, { v: 1 }, { dur: 2 })], { wait: 1 });
    S.step('Dời đến $2$ m: lực tự gây đủ $200$ N·m. Ngẫu lực biến mất.', [S.set(d, { v: 2 }, { dur: 2 }), S.create(kt, { delay: 2 }), S.write(nk, { delay: 2.4 })], { wait: 1 });
    S.step('Phải chọn đúng phía. Nếu dời sang trái, lực quay ngược chiều và ngẫu lực cần bù còn lớn hơn.', [S.fadeOut(kt.concat([nk])), S.set(d, { v: -1 }, { dur: 2.2 })], { wait: 1 });
    S.step('Trở lại đúng chỗ. Một lực duy nhất thay cho cả hệ.', [S.set(d, { v: 2 }, { dur: 2 }), S.write(fin, { delay: 1.4 }), S.indicate(fin, { delay: 2.8 })], { wait: 1 });
  }
});
