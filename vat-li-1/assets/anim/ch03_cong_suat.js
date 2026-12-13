/* Hoạt hình ch03 bài 5: công suất — cùng công W = mgh, thời gian khác nhau; P = W/Δt là độ dốc đồ thị W–t; P = Fv; kW·h, mã lực; hiệu suất */
GeoAnim.register('ch03_cong_suat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M = 20, G = 9.8, HH = 3, TA = 30, TB = 10;
    var W = M * G * HH, PA = W / TA, PB = W / TB, FF = M * G, VA = HH / TA, VB = HH / TB;
    var TAU = S.value(0);
    function hy(h) { return -4.2 + 1.2 * h; }
    function hA() { return HH * Math.min(1, TAU.s.v / TA); }
    function hB() { return HH * Math.min(1, TAU.s.v / TB); }
    var AX = -6.4, BX = -3.6;
    function gt(t) { return -1.6 + 0.26 * t; }
    function gW(w) { return -4.0 + 0.0125 * w; }

    var floor = S.segment([-7.4, hy(0)], [-2.9, hy(0)], { color: K.grey, width: 3 });
    var gA = S.segment([AX, hy(0)], [AX, hy(HH)], { color: K.grey, dash: 4, width: 1.5 });
    var gB = S.segment([BX, hy(0)], [BX, hy(HH)], { color: K.grey, dash: 4, width: 1.5 });
    var tgt = S.segment([-7.4, hy(HH)], [-2.9, hy(HH)], { color: K.yellow, dash: 7, width: 2 });
    var tgl = S.tex([-2.25, hy(HH)], 'h = 3\\text{ m}', { color: K.yellow, size: 0.7 });
    function box(bx, hf, col) {
      return S.polygon(function () { var y = hy(hf()); return [[bx - 0.5, y], [bx + 0.5, y], [bx + 0.5, y + 0.75], [bx - 0.5, y + 0.75]]; },
        { color: col, fill: col, fillOpacity: 0.3, width: 3 });
    }
    var boxA = box(AX, hA, K.orange), boxB = box(BX, hB, K.teal);
    var nA = S.tex([AX, -4.7], 'A', { color: K.orange, size: 0.95 });
    var nB = S.tex([BX, -4.7], 'B', { color: K.teal, size: 0.95 });
    var clock = S.tex([-4.9, 4.3], function () { return 't = ' + S.fmt(TAU.s.v, 0) + '\\text{ s}'; }, { color: K.white, size: 1.0 });
    var wA = S.tex([-4.9, 1.4], function () { return 'W_A = ' + S.fmt(M * G * hA(), 0) + '\\text{ J}'; }, { color: K.orange, size: 0.8 });
    var wB = S.tex([-4.9, 0.5], function () { return 'W_B = ' + S.fmt(M * G * hB(), 0) + '\\text{ J}'; }, { color: K.teal, size: 0.8 });
    var fW = S.tex([-4.9, 3.3], 'W = mgh = 20\\cdot 9{,}8\\cdot 3 = ' + S.fmt(W, 0) + '\\text{ J}', { color: K.yellow, size: 0.8 });

    // đồ thị W–t
    var ax = S.arrow([gt(0), gW(0)], [6.9, gW(0)], { color: K.grey, width: 2 });
    var ay = S.arrow([gt(0), gW(0)], [gt(0), 4.2], { color: K.grey, width: 2 });
    var lt = S.tex([7.4, gW(0)], 't\\ (\\text{s})', { color: K.muted, size: 0.7 });
    var lw = S.tex([-0.7, 4.55], 'W\\ (\\text{J})', { color: K.yellow, size: 0.75 });
    var tk = [10, 20, 30].map(function (t) { return S.tex([gt(t), -4.45], String(t), { color: K.muted, size: 0.6 }); })
      .concat([S.tex([-0.75, gW(W) + 0.3], S.fmt(W, 0) + '\\text{ J}', { color: K.muted, size: 0.6 })]);
    var wl = S.segment([gt(0), gW(W)], [gt(TA), gW(W)], { color: K.grey, dash: 5, width: 1.5 });
    function line(Tm, col) {
      return S.path(function () {
        var t = Math.min(TAU.s.v, TA), tm = Math.min(t, Tm), p = W / Tm;
        return [[gt(0), gW(0)], [gt(tm), gW(p * tm)], [gt(t), gW(p * tm)]];
      }, { color: col, width: 3.5 });
    }
    var lA = line(TA, K.orange), lB = line(TB, K.teal);
    var dA = S.point(function () { var t = Math.min(TAU.s.v, TA); return [gt(t), gW(PA * t)]; }, { r: 6, color: K.orange });
    var dB = S.point(function () { var t = Math.min(TAU.s.v, TA), tm = Math.min(t, TB); return [gt(t), gW(PB * tm)]; }, { r: 6, color: K.teal });

    var pA = S.tex([-4.9, 3.3], 'P_A = \\dfrac{W}{\\Delta t} = \\dfrac{588}{30} = ' + S.fmt(PA, 1) + '\\text{ W}', { color: K.orange, size: 0.75 });
    var pB = S.tex([-4.9, 2.2], 'P_B = \\dfrac{W}{\\Delta t} = \\dfrac{588}{10} = ' + S.fmt(PB, 1) + '\\text{ W}', { color: K.teal, size: 0.75 });
    function fa(bx, hf, col) { return S.arrow(function () { var y = hy(hf()) + 0.75; return [bx, y]; }, function () { return [bx, hy(hf()) + 1.7]; }, { color: col, width: 4.5 }); }
    var FA = fa(AX, hA, K.blue), FB = fa(BX, hB, K.blue);
    var FAl = S.tex(function () { return [AX + 0.55, hy(hA()) + 1.25]; }, '\\vec F', { color: K.blue, size: 0.8 });
    var FBl = S.tex(function () { return [BX + 0.55, hy(hB()) + 1.25]; }, '\\vec F', { color: K.blue, size: 0.8 });
    function va(bx, hf, v, col) {
      return S.arrow(function () { return [bx + 0.8, hy(hf()) + 0.35]; }, function () { return [bx + 0.8, hy(hf()) + 0.35 + 4 * v]; },
        { color: col, width: 4, visible: function () { return TAU.s.v > 0.3 && TAU.s.v < TA - 0.1; } });
    }
    var vAa = va(AX, hA, VA, K.green), vBa = va(BX, hB, VB, K.green);
    var vAl = S.tex(function () { return [AX + 1.2, hy(hA()) + 0.35 + 2 * VA]; }, '\\vec v', { color: K.green, size: 0.8, visible: function () { return TAU.s.v > 0.3 && TAU.s.v < TA - 0.1; } });
    var vBl = S.tex(function () { return [BX + 1.2, hy(hB()) + 0.35 + 2 * VB]; }, '\\vec v', { color: K.green, size: 0.8, visible: function () { return TAU.s.v > 0.3 && TAU.s.v < TA - 0.1; } });
    var fPf = S.tex([-4.9, 4.3], 'F = mg = ' + S.fmt(FF, 0) + '\\text{ N}', { color: K.blue, size: 0.85 });
    var pA2 = 'P_A = Fv = ' + S.fmt(FF, 0) + '\\cdot 0{,}1 = ' + S.fmt(FF * VA, 1) + '\\text{ W}';
    var pB2 = 'P_B = Fv = ' + S.fmt(FF, 0) + '\\cdot 0{,}3 = ' + S.fmt(FF * VB, 1) + '\\text{ W}';

    // đơn vị
    var u1 = S.tex([0, 3.0], 'P_B = ' + S.fmt(PB, 1) + '\\text{ W} = ' + S.fmt(PB / 1000, 4) + '\\text{ kW} \\approx ' + S.fmt(PB / 746, 3) + '\\text{ hp}', { color: K.teal, size: 1.0 });
    var u2 = S.tex([0, 1.5], 'E = P\\,\\Delta t = ' + S.fmt(PB / 1000, 4) + '\\text{ kW}\\cdot 1\\text{ h} = ' + S.fmt(PB / 1000, 4) + '\\text{ kW}\\!\\cdot\\!\\text{h}', { color: K.white, size: 1.0 });
    var u3 = S.tex([0, 0.0], '1\\text{ kW}\\!\\cdot\\!\\text{h} = 1000\\cdot 3600\\text{ J} = 3{,}6\\cdot 10^6\\text{ J}', { color: K.yellow, size: 1.0 });
    var u4 = S.tex([0, -1.5], '1\\text{ hp} \\approx 746\\text{ W}', { color: K.white, size: 1.0 });

    // hiệu suất
    var ETA = 0.6, PIN = PB / ETA, PLOSS = PIN - PB, OXB = -3, BS = 0.06;
    function hb(len, y, col) { return S.polygon([[OXB, y - 0.3], [OXB + len * BS, y - 0.3], [OXB + len * BS, y + 0.3], [OXB, y + 0.3]], { color: col, fill: col, fillOpacity: 0.45, width: 2 }); }
    var eIn = hb(PIN, 3.0, K.yellow), eOut = hb(PB, 1.8, K.teal), eLoss = hb(PLOSS, 0.6, K.red);
    var eax = S.segment([OXB, 0.1], [OXB, 3.5], { color: K.grey, width: 2 });
    var en = [S.tex([-5.2, 3.0], 'P_{\\text{vào}}', { color: K.yellow, size: 0.85 }), S.tex([-5.2, 1.8], 'P_{\\text{ra}}', { color: K.teal, size: 0.85 }), S.tex([-5.2, 0.6], 'P_{\\text{hao phí}}', { color: K.red, size: 0.7 })];
    var ev = [S.tex([OXB + PIN * BS + 1.5, 3.0], S.fmt(PIN, 1) + '\\text{ W}', { color: K.yellow, size: 0.8 }), S.tex([OXB + PB * BS + 1.5, 1.8], S.fmt(PB, 1) + '\\text{ W}', { color: K.teal, size: 0.8 }), S.tex([OXB + PLOSS * BS + 1.5, 0.6], S.fmt(PLOSS, 1) + '\\text{ W}', { color: K.red, size: 0.8 })];
    var eta = S.tex([0, -1.5], '\\eta = \\dfrac{P_{\\text{ra}}}{P_{\\text{vào}}} = \\dfrac{' + S.fmt(PB, 1) + '}{' + S.fmt(PIN, 1) + '} = ' + S.fmt(ETA, 2) + ' = 60\\%', { color: K.yellow, size: 1.1 });
    var fin = S.tex([0, 1.8], 'P = \\dfrac{W}{\\Delta t} = Fv\\cos\\theta,\\qquad \\eta = \\dfrac{P_{\\text{ra}}}{P_{\\text{vào}}}', { color: K.yellow, size: 1.2 });

    function run(dur, delay) { return S.tween(function (t) { TAU.s.v = t * TA; }, { delay: delay || 0, dur: dur, ease: 'linear' }); }
    var gAll = [ax, ay, lt, lw, wl, lA, lB, dA, dB].concat(tk);

    S.step('Hai người nâng cùng một thùng $m = 20$ kg lên cao $3$ m: <b>cùng công</b> $W = mgh = ' + S.fmt(W, 0) + '$ J. Người A làm trong $30$ s, người B chỉ $10$ s.',
      [S.create([floor, gA, gB, tgt], { dur: 1 }), S.fadeIn([boxA, boxB, nA, nB, tgl], { delay: 0.5 }), S.write(fW, { delay: 1.2 })], { wait: 1 });
    S.step('Cùng nâng (tua nhanh): thùng của B lên tới nơi sớm gấp ba. Đồ thị $W$–$t$ là hai đường thẳng; công làm xong như nhau nhưng đường của B <b>dốc hơn</b>.',
      [S.fadeOut(fW, { dur: 0.3 }), S.fadeIn([clock, wA, wB], { delay: 0.3 }), S.fadeIn(gAll, { delay: 0.5 }), run(8, 1)], { wait: 0.8 });
    S.step('Độ dốc của đồ thị $W$–$t$ chính là <b>công suất</b>: $P = W/\\Delta t$. B có $P_B = ' + S.fmt(PB, 1) + '$ W, gấp ba $P_A = ' + S.fmt(PA, 1) + '$ W.',
      [S.fadeOut([clock, wA, wB], { dur: 0.3 }), S.fadeIn([pA, pB], { delay: 0.4 }), S.indicate([lA, lB], { delay: 1.2, dur: 1.2 })], { wait: 1 });
    S.step('Nâng đều thì lực nâng $F = mg = ' + S.fmt(FF, 0) + '$ N bằng nhau; chỉ tốc độ khác ($0{,}1$ và $0{,}3$ m/s). Vì vậy $P = Fv$: tốc độ lớn gấp ba cho công suất gấp ba.',
      [S.set(TAU, { v: 0, dur: 0.6 }), S.retex(pA, pA2, { delay: 0.3 }), S.retex(pB, pB2, { delay: 0.3 }), S.fadeIn([FA, FB, FAl, FBl, vAa, vBa, vAl, vBl, fPf], { delay: 0.8 }), run(8, 1.2)], { wait: 0.8 });
    S.step('Đổi đơn vị: $1$ W $= 1$ J/s. Công suất $58{,}8$ W chạy $1$ giờ tiêu thụ $0{,}0588$ kW·h; $1$ kW·h $= 3{,}6\\cdot 10^6$ J là đơn vị <b>năng lượng</b>. Mã lực: $1$ hp $\\approx 746$ W.',
      [S.fadeOut(gAll.concat([floor, gA, gB, tgt, tgl, boxA, boxB, nA, nB, FA, FB, FAl, FBl, vAa, vBa, vAl, vBl, fPf, pA, pB]), { dur: 0.6 }), S.write([u1, u2, u3, u4], { delay: 0.8, dur: 1.2 })], { wait: 1 });
    S.step('Hiệu suất: một động cơ cho công suất có ích $P_{\\text{ra}} = ' + S.fmt(PB, 1) + '$ W với $\\eta = 60\\%$ phải nhận $P_{\\text{vào}} = ' + S.fmt(PIN, 1) + '$ W; phần còn lại ' + '$' + S.fmt(PLOSS, 1) + '$ W hao phí thành nhiệt.',
      [S.fadeOut([u1, u2, u3, u4], { dur: 0.5 }), S.fadeIn([eax].concat(en), { delay: 0.6 }), S.create([eIn, eOut, eLoss], { delay: 0.8, dur: 1.2 }), S.fadeIn(ev, { delay: 1.8 }), S.write(eta, { delay: 2.4 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> công suất là tốc độ truyền năng lượng, $P = W/\\Delta t = Fv\\cos\\theta$ (đơn vị W); hiệu suất $\\eta = P_{\\text{ra}}/P_{\\text{vào}} \\le 1$.',
      [S.fadeOut([eax, eIn, eOut, eLoss, eta].concat(en, ev), { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 1.8, dur: 1.2 })], { wait: 1.5 });
  }
});
