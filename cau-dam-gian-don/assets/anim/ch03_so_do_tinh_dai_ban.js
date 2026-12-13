/* Hoạt hình ch03 b1: bản mặt cầu thay bằng dải bản tương đương, bề rộng dải E */
GeoAnim.register('ch03_so_do_tinh_dai_ban', {
  bbox: [-1.5, 5.6, 12.5, -3.75],
  build: function (S, K) {
    var Sp = 2.2, de = 1.1, ts = 0.2, nG = 5, i;
    var Ep = 660 + 0.55 * Sp * 1000, En = 1220 + 0.25 * Sp * 1000, Eh = 1140 + 0.833 * 300;
    var W = de * 2 + Sp * (nG - 1), gx = [];
    for (i = 0; i < nG; i++) gx.push(de + Sp * i);
    var yT = -0.35, wx = 4.4, wy = 3.1;
    var slab = S.polygon([[0, 0], [W, 0], [W, yT], [0, yT]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var girders = gx.map(function (x) {
      return S.polygon([[x - 0.5, yT], [x + 0.5, yT], [x + 0.5, -0.7], [x + 0.18, -0.7], [x + 0.18, -2.6], [x - 0.18, -2.6], [x - 0.18, -0.7], [x - 0.5, -0.7]],
        { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    });
    var dimS = S.segment([gx[0], -3.0], [gx[1], -3.0], { color: K.green, width: 2 });
    var dimE = S.segment([0, -3.0], [gx[0], -3.0], { color: K.orange, width: 2 });
    var lS = S.tex([(gx[0] + gx[1]) / 2, -3.4], 'S = ' + S.fmt(Sp, 1) + '\\ \\text{m}', { color: K.green, size: 0.85 });
    var lE = S.tex([de / 2, -3.4], 'd_e = ' + S.fmt(de, 1), { color: K.orange, size: 0.85 });
    var lts = S.tex([W + 0.15, -0.17], 't_s = 200', { color: K.blue, size: 0.75, anchor: 'left' });
    var plan = S.polygon([[0, 1.3], [W, 1.3], [W, 4.9], [0, 4.9]], { color: K.muted, fill: K.blue, fillOpacity: 0.12, width: 2 });
    var gl = gx.map(function (x) { return S.segment([x, 1.3], [x, 4.9], { color: K.grey, width: 2, dash: 7 }); });
    var lPlan = S.text([W / 2, 5.25], 'Nhìn từ trên xuống ($\\uparrow$ chiều xe chạy)', { color: K.muted, size: 0.8 });
    var foot = S.polygon([[wx - 0.255, wy - 0.125], [wx + 0.255, wy - 0.125], [wx + 0.255, wy + 0.125], [wx - 0.255, wy + 0.125]], { color: K.red, fill: K.red, fillOpacity: 0.8, width: 1 });
    var arrow = S.arrow([wx, 0.95], [wx, 0.03], { color: K.red, width: 4 });
    var lP = S.tex([wx + 0.35, 0.65], 'P', { color: K.red, size: 0.95, anchor: 'left' });
    var lfoot = S.text([wx - 0.5, wy + 0.0], 'vệt 510 × 250 mm', { color: K.red, size: 0.8, anchor: 'right' });
    var bh = S.value(0.25);
    var band = S.polygon(function () { var h = bh.s.v; return [[0, wy - h / 2], [W, wy - h / 2], [W, wy + h / 2], [0, wy + h / 2]]; },
      { color: K.orange, fill: K.orange, fillOpacity: 0.28, width: 2 });
    var lband = S.tex([8.6, wy + 0.0], function () { return 'E = ' + S.fmt(bh.s.v * 1000, 0) + '\\ \\text{mm}'; }, { color: K.orange, size: 0.95 });
    var sup = gx.map(function (x) { return S.point([x, yT], { color: K.yellow, r: 6 }); });
    var beam = S.polyline([[0, 0.0], [W, 0.0]], { color: K.yellow, width: 4 });
    var e1 = S.tex([5.5, -1.3], 'E^{+} = 660 + 0{,}55S = ' + S.fmt(Ep, 0) + '\\ \\text{mm}', { color: K.orange, size: 0.95 });
    var e2 = S.tex([5.5, -1.95], 'E^{-} = 1220 + 0{,}25S = ' + S.fmt(En, 0) + '\\ \\text{mm}', { color: K.orange, size: 0.95 });
    var e3 = S.tex([5.5, -2.6], 'E_{h} = 1140 + 0{,}833X = ' + S.fmt(Eh, 0) + '\\ \\text{mm}\\ (X = 300)', { color: K.orange, size: 0.95 });
    var fin = S.tex([5.5, 3.6], 'M_{1\\,m} = \\dfrac{M_{\\text{bánh xe}}}{E}', { color: K.yellow, size: 1.5 });
    var chk = S.tex([5.5, -3.3], 't_s = 200 \\ge 175\\ \\text{mm}\\ \\checkmark', { color: K.green, size: 1 });
    var lgSection = [slab].concat(girders);

    S.step('Mặt cắt ngang cầu ví dụ: <b>bản mặt cầu</b> dày $t_s = 200$ mm nằm trên <b>5 dầm chủ</b>.',
      [S.create(slab, { dur: 1.2 }), S.lag(girders.map(function (g) { return S.fadeIn(g, { shift: [0, -0.3] }); }), 0.2, 0.5), S.write(lts, { delay: 1.2 })]);
    S.step('Dầm cách nhau $S = ' + S.fmt(Sp, 1) + '$ m, phần hẫng ngoài dầm biên dài $d_e = ' + S.fmt(de, 1) + '$ m. Bản uốn theo phương <b>ngang cầu</b>.',
      [S.create([dimS, dimE]), S.write([lS, lE], { delay: 0.5 })]);
    S.step('Nhìn từ trên xuống: một bánh xe chỉ đè lên một vệt nhỏ $510 \\times 250$ mm.',
      [S.create(plan, { dur: 1 }), S.lag(gl.map(function (g) { return S.create(g); }), 0.1, 0.4), S.fadeIn(lPlan, { delay: 1 }),
       S.fadeIn(foot, { delay: 1.2, scale: 0.3 }), S.create(arrow, { delay: 1.2 }), S.write([lP, lfoot], { delay: 1.6 })]);
    S.step('Nhưng bê tông xung quanh cùng gánh, tải <b>lan ra</b> một dải ngang cầu rộng $E$. Dải càng rộng, mô men trên mỗi mét càng nhỏ.',
      [S.fadeIn(band, { dur: 0.5 }), S.set(bh, { v: Ep / 1000, dur: 2.2, delay: 0.4 }), S.write(lband, { delay: 0.6 })]);
    S.step('Thay bản bằng một <b>dải bản</b> rộng $E$, tính như <b>dầm liên tục</b> gối trên các dầm chủ (coi là gối cứng).',
      [S.create(beam, { dur: 0.8 }), S.lag(sup.map(function (p) { return S.fadeIn(p, { scale: 0.4 }); }), 0.15, 0.6), S.indicate(slab, { color: K.yellow })]);
    S.step('Bề rộng dải $E$ phụ thuộc vị trí: với $S = ' + S.fmt(Sp, 1) + '$ m ta có ba giá trị khác nhau.',
      [S.fadeOut([dimS, dimE, lS, lE].concat(girders), { dur: 0.4 }), S.lag([S.write(e1), S.write(e2), S.write(e3)], 0.6, 0.3)]);
    S.step('Kiểm tra chiều dày: $t_s = 200 \\ge 175$ mm, đạt yêu cầu tối thiểu để dùng cách tính này.',
      [S.write(chk), S.indicate(slab, { color: K.green })]);
    S.step('<b>Tóm lại:</b> nội lực một bánh xe chia cho bề rộng dải $E$ cho nội lực trên mỗi mét chiều dài cầu.',
      [S.fadeOut([plan, lPlan, foot, band, lband, lP, lfoot].concat(gl), { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 2, dur: 1.2 })], { wait: 1.5 });
  }
});
