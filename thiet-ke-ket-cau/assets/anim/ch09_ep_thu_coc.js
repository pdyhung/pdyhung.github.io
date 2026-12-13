/* Hoạt hình ch09 bài 2: ép thử cọc đến 2P_tk để chốt chiều dài cọc */
GeoAnim.register('ch09_ep_thu_coc', {
  bbox: [-8, 5.5, 8, -5.5],
  build: function (S, K) {
    var f = function (x, d) { return S.fmt(x, d); };
    var surf = 2.6, mu = 0.3, Ptk = 350, Flim = 2 * Ptk, zSoft = 16, F16 = 40 + 14 * zSoft;
    var slope = (Flim - F16) / 6, zStop = zSoft + (Flim - F16) / slope;
    function F(z) { return z <= zSoft ? 40 + 14 * z : F16 + slope * (z - zSoft); }
    function Y(z) { return surf - mu * z; }
    function X(Fv) { return 1.2 + Fv * 6.4 / 800; }
    var d = S.value(0);
    var soil = S.polygon([[-7, surf], [-1, surf], [-1, -5.2], [-7, -5.2]], { color: K.muted, fill: K.orange, fillOpacity: 0.12, width: 2 });
    var stiff = S.polygon([[-7, Y(zSoft)], [-1, Y(zSoft)], [-1, -5.2], [-7, -5.2]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 0 });
    var bound = S.segment([-7, Y(zSoft)], [-1, Y(zSoft)], { color: K.grey, dash: 8, width: 2 });
    var tSoft = S.text([-2.2, 0.6], 'đất yếu', { color: K.orange });
    var tStiff = S.text([-2.2, -3.9], 'đất tốt', { color: K.grey });
    var segs = [0, 1, 2, 3].map(function (k) {
      var c = k % 2 ? K.teal : K.blue;
      return S.polygon(function () { var yt = Y(d.s.v); return [[-4.25, yt + 1.8 * k], [-3.75, yt + 1.8 * k], [-3.75, yt + 1.8 * (k + 1)], [-4.25, yt + 1.8 * (k + 1)]]; },
        { color: c, fill: c, fillOpacity: 0.55, width: 2.5 });
    });
    var axis = S.segment([1.2, surf], [1.2, -5.2], { color: K.muted, width: 2 });
    var ground = [S.segment([-7.5, surf], [0.8, surf], { color: K.white, width: 2 }), S.segment([1.2, surf], [7.8, surf], { color: K.white, width: 2 })];
    var ticks = [0, 8, 16, 24].map(function (z) { return S.tex([0.6, Y(z)], String(z), { size: 0.7, color: K.muted }); });
    var zl = S.tex([0.6, 3.1], 'z\\,(\\text{m})', { size: 0.7, color: K.muted });
    var Fl = S.tex([7.2, 3.1], 'F\\,(\\text{kN})', { size: 0.7, color: K.muted });
    var lim = S.segment([X(Flim), surf], [X(Flim), -5.2], { color: K.red, dash: 8, width: 2.5 });
    var limT = S.tex([X(Flim) - 0.75, -4.85], '2P_{tk}', { color: K.red, size: 0.8 });
    var info = S.tex([4.2, 4.7], 'P_{tk}=350\\ \\text{kN}\\;\\Rightarrow\\;2P_{tk}=700\\ \\text{kN}', { size: 0.85, color: K.yellow });
    var curve = S.path(function () {
      var pts = [], z, top = Math.max(d.s.v, 0.3);
      for (z = 0; z <= top; z += 0.25) pts.push([X(F(z)), Y(z)]);
      pts.push([X(F(top)), Y(top)]);
      return pts;
    }, { color: K.green, width: 3.5 });
    var cur = S.point(function () { return [X(F(d.s.v)), Y(d.s.v)]; }, { color: K.yellow, r: 6 });
    var rd = S.tex([4.2, 3.8], function () { return 'z=' + f(d.s.v, 1) + '\\ \\text{m},\\ F=' + f(F(d.s.v), 0) + '\\ \\text{kN}'; }, { size: 0.85 });
    var dimA = S.arrow([-6.4, Y(0)], [-6.4, Y(zStop)], { color: K.yellow, width: 2.5 });
    var dimB = S.arrow([-6.4, Y(zStop)], [-6.4, Y(0)], { color: K.yellow, width: 2.5 });
    var dimT = S.tex([-5.7, (Y(0) + Y(zStop)) / 2], 'L\\approx' + f(zStop, 0) + '\\ \\text{m}', { color: K.yellow, size: 0.9 });
    var stop = S.point([X(Flim), Y(zStop)], { color: K.red, r: 7 });

    S.step('Chiều dài cọc không tính ra được mà do <b>đất</b> quyết định. Ta phải đi tìm lớp đất đủ tốt để mũi cọc tựa vào.',
      [S.create(soil), S.create(ground), S.fadeIn(tSoft, { delay: 0.6 })]);
    S.step('Cọc ép thử đầu tiên: $P_{tk}=350$ kN, nên ta ép tới lực $2P_{tk}=700$ kN (đường đỏ). Bên phải là đồ thị lực ép theo độ sâu.',
      [S.create(axis), S.fadeIn(ticks), S.fadeIn([zl, Fl]), S.create(lim, { delay: 0.4 }), S.write(info, { delay: 0.6 }), S.fadeIn(limT, { delay: 1 })]);
    S.step('Ép đoạn cọc thứ nhất xuống 6 m. Lực ép tăng chậm vì đất còn yếu, còn xa mức $700$ kN.',
      [S.fadeIn([segs[0], curve, cur, rd]), S.set(d, { v: 6, dur: 3.2, delay: 0.4, ease: 'inOut' })]);
    S.step('Lực ép còn nhỏ hơn $2P_{tk}$ và cọc vẫn xuống: <b>nối thêm đoạn cọc</b> rồi ép tiếp, tới 12 m.',
      [S.fadeIn(segs[1], { shift: [0, 0.6] }), S.set(d, { v: 12, dur: 3, delay: 0.7, ease: 'inOut' })]);
    S.step('Nối đoạn thứ ba, ép tới 18 m. Qua độ sâu ' + zSoft + ' m cọc vào lớp đất tốt, lực ép tăng vọt.',
      [S.fadeIn([stiff, bound, tStiff]), S.fadeIn(segs[2], { shift: [0, 0.6], delay: 0.4 }), S.set(d, { v: 18, dur: 3, delay: 0.9, ease: 'inOut' })]);
    S.step('Nối đoạn thứ tư và ép tiếp: tới độ sâu ' + f(zStop, 0) + ' m lực ép đạt $2P_{tk}=700$ kN và cọc <b>không xuống nữa</b>.',
      [S.fadeIn(segs[3], { shift: [0, 0.6], delay: 0.4 }), S.set(d, { v: zStop, dur: 3, delay: 0.9, ease: 'inOut' }), S.create(stop, { delay: 4 })]);
    S.step('Đó là điểm chốt: chiều dài cọc khoảng $' + f(zStop, 0) + '$ m (' + '4 đoạn). Cọc đại trà ép theo chiều dài này, kết hợp hồ sơ địa chất và kinh nghiệm nhà thầu.',
      [S.fadeOut([rd], { dur: 0.3 }), S.create(dimA), S.create(dimB), S.write(dimT, { delay: 0.8 })]);
    S.step('<b>Tóm lại:</b> ép cọc thử đến $2P_{tk}$; còn xuống thì nối thêm, hết xuống thì chốt chiều dài. Điều kiện an toàn thân cọc: $2P_{tk}\\le P_{VL}$.',
      [S.indicate([info, limT], { dur: 1.2 })], { wait: 1.5 });
  }
});
