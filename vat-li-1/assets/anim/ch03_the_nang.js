/* Hoạt hình ch03 bài 3: thế năng — U_g = mgh với gốc tùy chọn, U_s = ½kx² (parabol), lực = −dU/dx, thế năng hấp dẫn U_G = −GMm/r */
GeoAnim.register('ch03_the_nang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M = 2, G = 9.8, KS = 150, GM = 3.986e14, RE = 6.37e6, MS = 500;
    var H = S.value(0), Z = S.value(0), Kf = S.value(0), X = S.value(0);
    function hy(h) { return -4.2 + 1.1 * h; }
    function Ug() { return M * G * (H.s.v - Z.s.v); }
    function Kn() { return Kf.s.v * M * G * Math.max(0, 3 - H.s.v); }
    var BX = -4.5, OX = 1.2, BS = 0.06;

    // ---- phần 1: thế năng trọng trường
    var ground = S.segment([-7.4, hy(0)], [-2.4, hy(0)], { color: K.grey, width: 3 });
    var pole = S.segment([-6.6, hy(0)], [-6.6, hy(3.6)], { color: K.grey, width: 2 });
    var pticks = [1, 2, 3].map(function (h) { return S.tex([-7.2, hy(h)], h + '\\text{ m}', { color: K.muted, size: 0.6 }); });
    var ball = S.point(function () { return [BX, hy(H.s.v)]; }, { r: 11, color: K.white });
    var wt = S.arrow(function () { return [BX, hy(H.s.v)]; }, function () { return [BX, hy(H.s.v) - 0.9]; }, { color: K.red, width: 4 });
    var wtl = S.tex(function () { return [BX + 0.8, hy(H.s.v) - 0.55]; }, 'm\\vec g', { color: K.red, size: 0.8 });
    var zl = S.segment(function () { return [-6.6, hy(Z.s.v)]; }, function () { return [-2.4, hy(Z.s.v)]; }, { color: K.yellow, dash: 7, width: 2.5 });
    var zlab = S.tex(function () { return [-1.2, hy(Z.s.v)]; }, '\\text{gốc } U = 0', { color: K.yellow, size: 0.7 });
    var p1 = S.point([BX, hy(1)], { r: 7, color: K.green, label: '1', labelDir: [0.45, 0] });
    var p2 = S.point([BX, hy(3)], { r: 7, color: K.green, label: '2', labelDir: [0.45, 0] });
    function bar(vf, y, col) {
      return S.polygon(function () { var l = vf() * BS; return [[OX, y - 0.28], [OX + l, y - 0.28], [OX + l, y + 0.28], [OX, y + 0.28]]; },
        { color: col, fill: col, fillOpacity: 0.45, width: 2 });
    }
    var bU = bar(Ug, 2.6, K.green), bK = bar(Kn, 1.3, K.orange);
    var ax0 = S.segment([OX, 0.6], [OX, 3.3], { color: K.grey, width: 2 });
    var nU = S.tex([-0.5, 2.6], 'U_g', { color: K.green, size: 0.95 });
    var nK = S.tex([-0.5, 1.3], 'K', { color: K.orange, size: 0.95 });
    var vU = S.tex([6.3, 2.6], function () { return 'U_g = ' + S.fmt(Ug(), 1) + '\\text{ J}'; }, { color: K.green, size: 0.75 });
    var vK = S.tex([6.3, 1.3], function () { return 'K = ' + S.fmt(Kn(), 1) + '\\text{ J}'; }, { color: K.orange, size: 0.75 });
    var fUg = S.tex([4.2, 4.2], 'U_g = mgh', { color: K.yellow, size: 1.25 });
    var l1 = S.tex([0, -1.0], function () { return 'U_1 = ' + S.fmt(M * G * (1 - Z.s.v), 1) + '\\text{ J}'; }, { color: K.green, size: 0.8, anchor: 'left' });
    var l2 = S.tex([0, -1.9], function () { return 'U_2 = ' + S.fmt(M * G * (3 - Z.s.v), 1) + '\\text{ J}'; }, { color: K.green, size: 0.8, anchor: 'left' });
    var l3 = S.tex([0, -2.9], function () { return '\\Delta U = U_2 - U_1 = ' + S.fmt(M * G * 2, 1) + '\\text{ J}'; }, { color: K.yellow, size: 0.9, anchor: 'left' });
    var l4 = S.tex([0, -3.9], function () { return 'K + U_g = ' + S.fmt(Kn() + Ug(), 1) + '\\text{ J}'; }, { color: K.white, size: 0.85, anchor: 'left' });
    var l5 = S.tex([0, -2.9], 'W_g = -\\Delta U = mg\\,\\Delta h', { color: K.yellow, size: 0.9, anchor: 'left' });
    var g1 = [ground, pole, ball, wt, wtl, bU, ax0, nU, vU, fUg].concat(pticks);

    // ---- phần 2: lò xo
    var XC = -2, SX = 7;
    function xb() { return XC + SX * X.s.v; }
    function gx(x) { return XC + SX * x; }
    function gy(u) { return -4.3 + 0.3 * u; }
    function Us() { return 0.5 * KS * X.s.v * X.s.v; }
    var wall = S.segment([-6.5, 2.1], [-6.5, 3.5], { color: K.grey, width: 4 });
    var fl = S.segment([-6.5, 2.1], [2.6, 2.1], { color: K.grey, width: 2.5 });
    var spring = S.path(function () {
      var xl = xb() - 0.6, a = -6.5 + 0.4, b = xl - 0.4, n = 12, pts = [[-6.5, 2.8], [a, 2.8]], i;
      for (i = 1; i <= n; i++) pts.push([a + (b - a) * (i - 0.5) / n, 2.8 + (i % 2 ? 0.28 : -0.28)]);
      pts.push([b, 2.8], [xl, 2.8]);
      return pts;
    }, { color: K.white, width: 3 });
    var blk = S.polygon(function () { var x = xb(); return [[x - 0.6, 2.1], [x + 0.6, 2.1], [x + 0.6, 3.5], [x - 0.6, 3.5]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var nat = S.segment([XC, 2.1], [XC, 1.5], { color: K.muted, dash: 5, width: 2 });
    var natl = S.tex([XC, 1.2], 'x = 0', { color: K.muted, size: 0.65 });
    var gax = S.arrow([gx(-0.55), -4.3], [gx(0.55), -4.3], { color: K.grey, width: 2 });
    var gay = S.arrow([gx(0), -4.3], [gx(0), -0.2], { color: K.grey, width: 2 });
    var gxl = S.tex([gx(0.55) + 0.4, -4.3], 'x', { color: K.muted, size: 0.75 });
    var gyl = S.tex([gx(0) + 0.7, -0.2], 'U_s', { color: K.green, size: 0.85 });
    var gtk = [[-0.4, '-0{,}4'], [0.4, '0{,}4']].map(function (a) { return S.tex([gx(a[0]), -4.7], a[1], { color: K.muted, size: 0.6 }); });
    var cpts = [], q; for (q = -0.45; q <= 0.4501; q += 0.01) cpts.push([gx(q), gy(0.5 * KS * q * q)]);
    var curve = S.path(cpts, { color: K.green, width: 3.5 });
    var dot = S.point(function () { return [gx(X.s.v), gy(Us())]; }, { r: 7, color: K.yellow });
    var fUs = S.tex([5.4, 4.2], 'U_s = \\tfrac12 kx^2', { color: K.yellow, size: 1.2 });
    var rx = S.tex([5.4, 3.0], function () { return 'x = ' + S.fmt(X.s.v, 2) + '\\text{ m}'; }, { color: K.white, size: 0.85 });
    var rU = S.tex([5.4, 1.9], function () { return 'U_s = ' + S.fmt(Us(), 1) + '\\text{ J}'; }, { color: K.green, size: 0.9 });
    var tang = S.segment(function () { var s = KS * X.s.v * 0.3 / SX, x = gx(X.s.v), y = gy(Us()); return [[x - 1.3, y - 1.3 * s][0], [x - 1.3, y - 1.3 * s][1]]; },
      function () { var s = KS * X.s.v * 0.3 / SX, x = gx(X.s.v), y = gy(Us()); return [x + 1.3, y + 1.3 * s]; }, { color: K.teal, width: 2.5, dash: 6 });
    var fa = S.arrow(function () { return [xb(), 4.1]; }, function () { return [xb() - KS * X.s.v * 0.03, 4.1]; },
      { color: K.blue, width: 4.5, visible: function () { return Math.abs(X.s.v) > 0.02; } });
    var fal = S.tex(function () { return [xb() - KS * X.s.v * 0.015, 4.55]; }, 'F_x', { color: K.blue, size: 0.8, visible: function () { return Math.abs(X.s.v) > 0.02; } });
    var rF = S.tex([5.4, 0.7], function () { return 'F_x = -kx = ' + S.fmt(-KS * X.s.v, 0) + '\\text{ N}'; }, { color: K.blue, size: 0.85 });
    var g2 = [wall, fl, spring, blk, nat, natl, gax, gay, gxl, gyl, curve, dot, fUs, rx, rU].concat(gtk);

    // ---- phần 3: thế năng hấp dẫn
    function g3x(r) { return -5 + (r - 1) * 3.2; }
    function UG(r) { return -GM * MS / (r * RE) / 1e9; }
    function g3y(u) { return 3.8 + 0.2 * u; }
    var hax = S.arrow([-5.6, 3.8], [5.6, 3.8], { color: K.grey, width: 2 });
    var hay = S.arrow([-5, 3.8], [-5, -3.0], { color: K.grey, width: 2 });
    var hrl = S.tex([6.0, 3.8], 'r', { color: K.muted, size: 0.8 });
    var hul = S.tex([-4.2, -3.0], 'U_G', { color: K.green, size: 0.85 });
    var hr = [[1, 'R_E'], [2, '2R_E'], [3, '3R_E'], [4, '4R_E']].map(function (a) { return S.tex([g3x(a[0]), 4.35], a[1], { color: K.muted, size: 0.65 }); });
    var gp = [], r0; for (r0 = 1; r0 <= 4.001; r0 += 0.05) gp.push([g3x(r0), g3y(UG(r0))]);
    var gcurve = S.path(gp, { color: K.green, width: 3.5 });
    var pa = S.point([g3x(1), g3y(UG(1))], { r: 7, color: K.yellow });
    var pb = S.point([g3x(2), g3y(UG(2))], { r: 7, color: K.yellow });
    var ta = S.tex([-4.4, -3.7], 'U_G = -\\dfrac{GMm}{r}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var tUa = S.tex([-3.3, g3y(UG(1)) + 0.3], 'U_1 = -' + S.fmt(-UG(1), 1) + '\\text{ GJ}', { color: K.white, size: 0.75, anchor: 'left' });
    var tUb = S.tex([-1.3, g3y(UG(2)) - 0.65], 'U_2 = -' + S.fmt(-UG(2), 1) + '\\text{ GJ}', { color: K.white, size: 0.75, anchor: 'left' });
    var tD = S.tex([2.2, -2.0], '\\Delta U_G = ' + S.fmt(UG(2) - UG(1), 1) + '\\text{ GJ}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tM = S.tex([2.2, -3.0], 'mg\\,\\Delta h = ' + S.fmt(MS * G * RE / 1e9, 1) + '\\text{ GJ}', { color: K.red, size: 0.85, anchor: 'left' });
    var g3 = [hax, hay, hrl, hul, gcurve, pa, pb, ta, tUa, tUb].concat(hr);

    // ---- tổng kết
    var s1 = S.tex([0, 2.6], 'U_g = mgh', { color: K.green, size: 1.3 });
    var s2 = S.tex([0, 1.2], 'U_s = \\tfrac12 kx^2', { color: K.green, size: 1.3 });
    var s3 = S.tex([0, -0.2], 'U_G = -\\dfrac{GMm}{r}', { color: K.green, size: 1.3 });
    var s4 = S.tex([0, -2.0], 'W_{\\text{thế}} = -\\Delta U,\\qquad F_x = -\\dfrac{dU}{dx}', { color: K.yellow, size: 1.2 });

    S.step('Nâng quả bóng $m = 2$ kg lên cao: lực nâng sinh công, năng lượng được <b>cất vào hệ bóng–Trái Đất</b>. Ở $h = 3$ m, thế năng $U_g = mgh = ' + S.fmt(M * G * 3, 1) + '$ J.',
      [S.create([ground, pole], { dur: 0.8 }), S.fadeIn(pticks, { delay: 0.3 }), S.fadeIn([ball, wt, wtl], { delay: 0.6 }),
       S.fadeIn([ax0, bU, nU, vU], { delay: 0.9 }), S.set(H, { v: 3, delay: 1.2, dur: 3.5, ease: 'inOut' }), S.write(fUg, { delay: 2 })], { wait: 0.8 });
    S.step('Gốc thế năng chọn <b>tùy ý</b>. Dời gốc lên $2$ m: $U_1$, $U_2$ đều đổi (có thể âm) nhưng $\\Delta U = ' + S.fmt(M * G * 2, 1) + '$ J thì không.',
      [S.fadeOut([ball, wt, wtl, fUg], { dur: 0.4 }), S.fadeIn([p1, p2, zl, zlab], { delay: 0.5 }), S.fadeIn([l1, l2, l3], { delay: 0.8 }),
       S.set(Z, { v: 2, delay: 1.8, dur: 3, ease: 'inOut' })], { wait: 0.8 });
    S.step('Thả bóng từ $h = 3$ m (quay chậm): trọng lực sinh công dương $W_g = -\\Delta U$. Thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu, tổng không đổi.',
      [S.set(Z, { v: 0, dur: 0.6 }), S.fadeOut([p1, p2, zlab, l1, l2, l3], { dur: 0.4 }), S.fadeIn([ball, wt, wtl, bK, nK, vK, l4], { delay: 0.7 }), S.set(Kf, { v: 1, delay: 0.7, dur: 0.1 }),
       S.tween(function (t) { H.s.v = 3 - 0.5 * G * Math.pow(t * Math.sqrt(2 * 3 / G), 2); }, { delay: 1.4, dur: 3.5, ease: 'linear' }), S.fadeIn(l5, { delay: 1.4 })], { wait: 0.8 });
    S.step('Sang <b>lò xo</b> $k = 150$ N/m. Kéo giãn $x = 0{,}40$ m: thế năng $U_s = \\tfrac12 kx^2 = ' + S.fmt(0.5 * KS * 0.16, 1) + '$ J, tăng theo bình phương của $x$.',
      [S.fadeOut(g1.concat([zl, bK, nK, vK, l4, l5]), { dur: 0.5 }), S.create([wall, fl], { delay: 0.5 }), S.fadeIn([spring, blk, nat, natl], { delay: 0.7 }),
       S.fadeIn([gax, gay, gxl, gyl].concat(gtk), { delay: 1 }), S.create(curve, { delay: 1.2, dur: 1.5 }), S.fadeIn([dot, rx, rU], { delay: 1.8 }), S.write(fUs, { delay: 2 }),
       S.set(X, { v: 0.4, delay: 2.3, dur: 2.5, ease: 'inOut' })], { wait: 0.8 });
    S.step('Nén cùng một đoạn, $x = -0{,}40$ m: thế năng vẫn là ' + S.fmt(0.5 * KS * 0.16, 1) + ' J. Chiều dài tự nhiên ($x = 0$) là đáy parabola: $U_s \\ge 0$.',
      [S.set(X, { v: -0.4, dur: 4.5, ease: 'inOut' })], { wait: 0.8 });
    S.step('Đồ thị $U$–$x$ cho biết lực: $F_x = -dU/dx$, luôn hướng về phía thế năng <b>giảm</b>. Ở đáy ($x = 0$) độ dốc bằng $0$, lực bằng $0$: vị trí cân bằng bền.',
      [S.fadeIn([tang, fa, fal, rF], { dur: 0.6 }), S.set(X, { v: 0.35, delay: 0.6, dur: 5, ease: 'inOut' })], { wait: 0.8 });
    S.step('Ở khoảng cách lớn, $U_G = -GMm/r$ luôn <b>âm</b> và tăng về $0$ khi $r \\to \\infty$. Đưa vệ tinh $500$ kg từ $R_E$ lên $2R_E$ cần $\\Delta U_G = ' + S.fmt(UG(2) - UG(1), 1) + '$ GJ, chỉ bằng nửa $mg\\Delta h$ vì $g$ giảm khi lên cao.',
      [S.fadeOut(g2.concat([tang, fa, fal, rF]), { dur: 0.5 }), S.fadeIn(g3.slice(0, 4), { delay: 0.6 }), S.fadeIn(hr, { delay: 0.6 }), S.create(gcurve, { delay: 0.8, dur: 1.5 }),
       S.fadeIn([pa, pb, ta], { delay: 2 }), S.fadeIn([tUa, tUb], { delay: 2.4 }), S.fadeIn([tD, tM], { delay: 3 })], { wait: 0.8 });
    S.step('<b>Tổng kết:</b> thế năng là năng lượng của hệ, chỉ $\\Delta U$ có ý nghĩa vật lí; công của lực thế $W = -\\Delta U$ và lực bằng độ dốc âm của đồ thị.',
      [S.fadeOut(g3.concat([tD, tM]), { dur: 0.5 }), S.write([s1, s2, s3], { delay: 0.6 }), S.write(s4, { delay: 1.8 }), S.indicate(s4, { delay: 3, dur: 1.2 })], { wait: 1.5 });
  }
});
