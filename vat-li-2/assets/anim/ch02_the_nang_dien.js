/* Hoạt hình ch02 bài 4: thế năng điện — U = kq1q2/r, W = -ΔU, điện trường đều, hệ nhiều điện tích */
GeoAnim.register('ch02_the_nang_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var kC = 8.99e9, q = 2e-6, kq = kC * q * q;         // q1 = q2 = 2 uC
    var Ur = function (r) { return kq / r; };            // J
    var d = S.value(1.0);                                // khoảng cách (m)
    var gx = function (r) { return -6 + 10 * r; };
    var Utot = Ur(0.3);
    var Kin = function () { return Math.max(0, Utot - Ur(d.s.v)); };
    var phase = S.value(0);                              // 0: bước 1-2 (K = 0), 1: sau khi thả
    var Kshow = function () { return phase.s.v > 0.5 ? Kin() : 0; };
    // ---- Pha A: hai điện tích cùng dấu
    var A1 = S.point([gx(0), 0], { color: K.red, r: 13, label: '+q_1', labelDir: [0, 0.95] });
    var A2 = S.point(function () { return [gx(d.s.v), 0]; }, { color: K.red, r: 13, label: '+q_2', labelDir: [0, 0.95] });
    var rl = S.segment([gx(0), -0.9], function () { return [gx(d.s.v), -0.9]; }, { color: K.grey, dash: 6, width: 1.5 });
    var rt = S.tex(function () { return [(gx(0) + gx(d.s.v)) / 2, -1.5]; }, function () { return 'r = ' + S.fmt(d.s.v, 2) + '\\ \\text{m}'; }, { color: K.white, size: 0.85 });
    var Fa = S.arrow(function () { return [gx(d.s.v) + 0.4, 0]; }, function () { return [gx(d.s.v) + 0.4 + Math.min(2.6, 6 * kq / (d.s.v * d.s.v)), 0]; }, { color: K.yellow, width: 4 });
    var Ft = S.tex(function () { return [gx(d.s.v) + 0.4 + Math.min(2.6, 6 * kq / (d.s.v * d.s.v)) / 2, -0.8]; }, '\\vec F', { color: K.yellow, size: 0.85 });
    var yb = -3.6, hs = 28;
    var barU = S.polygon(function () { var h = Ur(d.s.v) * hs; return [[6.0, yb], [6.7, yb], [6.7, yb + h], [6.0, yb + h]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.6, width: 1.5 });
    var barK = S.polygon(function () { var h = Kshow() * hs; return [[7.1, yb], [7.8, yb], [7.8, yb + h], [7.1, yb + h]]; }, { color: K.green, fill: K.green, fillOpacity: 0.6, width: 1.5 });
    var bl = S.tex([6.35, yb - 0.45], 'U', { color: K.purple, size: 0.9 }), bk = S.tex([7.45, yb - 0.45], 'K', { color: K.green, size: 0.9 });
    var rdU = S.tex([-7.6, 4.2], function () { return 'U = k\\dfrac{q_1 q_2}{r} = ' + S.fmt(Ur(d.s.v), 3) + '\\ \\text{J}'; }, { color: K.purple, size: 0.95, anchor: 'left' });
    var rdK = S.tex([-7.6, 3.0], function () { return 'K = ' + S.fmt(Kshow(), 3) + '\\ \\text{J}'; }, { color: K.green, size: 0.95, anchor: 'left' });
    var rdS = S.tex([-7.6, 1.9], function () { return 'K + U = ' + S.fmt(Kshow() + Ur(d.s.v), 3) + '\\ \\text{J}'; }, { color: K.white, size: 0.95, anchor: 'left' });
    var grpA = [A1, A2, rl, rt, Fa, Ft, barU, barK, bl, bk, rdU, rdK, rdS];
    // ---- Pha B: đồ thị U(r)
    var ax = S.arrow([-7, 0], [7.4, 0], { color: K.grey, width: 2 });
    var ay = S.arrow([-6.5, -4.5], [-6.5, 4.5], { color: K.grey, width: 2 });
    var axl = S.tex([7.2, -0.6], 'r', { color: K.white, size: 0.9 }), ayl = S.tex([-5.9, 4.4], 'U', { color: K.purple, size: 0.9 });
    var cR = S.graph(function (x) { return Ur((x + 6) / 10) * 22; }, gx(0.21), gx(1.3), { color: K.red, width: 3 });
    var cA = S.graph(function (x) { return -Ur((x + 6) / 10) * 22; }, gx(0.21), gx(1.3), { color: K.blue, width: 3 });
    var rr = S.value(1.2);
    var dotR = S.point(function () { return [gx(rr.s.v), Ur(rr.s.v) * 22]; }, { color: K.yellow, r: 7 });
    var tR = S.tex([-1.6, 3.4], '\\text{cùng dấu: } U > 0', { color: K.red, size: 0.9, anchor: 'left' });
    var tA = S.tex([-1.6, -3.4], '\\text{trái dấu: } U < 0', { color: K.blue, size: 0.9, anchor: 'left' });
    var t0 = S.tex([-6.2, -0.7], 'U = 0\\ (r \\to \\infty)', { color: K.grey, size: 0.75, anchor: 'left' });
    // ---- Pha C: điện trường đều
    var E0 = 5e3, dm = 0.4, Wm = q * E0 * dm * 1e3;      // mJ
    var xs = S.value(0);
    var gx2 = function (xm) { return -4 + 20 * xm; };
    var Eas2 = [-4.5, -1.5, 1.5, 4.5].map(function (x) { return S.arrow([x - 0.7, -4.2], [x + 0.7, -4.2], { color: K.orange, width: 3 }); });
    var Elab = S.tex([-6.9, -4.2], '\\vec E', { color: K.orange, size: 0.9 });
    var qC = S.point(function () { return [gx2(xs.s.v * dm), -1.5]; }, { color: K.red, r: 11, label: 'q', labelDir: [0, 0.9] });
    var lineU = S.segment([-4, 2.6], [4, 0.2], { color: K.purple, width: 3 });
    var dotU = S.point(function () { return [gx2(xs.s.v * dm), 2.6 - 2.4 * xs.s.v]; }, { color: K.yellow, r: 7 });
    var Fcl = S.arrow(function () { return [gx2(xs.s.v * dm) + 0.4, -1.5]; }, function () { return [gx2(xs.s.v * dm) + 1.9, -1.5]; }, { color: K.yellow, width: 4 });
    var tUx = S.tex([-4.2, 3.0], 'U = -qEx', { color: K.purple, size: 1.0, anchor: 'left' });
    var tW = S.tex([0.6, 3.4], 'W = qEd = ' + S.fmt(Wm, 1) + '\\ \\text{mJ}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var tdU = S.tex([0.6, 2.4], '\\Delta U = -qEd = -' + S.fmt(Wm, 1) + '\\ \\text{mJ}', { color: K.purple, size: 1.0, anchor: 'left' });
    var xax = S.segment([-4, -2.3], [4, -2.3], { color: K.grey, width: 1.5 });
    var dl = S.tex([0, -3.0], 'd = ' + S.fmt(dm, 1) + '\\ \\text{m}', { color: K.white, size: 0.85 });
    // ---- Pha D: ba điện tích
    var sd = 0.4, pa = [-3, -2], pb = [3, -2], pc = [0, -2 + 3 * Math.sqrt(3)];
    var Ta = S.point(pa, { color: K.red, r: 12, label: '+2\\,\\mu C', labelDir: [-0.2, -0.9] });
    var Tb = S.point(pb, { color: K.red, r: 12, label: '+2\\,\\mu C', labelDir: [0.2, -0.9] });
    var Tc = S.point(pc, { color: K.blue, r: 12, label: '-2\\,\\mu C', labelDir: [1.3, 0.1] });
    var uab = kq / sd * 1e0, uac = -kq / sd;
    var sab = S.segment(pa, pb, { color: K.grey, width: 2 }), sac = S.segment(pa, pc, { color: K.grey, width: 2 }), sbc = S.segment(pb, pc, { color: K.grey, width: 2 });
    var tab = S.tex([0, -1.3], '+' + S.fmt(uab, 3) + '\\ \\text{J}', { color: K.purple, size: 0.85 });
    var tac = S.tex([-2.3, 1.0], S.fmt(uac, 3) + '\\ \\text{J}', { color: K.purple, size: 0.85 });
    var tbc = S.tex([2.3, 1.0], S.fmt(uac, 3) + '\\ \\text{J}', { color: K.purple, size: 0.85 });
    var tot = S.tex([-7.6, 4.2], 'U = U_{12} + U_{13} + U_{23} = ' + S.fmt(uab + 2 * uac, 3) + '\\ \\text{J}', { color: K.yellow, size: 0.95, anchor: 'left' });
    // ---- tổng kết
    var s1 = S.tex([0, 2.6], 'U = k\\dfrac{q_1 q_2}{r}\\quad (U_\\infty = 0)', { color: K.purple, size: 1.4 });
    var s2 = S.tex([0, 0.8], 'W_{AB} = U_A - U_B = -\\Delta U', { color: K.yellow, size: 1.4 });
    var s3 = S.tex([0, -0.9], '\\Delta U = -qEd\\quad (\\text{điện trường đều})', { color: K.orange, size: 1.3 });
    var s4 = S.text([0, -2.5], 'Hệ nhiều điện tích: cộng thế năng của <b>mọi cặp</b>', { color: K.white, size: 1.0 });

    S.step('Hai điện tích <b>cùng dấu</b> $+q_1$, $+q_2$ ($2\\ \\mu$C) cách nhau $r = 1$ m đẩy nhau. Hệ này có <b>thế năng điện</b> $U$.',
      [S.create([A1, A2]), S.create(rl, { delay: 0.5 }), S.write(rt, { delay: 0.6 }), S.create(Fa, { delay: 1 }), S.fadeIn(Ft, { delay: 1.3 }), S.create([barU, barK], { delay: 1.4 }), S.fadeIn([bl, bk], { delay: 1.6 }), S.write(rdU, { delay: 1.8 })]);
    S.step('Ta <b>đẩy $q_2$ lại gần</b> ngược lực đẩy: ngoại lực sinh công, thế năng $U \\propto 1/r$ <b>tăng</b> ("nén lò xo").',
      [S.set(d, { v: 0.3, dur: 3, ease: 'inOut' }), S.indicate(rdU, { delay: 3 })]);
    S.step('Thả tay: lực điện sinh công dương, $q_2$ bị đẩy ra xa. Thế năng <b>giảm</b> bao nhiêu thì động năng <b>tăng</b> bấy nhiêu, $K + U$ không đổi.',
      [S.write([rdK, rdS]), S.tween(function () { phase.s.v = 1; }, { dur: 0.01 }), S.set(d, { v: 1.1, dur: 3.5, delay: 0.8, ease: 'out' }), S.indicate(rdS, { delay: 4.4 })]);
    S.step('Công của lực điện chỉ phụ thuộc vị trí đầu và cuối: $W_{AB} = U_A - U_B = -\\Delta U$. Đồ thị $U(r) = kq_1q_2/r$ với $q_1q_2 > 0$ nằm <b>phía trên</b> trục: lại gần thì $U$ tăng.',
      [S.fadeOut(grpA, { dur: 0.6 }), S.create([ax, ay], { delay: 0.7 }), S.fadeIn([axl, ayl, t0], { delay: 1 }), S.create(cR, { delay: 1.2, dur: 1.5 }), S.fadeIn(tR, { delay: 2.4 }), S.create(dotR, { delay: 2.7 }), S.set(rr, { v: 0.25, dur: 2.5, delay: 3.2, ease: 'inOut' })]);
    S.step('Hai điện tích <b>trái dấu</b> hút nhau: $U < 0$, càng gần càng âm. $|U|$ là năng lượng cần để tách chúng ra vô cực.',
      [S.create(cA, { dur: 1.5 }), S.fadeIn(tA, { delay: 1.2 })]);
    S.step('Trong <b>điện trường đều</b>, điện tích $q$ dời $d$ cùng chiều $\\vec E$ nhận công $W = qEd$ và $\\Delta U = -qEd$ (giống thế năng trọng trường). Ở đây $q = 2\\ \\mu$C, $E = 5\\ \\text{kN/C}$.',
      [S.fadeOut([ax, ay, axl, ayl, t0, cR, cA, tR, tA, dotR], { dur: 0.6 }), S.create(Eas2, { delay: 0.7 }), S.fadeIn(Elab, { delay: 0.9 }), S.create([xax, qC, lineU], { delay: 1 }), S.fadeIn([dl, tUx], { delay: 1.4 }), S.create([dotU, Fcl], { delay: 1.6 }),
       S.set(xs, { v: 1, dur: 3, delay: 2, ease: 'inOut' }), S.write([tW, tdU], { delay: 5 })]);
    S.step('Với <b>nhiều điện tích</b>, thế năng của hệ là tổng thế năng của mọi cặp (mỗi cặp một lần). Ba điện tích cạnh $0{,}4$ m: hai cặp hút, một cặp đẩy.',
      [S.fadeOut([qC, lineU, dotU, Fcl, Eas2, Elab, xax, dl, tUx, tW, tdU], { dur: 0.6 }), S.create([sab, sac, sbc], { delay: 0.7 }), S.create([Ta, Tb, Tc], { delay: 1 }), S.lag([S.write(tab), S.write(tac), S.write(tbc)], 0.5, 1.8), S.write(tot, { delay: 3.6 })]);
    S.step('Tổng kết: $U = kq_1q_2/r$ (có dấu); $W = -\\Delta U$; trong điện trường đều $\\Delta U = -qEd$.',
      [S.fadeOut([sab, sac, sbc, Ta, Tb, Tc, tab, tac, tbc, tot], { dur: 0.7 }), S.write([s1, s2, s3], { delay: 0.8, dur: 1.2 }), S.fadeIn(s4, { delay: 2.4 }), S.indicate([s1, s2], { delay: 3 })]);
  }
});
