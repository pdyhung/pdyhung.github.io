/* Hoạt hình ch07 bài 3: thép sàn lớp trên và lớp dưới, khoảng hở giữa hai lớp */
GeoAnim.register('ch07_thep_san_hai_lop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var t = 120, cv = 20, d = 8, k = 0.05, i;
    var gap = t - 2 * cv - 4 * d;
    var d10 = 10, gap10 = t - 2 * cv - 2 * d - 2 * d10;
    var Lx = 3980, Ly = 3380, area = Lx * Ly / 1e6, kgm = 0.00617 * d * d;
    function lay(sa, sb) { var a = Math.floor((Ly - 2 * cv) / sa) + 1, b = Math.floor((Lx - 2 * cv) / sb) + 1; return (a * (Lx - 2 * cv) + b * (Ly - 2 * cv)) / 1000 * kgm; }
    var kgB = lay(150, 200), kgT = lay(200, 200), kgAll = kgB + kgT;
    function rect(a, b, c, e) { return [[a, b], [c, b], [c, e], [a, e]]; }
    var X0 = -7.5, X1 = 0.3, Y0 = -t * k / 2, Y1 = t * k / 2, r = d / 2 * k;
    var slab = S.polygon(rect(X0, Y0, X1, Y1), { color: K.white, fill: K.white, fillOpacity: 0.12, width: 3 });
    var tT = S.tex([X0 - 0.0, Y1 + 0.5], '\\text{Mặt cắt qua sàn, } t = 120', { color: K.white, size: 0.8, anchor: 'left' });
    var dimT = S.arrow([X0 - 0.4, Y0], [X0 - 0.4, Y1], { color: K.white, width: 2 });
    var cov = S.polygon(rect(X0, Y0 + cv * k, X1, Y1 - cv * k), { color: K.orange, width: 1.5, dash: 7 });
    var tC = S.tex([X1 + 0.9, Y1 - 0.5], 'c = 20', { color: K.orange, size: 0.75 });
    var yBM = Y0 + (cv + d / 2) * k, yBn = Y0 + (cv + d + d / 2) * k, yTM = Y1 - (cv + d / 2) * k, yTn = Y1 - (cv + d + d / 2) * k;
    var dotsB = [], dotsT = [];
    for (i = 0; i < 5; i++) { var x = X0 + 1.1 + i * 1.4; dotsB.push(S.circle([x, yBM], r * 1.6, { color: K.blue, fill: K.blue, fillOpacity: 0.9 })); dotsT.push(S.circle([x, yTM], r * 1.6, { color: K.blue, fill: K.blue, fillOpacity: 0.9 })); }
    var lnB = S.segment([X0 + 0.2, yBn], [X1 - 0.2, yBn], { color: K.green, width: 4 });
    var lnT = S.segment([X0 + 0.2, yTn], [X1 - 0.2, yTn], { color: K.green, width: 4 });
    var tBot = S.tex([X0 + 0.2, Y0 - 0.6], '\\text{Lớp dưới (Bottom): mô men dương giữa nhịp}', { color: K.yellow, size: 0.75, anchor: 'left' });
    var tTop = S.tex([X0 + 0.2, Y1 + 1.2], '\\text{Lớp trên (Top): mô men âm trên gối}', { color: K.yellow, size: 0.75, anchor: 'left' });
    var tLeg = S.tex([X0 + 0.2, Y0 - 1.5], '\\color{#4a9eff}{\\bullet}\\ \\text{thép Major (đầu thanh)} \\qquad \\color{#58c27d}{-}\\ \\text{thép Minor (dọc mặt cắt)}', { size: 0.65, anchor: 'left' });
    var yg0 = yBn + r, yg1 = yTn - r;
    var gArr = S.arrow([X1 + 0.5, yg0], [X1 + 0.5, yg1], { color: K.yellow, width: 3 });
    var gArr2 = S.arrow([X1 + 0.5, yg1], [X1 + 0.5, yg0], { color: K.yellow, width: 3 });
    var tG = S.tex([X1 + 0.75, 0], 'g', { color: K.yellow, size: 0.9, anchor: 'left' });
    var px = 2.6;
    var f1 = S.tex([px, 3.4], 'g = t - 2c - 4d', { size: 0.9, anchor: 'left' });
    var f2 = S.tex([px, 2.4], '= 120 - 40 - 32 = ' + gap + '\\ \\text{mm}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var f3 = S.tex([px, 1.2], 'g \\ge 25 \\Rightarrow \\text{đủ chỗ}', { color: K.green, size: 0.85, anchor: 'left' });
    var f4 = S.tex([px, -0.8], '\\text{Top }\\varnothing 10:\\ g = ' + gap10 + '\\ \\text{mm}', { color: K.orange, size: 0.85, anchor: 'left' });
    // hai bản vẽ mặt bằng
    function sheet(x0, nM, nm, label, col) {
      var arr = [S.polygon(rect(x0, -2.2, x0 + 3.4, 2.4), { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.06 })], j;
      for (j = 0; j < nM; j++) arr.push(S.segment([x0 + 0.1, -2.1 + (j + 0.5) * 4.4 / nM], [x0 + 3.3, -2.1 + (j + 0.5) * 4.4 / nM], { color: K.blue, width: 2 }));
      for (j = 0; j < nm; j++) arr.push(S.segment([x0 + (j + 0.5) * 3.4 / nm, -2.1], [x0 + (j + 0.5) * 3.4 / nm, 2.3], { color: K.green, width: 2, dash: 6 }));
      return { shapes: arr, tag: S.tex([x0 + 1.7, -3.0], label, { color: col, size: 0.75 }) };
    }
    var shB = sheet(-7.4, 9, 6, '\\text{Thép sàn lớp dưới}', K.white), shT = sheet(-3.2, 7, 6, '\\text{Thép sàn lớp trên}', K.white);
    var cB = S.tex([-5.7, -3.8], '\\varnothing 8a150 \\ /\\ \\varnothing 8a200', { color: K.yellow, size: 0.7 });
    var cT = S.tex([-1.5, -3.8], '\\varnothing 8a200 \\ /\\ \\varnothing 8a200', { color: K.yellow, size: 0.7 });
    var tNote = S.text([-3.8, 3.5], 'Major nét liền, Minor nét đứt (minh họa)', { color: K.muted, size: 0.85 });
    var m1 = S.tex([px + 1.4, 3.3], 'm_{\\text{dưới}} \\approx ' + S.fmt(kgB, 1) + '\\ \\text{kg}', { color: K.white, size: 0.85, anchor: 'left' });
    var m2 = S.tex([px + 1.4, 2.2], 'm_{\\text{trên}} \\approx ' + S.fmt(kgT, 1) + '\\ \\text{kg}', { color: K.white, size: 0.85, anchor: 'left' });
    var m3 = S.tex([px + 1.4, 0.8], 'm \\approx ' + S.fmt(kgAll, 1) + '\\ \\text{kg}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var m4 = S.tex([px + 1.4, -0.4], '\\approx ' + S.fmt(kgAll / area, 2) + '\\ \\text{kg/m}^2', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Cắt ngang một sàn dày $t = 120$ mm. Bên trong sẽ có <b>hai lớp</b> thép: lớp dưới và lớp trên.',
      [S.create(slab), S.create(dimT, { delay: 0.5 }), S.write(tT, { delay: 0.6 })]);
    S.step('Trước hết chừa <b>lớp bảo vệ</b> $c = 20$ mm ở mặt trên và mặt dưới: thép chỉ nằm trong đường nét đứt.',
      [S.create(cov), S.write(tC, { delay: 0.5 })]);
    S.step('<b>Lớp dưới</b> chịu mô men dương giữa nhịp: thép Major (chấm xanh dương, thấy đầu thanh) và thép Minor (nét xanh lá) xếp chồng sát mặt dưới.',
      [S.lag(S.create(dotsB), 0.12), S.create(lnB, { delay: 0.8 }), S.write(tBot, { delay: 0.4 })]);
    S.step('<b>Lớp trên</b> chịu mô men âm trên gối: cũng có Major và Minor, xếp sát mặt trên.',
      [S.lag(S.create(dotsT), 0.12), S.create(lnT, { delay: 0.8 }), S.write(tTop, { delay: 0.4 }), S.write(tLeg, { delay: 1 })]);
    S.step('Khoảng hở giữa hai lớp: $g = t - 2c - 4d = 120 - 40 - 32 = ' + gap + '$ mm. Quy ước cần $g \\ge 25$ mm nên sàn đủ chỗ.',
      [S.create(gArr), S.create(gArr2, { delay: 0.1 }), S.write(tG, { delay: 0.5 }), S.write(f1, { delay: 0.8 }), S.write(f2, { delay: 1.6 }), S.write(f3, { delay: 2.4 })]);
    S.step('Đổi thép lớp trên sang Ø10 thì $g = 120 - 40 - 16 - 20 = ' + gap10 + '$ mm: khoảng hở co lại, nên luôn kiểm tra khi tăng đường kính.',
      [S.write(f4), S.indicate(f4, { delay: 1 })]);
    S.step('Để người thợ không đọc nhầm, mô hình giữ cả hai lớp nhưng xuất <b>hai bản vẽ</b>: ở mỗi view ẩn lớp kia bằng Hide in View.',
      [S.fadeOut([slab, dimT, tT, cov, tC, tBot, tTop, tLeg, gArr, gArr2, tG, f1, f2, f3, f4].concat(dotsB, dotsT, [lnB, lnT]), { dur: 0.6 }),
       S.lag(S.fadeIn(shB.shapes.concat([shB.tag, cB]), { dur: 0.5 }), 0.05, 0.7), S.lag(S.fadeIn(shT.shapes.concat([shT.tag, cT]), { dur: 0.5 }), 0.05, 1.3), S.write(tNote, { delay: 1.6 })]);
    S.step('Cộng hai lớp của ô $3980 \\times 3380$: ' + S.fmt(kgB, 1) + ' + ' + S.fmt(kgT, 1) + ' $\\approx$ ' + S.fmt(kgAll, 1) + ' kg trên $' + S.fmt(area, 2) + '$ m² sàn.',
      [S.write(m1), S.write(m2, { delay: 0.8 }), S.write(m3, { delay: 1.6 }), S.write(m4, { delay: 2.4 })]);
    S.step('<b>Tóm lại:</b> mỗi lớp (Top, Bottom) có hai phương (Major, Minor); kiểm tra $g = t - 2c - 4d$ và tách thành hai bản vẽ cho dễ đọc.',
      [S.indicate([m3, m4], { dur: 1.2 })], { wait: 1.5 });
  }
});
