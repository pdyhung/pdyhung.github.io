/* Hoạt hình ch04 bài 2: xung lượng J = F_tb·Δt = Δp, diện tích dưới đồ thị F–t, kéo dài thời gian va chạm */
GeoAnim.register('ch04_xung_luong', {
  bbox: [-8.5, 5.3, 8.5, -5.3],
  build: function (S, K) {
    var m = 0.5, v1 = 8, v2 = -6, p1 = m * v1, p2 = m * v2, dp = p2 - p1;
    var dt = 0.02, Ftb = Math.abs(dp) / dt, Fmax = 2 * Ftb;
    var dt2 = 0.1, Ftb2 = Math.abs(dp) / dt2, Fmax2 = 2 * Ftb2;
    var tau = S.value(0), xc = 5.4, r = 0.6, yb = 2.7;
    function sh(u) { u = Math.max(0, Math.min(1, u)); return 1 - Math.abs(2 * u - 1); }
    function uu() { return (tau.s.v - 1) / 0.5; }
    function sq() { return sh(uu()); }
    function rx() { return r * (1 - 0.3 * sq()); }
    function cx() { var T = tau.s.v; if (T < 1) return xc - 6 * (1 - T); if (T <= 1.5) return 6 - rx(); return xc - 4.5 * (T - 1.5); }
    var ground = S.segment([-8, yb - r], [6, yb - r], { color: K.grey, width: 2 });
    var wall = S.polygon([[6, yb - r], [7.4, yb - r], [7.4, yb + 2.2], [6, yb + 2.2]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 3 });
    var ball = S.polygon(function () {
      var a = [], i, c = cx(), ry = r * (1 + 0.15 * sq());
      for (i = 0; i < 40; i++) a.push([c + rx() * Math.cos(i * Math.PI / 20), yb + ry * Math.sin(i * Math.PI / 20)]);
      return a;
    }, { color: K.white, fill: K.white, fillOpacity: 0.25, width: 3 });
    var vA1 = S.arrow(function () { return [cx(), yb + 1.0]; }, function () { return [cx() + 0.2 * v1, yb + 1.0]; }, { color: K.blue, width: 5, visible: function () { return tau.s.v < 0.98; } });
    var vA2 = S.arrow(function () { return [cx(), yb + 1.0]; }, function () { return [cx() + 0.2 * v2, yb + 1.0]; }, { color: K.green, width: 5, visible: function () { return tau.s.v > 1.52; } });
    var vL1 = S.tex(function () { return [cx() + 0.8, yb + 1.55]; }, 'v_1 = +8\\ \\text{m/s}', { color: K.blue, size: 0.85, visible: function () { return tau.s.v < 0.98; } });
    var vL2 = S.tex(function () { return [cx() - 0.6, yb + 1.55]; }, 'v_2 = -6\\ \\text{m/s}', { color: K.green, size: 0.85, visible: function () { return tau.s.v > 1.52; } });
    var mL = S.tex([-6.5, yb], 'm = 0{,}5\\ \\text{kg}', { color: K.white, size: 0.9 });
    var fA = S.arrow([6, yb], function () { return [6 - 2.6 * sq(), yb]; }, { color: K.red, width: 6, visible: function () { return sq() > 0.04; } });
    var fL = S.tex([3.0, yb - 1.0], '\\vec F', { color: K.red, size: 1.0, visible: function () { return sq() > 0.04; } });
    // đồ thị F–t
    var O = [-6.5, -4.6], ts = 80, fs = 0.004;
    var axF = S.arrow(O, [-6.5, -1.0], { color: K.grey, width: 2 });
    var axT = S.arrow(O, [2.0, -4.6], { color: K.grey, width: 2 });
    var aF = S.tex([-6.5, -0.7], 'F', { color: K.red, size: 0.9 });
    var aT = S.tex([2.4, -4.6], 't', { color: K.white, size: 0.9 });
    var tri1 = S.path(function () {
      var u = Math.max(0, Math.min(1, uu())), a = [], k, N = 30, w;
      for (k = 0; k <= N; k++) { w = u * k / N; a.push([O[0] + ts * dt * w, O[1] + fs * Fmax * sh(w)]); }
      return a;
    }, { color: K.red, width: 4, visible: function () { return uu() > 0.001; } });
    var T1 = [O, [O[0] + ts * dt / 2, O[1] + fs * Fmax], [O[0] + ts * dt, O[1]]];
    var area = S.polygon(T1, { color: K.yellow, fill: K.yellow, fillOpacity: 0.35, width: 0 });
    var rect = S.polygon([O, [O[0] + ts * dt, O[1]], [O[0] + ts * dt, O[1] + fs * Ftb], [O[0], O[1] + fs * Ftb]], { color: K.orange, width: 2.5, dash: 7 });
    var fmaxL = S.tex([-6.75, O[1] + fs * Fmax], 'F_{max}', { color: K.red, size: 0.8, anchor: 'right' });
    var ftbL = S.tex([-4.7, O[1] + fs * Ftb], 'F_{tb}', { color: K.orange, size: 0.85, anchor: 'left' });
    var dtL = S.tex([O[0] + ts * dt, -5.0], '\\Delta t = ' + S.fmt(dt, 2) + '\\ \\text{s}', { color: K.white, size: 0.8 });
    var T2 = [O, [O[0] + ts * dt2 / 2, O[1] + fs * Fmax2], [O[0] + ts * dt2, O[1]]];
    var tri2 = S.polygon(T2, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var dt2L = S.tex([O[0] + ts * dt2, -5.0], '\\Delta t = ' + S.fmt(dt2, 2) + '\\ \\text{s}', { color: K.green, size: 0.8 });
    var f2L = S.tex([O[0] + ts * dt2 / 2 + 0.2, O[1] + fs * Fmax2 + 0.4], 'F_{max} = ' + S.fmt(Fmax2, 0) + '\\ \\text{N}', { color: K.green, size: 0.8, anchor: 'left' });
    var X = -3.2;
    var r1 = S.tex([X, -1.3], 'p_1 = mv_1 = 0{,}5\\cdot 8 = ' + S.fmt(p1, 0), { color: K.blue, size: 0.95, anchor: 'left' });
    var r2 = S.tex([X, -2.2], 'p_2 = mv_2 = 0{,}5\\cdot(-6) = ' + S.fmt(p2, 0), { color: K.green, size: 0.95, anchor: 'left' });
    var r3 = S.tex([X, -3.1], '\\Delta p = p_2 - p_1 = ' + S.fmt(dp, 0) + '\\ \\text{kg}\\cdot\\text{m/s}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var j1 = S.tex([X, -1.3], 'J = \\text{diện tích} = \\tfrac12 F_{max}\\Delta t', { color: K.yellow, size: 0.95, anchor: 'left' });
    var j2 = S.tex([X, -2.2], '= \\tfrac12\\cdot ' + S.fmt(Fmax, 0) + '\\cdot ' + S.fmt(dt, 2) + ' = ' + S.fmt(Math.abs(dp), 0) + '\\ \\text{N}\\cdot\\text{s} = |\\Delta p|', { color: K.yellow, size: 0.95, anchor: 'left' });
    var j3 = S.tex([X, -3.1], 'F_{tb} = \\dfrac{|\\Delta p|}{\\Delta t} = \\dfrac{' + S.fmt(Math.abs(dp), 0) + '}{' + S.fmt(dt, 2) + '} = ' + S.fmt(Ftb, 0) + '\\ \\text{N}', { color: K.orange, size: 0.95, anchor: 'left' });
    var c1 = S.tex([X, -1.3], '\\Delta t:\\ ' + S.fmt(dt, 2) + ' \\to ' + S.fmt(dt2, 2) + '\\ \\text{s}\\ (\\times 5)', { color: K.green, size: 0.95, anchor: 'left' });
    var c2 = S.tex([X, -2.2], 'F_{tb} = \\dfrac{' + S.fmt(Math.abs(dp), 0) + '}{' + S.fmt(dt2, 2) + '} = ' + S.fmt(Ftb2, 0) + '\\ \\text{N}\\ (\\div 5)', { color: K.green, size: 0.95, anchor: 'left' });
    var fin = S.tex([X, -1.8], 'F_{tb}\\,\\Delta t = J = \\Delta p', { color: K.yellow, size: 1.3, anchor: 'left' });

    S.step('Một quả bóng $0{,}5$ kg bay tới đập vào tường với vận tốc $v_1 = +8$ m/s (chiều dương hướng về tường).',
      [S.create([ground, wall]), S.fadeIn([ball, mL]), S.create(vA1, { delay: 0.5 }), S.write(vL1, { delay: 0.6 }), S.set(tau, { v: 1, dur: 2.6, ease: 'linear', delay: 0.8 })]);
    S.step('Trong lúc chạm tường, tường đẩy bóng bằng một lực $\\vec F$: bóng bị ép dẹt, lực tăng nhanh tới cực đại rồi giảm về $0$. Đồ thị $F$–$t$ vẽ song song.',
      [S.create([axF, axT]), S.write([aF, aT]), S.set(tau, { v: 1.5, dur: 3, ease: 'linear', delay: 0.5 })]);
    S.step('Bóng nảy ngược lại với vận tốc $v_2 = -6$ m/s. Vận tốc đã <b>đổi cả độ lớn lẫn chiều</b>, nên động lượng cũng đổi.',
      [S.set(tau, { v: 2.6, dur: 2.6, ease: 'linear' }), S.write(vL2, { delay: 0.3 })]);
    S.step('Độ biến thiên động lượng: $\\Delta p = p_2 - p_1 = m(v_2 - v_1) = ' + S.fmt(dp, 0) + '$ kg·m/s. Dấu âm: hướng ra xa tường.',
      [S.lag([S.write(r1), S.write(r2), S.write(r3)], 0.7)]);
    S.step('<b>Xung lượng</b> $J = F_{tb}\\Delta t$ chính là <b>diện tích</b> dưới đồ thị $F$–$t$, và bằng $|\\Delta p|$. Hình chữ nhật cao $F_{tb}$ có cùng diện tích.',
      [S.fadeOut([r1, r2, r3], { dur: 0.4 }), S.fadeIn(area, { delay: 0.4 }), S.write(dtL, { delay: 0.5 }), S.write(fmaxL, { delay: 0.6 }), S.create(rect, { delay: 1.2 }), S.write(ftbL, { delay: 1.6 }), S.lag([S.write(j1), S.write(j2), S.write(j3)], 0.8, 1.2)]);
    S.step('Nếu bóng dừng trong khoảng thời gian dài hơn $5$ lần (đệm xốp, túi khí), $\\Delta p$ vẫn thế nên diện tích giữ nguyên: lực chỉ còn $1/5$.',
      [S.fadeOut([j1, j2, j3, rect, ftbL], { dur: 0.4 }), S.create(tri2, { delay: 0.5 }), S.write([dt2L, f2L], { delay: 1.2 }), S.write(c1, { delay: 1.5 }), S.write(c2, { delay: 2.2 })]);
    S.step('<b>Tổng kết:</b> $F_{tb}\\Delta t = J = \\Delta p$. Muốn lực nhỏ, hãy kéo dài thời gian tương tác.',
      [S.fadeOut([c1, c2], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate([fin, area, tri2], { delay: 1.2 })], { wait: 1.5 });
  }
});
