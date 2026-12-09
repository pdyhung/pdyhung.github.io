/* Hoạt hình ch07 bài 3: cắt miếng tam giác, dịch sang đầu kia -> hình chữ nhật; S = a·h */
GeoAnim.register('ch07_dien_tich_binh_hanh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = 6, h = 3, s = 2, yb = -1;
    var A = [-6, yb], B = [-6 + a, yb], D = [-6 + s, yb + h], C = [-6 + a + s, yb + h], H = [D[0], yb];
    var para = S.polygon([A, B, C, D], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var la = S.tex([-3, yb - 0.6], 'a = ' + a, { color: K.blue, size: 1.1 });
    var hs = S.segment(D, H, { color: K.green, dash: 8, width: 3 });
    var ang = S.angle(B, H, D, { right: true, r: 0.4, color: K.green });
    var lh = S.tex([H[0] + 0.8, yb + h / 2], 'h = ' + h, { color: K.green, size: 1.1 });
    var tri = S.polygon([A, H, D], { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 3 });
    var rect = S.polygon([H, [B[0] + s, yb], C, D], { color: K.yellow, width: 4 });
    var eq = S.tex([-1, -3.3], 'S = a \\cdot h = ' + a + ' \\cdot ' + h + ' = ' + (a * h), { size: 1.5, color: K.yellow });
    var sv = S.value(2);
    var dD = function () { return [-6 + sv.s.v, yb + h]; };
    var dp = S.polygon([A, B, function () { return [sv.s.v, yb + h]; }, dD], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var dh = S.segment(dD, function () { return [-6 + sv.s.v, yb]; }, { color: K.green, dash: 8, width: 3 });
    var dc = S.tex([4.6, 1.6], function () { return 'c = ' + S.fmt(Math.sqrt(h * h + sv.s.v * sv.s.v), 2); }, { color: K.purple, size: 1.2 });
    var dS = S.tex([4.6, 0.2], 'S = ' + a + ' \\cdot ' + h + ' = ' + (a * h), { color: K.yellow, size: 1.2 });
    var fin = S.tex([4.6, -1.4], 'S = a \\cdot h', { color: K.yellow, size: 1.6 });
    var dla = S.tex([-3, yb - 0.6], 'a = ' + a, { color: K.blue, size: 1.1 });
    var dlh = S.tex([4.6, 3], 'h = ' + h, { color: K.green, size: 1.2 });

    S.step('Đây là một <b>hình bình hành</b> với đáy $a = ' + a + '$. Hình nghiêng nên khó đếm ô vuông.',
      [S.create(para, { dur: 1.4 }), S.write(la, { delay: 1 })]);
    S.step('Từ đỉnh $D$ hạ đường vuông góc xuống đáy: đó là <b>chiều cao</b> $h = ' + h + '$.',
      [S.create(hs), S.create(ang, { delay: 0.6 }), S.write(lh, { delay: 0.8 })]);
    S.step('Cắt miếng tam giác ở bên trái (màu cam)…', [S.create(tri, { dur: 1 }), S.indicate(tri, { delay: 1 })]);
    S.step('…rồi dịch nó sang bên phải một đoạn bằng $a$. Nó khớp <b>vừa khít</b> phần còn thiếu!',
      [S.shift(tri, [a, 0], { dur: 2 }), S.create(rect, { delay: 2.3 })], { wait: 0.6 });
    S.step('Ta được <b>hình chữ nhật</b> cạnh $a$ và $h$ có cùng diện tích: $S = a \\cdot h = ' + (a * h) + '$.',
      [S.write(eq), S.indicate(rect, { delay: 0.8 })]);
    S.step('Nghiêng hình bình hành thế nào cũng được: đáy và chiều cao không đổi thì <b>diện tích không đổi</b>, dù cạnh bên $c$ thay đổi.',
      [S.fadeOut([para, la, hs, ang, lh, tri, rect, eq], { dur: 0.6 }), S.fadeIn([dp, dh, dla], { delay: 0.7 }),
       S.fadeIn([dc, dS, dlh], { delay: 0.8 }),
       S.set(sv, { v: 5 }, { dur: 2, delay: 1.2 }), S.set(sv, { v: -1 }, { dur: 3, delay: 3.4 }), S.set(sv, { v: 2 }, { dur: 2, delay: 6.6 })], { wait: 0.5 });
    S.step('<b>Tóm lại:</b> diện tích hình bình hành bằng đáy nhân chiều cao ứng với đáy, <b>không</b> phải đáy nhân cạnh bên.',
      [S.write(fin), S.indicate(fin, { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
