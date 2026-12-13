/* Hoạt hình ch02 bài 3: điện trường — E = F/q, E = kQ/r^2, đường sức, chồng chất, hạt trong điện trường đều */
GeoAnim.register('ch02_dien_truong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function sci(x) { var p = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, p); return S.fmt(m, 2) + '\\cdot 10^{' + p + '}'; }
    var kC = 8.99e9, eC = 1.60e-19, me = 9.11e-31;
    var Qc = 2e-6, rm = 3;                        // Q = 2 uC, r = 3 m (1 đơn vị cảnh = 0,5 m)
    var Efield = kC * Qc / (rm * rm);             // N/C
    var qv = S.value(1);                          // điện tích thử (nC)
    var fN = function () { return qv.s.v * 1e-9 * Efield * 1e6; };   // uN
    // ---- Pha A: điện tích thử
    var Q = S.point([0, 0], { color: K.red, r: 14, label: '+Q', labelDir: [0, 0.9] });
    var qt = S.point([6, 0], { color: K.pink, r: 8, label: 'q', labelDir: [0, 0.7] });
    var dr = S.segment([0, 0], [6, 0], { color: K.grey, dash: 6, width: 1.5 });
    var drl = S.tex([3, 0.55], 'r = 3\\ \\text{m}', { color: K.white, size: 0.8 });
    var Fa = S.arrow([6, 0], function () { return [6 + 0.8 * qv.s.v, 0]; }, { color: K.yellow, width: 4 });
    var Fl = S.tex(function () { return [6 + 0.4 * qv.s.v, -0.6]; }, '\\vec F', { color: K.yellow, size: 0.9 });
    var Ea = S.arrow([6, -1.6], [7, -1.6], { color: K.orange, width: 4 });
    var El = S.tex([6.5, -2.2], '\\vec E', { color: K.orange, size: 0.9 });
    var rdq = S.tex([-7.5, 4.2], function () { return 'q = ' + S.fmt(qv.s.v, 0) + '\\ \\text{nC}'; }, { color: K.pink, size: 0.95, anchor: 'left' });
    var rdF = S.tex([-7.5, 3.2], function () { return 'F = ' + S.fmt(fN(), 2) + '\\ \\mu\\text{N}'; }, { color: K.yellow, size: 0.95, anchor: 'left' });
    var rdE = S.tex([-7.5, 2.2], function () { return 'E = \\dfrac{F}{q} = ' + S.fmt(fN() * 1e-6 / (qv.s.v * 1e-9), 0) + '\\ \\text{N/C}'; }, { color: K.orange, size: 0.95, anchor: 'left' });
    // ---- Pha B: vectơ E quanh Q
    var ringA = [], i, a, r0, L;
    for (i = 0; i < 8; i++) {
      a = i * Math.PI / 4;
      [2.2, 4.0].forEach(function (R) {
        L = 1.6 * Math.pow(2.2 / R, 2);
        ringA.push(S.arrow([R * Math.cos(a), R * Math.sin(a)], [(R + L) * Math.cos(a), (R + L) * Math.sin(a)], { color: K.orange, width: 3 }));
      });
    }
    var lawE = S.tex([-7.5, 4.2], 'E = k\\dfrac{Q}{r^2}', { color: K.orange, size: 1.2, anchor: 'left' });
    // ---- Pha C: đường sức điện tích dương
    function trace(ch, x0, y0, dir) {
      var pts = [[x0, y0]], x = x0, y = y0, n, ex, ey, c, dx, dy, d2, m, stop = false;
      for (n = 0; n < 500 && !stop; n++) {
        ex = 0; ey = 0;
        for (c = 0; c < ch.length; c++) { dx = x - ch[c].x; dy = y - ch[c].y; d2 = dx * dx + dy * dy; m = ch[c].q / (d2 * Math.sqrt(d2)); ex += m * dx; ey += m * dy; }
        m = Math.hypot(ex, ey); x += dir * 0.1 * ex / m; y += dir * 0.1 * ey / m; pts.push([x, y]);
        for (c = 0; c < ch.length; c++) if (ch[c].q < 0 && Math.hypot(x - ch[c].x, y - ch[c].y) < 0.3) stop = true;
        if (Math.abs(x) > 7.8 || Math.abs(y) > 4.8) stop = true;
      }
      return pts;
    }
    var radial = [], rad2 = [];
    for (i = 0; i < 12; i++) {
      a = i * Math.PI / 6;
      radial.push(S.path(trace([{ x: 0, y: 0, q: 1 }], 0.45 * Math.cos(a), 0.45 * Math.sin(a), 1), { color: K.orange, width: 2 }));
      rad2.push(S.arrow([3.2 * Math.cos(a), 3.2 * Math.sin(a)], [3.7 * Math.cos(a), 3.7 * Math.sin(a)], { color: K.orange, width: 3 }));
    }
    // ---- Pha D: lưỡng cực
    var D1 = S.point([-2, 0], { color: K.red, r: 14, label: '+', labelDir: [0, 0.9] });
    var D2 = S.point([2, 0], { color: K.blue, r: 14, label: '-', labelDir: [0, 0.9] });
    var dch = [{ x: -2, y: 0, q: 1 }, { x: 2, y: 0, q: -1 }], dip = [];
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; dip.push(S.path(trace(dch, -2 + 0.4 * Math.cos(a), 0.4 * Math.sin(a), 1), { color: K.orange, width: 2 })); }
    // ---- Pha E: chồng chất tại P(0;3)
    var P = S.point([0, 3], { color: K.white, r: 6, label: 'P', labelDir: [-0.4, 0.5] });
    var Ei = kC * 2e-6 / 13, sE = 0.0015, sq = Math.sqrt(13);
    var e1 = S.arrow([0, 3], [0 + sE * Ei * 2 / sq, 3 + sE * Ei * 3 / sq], { color: K.orange, width: 3 });
    var e2 = S.arrow([0, 3], [sE * Ei * 2 / sq, 3 - sE * Ei * 3 / sq], { color: K.green, width: 3 });
    var Ex = 2 * Ei * 2 / sq;
    var es = S.arrow([0, 3], [sE * Ex, 3], { color: K.yellow, width: 5 });
    var par = S.polyline([[sE * Ei * 2 / sq, 3 + sE * Ei * 3 / sq], [sE * Ex, 3], [sE * Ei * 2 / sq, 3 - sE * Ei * 3 / sq]], { color: K.grey, dash: 6, width: 1.5 });
    var tE1 = S.tex([-0.2, 4.5], 'E_1 = E_2 = ' + S.fmt(Ei, 0) + '\\ \\text{N/C}', { color: K.orange, size: 0.85, anchor: 'right' });
    var tE = S.tex([-0.3, 3], 'E = ' + S.fmt(Ex, 0) + '\\ \\text{N/C}', { color: K.yellow, size: 0.95, anchor: 'right' });
    var tv = S.tex([-7.5, 2.6], '\\vec E = \\vec E_1 + \\vec E_2', { color: K.white, size: 1.1, anchor: 'left' });
    // ---- Pha F: điện trường đều + electron
    var v0 = 1e7, Eu = 5e3, aa = eC * Eu / me, tL = 0.05 / v0, yy = 0.5 * aa * tL * tL * 100, vy = aa * tL, th = Math.atan(vy / v0) * 180 / Math.PI;
    var sc = 2;  // 2 đơn vị / cm
    var plT = S.polygon([[-5.4, 3], [5.4, 3], [5.4, 3.35], [-5.4, 3.35]], { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2 });
    var plB = S.polygon([[-5.4, -3], [5.4, -3], [5.4, -3.35], [-5.4, -3.35]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var plp = S.tex([-6.4, 3.2], '+', { color: K.red, size: 1.3 }), plm = S.tex([-6.4, -3.2], '-', { color: K.blue, size: 1.3 });
    var Eu1 = [-3, 0, 3].map(function (x) { return S.arrow([x, -0.6], [x, -1.8], { color: K.orange, width: 3 }); });
    var Eul = S.tex([-2.4, -1.2], '\\vec E', { color: K.orange, size: 0.9 });
    var sv = S.value(0);
    var ept = S.point(function () { return [-5 + 10 * sv.s.v, sc * yy * sv.s.v * sv.s.v]; }, { color: K.teal, r: 7, label: 'e^-', labelDir: [-0.2, -0.8] });
    var trail = S.path(function () { var p = [], k, s; for (k = 0; k <= 30; k++) { s = sv.s.v * k / 30; p.push([-5 + 10 * s, sc * yy * s * s]); } return p; }, { color: K.teal, width: 2.5 });
    var v0a = S.arrow([-7.2, 0], [-5.6, 0], { color: K.white, width: 3 });
    var v0l = S.tex([-6.4, 0.6], 'v_0', { color: K.white, size: 0.9 });
    var rd1 = S.tex([-7.5, 2.0], 'a = \\dfrac{eE}{m_e} = ' + sci(aa) + '\\ \\text{m/s}^2', { color: K.teal, size: 0.8, anchor: 'left' });
    var rd2 = S.tex([1.2, -4.4], 'y = \\tfrac12 at^2 = ' + S.fmt(yy, 2) + '\\ \\text{cm},\\ \\theta = ' + S.fmt(th, 1) + '^\\circ', { color: K.teal, size: 0.95 });
    // ---- tổng kết
    var s1 = S.tex([0, 2.4], '\\vec E = \\dfrac{\\vec F}{q}\\quad\\Rightarrow\\quad \\vec F = q\\vec E', { color: K.orange, size: 1.4 });
    var s2 = S.tex([0, 0.8], 'E = k\\dfrac{|Q|}{r^2},\\qquad \\vec E = \\vec E_1 + \\vec E_2 + \\dots', { color: K.orange, size: 1.3 });
    var s3 = S.tex([0, -0.8], '\\vec a = \\dfrac{q\\vec E}{m}\\ \\ (\\text{điện trường đều})', { color: K.teal, size: 1.3 });
    var s4 = S.text([0, -2.4], 'Đường sức: dày thì $E$ lớn; không cắt nhau', { color: K.white, size: 1.0 });

    S.step('Đặt điện tích thử $q$ cách điện tích $+Q$ một khoảng $r = 3$ m. Nó chịu lực điện $\\vec F$.',
      [S.create([Q, qt]), S.create(dr, { delay: 0.4 }), S.write(drl, { delay: 0.5 }), S.create(Fa, { delay: 1 }), S.fadeIn(Fl, { delay: 1.3 }), S.write([rdq, rdF], { delay: 1.4 })]);
    S.step('Tăng $q$ lên gấp đôi: lực $F$ cũng gấp đôi, nhưng thương $E = F/q$ <b>không đổi</b>. $E$ chỉ do $Q$ quyết định.',
      [S.create(Ea), S.fadeIn(El, { delay: 0.3 }), S.write(rdE, { delay: 0.4 }), S.set(qv, { v: 2, dur: 1.8, delay: 1.2, ease: 'inOut' }), S.indicate(rdE, { delay: 3 })]);
    S.step('Cùng một cách, tại mỗi điểm quanh $Q$ ta vẽ vectơ $\\vec E$: hướng <b>ra xa</b> điện tích dương, càng xa càng <b>ngắn</b> (tỉ lệ $1/r^2$).',
      [S.fadeOut([qt, dr, drl, Fa, Fl, Ea, El, rdq, rdF, rdE], { dur: 0.6 }), S.lag(ringA.map(function (x) { return S.create(x); }), 0.1, 0.7), S.write(lawE, { delay: 2.4 })]);
    S.step('Nối các điểm theo hướng $\\vec E$ ta được <b>đường sức</b>: tia thẳng tỏa ra từ $+Q$. Nơi đường sức dày hơn (gần $Q$) thì $E$ lớn hơn.',
      [S.fadeOut([lawE].concat(ringA), { dur: 0.6 }), S.lag(radial.map(function (x) { return S.create(x, { dur: 1.2 }); }), 0.05, 0.7), S.create(rad2, { delay: 2.2 })]);
    S.step('Với <b>lưỡng cực</b> (hai điện tích bằng nhau, trái dấu), đường sức cong, đi từ $+$ sang $-$ và không bao giờ cắt nhau.',
      [S.fadeOut([Q, lawE].concat(radial, rad2), { dur: 0.6 }), S.create([D1, D2], { delay: 0.7 }), S.lag(dip.map(function (x) { return S.create(x, { dur: 1.5 }); }), 0.08, 1.3)]);
    S.step('Điện trường là vectơ nên <b>chồng chất</b> bằng cộng vectơ. Tại $P(0;3)$ hai thành phần $y$ triệt tiêu, còn hai thành phần $x$ cộng lại.',
      [S.fadeOut(dip, { dur: 0.6 }), S.create(P, { delay: 0.6 }), S.create([e1, e2], { delay: 1 }), S.write(tE1, { delay: 1.3 }), S.create(par, { delay: 2.2 }), S.create(es, { delay: 2.6 }), S.write([tv, tE], { delay: 3 })]);
    S.step('Giữa hai bản song song điện trường là <b>đều</b>. Electron bay vào vuông góc với đường sức chịu gia tốc không đổi, quỹ đạo là parabol (như ném ngang).',
      [S.fadeOut([D1, D2, P, e1, e2, es, par, tE1, tE, tv], { dur: 0.6 }), S.create([plT, plB], { delay: 0.7 }), S.fadeIn([plp, plm], { delay: 1 }), S.create(Eu1, { delay: 1.3 }), S.fadeIn(Eul, { delay: 1.6 }),
       S.create([ept, v0a], { delay: 1.8 }), S.fadeIn(v0l, { delay: 2 }), S.create(trail, { delay: 2 }), S.write(rd1, { delay: 2.2 }), S.set(sv, { v: 1, dur: 3.2, delay: 2.8, ease: 'inOut' }), S.write(rd2, { delay: 6 })], { wait: 1 });
    S.step('Tổng kết: $E = F/q$; $E = k|Q|/r^2$; chồng chất vectơ; hạt trong điện trường đều có $\\vec a = q\\vec E/m$.',
      [S.fadeOut([plT, plB, plp, plm, Eu1, Eul, ept, v0a, v0l, trail, rd1, rd2], { dur: 0.7 }), S.write([s1, s2, s3], { delay: 0.8, dur: 1.2 }), S.fadeIn(s4, { delay: 2.4 }), S.indicate([s1, s2], { delay: 3 })]);
  }
});
