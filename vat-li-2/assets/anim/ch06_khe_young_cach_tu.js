/* Hoạt hình ch06 bài 8: khe Young (i = λD/a) và cách tử nhiễu xạ (d sinθ = mλ) */
GeoAnim.register('ch06_khe_young_cach_tu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI, DEG = 180 / PI, i;
    function range(a, b, n) { var r = []; for (var q = 0; q <= n; q++) r.push(a + (b - a) * q / n); return r; }
    function rgb(nm) {                                   // bước sóng (nm) -> màu gần đúng
      var r = 0, g = 0, b = 0;
      if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
      else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else { r = 1; }
      var f = nm < 420 ? 0.5 + 0.5 * (nm - 380) / 40 : (nm > 700 ? 0.5 + 0.5 * (780 - nm) / 80 : 1);
      return 'rgb(' + Math.round(255 * r * f) + ',' + Math.round(255 * g * f) + ',' + Math.round(255 * b * f) + ')';
    }
    // ---- A: khe Young ----
    var a = S.value(0.5), lamN = S.value(600), D = 2.0, kY = 0.7, xs = -6.5, xscr = 1.5, yP = S.value(0);   // a (mm), λ (nm), y (mm)
    function iMM() { return lamN.s.v * 1e-9 * D / (a.s.v * 1e-3) * 1e3; }
    function Iy(y) { return Math.pow(Math.cos(PI * a.s.v * 1e-3 * y * 1e-3 / (lamN.s.v * 1e-9 * D)), 2); }
    var s1 = S.point([xs, 0.8], { color: K.blue, r: 5, label: 'S_1', labelDir: [-0.7, 0.1] });
    var s2 = S.point([xs, -0.8], { color: K.green, r: 5, label: 'S_2', labelDir: [-0.7, -0.1] });
    var bT = S.segment([xs, 1.25], [xs, 4.9], { color: K.grey, width: 7 }), bM = S.segment([xs, 0.35], [xs, -0.35], { color: K.grey, width: 7 }), bB = S.segment([xs, -1.25], [xs, -4.9], { color: K.grey, width: 7 });
    var scr = S.segment([xscr, -4.9], [xscr, 4.9], { color: K.grey, width: 3 });
    var P = S.point(function () { return [xscr, yP.s.v * kY]; }, { color: K.orange, r: 7, label: 'P', labelDir: [0.5, 0.2] });
    var r1 = S.segment(s1, P, { color: K.blue, width: 2 }), r2 = S.segment(s2, P, { color: K.green, width: 2 });
    var dTx = S.tex([-2.3, 4.0], function () { var dl = a.s.v * 1e-3 * yP.s.v * 1e-3 / D; return '\\Delta \\approx \\dfrac{a\\,y}{D} = ' + S.fmt(dl / (lamN.s.v * 1e-9), 2) + '\\,\\lambda'; }, { color: K.orange, size: 1.0 });
    var frg = S.path(function () { return range(-6.4, 6.4, 260).map(function (y) { return [xscr + 5.2 * Iy(y), y * kY]; }); }, { color: function () { return rgb(lamN.s.v); }, width: 3.5 });
    var mk = [];
    for (i = -2; i <= 2; i++) (function (m) { mk.push(S.point(function () { return [xscr, m * iMM() * kY]; }, { color: K.yellow, r: 4 })); })(i);
    var iBr = S.segment(function () { return [xscr - 0.5, 0]; }, function () { return [xscr - 0.5, iMM() * kY]; }, { color: K.yellow, width: 4 });
    var iTx = S.tex([-1.8, 1.3], function () { return 'i = \\dfrac{\\lambda D}{a} = ' + S.fmt(iMM(), 2) + '\\ \\text{mm}'; }, { color: K.yellow, size: 1.1 });
    var par = S.tex([-2.3, -3.8], function () { return '\\lambda = ' + S.fmt(lamN.s.v, 0) + '\\ \\text{nm},\\ a = ' + S.fmt(a.s.v, 2) + '\\ \\text{mm},\\ D = 2{,}0\\ \\text{m}'; }, { color: K.white, size: 0.9 });
    var partA = [s1, s2, bT, bM, bB, scr, P, r1, r2, dTx, frg, iBr, iTx, par].concat(mk);
    // ---- B: cách tử ----
    var d_um = 1000 / 600, G = [-6, 0], Lr = 5.6, lam0 = 600;
    function ang(m, nm) { var s = m * nm * 1e-3 / d_um; return Math.abs(s) <= 1 ? Math.asin(s) : NaN; }
    function ray(th, col, w) { return S.segment(G, [G[0] + Lr * Math.cos(th), G[1] + Lr * Math.sin(th)], { color: col, width: w || 3 }); }
    var gr = S.segment([G[0], -4.6], [G[0], 4.6], { color: K.grey, width: 6, dash: 4 });
    var grT = S.tex([-6.9, 4.5], '\\text{cách tử}', { color: K.grey, size: 0.9 });
    var inc = S.arrow([-7.9, 0], [G[0] - 0.2, 0], { color: K.yellow, width: 2.5 });
    var mono = [], monoL = [];
    for (i = -2; i <= 2; i++) {
      var th = ang(i, lam0);
      mono.push(ray(th, rgb(lam0), 3));
      monoL.push(S.tex([G[0] + (Lr + 0.8) * Math.cos(th), (Lr + 0.5) * Math.sin(th) + (i === 0 ? 0.5 : 0)], 'm = ' + i + (i === 0 ? '' : ':\\ ' + S.fmt(th * DEG, 1) + '^\\circ'), { color: K.white, size: 0.8 }));
    }
    var dTxt = S.tex([0.3, -3.5], 'd = \\dfrac{1}{600}\\ \\text{mm} = ' + S.fmt(d_um, 3) + '\\ \\mu\\text{m},\\quad m \\le \\dfrac{d}{\\lambda} = ' + S.fmt(d_um / (lam0 * 1e-3), 2), { color: K.white, size: 0.8, anchor: 'left' });
    var law = S.tex([0.3, -4.5], 'd\\sin\\theta = m\\lambda', { color: K.yellow, size: 1.15, anchor: 'left' });
    var white = [], wls = [400, 450, 500, 550, 600, 650, 700];
    [1, 2, 3].forEach(function (m) {
      wls.forEach(function (nm) { if (m === 3 && nm > 450) return; var th2 = ang(m, nm); if (!isNaN(th2)) white.push(ray(th2, rgb(nm), 3.5)); });
    });
    var whLab = [[0.5, 0.6], [0.2, 3.2], [-1.2, 4.6]].map(function (p, q) { return S.tex(p, 'm = ' + (q + 1), { color: K.white, size: 0.85 }); });
    var ov = S.text([2.2, -3.8], 'bậc 2 và bậc 3 chồng lên nhau từ $' + S.fmt(ang(3, 400) * DEG, 1) + '^\\circ$ đến $' + S.fmt(ang(2, 700) * DEG, 1) + '^\\circ$', { color: K.yellow, size: 0.9 });
    var fin = S.tex([1.5, -3.9], 'i = \\dfrac{\\lambda D}{a},\\qquad d\\sin\\theta = m\\lambda', { color: K.yellow, size: 1.2 });

    S.step('Thí nghiệm Young: ánh sáng đơn sắc đi qua hai khe hẹp $S_1$, $S_2$ cách nhau $a = 0{,}50$ mm, hai khe thành hai nguồn kết hợp. Màn đặt cách $D = 2{,}0$ m.',
      [S.create([bT, bM, bB], { dur: 0.8 }), S.create([s1, s2], { delay: 0.5 }), S.create(scr, { delay: 0.8 }), S.write(par, { delay: 1.2 })]);
    S.step('Điểm $P$ trên màn cách tâm một đoạn $y$. Hiệu đường đi $\\Delta = r_2 - r_1 \\approx ay/D$. Dời $P$ và xem $\\Delta$ tính theo $\\lambda$ thay đổi.',
      [S.create(P, { delay: 0.2 }), S.create([r1, r2], { delay: 0.5 }), S.write(dTx, { delay: 0.8 }), S.set(yP, { v: 2.4 }, { dur: 4, delay: 1.5, ease: 'inOut' })], { wait: 0.3 });
    S.step('Khi $\\Delta$ là số nguyên lần $\\lambda$: hai sóng cùng pha, <b>vân sáng</b>. Khi $\\Delta$ là số bán nguyên lần: <b>vân tối</b>. Đường cong cho thấy các vân sáng đều đặn.',
      [S.create(frg, { dur: 2 }), S.set(yP, { v: 4.8 }, { dur: 3.5, delay: 1.5, ease: 'inOut' })], { wait: 0.5 });
    S.step('Hai vân sáng liên tiếp cách nhau <b>khoảng vân</b> $i = \\lambda D / a = ' + S.fmt(600e-9 * 2 / 0.5e-3 * 1e3, 1) + '$ mm.',
      [S.fadeOut([P, r1, r2, dTx], { dur: 0.4 }), S.fadeIn(mk, { delay: 0.5 }), S.create(iBr, { delay: 0.8 }), S.write(iTx, { delay: 1 })], { wait: 1 });
    S.step('Đổi sang ánh sáng xanh $450$ nm: khoảng vân <b>nhỏ lại</b> ($i \\propto \\lambda$). Rồi tăng $a$ lên gấp đôi: vân <b>khít</b> hơn nữa ($i \\propto 1/a$).',
      [S.set(lamN, { v: 450 }, { dur: 2.5 }), S.set(a, { v: 1.0 }, { dur: 2.5, delay: 3.5 })], { wait: 0.8 });
    S.step('Cách tử gồm rất nhiều khe song song cách đều $d$. Cách tử $600$ vạch/mm có $d = ' + S.fmt(d_um, 3) + '\\ \\mu$m. Ánh sáng $600$ nm tới vuông góc.',
      [S.fadeOut(partA, { dur: 0.5 }), S.create(gr, { delay: 0.6 }), S.write(grT, { delay: 0.8 }), S.create(inc, { delay: 0.8 }), S.write(dTxt, { delay: 1.2 })]);
    S.step('Các tia chỉ tăng cường theo những hướng $d\\sin\\theta = m\\lambda$: $m = 0$ thẳng, $m = \\pm1$ ở $' + S.fmt(ang(1, 600) * DEG, 1) + '^\\circ$, $m = \\pm2$ ở $' + S.fmt(ang(2, 600) * DEG, 1) + '^\\circ$. Không còn bậc nào nữa vì $m \\le d/\\lambda$.',
      [S.lag(mono.map(function (r) { return S.create(r, { dur: 0.8 }); }), 0.25, 0.3), S.lag(monoL.map(function (t) { return S.write(t); }), 0.25, 0.8), S.write(law, { delay: 2.2 })], { wait: 1 });
    S.step('Với <b>ánh sáng trắng</b>, mỗi bước sóng lệch một góc khác nhau nên mỗi bậc tách thành dải màu, tím gần tâm, đỏ xa tâm. Bậc 2 và bậc 3 <b>chồng lấn</b>.',
      [S.fadeOut(mono.concat(monoL, [dTxt, law]), { dur: 0.5 }), S.lag(white.map(function (r) { return S.create(r, { dur: 0.5 }); }), 0.04, 0.6), S.lag(whLab.map(function (t) { return S.write(t); }), 0.2, 1.8), S.write(ov, { delay: 2.5 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> hai khe Young cho vân cách đều $i = \\lambda D/a$; cách tử cho các cực đại sắc nét tại $d\\sin\\theta = m\\lambda$ với $|m| \\le d/\\lambda$.',
      [S.fadeOut(ov, { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
