/* Hoạt hình ch10 bài 3: đọc moment hai tổ hợp, biểu đồ bao, tính thép hai lớp sàn hầm (h0 lớp ngoài/trong), thép tối thiểu */
GeoAnim.register('ch10_thep_san_ham', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Rb = 11.5, Rs = 260;
    function des(M, h0) { var am = M * 1e6 / (Rb * 1000 * h0 * h0), xi = 1 - Math.sqrt(1 - 2 * am); return { am: am, xi: xi, As: Rb * 1000 * xi * h0 / Rs }; }
    function abar(d) { return Math.PI * d * d / 4; }
    function Abt(d, s) { return 1000 * abar(d) / s; }
    function pick(As, d) { return Math.min(200, Math.max(50, Math.floor(1000 * abar(d) / As / 25) * 25)); }
    var Mtop = 28, Mbot = 39, M1mid = 18, M2mid = 22.59;
    var hOut = 150 - 25 - 14 / 2, hIn = 150 - 25 - 14 - 12 / 2;
    var dB = des(Mbot, hOut), dT = des(Mtop, hOut);
    var sB = pick(dB.As, 14), sT = pick(dT.As, 14);
    var Amin = Abt(12, 200);
    var xi12 = Rs * Amin / (Rb * 1000), Mgh12 = Rs * Amin * (150 - 25 - 6 - xi12 / 2) / 1e6;
    var i;

    // ---- biểu đồ moment (bước 1-2)
    var base = 2.8, kk = 0.05, xs = [-6.5, 0, 6.5];
    function fm(Ms, Mm) { return function (x) { var u = (x + 6.5) / 6.5, t = u - Math.floor(u); if (x >= 6.5 - 1e-9) t = 0; return base - kk * (Ms + (Mm - Ms) * 4 * t * (1 - t)); }; }
    var bl = S.segment([-6.5, base], [6.5, base], { color: K.grey, width: 2 });
    var sup = xs.map(function (x) { return S.point([x, base], { color: K.white, r: 5 }); });
    var g1 = S.graph(fm(-Mtop, M1mid), -6.5, 6.5, { color: K.green, width: 3.5 });
    var g2 = S.graph(fm(Mbot, -M2mid), -6.5, 6.5, { color: K.orange, width: 3.5 });
    var l1 = S.tex([-7.6, 4.6], '\\text{Case 1}', { color: K.green, size: 0.8, anchor: 'left' });
    var l2 = S.tex([7.6, 4.6], '\\text{Case 2}', { color: K.orange, size: 0.8, anchor: 'right' });
    var n1 = S.tex([0.7, base + kk * Mtop + 0.4], Mtop + '', { color: K.green, size: 0.8, anchor: 'left' });
    var n2 = S.tex([0.7, base - kk * Mbot - 0.35], Mbot + '', { color: K.orange, size: 0.8, anchor: 'left' });
    var n3 = S.tex([3.25, base - kk * M1mid - 0.4], S.fmt(M1mid, 0), { color: K.green, size: 0.8 });
    var n4 = S.tex([3.25, base + kk * M2mid + 0.4], S.fmt(M2mid, 2), { color: K.orange, size: 0.8 });
    var e1 = S.tex([0, -0.6], '\\text{thớ trên: } \\max(' + Mtop + ';\\ ' + S.fmt(M2mid, 2) + ') = ' + Mtop + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.yellow, size: 0.9 });
    var e2 = S.tex([0, -1.8], '\\text{thớ dưới: } \\max(' + M1mid + ';\\ ' + Mbot + ') = ' + Mbot + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.yellow, size: 0.9 });
    var e3 = S.tex([0, -3.0], '\\Rightarrow\\ \\text{hai lớp thép: trên và dưới}', { color: K.text, size: 0.85 });
    var dgm = [bl, sup[0], sup[1], sup[2], g1, g2, l1, l2, n1, n2, n3, n4, e1, e2, e3];

    // ---- tiết diện (bước 3-8)
    var xL = -7.6, sx = 0.0064, yTop = 3, yBot = -3, sy = 0.04, wsec = 1000 * sx;
    var spB = S.value(200), spT = S.value(200);
    var slab = S.polygon([[xL, yBot], [xL + wsec, yBot], [xL + wsec, yTop], [xL, yTop]], { color: K.muted, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var yBo = yBot + sy * (25 + 7), yTo = yTop - sy * (25 + 7), yBi = yBot + sy * (25 + 14 + 6), yTi = yTop - sy * (25 + 14 + 6);
    function dots(sp, y) {
      var a = [];
      for (var k = 0; k < 20; k++) (function (k) {
        a.push(S.point(function () { return [xL + sx * (sp.s.v / 2 + k * sp.s.v), y]; },
          { color: K.orange, r: 6, visible: function () { return sx * (sp.s.v / 2 + k * sp.s.v) < wsec - 0.05; } }));
      })(k);
      return a;
    }
    var dBot = dots(spB, yBo), dTop = dots(spT, yTo);
    var inB = S.segment([xL + 0.15, yBi], [xL + wsec - 0.15, yBi], { color: K.teal, width: 5 });
    var inT = S.segment([xL + 0.15, yTi], [xL + wsec - 0.15, yTi], { color: K.teal, width: 5 });
    var dwb = S.arrow([xL, 3.6], [xL + wsec, 3.6], { color: K.muted, width: 2 }), dwb2 = S.arrow([xL + wsec, 3.6], [xL, 3.6], { color: K.muted, width: 2 });
    var tb = S.tex([xL + wsec / 2, 4.2], 'b = 1000', { color: K.text, size: 0.8 });
    var th = S.tex([xL + wsec / 2, 0], 'h = 150', { color: K.text, size: 0.8 });
    var dO1 = S.arrow([-0.8, yTop], [-0.8, yBo], { color: K.orange, width: 2.5 }), dO2 = S.arrow([-0.8, yBo], [-0.8, yTop], { color: K.orange, width: 2.5 });
    var dI1 = S.arrow([-0.2, yTop], [-0.2, yBi], { color: K.teal, width: 2.5 }), dI2 = S.arrow([-0.2, yBi], [-0.2, yTop], { color: K.teal, width: 2.5 });
    var tab = S.text([xL + wsec / 2, -3.6], 'lớp ngoài (cam) và lớp trong (xanh lục lam)', { color: K.text, size: 0.75 });

    var px = 0.9;
    var h1 = S.tex([px, 3.3], '\\text{lớp ngoài: } h_0 = ' + S.fmt(hOut, 0) + '\\ \\text{mm}', { color: K.orange, size: 0.85, anchor: 'left' });
    var h2 = S.tex([px, 2.3], '\\text{lớp trong: } h_0 = ' + S.fmt(hIn, 0) + '\\ \\text{mm}', { color: K.teal, size: 0.85, anchor: 'left' });
    var h3 = S.tex([px, 1.2], '\\text{moment lớn} \\Rightarrow \\text{lớp ngoài}', { color: K.yellow, size: 0.9, anchor: 'left' });

    function panel(M, d, s, sp, y0, col) {
      var a = S.tex([px, y0], 'M = ' + M + '\\ \\text{kN}\\cdot\\text{m/m}', { color: col, size: 0.9, anchor: 'left' });
      var b = S.tex([px, y0 - 1.0], '\\alpha_m = ' + S.fmt(d.am, 3) + ',\\ \\xi = ' + S.fmt(d.xi, 3), { color: K.text, size: 0.8, anchor: 'left' });
      var c = S.tex([px, y0 - 2.0], 'A_s = ' + S.fmt(d.As / 100, 2) + '\\ \\text{cm}^2/\\text{m}', { color: K.yellow, size: 0.9, anchor: 'left' });
      var e = S.tex([px, y0 - 3.1], function () {
        var s0 = sp.s.v;
        return '\\Phi14@' + S.fmt(Math.round(s0), 0) + ' = ' + S.fmt(Abt(14, s0) / 100, 2) + (Abt(14, s0) >= d.As ? '\\ \\checkmark' : '\\ \\times');
      }, { color: function () { return Abt(14, sp.s.v) >= d.As ? K.green : K.red; }, size: 0.9, anchor: 'left' });
      return [a, b, c, e];
    }
    var PB = panel(Mbot, dB, sB, spB, 3.3, K.orange), PT = panel(Mtop, dT, sT, spT, 3.3, K.green);
    var m1 = S.tex([px, 3.3], '\\Phi12@200:\\ A_s = ' + S.fmt(Amin / 100, 2) + '\\ \\text{cm}^2/\\text{m}', { color: K.text, size: 0.85, anchor: 'left' });
    var m2 = S.tex([px, 2.2], 'M_{gh} = ' + S.fmt(Mgh12, 1) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.red, size: 0.9, anchor: 'left' });
    var m3 = S.tex([px, 1.1], '< ' + Mtop + ' < ' + Mbot + ': \\text{không đủ}', { color: K.red, size: 0.85, anchor: 'left' });
    var f1 = S.tex([px, 3.3], '\\text{rải hết toàn sàn}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var f2 = S.tex([px, 2.1], '\\text{dưới: } \\Phi14@' + sB, { color: K.orange, size: 0.9, anchor: 'left' });
    var f3 = S.tex([px, 1.1], '\\text{trên: } \\Phi14@' + sT, { color: K.orange, size: 0.9, anchor: 'left' });
    var f4 = S.tex([px, 0.1], '\\text{tối thiểu } \\Phi12@200', { color: K.teal, size: 0.9, anchor: 'left' });

    S.step('SAFE cho moment hai tổ hợp. <b>Case 1</b> như sàn thường: gối $-28$, nhịp $+18$ kN·m/m.',
      [S.create(bl), S.fadeIn(sup, { delay: 0.3 }), S.write(l1, { delay: 0.5 }), S.create(g1, { dur: 2, delay: 0.7 }), S.write([n1, n3], { delay: 2.5 })]);
    S.step('<b>Case 2</b> (có nước) đảo chiều: gối $+39$, nhịp $-22{,}59$. Lấy <b>biểu đồ bao</b>: thớ trên lớn nhất $28$, thớ dưới lớn nhất $39$.',
      [S.write(l2), S.create(g2, { dur: 2, delay: 0.3 }), S.write([n2, n4], { delay: 2.2 }), S.write(e1, { delay: 3 }), S.write(e2, { delay: 3.8 }), S.write(e3, { delay: 4.6 })]);
    S.step('Vì moment đảo chiều nên sàn hầm luôn có <b>hai lớp thép, trên và dưới</b>. Xét dải rộng $b = 1000$ mm, dày $150$.',
      [S.fadeOut(dgm, { dur: 0.6 }), S.create(slab, { delay: 0.6 }), S.create([dwb, dwb2], { delay: 0.9 }), S.write([tb, th], { delay: 1.1 }),
        S.lag(S.fadeIn(dBot, { scale: 0.3, dur: 0.4 }), 0.05, 1.4), S.lag(S.fadeIn(dTop, { scale: 0.3, dur: 0.4 }), 0.05, 1.6),
        S.create([inB, inT], { delay: 2 })]);
    S.step('Lớp <b>ngoài</b> có $h_0 = 118$ lớn hơn lớp trong ($105$): đặt thép chịu <b>moment lớn</b> ở lớp ngoài.',
      [S.create([dO1, dO2], { delay: 0.2 }), S.create([dI1, dI2], { delay: 0.8 }), S.write([h1, h2], { delay: 1 }), S.write(h3, { delay: 1.8 })]);
    S.step('Thớ dưới $M = 39$: $A_s = ' + S.fmt(dB.As / 100, 2) + '$ cm²/m. Giảm bước thép từ $200$ xuống $' + sB + '$ cho tới khi thép bố trí vượt $A_s$ cần thiết.',
      [S.fadeOut([h1, h2, h3, dO1, dO2, dI1, dI2], { dur: 0.5 }), S.write(PB[0], { delay: 0.5 }), S.write(PB[1], { delay: 0.9 }), S.write(PB[2], { delay: 1.3 }), S.write(PB[3], { delay: 1.7 }),
        S.set(spB, { v: sB, dur: 3, delay: 2, ease: 'inOut' })]);
    S.step('Thớ trên $M = 28$: $A_s = ' + S.fmt(dT.As / 100, 2) + '$ cm²/m, chọn $\\Phi14@' + sT + '$ cho lớp thép trên.',
      [S.fadeOut(PB, { dur: 0.5 }), S.write(PT[0], { delay: 0.5 }), S.write(PT[1], { delay: 0.9 }), S.write(PT[2], { delay: 1.3 }), S.write(PT[3], { delay: 1.7 }),
        S.set(spT, { v: sT, dur: 3, delay: 2, ease: 'inOut' })]);
    S.step('Thép tối thiểu $\\Phi12@200$ chỉ chịu $M_{gh} \\approx ' + S.fmt(Mgh12, 1) + '$ kN·m/m, nhỏ hơn moment cần: không đủ ở chỗ moment lớn.',
      [S.fadeOut(PT, { dur: 0.5 }), S.set([spB, spT], { v: 200, dur: 1.5, delay: 0.3, ease: 'inOut' }), S.write(m1, { delay: 0.8 }), S.write(m2, { delay: 1.4 }), S.write(m3, { delay: 2 })]);
    S.step('Kết luận: dùng thép tính toán <b>rải hết toàn sàn</b>, hai lớp, lớp ngoài cho moment lớn; $\\Phi12@200$ chỉ là mức tối thiểu.',
      [S.fadeOut([m1, m2, m3], { dur: 0.5 }), S.set(spB, { v: sB, dur: 1.5, delay: 0.3, ease: 'inOut' }), S.set(spT, { v: sT, dur: 1.5, delay: 0.3, ease: 'inOut' }),
        S.write(f1, { delay: 0.8 }), S.write(f2, { delay: 1.3 }), S.write(f3, { delay: 1.8 }), S.write(f4, { delay: 2.3 }), S.indicate([f2, f3], { delay: 3 })], { wait: 1.5 });
  }
});
