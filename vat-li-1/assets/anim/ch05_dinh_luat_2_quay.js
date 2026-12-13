/* Hoạt hình ch05 bài 6: định luật II Newton cho chuyển động quay — vật m = 1 kg treo vào ròng rọc đĩa đặc M = 2 kg, R = 0,5 m */
GeoAnim.register('ch05_dinh_luat_2_quay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g = 9.8, m = 1, M = 2, R = 0.5, sc = 2.2;
    var I = 0.5 * M * R * R, a = m * g / (m + I / (R * R)), T = m * (g - a), al = a / R;
    var t = S.value(0), tmax = 0.6, Mv = S.value(2);
    var C = [-3.2, 2.6], Rd = 1.1, xs = C[0] + Rd, top0 = 0.6, kf = 0.12;
    var fall = function () { return 0.5 * a * t.s.v * t.s.v * sc; };
    var gfall = function () { return 0.5 * g * t.s.v * t.s.v * sc; };
    var top = function () { return top0 - fall(); };
    var phi = function () { return Math.PI / 2 - fall() / Rd; };
    var box = function (x, tp) { return [[x - 0.45, tp - 0.9], [x + 0.45, tp - 0.9], [x + 0.45, tp], [x - 0.45, tp]]; };

    var disc = S.circle(C, Rd, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.15 });
    var hub = S.point(C, { color: K.white, r: 4 });
    var spoke = S.segment(function () { return [C[0] - Rd * Math.cos(phi()), C[1] - Rd * Math.sin(phi())]; }, function () { return [C[0] + Rd * Math.cos(phi()), C[1] + Rd * Math.sin(phi())]; }, { color: K.white, width: 2 });
    var mark = S.point(function () { return [C[0] + Rd * Math.cos(phi()), C[1] + Rd * Math.sin(phi())]; }, { color: K.orange, r: 6 });
    var pl = S.tex([C[0], C[1] + Rd + 0.55], 'M = 2\\text{ kg},\\ R = 0{,}5\\text{ m}', { color: K.blue, size: 0.8 });
    var str = S.segment([xs, C[1]], function () { return [xs, top()]; }, { color: K.white, width: 2 });
    var blk = S.polygon(function () { return box(xs, top()); }, { color: K.white, fill: K.white, fillOpacity: 0.2, width: 3 });
    var bl = S.tex(function () { return [xs, top() - 0.45]; }, 'm', { color: K.white, size: 0.9 });
    var Wm = S.arrow(function () { return [xs, top() - 0.45]; }, function () { return [xs, top() - 0.45 - m * g * kf]; }, { color: K.red, width: 4 });
    var Wl = S.tex(function () { return [xs - 0.85, top() - 1.1]; }, 'mg', { color: K.red, size: 0.85 });
    var Tm = S.arrow(function () { return [xs + 0.3, top()]; }, function () { return [xs + 0.3, top() + T * kf]; }, { color: K.teal, width: 4 });
    var Tl = S.tex(function () { return [xs + 0.75, top() + 0.45]; }, 'T', { color: K.teal, size: 0.85 });
    var Tp = S.arrow([xs + 0.3, C[1]], [xs + 0.3, C[1] - T * kf], { color: K.teal, width: 4 });
    var Tpl = S.tex([xs + 0.75, C[1] - 0.4], 'T', { color: K.teal, size: 0.85 });
    var arcA = S.arc(C, 0.6, 205, 335, { color: K.orange, width: 3.5 });
    var alL = S.tex([C[0], C[1] - 0.95], '\\alpha', { color: K.orange, size: 0.9 });

    var px = 1.2;
    var e1 = S.tex([px, 3.7], 'mg - T = ma', { color: K.green, size: 0.95, anchor: 'left' });
    var e2 = S.tex([px, 2.6], 'T R = I\\alpha,\\quad I = \\tfrac12 M R^2', { color: K.orange, size: 0.95, anchor: 'left' });
    var e3 = S.tex([px, 1.5], 'a = R\\alpha', { color: K.muted, size: 0.95, anchor: 'left' });
    var ra = S.tex([px, 0.2], 'a = \\dfrac{mg}{m + M/2} = ' + S.fmt(a, 1) + '\\text{ m/s}^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var rT = S.tex([px, -0.9], 'T = m(g - a) = ' + S.fmt(T, 1) + '\\text{ N}', { color: K.teal, size: 0.9, anchor: 'left' });
    var rA = S.tex([px, -1.8], '\\alpha = a/R = ' + S.fmt(al, 1) + '\\text{ rad/s}^2', { color: K.orange, size: 0.9, anchor: 'left' });
    var rd1 = S.tex([px, -3.0], function () { return 't = ' + S.fmt(t.s.v, 2) + '\\text{ s}'; }, { color: K.muted, size: 0.9, anchor: 'left' });
    var rd2 = S.tex([px, -3.9], function () { return 'v = at = ' + S.fmt(a * t.s.v, 2) + '\\text{ m/s}'; }, { color: K.green, size: 0.9, anchor: 'left' });
    var gh = S.polygon(function () { return box(-0.2, top0 - gfall()); }, { color: K.grey, dash: 7, width: 2.5, fill: K.grey, fillOpacity: 0.08 });
    var ghl = S.text([-0.2, 1.2], 'rơi tự do', { color: K.muted, size: 0.8 });
    var ghm = S.tex(function () { return [-0.2, top0 - gfall() - 0.45]; }, 'a = g', { color: K.muted, size: 0.8 });
    var cmp = S.tex([px, -3.0], 'a = ' + S.fmt(a, 1) + ' < g = 9{,}8', { color: K.yellow, size: 0.9, anchor: 'left' });
    var aM = function () { return m * g / (m + Mv.s.v / 2); };
    var lM = S.tex([px, 2.8], function () { return 'M = ' + S.fmt(Mv.s.v, 1) + '\\text{ kg}'; }, { color: K.blue, size: 1.0, anchor: 'left' });
    var la = S.tex([px, 1.5], function () { return 'a = ' + S.fmt(aM(), 2) + '\\text{ m/s}^2'; }, { color: K.green, size: 1.0, anchor: 'left' });
    var lT = S.tex([px, 0.2], function () { return 'T = ' + S.fmt(m * (g - aM()), 2) + '\\text{ N}'; }, { color: K.teal, size: 1.0, anchor: 'left' });
    var lnote = S.text([px, -1.2], '$M \\to 0$: $a \\to g$, $T \\to 0$ (rơi tự do).', { color: K.muted, size: 0.85, anchor: 'left' });
    var f1 = S.tex([4.4, 3.4], '\\tau_{net} = I\\alpha', { color: K.yellow, size: 1.3 });
    var f2 = S.tex([4.4, 2.2], '\\sum F = ma', { color: K.green, size: 1.1 });
    var f3 = S.tex([4.4, 0.8], 'a = \\dfrac{mg}{m + I/R^2}', { color: K.yellow, size: 1.1 });

    S.step('Một vật $m = 1$ kg treo vào sợi dây quấn quanh ròng rọc là đĩa đặc $M = 2$ kg, bán kính $R = 0{,}5$ m. Thả ra thì vật rơi nhanh cỡ nào?',
      [S.create(disc), S.create([hub, spoke], { delay: 0.3 }), S.create(mark, { delay: 0.5 }), S.write(pl, { delay: 0.6 }), S.create(str, { delay: 0.8 }), S.create(blk, { delay: 1.1 }), S.write(bl, { delay: 1.4 })]);
    S.step('Xét vật: trọng lực $mg$ kéo xuống, lực căng $T$ kéo lên. Định luật II Newton cho vật: $mg - T = ma$.',
      [S.create(Wm), S.write(Wl, { delay: 0.3 }), S.create(Tm, { delay: 0.6 }), S.write(Tl, { delay: 0.9 }), S.write(e1, { delay: 1.2 })]);
    S.step('Xét ròng rọc: lực căng $T$ ở mép tạo mômen $\\tau = TR$ làm nó quay nhanh dần với gia tốc góc $\\alpha$. Định luật II cho chuyển động quay: $TR = I\\alpha$, đĩa đặc có $I = \\tfrac12 MR^2$.',
      [S.create(Tp), S.write(Tpl, { delay: 0.3 }), S.create(arcA, { delay: 0.6 }), S.write(alL, { delay: 0.9 }), S.write(e2, { delay: 1.2 })]);
    S.step('Dây không trượt trên ròng rọc nên điểm mép đĩa và vật có cùng gia tốc: $a = R\\alpha$. Ba phương trình, ba ẩn $a$, $T$, $\\alpha$.',
      [S.write(e3), S.indicate([e1, e2, e3], { delay: 0.8 })]);
    S.step('Giải hệ ra $a = \\dfrac{mg}{m + I/R^2}$: số cụ thể là $a = ' + S.fmt(a, 1) + '$ m/s², $T = ' + S.fmt(T, 1) + '$ N, $\\alpha = ' + S.fmt(al, 1) + '$ rad/s².',
      [S.write(ra), S.write(rT, { delay: 0.7 }), S.write(rA, { delay: 1.4 }), S.indicate(ra, { delay: 2.2 })]);
    S.step('Thả vật: nó rơi nhanh dần với $a = ' + S.fmt(a, 1) + '$ m/s² còn ròng rọc quay nhanh dần theo, dây tuột đúng bằng quãng vật rơi.',
      [S.write([rd1, rd2]), S.set(t, { v: tmax, dur: 3.5, delay: 0.5, ease: 'linear' })]);
    S.step('So với vật rơi tự do (hộp nét đứt): vật treo rơi chậm hơn vì lực căng phải làm quay ròng rọc, nên $a < g$ và $T < mg$.',
      [S.fadeOut([rd1, rd2], { dur: 0.3 }), S.set(t, { v: 0, dur: 0.8 }), S.create(gh, { delay: 0.8 }), S.write([ghl, ghm], { delay: 1.0 }), S.write(cmp, { delay: 1.2 }), S.set(t, { v: tmax, dur: 3.2, delay: 1.8, ease: 'linear' })]);
    S.step('Ròng rọc càng nặng ($I$ càng lớn) thì $a$ càng nhỏ; ròng rọc nhẹ dần ($M \\to 0$) thì $a \\to g$, $T \\to 0$.',
      [S.fadeOut([ra, rT, rA, e1, e2, e3, cmp, gh, ghl, ghm], { dur: 0.5 }), S.set(t, { v: 0, dur: 0.8 }), S.write([lM, la, lT], { delay: 0.7 }), S.write(lnote, { delay: 1.0 }),
       S.set(Mv, { v: 8, dur: 2.2, delay: 1.2, ease: 'inOut' }), S.set(Mv, { v: 0, dur: 2.2, delay: 3.6, ease: 'inOut' })]);
    S.step('<b>Tổng kết:</b> $\\tau_{net} = I\\alpha$ là bản "quay" của $\\sum F = ma$; vật tịnh tiến và vật quay nối với nhau bằng $a = R\\alpha$.',
      [S.fadeOut([lM, la, lT, lnote], { dur: 0.4 }), S.write([f1, f2], { delay: 0.5 }), S.write(f3, { delay: 1.3 }), S.indicate([f1, f3], { delay: 2.2 })], { wait: 1.5 });
  }
});
