/* Hoạt hình ch11 bài 2: dải bản mặt cầu 1 m, bề rộng dải, cốt thép và kiểm toán nứt */
GeoAnim.register('ch11_ban_mat_cau', {
  bbox: [-8, 5, 8, -4.5],
  build: function (S, K) {
    var Sp = 2.2, f = S.fmt;
    var Ep = 660 + 0.55 * 2200, En = 1220 + 0.25 * 2200;
    function phiMn(As, d) { var a = As * 400 / (0.85 * 30 * 1000); return 0.9 * As * 400 * (d - a / 2) / 1e6; }
    var AsL = Math.PI * 16 * 16 / 4 * 1000 / 200, AsU = Math.PI * 16 * 16 / 4 * 1000 / 175;
    var pmL = phiMn(AsL, 167), pmU = phiMn(AsU, 142);
    var sLmax = 294.7, sUmax = 176.9;
    var gx = [-3.3, -1.1, 1.1, 3.3], gs = [], i;
    for (i = 0; i < 4; i++) gs.push(S.polygon([[gx[i] - 0.25, -0.2], [gx[i] + 0.25, -0.2], [gx[i] + 0.25, 0.9], [gx[i] - 0.25, 0.9]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 }));
    var slab = S.polygon([[-4.6, 0.9], [4.6, 0.9], [4.6, 1.3], [-4.6, 1.3]], { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var tSl = S.tex([-6.2, 1.1], 't = 200\\ \\mathrm{mm}', { color: K.white, size: 0.85 });
    var dS = S.segment([-3.3, -0.7], [-1.1, -0.7], { color: K.green, width: 2 });
    var dS1 = S.segment([-3.3, -0.5], [-3.3, -0.9], { color: K.green, width: 2 });
    var dS2 = S.segment([-1.1, -0.5], [-1.1, -0.9], { color: K.green, width: 2 });
    var tS = S.tex([-2.2, -1.25], 'S = 2{,}2\\ \\mathrm{m}', { color: K.green, size: 0.85 });
    var wh = S.arrow([-2.2, 3.2], [-2.2, 1.35], { color: K.orange, width: 4 });
    var tW = S.tex([-2.2, 3.7], '72{,}5\\ \\mathrm{kN}', { color: K.orange, size: 0.85 });
    var x1 = -2.2 - 0.9, x2 = -2.2 + 0.9;
    var strip = S.polygon([[-2.2 - Ep / 2000, 1.3], [-2.2 + Ep / 2000, 1.3], [-2.2 + Ep / 2000, 1.55], [-2.2 - Ep / 2000, 1.55]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.4, width: 2 });
    var tE = S.tex([3.2, 2.6], 'E^{+} = 660 + 0{,}55S = ' + f(Ep, 0) + '\\ \\mathrm{mm}', { color: K.yellow, size: 0.85 });
    var tE2 = S.tex([3.2, 1.9], 'E^{-} = 1220 + 0{,}25S = ' + f(En, 0) + '\\ \\mathrm{mm}', { color: K.yellow, size: 0.85 });
    var sec = gs.concat([slab, tSl, dS, dS1, dS2, tS]);
    /* thép */
    var rebL = S.segment([-4.4, 0.97], [4.4, 0.97], { color: K.teal, width: 3 });
    var rebU = S.segment([-4.4, 1.23], [4.4, 1.23], { color: K.pink, width: 3 });
    var tL = S.tex([5.7, -0.2], '\\phi16@200', { color: K.teal, size: 0.85 });
    var tU = S.tex([5.7, 2.3], '\\phi16@175', { color: K.pink, size: 0.85 });
    var cL = S.tex([-5.2, -2.6], '\\varphi M_n^{dưới} = ' + f(pmL, 1) + '\\ \\mathrm{kN{\\cdot}m/m}', { color: K.teal, size: 0.9 });
    var cU = S.tex([-5.2, -3.4], '\\varphi M_n^{trên} = ' + f(pmU, 1) + '\\ \\mathrm{kN{\\cdot}m/m}', { color: K.pink, size: 0.9 });
    /* nứt: thanh so s và smax, 1 đơn vị = 70 mm */
    var u = 1 / 70, y0 = -2.5, y1 = -3.4;
    function bar(y, len, c) { return S.polygon([[-7, y - 0.18], [-7 + len * u, y - 0.18], [-7 + len * u, y + 0.18], [-7, y + 0.18]], { color: c, fill: c, fillOpacity: 0.45, width: 2 }); }
    var bsL = bar(y0, 200, K.teal), bmL = bar(y0 - 0.45, sLmax, K.green);
    var bsU = bar(y1, 175, K.pink), bmU = bar(y1 - 0.45, sUmax, K.green);
    var nL = S.tex([-2.6, y0 - 0.22], 's = 200 \\le s_{max} = ' + f(sLmax, 1), { color: K.green, size: 0.8, anchor: 'left' });
    var nU = S.tex([-2.6, y1 - 0.22], 's = 175 \\le s_{max} = ' + f(sUmax, 1), { color: K.green, size: 0.8, anchor: 'left' });
    var fin = S.tex([0, 4.3], '\\text{Thép bản khống chế bởi nứt}', { color: K.yellow, size: 1 });
    S.step('Bản dày 200 mm gối trên các dầm cách nhau $S = 2{,}2$ m. Ta cắt một <b>dải bản rộng 1 m</b> để tính.',
      [S.lag(S.create(gs, { dur: 0.7 }), 0.15), S.create(slab, { delay: 0.7 }), S.write(tSl, { delay: 1 }), S.create([dS, dS1, dS2], { delay: 1.2 }), S.write(tS, { delay: 1.6 })]);
    S.step('Bánh xe HL-93 nặng $72{,}5$ kN đè lên bản. Tải này lan ra một đoạn bản gọi là bề rộng dải.',
      [S.create(wh, { dur: 0.8 }), S.write(tW, { delay: 0.6 }), S.create(strip, { delay: 1.2 })]);
    S.step('Bề rộng dải phụ thuộc $S$: mô men dương $E^+ = ' + f(Ep, 0) + '$ mm, mô men âm $E^- = ' + f(En, 0) + '$ mm.',
      [S.write([tE, tE2], { dur: 1.2 }), S.indicate(strip)]);
    S.step('Từ mô men của dải ta bố trí cốt thép: lớp dưới <b>D16@200</b> chịu mô men dương, lớp trên <b>D16@175</b> chịu mô men âm.',
      [S.fadeOut([wh, tW, tE, tE2], { dur: 0.5 }), S.create(rebL), S.create(rebU, { delay: 0.5 }), S.write([tL, tU], { delay: 1 })]);
    S.step('Kiểm toán cường độ: sức kháng uốn $\\varphi M_n$ lớp dưới $= ' + f(pmL, 1) + '$, lớp trên $= ' + f(pmU, 1) + '$ kN·m/m, đều lớn hơn mô men tính toán.',
      [S.write([cL, cU], { dur: 1.2 })]);
    S.step('Kiểm toán nứt: khoảng cách thanh thực $s$ (màu thanh) phải không vượt $s_{max}$ (xanh lá). Lớp trên $175 \\le ' + f(sUmax, 1) + '$ sát giới hạn.',
      [S.fadeOut(sec.concat([wh, strip, rebL, rebU, tL, tU, cL, cU]), { dur: 0.01 }), S.create([bsL, bsU], { dur: 0.8 }), S.create([bmL, bmU], { delay: 0.8, dur: 0.8 }), S.write([nL, nU], { delay: 1.3 })]);
    S.step('Kết luận: với bản mặt cầu, <b>nứt</b> (khoảng cách thanh) mới là điều kiện khống chế chứ không phải cường độ.',
      [S.write(fin), S.indicate([bmU, nU])]);
  }
});
