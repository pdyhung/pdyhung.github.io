/* Hoạt hình ch05 bài 2: tính thép sàn dải b = 1 m theo TCVN 5574:2018 (αm, ζ, As, chọn φ/bước) */
GeoAnim.register('ch05_tinh_thep_san', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function asr(M, b, h, a, Rb, Rs) {
      var h0 = (h - a) / 1000, am = M / (Rb * 1000 * b * h0 * h0), z = 0.5 * (1 + Math.sqrt(1 - 2 * am));
      var xi = 1 - Math.sqrt(1 - 2 * am), xiR = 0.8 / (1 + Rs / 200000 / 0.0035);
      return { h0: h0, am: am, z: z, xi: xi, aR: xiR * (1 - 0.5 * xiR), As: M / (Rs * 1000 * z * h0) * 1e4 / b };
    }

    var Rb = 11.5, Rs = 260, h = 100, a = 25;
    var M1 = 8.7, M2 = 10.2, d1 = asr(M1, 1, h, a, Rb, Rs), d2 = asr(M2, 1, h, a, Rb, Rs);
    function bar(dd, s) { return Math.PI * dd * dd / 4 * 1000 / s / 100; }
    function Mrd(As) { var h0 = (h - a) / 1000, F = Rs * 1000 * As * 1e-4, x = F / (Rb * 1000); return F * (h0 - x / 2); }
    var A150 = bar(10, 150), A100 = bar(10, 100), m150 = Mrd(A150), m100 = Mrd(A100);
    var kv = 0.03, kh = 0.005, xL = -6, yTop = 1, yBot = -2, yBar = yBot + a * kv;
    var dv = S.value(0), sp = S.value(150);
    // tiết diện
    var sec = S.polygon([[xL, yBot], [xL + 5, yBot], [xL + 5, yTop], [xL, yTop]], { color: K.muted, fill: K.blue, fillOpacity: 0.14, width: 3 });
    var bars = [], k;
    for (k = 0; k < 10; k++) (function (k) {
      bars.push(S.point(function () { return [xL + kh * (75 + k * sp.s.v), yBar]; }, { color: K.orange, r: 5, visible: function () { return xL + kh * (75 + k * sp.s.v) < xL + 4.9; } }));
    })(k);
    var dh = S.arrow([-6.5, yBot], [-6.5, yTop], { color: K.muted, width: 2 }), dh2 = S.arrow([-6.5, yTop], [-6.5, yBot], { color: K.muted, width: 2 });
    var tH = S.tex([-7.3, -0.5], 'h = 100', { color: K.text, size: 0.75 });
    var db = S.arrow([xL, 1.35], [xL + 5, 1.35], { color: K.muted, width: 2 }), db2 = S.arrow([xL + 5, 1.35], [xL, 1.35], { color: K.muted, width: 2 });
    var tB = S.tex([xL + 2.5, 1.8], 'b = 1000', { color: K.text, size: 0.8 });
    var d0 = S.arrow([-0.5, yTop], [-0.5, yBar], { color: K.green, width: 2.5 }), d02 = S.arrow([-0.5, yBar], [-0.5, yTop], { color: K.green, width: 2.5 });
    var tH0 = S.tex([-0.2, -0.1], 'h_0', { color: K.green, size: 0.9, anchor: 'left' });
    var tA = S.tex([xL + 5.5, (yBot + yBar) / 2 - 0.05], '', { color: K.orange, size: 0.6 });
    tA = S.tex([-0.45, -1.65], 'a = 25', { color: K.orange, size: 0.7, anchor: 'left' });
    var tAs = S.tex([-3.5, -2.55], 'A_s', { color: K.orange, size: 0.9 });
    // khối nén và lực
    var blk = S.polygon(function () { var y = yTop - dv.s.v * kv; return [[1.6, yTop], [2.4, yTop], [2.4, y], [1.6, y]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var tRb = S.tex([1.0, yTop + 0.3], 'R_b', { color: K.blue, size: 0.8 });
    var yc = function () { return yTop - dv.s.v * kv / 2; };
    var C = S.arrow(function () { return [3.9, yc()]; }, function () { return [2.5, yc()]; }, { color: K.blue, width: 4 });
    var T = S.arrow([2.5, yBar], [3.9, yBar], { color: K.red, width: 4 });
    var tC = S.tex(function () { return [4.2, yc() + 0.2]; }, 'C', { color: K.blue, size: 0.95, anchor: 'left' });
    var tT = S.tex([4.2, yBar + 0.2], 'T', { color: K.red, size: 0.95, anchor: 'left' });
    var gl1 = S.segment([xL + 5, yTop], [1.6, yTop], { color: K.muted, dash: 5, width: 1.5 });
    var gl2 = S.segment([xL + 5, yBar], [2.5, yBar], { color: K.muted, dash: 5, width: 1.5 });
    var zA = S.arrow(function () { return [5.1, yc()]; }, [5.1, yBar], { color: K.yellow, width: 2.5 });
    var zA2 = S.arrow([5.1, yBar], function () { return [5.1, yc()]; }, { color: K.yellow, width: 2.5 });
    var tZ = S.tex(function () { return [5.4, (yc() + yBar) / 2]; }, 'z = \\zeta h_0', { color: K.yellow, size: 0.8, anchor: 'left' });
    var tM = S.tex([-6, 3.4], 'M = ' + S.fmt(M1, 1) + '\\ \\text{kN}\\!\\cdot\\!\\text{m/m}', { color: K.purple, size: 1, anchor: 'left' });
    // đồng hồ αm
    var gx = function (v) { return 4.6 + 6 * v; };
    var gAx = S.segment([gx(0), 3.0], [gx(0.5), 3.0], { color: K.muted, width: 3 });
    var gR = S.point([gx(d1.aR), 3.0], { color: K.red, r: 6 });
    var gRt = S.tex([gx(d1.aR), 3.55], '\\alpha_R = ' + S.fmt(d1.aR, 3), { color: K.red, size: 0.7 });
    var gM = S.point(function () { return [gx(am.s.v), 3.0]; }, { color: K.yellow, r: 7 });
    var am = S.value(d1.am);
    var gMt = S.tex(function () { return [gx(am.s.v), 2.4]; }, function () { return '\\alpha_m = ' + S.fmt(am.s.v, 3); }, { color: K.yellow, size: 0.8 });
    // công thức
    var e1 = S.tex([0, -3.35], 'R_b\\, b\\, x = R_s A_s \\quad (C = T), \\qquad M = R_s A_s\\, z', { color: K.text, size: 0.95 });
    var e2 = S.tex([0, -3.35], '\\alpha_m = \\dfrac{M}{R_b b h_0^2} = \\dfrac{' + S.fmt(M1, 1) + '}{11500\\cdot 1\\cdot 0{,}075^2} = ' + S.fmt(d1.am, 4), { color: K.yellow, size: 0.95 });
    var e3 = S.tex([0, -4.4], '\\zeta = 0{,}5\\,(1+\\sqrt{1-2\\alpha_m}) = ' + S.fmt(d1.z, 4) + ', \\quad A_s = \\dfrac{M}{R_s \\zeta h_0} = ' + S.fmt(d1.As, 2) + '\\ \\text{cm}^2/\\text{m}', { color: K.yellow, size: 0.95 });
    var e4 = S.tex([0, -3.35], 'A_{s,bt}(\\phi 10@150) = ' + S.fmt(A150, 2) + ' \\ge ' + S.fmt(d1.As, 2) + ' \\Rightarrow M_{rd} = ' + S.fmt(m150, 2) + ' \\ge ' + S.fmt(M1, 1), { color: K.orange, size: 0.95 });
    var e5 = S.tex([0, -3.35], 'M = ' + S.fmt(M2, 1) + ':\\ A_s = ' + S.fmt(d2.As, 2) + ' > ' + S.fmt(A150, 2) + '\\ \\ (M_{rd} = ' + S.fmt(m150, 2) + ' < M)', { color: K.red, size: 0.95 });
    var e6 = S.tex([0, -4.4], '\\phi 10@100:\\ ' + S.fmt(A100, 2) + '\\ \\text{cm}^2/\\text{m},\\ M_{rd} = ' + S.fmt(m100, 2) + ' \\ge ' + S.fmt(M2, 1), { color: K.orange, size: 0.95 });

    S.step('Cắt một dải sàn rộng $b = 1000$ mm, dày $h = 100$ mm. Thép chịu kéo nằm ở đáy, trọng tâm cách đáy $a = 25$ mm, nên chiều cao làm việc $h_0 = h - a = 75$ mm.',
      [S.create(sec, { dur: 1.2 }), S.create([db, db2, dh, dh2], { delay: 0.8 }), S.write([tB, tH], { delay: 1.2 }),
       S.lag(S.create(bars, { dur: 0.4 }), 0.1, 1.5), S.create([d0, d02], { delay: 2.2 }), S.write([tH0, tA, tAs], { delay: 2.5 })], { wait: 1 });
    S.step('Dưới moment $M = ' + S.fmt(M1, 1) + '$ kN·m/m, thớ trên bị nén, thép bị kéo. Bê tông nén trong vùng cao $x$, thép kéo bằng lực $T$.',
      [S.write(tM), S.create([gl1, gl2], { delay: 0.5 }), S.tween(function (t) { dv.s.v = d1.xi * d1.h0 * 1000 * t; }, { dur: 1.5, delay: 0.8 }),
       S.fadeIn(blk, { delay: 0.8 }), S.write(tRb, { delay: 1 }), S.create([C, T], { delay: 1.8 }), S.write([tC, tT], { delay: 2.2 })]);
    S.step('Cân bằng: $C = T$ và $M = T \\cdot z$, với cánh tay đòn $z = \\zeta h_0$ giữa hai lực.',
      [S.create([zA, zA2], { dur: 0.8 }), S.write(tZ, { delay: 0.5 }), S.write(e1, { delay: 1 })], { wait: 1 });
    S.step('Đặt $\\alpha_m = \\dfrac{M}{R_b b h_0^2}$ rồi thế số: $\\alpha_m = ' + S.fmt(d1.am, 4) + '$. Kiểm tra $\\alpha_m \\le \\alpha_R = ' + S.fmt(d1.aR, 3) + '$ để thép chảy trước bê tông.',
      [S.fadeOut(e1, { dur: 0.4 }), S.write(e2, { delay: 0.5 }), S.create(gAx, { delay: 0.5 }), S.create([gR, gM], { delay: 1 }), S.write([gRt, gMt], { delay: 1.3 })], { wait: 1 });
    S.step('Từ đó $\\zeta = 0{,}5(1+\\sqrt{1-2\\alpha_m}) = ' + S.fmt(d1.z, 3) + '$ và $A_s = \\dfrac{M}{R_s \\zeta h_0} = ' + S.fmt(d1.As, 2) + '$ cm²/m.',
      [S.write(e3, { delay: 0.4 }), S.indicate(tZ, { delay: 1 })], { wait: 1 });
    S.step('Chọn thép $\\phi 10 @150$: $A_{s,bt} = \\dfrac{\\pi d^2}{4}\\cdot\\dfrac{1000}{s} = ' + S.fmt(A150, 2) + '$ cm²/m. Lớn hơn $A_s$ cần thiết nên <b>đạt</b>.',
      [S.fadeOut([e2], { dur: 0.4 }), S.write(e4, { delay: 0.5 }), S.indicate(bars, { delay: 0.5 })], { wait: 1 });
    S.step('Nếu moment tăng lên $M = ' + S.fmt(M2, 1) + '$: cần $A_s = ' + S.fmt(d2.As, 2) + '$ cm²/m, $\\phi 10 @150$ <b>không đủ</b>. Ta ép sát thép lại: $\\phi 10 @100$ cho $' + S.fmt(A100, 2) + '$ cm²/m — đạt.',
      [S.fadeOut([e4, e3], { dur: 0.4 }), S.write(e5, { delay: 0.5 }),
       S.retex(tM, 'M = ' + S.fmt(M2, 1) + '\\ \\text{kN}\\!\\cdot\\!\\text{m/m}', { delay: 0.5 }),
       S.tween(function (t) { dv.s.v = d1.xi * d1.h0 * 1000 + (d2.xi - d1.xi) * d1.h0 * 1000 * t; am.s.v = d1.am + (d2.am - d1.am) * t; }, { dur: 1.2, delay: 0.6 }),
       S.tween(function (t) { sp.s.v = 150 - 50 * t; }, { dur: 1.5, delay: 2 }), S.write(e6, { delay: 2.5 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $\\alpha_m \\to \\zeta \\to A_s$, rồi chọn $\\phi$ và bước sao cho $A_{s,bt} \\ge A_s$ (hay $M_{rd} \\ge M$), tất cả trên dải $b = 1$ m.',
      [S.indicate([e5, e6], { dur: 1.2 }), S.indicate(bars, { delay: 0.6 })], { wait: 1.5 });
  }
});
