/* Hoạt hình ch06 bài 2: công của mômen lực W = τΔθ, công suất P = τω, định lí công – động năng */
GeoAnim.register('ch06_momen_cong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var F = 20, r = 0.3, tau = F * r, dth = 2, I = 0.6;
    var W = tau * dth, om = Math.sqrt(2 * W / I), Pw = tau * om;
    var C = [-4.6, 0.6], R = 2.0, th = S.value(0);
    var P = function (c, rr, a) { return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]; };
    var disc = S.circle(C, R, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.07 });
    var hub = S.point(C, { color: K.white, r: 4 });
    var mark = S.segment(C, function () { return P(C, R, th.s.v); }, { color: K.muted, width: 2 });
    var rim = S.point(function () { return P(C, R, th.s.v); }, { color: K.blue, r: 6 });
    var rad = S.segment(C, function () { return P(C, R, th.s.v); }, { color: K.orange, width: 3 });
    var Fa = S.arrow(function () { return P(C, R, th.s.v); }, function () {
      var a = th.s.v, p = P(C, R, a); return [p[0] - 1.5 * Math.sin(a), p[1] + 1.5 * Math.cos(a)];
    }, { color: K.red, width: 4 });
    var lF = S.tex(function () { var a = th.s.v, p = P(C, R, a); return [p[0] - 1.9 * Math.sin(a) + 0.5 * Math.cos(a), p[1] + 1.9 * Math.cos(a) + 0.5 * Math.sin(a)]; }, 'F', { color: K.red, size: 1.1 });
    var lr = S.tex([C[0] + 0.5, C[1] - 0.6], 'r', { color: K.orange, size: 1.1 });
    var arcS = S.arc(C, R + 0.35, 0, function () { return th.s.v * 180 / Math.PI; }, { color: K.blue, width: 4 });
    var tNum = S.tex([-4.6, -2.7], '\\tau = F\\,r = ' + S.fmt(F, 0) + '\\cdot ' + S.fmt(r, 1) + ' = ' + S.fmt(tau, 1) + '\\text{ N·m}', { color: K.yellow, size: 1.1 });
    var tW = S.tex([-4.6, -3.8], 'W = F\\cdot s = F\\,r\\,\\Delta\\theta = \\tau\\,\\Delta\\theta', { color: K.white, size: 1.05 });
    /* đồ thị tau - theta */
    var ox = 1.2, oy = -3.3, sx = 2.1, sy = 0.5;
    var ax1 = S.arrow([ox - 0.2, oy], [ox + 6.6, oy], { color: K.grey, width: 2 });
    var ax2 = S.arrow([ox, oy - 0.2], [ox, oy + 4.0], { color: K.grey, width: 2 });
    var lx = S.tex([ox + 6.5, oy - 0.5], '\\theta\\ (\\text{rad})', { color: K.blue, size: 0.85 });
    var ly = S.tex([ox + 0.1, oy + 4.4], '\\tau\\ (\\text{N·m})', { color: K.yellow, size: 0.85, anchor: 'left' });
    var line = S.segment([ox, oy + sy * tau], function () { return [ox + sx * Math.max(th.s.v, 0.001), oy + sy * tau]; }, { color: K.yellow, width: 3.5 });
    var area = S.polygon(function () {
      var x = ox + sx * th.s.v, y = oy + sy * tau; return [[ox, oy], [x, oy], [x, y], [ox, y]];
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 0 });
    var tk = S.tex([ox - 0.45, oy + sy * tau], S.fmt(tau, 1), { color: K.yellow, size: 0.85 });
    var tk2 = S.tex([ox + sx * dth, oy - 0.45], S.fmt(dth, 0), { color: K.blue, size: 0.85 });
    var aW = S.tex([ox + sx * dth / 2 + 0.2, oy + sy * tau / 2], function () { return 'W = ' + S.fmt(tau * th.s.v, 1) + '\\text{ J}'; }, { color: K.white, size: 1.05 });
    var aT = S.text([ox + 3.2, oy + 3.0], 'Công = diện tích dưới đồ thị', { color: K.muted, size: 0.85, anchor: 'left' });
    var tw = S.value(0);
    var pW = S.tex([1.2, 3.6], '\\omega = ' + S.fmt(om, 2) + '\\text{ rad/s}', { color: K.purple, size: 1.1, anchor: 'left' });
    var pP = S.tex([1.2, 2.5], 'P = \\tau\\,\\omega = ' + S.fmt(tau, 1) + '\\cdot ' + S.fmt(om, 2) + ' = ' + S.fmt(Pw, 1) + '\\text{ W}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var kE = S.tex([1.2, 3.2], 'W = \\Delta K = \\tfrac12 I\\omega^2 - 0', { color: K.white, size: 1.1, anchor: 'left' });
    var kN = S.tex([1.2, 1.95], '\\tfrac12\\cdot ' + S.fmt(I, 1) + '\\cdot ' + S.fmt(om, 2) + '^2 = ' + S.fmt(0.5 * I * om * om, 1) + '\\text{ J} = W', { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Một lực $F$ tác dụng tiếp tuyến ở mép đĩa, cách trục $r$. Lực này làm đĩa quay.',
      [S.create(disc), S.create(hub), S.create(mark), S.fadeIn(rim), S.create(rad, { delay: 0.5 }), S.write(lr, { delay: 0.7 }), S.create(Fa, { delay: 1 }), S.write(lF, { delay: 1.4 })]);
    S.step('Mômen của lực: $\\tau = F r = 6$ N·m (lực vuông góc với bán kính).',
      [S.write(tNum), S.indicate(Fa)]);
    S.step('Đĩa quay góc $\\Delta\\theta$: điểm đặt lực đi quãng đường $s = r\\Delta\\theta$. Đồ thị $\\tau$–$\\theta$ là đường nằm ngang; công là diện tích dưới đường đó.',
      [S.fadeIn([ax1, ax2, lx, ly, tk, tk2]), S.create(arcS, { dur: 0.1 }), S.fadeIn([line, area, aW, aT], { delay: 0.8 }), S.set(th, { v: dth, dur: 5, delay: 1, ease: 'linear' })]);
    S.step('Công của mômen lực không đổi: <b>$W = F s = \\tau\\Delta\\theta$</b> = $6 \\times 2 = 12$ J.',
      [S.write(tW), S.indicate(aW, { delay: 0.8 })]);
    S.step('Công suất tức thời của mômen lực: <b>$P = \\tau\\omega$</b>. Đĩa càng quay nhanh thì cùng mômen cho công suất càng lớn.',
      [S.fadeOut([tNum, tW, aT, aW], { dur: 0.5 }), S.write(pW, { delay: 0.6 }), S.write(pP, { delay: 1.4 }), S.set(th, { v: dth + 12, dur: 5, delay: 0.5, ease: 'linear' }), S.fadeOut([line, area, ax1, ax2, lx, ly, tk, tk2, arcS], { delay: 0.6, dur: 0.6 })]);
    S.step('Công này biến thành động năng quay (định lí công – động năng): $W = \\Delta K = \\tfrac12 I\\omega^2$ với $I = 0{,}6$ kg·m².',
      [S.fadeOut(pP, { dur: 0.4 }), S.write(kE, { delay: 0.4 }), S.write(kN, { delay: 1.4 }), S.indicate(kN, { delay: 2.4 })]);
    S.step('Tổng kết: $W = \\tau\\Delta\\theta$, $P = \\tau\\omega$ và $W_{net} = \\Delta K_{\\text{quay}} = \\tfrac12 I\\omega_2^2 - \\tfrac12 I\\omega_1^2$.',
      [S.indicate(kE, { dur: 1.2 })], { wait: 1.5 });
  }
});
