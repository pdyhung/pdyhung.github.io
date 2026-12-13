/* Hoạt hình ch02 bài 3: cân bằng (định luật I) và cặp lực – phản lực (định luật III) */
GeoAnim.register('ch02_dinh_luat_1_3_newton', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var table = S.polygon([[-6, -1], [6, -1], [6, -2], [-6, -2]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 3 });
    var book = S.polygon([[-1, -1], [1, -1], [1, 1], [-1, 1]], { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var aP = S.arrow([0, 0], [0, -2.6], { color: K.red, width: 4 });
    var aN = S.arrow([0, 0], [0, 2.6], { color: K.green, width: 4 });
    var aN2 = S.arrow([0, -1], [0, -3.6], { color: K.orange, width: 4 });
    var lP = S.tex([0.7, -2.2], '\\vec P', { color: K.red });
    var lN = S.tex([0.7, 2.3], '\\vec N', { color: K.green });
    var lN2 = S.tex([0.8, -3.3], "\\vec N'", { color: K.orange });
    var t1 = S.tex([-3.2, 3.6], '\\vec P + \\vec N = \\vec 0 \\;\\Rightarrow\\; \\vec a = \\vec 0', { color: K.yellow, size: 1.05 });
    var t2 = S.tex([-4.6, 1.2], '\\text{Cùng một vật}', { color: K.green, size: 0.8 });
    var t3 = S.tex([-4.6, -3.2], '\\text{Hai vật khác nhau}', { color: K.orange, size: 0.8 });
    var t4 = S.tex([0, -3.4], '\\vec F_{12} = -\\vec F_{21}', { color: K.yellow, size: 1.2 });
    // hai người trượt băng
    var m1 = 60, m2 = 40, F = 120, a1 = F / m1, a2 = F / m2, sc = 1.2;
    var tt = S.value(0);
    var x1 = function () { return -0.8 - 0.5 * a1 * tt.s.v * tt.s.v * sc; };
    var x2 = function () { return 0.8 + 0.5 * a2 * tt.s.v * tt.s.v * sc; };
    var ice = S.segment([-8, -0.9], [8, -0.9], { color: K.grey, width: 2 });
    var A = S.circle(function () { return [x1(), 0]; }, 0.8, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var Bb = S.circle(function () { return [x2(), 0]; }, 0.55, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var fA = S.arrow(function () { return [x1(), 1.4]; }, function () { return [x1() - 2.6, 1.4]; }, { color: K.red, width: 4 });
    var fB = S.arrow(function () { return [x2(), 1.4]; }, function () { return [x2() + 2.6, 1.4]; }, { color: K.red, width: 4 });
    var lA = S.tex(function () { return [x1() - 1.3, 2.0]; }, '\\vec F_{21}', { color: K.red });
    var lB = S.tex(function () { return [x2() + 1.3, 2.0]; }, '\\vec F_{12}', { color: K.red });
    var nA = S.tex(function () { return [x1(), -1.8]; }, 'm_1 = ' + m1 + '\\ \\text{kg}', { color: K.blue, size: 0.85 });
    var nB = S.tex(function () { return [x2(), -1.8]; }, 'm_2 = ' + m2 + '\\ \\text{kg}', { color: K.green, size: 0.85 });
    var ra = S.tex([-3.8, 3.7], 'a_1 = \\dfrac{F}{m_1} = ' + S.fmt(a1, 1) + '\\ \\text{m/s}^2', { color: K.blue, size: 0.9 });
    var rb = S.tex([3.8, 3.7], 'a_2 = \\dfrac{F}{m_2} = ' + S.fmt(a2, 1) + '\\ \\text{m/s}^2', { color: K.green, size: 0.9 });

    S.step('Quyển sách nằm yên trên bàn. Lực nào tác dụng lên <b>quyển sách</b>? Trọng lực $\\vec P$ hướng xuống và phản lực $\\vec N$ của mặt bàn hướng lên.',
      [S.create([table, book]), S.create(aP, { delay: 1 }), S.create(aN, { delay: 1.4 }), S.write([lP, lN], { delay: 1.8 })]);
    S.step('Hai lực này cùng đặt lên MỘT vật, bằng nhau, ngược chiều: hợp lực bằng $0$, nên sách đứng yên (định luật I Newton).',
      [S.write(t1), S.write(t2, { delay: 0.8 }), S.indicate([aP, aN], { delay: 1 })]);
    S.step('Còn sách ép xuống bàn bằng lực $\\vec{N\'}$. Cặp $\\vec N$ và $\\vec{N\'}$ (lực – phản lực) đặt lên HAI vật khác nhau nên không thể triệt tiêu nhau.',
      [S.fadeOut([aP, lP, t1], { dur: 0.5 }), S.create(aN2, { delay: 0.6 }), S.write(lN2, { delay: 1 }), S.write(t3, { delay: 1.3 }), S.indicate([aN, aN2], { delay: 1.8 })]);
    S.step('Bây giờ hai người trượt băng đứng sát nhau, $m_1 = 60$ kg và $m_2 = 40$ kg. Họ đẩy nhau với lực $F = 120$ N.',
      [S.fadeOut([table, book, aN, aN2, lN, lN2, t2, t3], { dur: 0.5 }), S.create(ice, { delay: 0.5 }), S.create([A, Bb], { delay: 0.7 }),
       S.fadeIn([nA, nB], { delay: 1.2 }), S.create([fA, fB], { delay: 1.5 }), S.write([lA, lB], { delay: 1.9 })]);
    S.step('Hai lực bằng nhau về độ lớn, ngược chiều. Nhưng mỗi người có gia tốc khác nhau: $a = F/m$.',
      [S.write([ra, rb]), S.set(tt, { v: 1.5, dur: 3, delay: 0.6, ease: 'linear' })]);
    S.step('Người nhẹ hơn ($40$ kg) trượt xa hơn: gia tốc tỉ lệ nghịch với khối lượng, dù lực tác dụng lên hai người bằng nhau.',
      [S.indicate(Bb, { dur: 1.2 })]);
    S.step('<b>Định luật III:</b> lực và phản lực luôn bằng nhau, ngược chiều, khác điểm đặt.',
      [S.write(t4), S.indicate(t4, { delay: 1 })], { wait: 1 });
  }
});
