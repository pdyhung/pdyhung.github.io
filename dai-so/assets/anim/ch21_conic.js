/* Hoạt hình ch21 bài 1: mặt phẳng cắt mặt nón cho đường tròn, elip, parabol, hypebol; tâm sai e = cos(phi)/cos(alpha) */
GeoAnim.register('ch21_conic', {
  bbox: [-8, 4.6, 8, -4.6],
  build: function (S, K) {
    var rad = Math.PI / 180, al = 50 * rad, ta = Math.tan(al), L = 3.0, AX = -4.4, PCx = -3.4;
    var phi = S.value(90), l = 1.4, cap = 3.4, FX = 4.2;
    function ev() { return Math.cos(phi.s.v * rad) / Math.cos(al); }
    function Tm(e) { if (e < 1e-6) return Math.PI; var a = (l / cap - 1) / e; return a <= -1 ? Math.PI : Math.acos(a); }
    function pt(t, e) { var r = l / (1 + e * Math.cos(t)); return [FX + r * Math.cos(t), r * Math.sin(t)]; }
    function near() { var e = ev(), T = Tm(e), a = [], i; for (i = 0; i <= 160; i++) a.push(pt(-T + 2 * T * i / 160, e)); return a; }
    function far() { var e = ev(), a = [], i; if (e <= 1.001 || -(1 + l / cap) / e < -1) return [[FX, 0], [FX, 0.001]];
      var T2 = Math.acos(-(1 + l / cap) / e); for (i = 0; i <= 160; i++) a.push(pt(T2 + (2 * Math.PI - 2 * T2) * i / 160, e)); return a; }
    var cone = [S.segment([AX - L, -L * ta], [AX + L, L * ta], { color: K.grey, width: 2.5 }), S.segment([AX - L, L * ta], [AX + L, -L * ta], { color: K.grey, width: 2.5 })];
    var axis = S.segment([AX - L - 0.3, 0], [AX + L + 0.3, 0], { color: K.muted, dash: 6, width: 1.5 });
    var apex = S.point([AX, 0], { color: K.white, r: 4 });
    var plane = S.segment(function () { var c = Math.cos(phi.s.v * rad), s = Math.sin(phi.s.v * rad); return [PCx - 2.6 * c, -2.6 * s]; },
      function () { var c = Math.cos(phi.s.v * rad), s = Math.sin(phi.s.v * rad); return [PCx + 2.6 * c, 2.6 * s]; }, { color: K.yellow, width: 3.5 });
    var ptl = S.text([-3.4, 4.1], 'mặt nón và mặt phẳng cắt', { color: K.muted, size: 0.85 });
    var c1 = S.path(near, { color: K.teal, width: 3.5 }), c2 = S.path(far, { color: K.teal, width: 3.5, visible: function () { return ev() > 1.001; } });
    var nm = [S.text([4.2, -3.9], 'đường tròn', { color: K.blue, size: 1.1 }), S.text([4.2, -3.9], 'elip', { color: K.green, size: 1.1 }),
      S.text([4.2, -3.9], 'parabol', { color: K.orange, size: 1.1 }), S.text([4.2, -3.9], 'hypebol (hai nhánh)', { color: K.purple, size: 1.1 })];
    var I = S.point([FX, 0], { color: K.yellow, r: 5, label: 'I', labelDir: [-0.1, -0.5] });
    var Mc = S.point(function () { return [FX + 1.4 * Math.cos(0.7), 1.4 * Math.sin(0.7)]; }, { color: K.orange, label: 'M', labelDir: [0.4, 0.3] });
    var IM = S.segment(I, Mc, { color: K.orange, width: 3 });
    var def = S.tex([4.2, 3.6], 'IM = r', { color: K.orange, size: 1.15 });
    var sumry = S.tex([4.2, 3.6], 'e = \\dfrac{\\cos\\varphi}{\\cos\\alpha}', { color: K.yellow, size: 1.05 });

    S.step('Hai phần của một mặt nón (hai nón đối đỉnh) nhìn từ cạnh. Ta sẽ cắt nó bằng một mặt phẳng — trong hình là đường vàng nhìn nghiêng.',
      [S.create(cone, { dur: 1.4 }), S.create(axis, { delay: 0.8 }), S.create(apex, { delay: 1 }), S.fadeIn(ptl, { delay: 1.2 }), S.create(plane, { delay: 1.4 })]);
    S.step('Mặt phẳng <b>vuông góc với trục</b> nón: lát cắt là một <b>đường tròn</b>.',
      [S.create(c1, { dur: 1.6 }), S.fadeIn(nm[0], { delay: 1 })]);
    S.step('Nghiêng dần mặt phẳng nhưng vẫn cắt một phần nón: đường tròn bị kéo giãn thành <b>elip</b>.',
      [S.fadeOut(nm[0], { dur: 0.3 }), S.set(phi, { v: 75 }, { dur: 2.2 }), S.fadeIn(nm[1], { delay: 2.4 })]);
    S.step('Nghiêng tới khi mặt phẳng <b>song song với một đường sinh</b>: elip bị “mở toang” thành <b>parabol</b> (chỉ còn một nhánh vô hạn).',
      [S.fadeOut(nm[1], { dur: 0.3 }), S.set(phi, { v: 50 }, { dur: 2.6 }), S.fadeIn(nm[2], { delay: 2.8 })]);
    S.step('Nghiêng nữa thì mặt phẳng cắt cả hai phần của nón: ta được <b>hypebol</b> gồm hai nhánh.',
      [S.fadeOut(nm[2], { dur: 0.3 }), S.set(phi, { v: 10 }, { dur: 2.8 }), S.create(c2, { delay: 1.6 }), S.fadeIn(nm[3], { delay: 3 })]);
    S.step('Hình dạng chỉ phụ thuộc góc $\\varphi$ giữa mặt phẳng và trục: $e = \\dfrac{\\cos\\varphi}{\\cos\\alpha}$ nhỏ hơn, bằng, hoặc lớn hơn $1$ cho elip, parabol, hypebol.',
      [S.fadeOut(nm[3], { dur: 0.3 }), S.write(sumry, { delay: 0.3 })]);
    S.step('Trở lại trường hợp đơn giản nhất: <b>đường tròn</b> tâm $I$ là tập hợp các điểm $M$ cách $I$ một khoảng không đổi $r$.',
      [S.fadeOut(sumry, { dur: 0.3 }), S.set(phi, { v: 90 }, { dur: 2.4 }), S.create([I, Mc], { delay: 2.4 }), S.create(IM, { delay: 2.6 }), S.write(def, { delay: 2.8 })]);
    S.step('Tóm lại: đường tròn, elip, parabol, hypebol đều là <b>lát cắt của mặt nón</b> — gọi chung là các <b>đường conic</b>.',
      [S.indicate(c1, { dur: 1.2 }), S.indicate(def, { delay: 0.5 })], { wait: 1.5 });
  }
});
