/* Hoạt hình ch07 bài 3: x = A cos(ωt + φ) là hình chiếu của chuyển động tròn đều; v, a */
GeoAnim.register('ch07_bieu_dien_dao_dong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = 3, w = 2 * Math.PI / 3, ph = Math.PI / 3, R = 2.4, SC = R / A, C = [-5, 0], GX = -1.6, TS = 0.85;
    var vmax = A * w, amax = A * w * w;
    var t = S.value(0);
    function th() { return w * t.s.v + ph; }
    function xv() { return A * Math.cos(th()); }
    function vv() { return -A * w * Math.sin(th()); }
    function av() { return -w * w * xv(); }
    var circ = S.circle(C, R, { color: K.grey, width: 2 });
    var axv = S.segment([C[0], -R - 0.6], [C[0], R + 0.8], { color: K.white, width: 2 });
    var P = S.point(function () { return [C[0] + R * Math.sin(th()), R * Math.cos(th())]; }, { color: K.yellow, r: 6 });
    var rad = S.arrow(C, function () { return [C[0] + R * Math.sin(th()), R * Math.cos(th())]; }, { color: K.yellow, width: 3 });
    var Al = S.tex([C[0] - 1.25, R * 0.35], 'A', { color: K.yellow, size: 1 });
    var arc = S.arc(C, 0.8, function () { return 90 - th() * 180 / Math.PI; }, 90, { color: K.pink, width: 3 });
    var phl = S.tex([C[0] + 0.6, 1.25], '\\varphi', { color: K.pink, size: 0.95 });
    var xl = S.tex([C[0] - 0.4, R + 0.9], 'x', { color: K.green, size: 1 });
    var proj = S.segment(function () { return [C[0] + R * Math.sin(th()), R * Math.cos(th())]; }, function () { return [GX + t.s.v * TS, SC * xv()]; }, { color: K.grey, dash: 5, width: 2 });
    var M = S.point(function () { return [C[0], SC * xv()]; }, { color: K.green, r: 6 });
    var ax1 = S.segment([GX, 0], [GX + 7.4, 0], { color: K.grey, width: 2 }), ax2 = S.segment([GX, -R - 0.4], [GX, R + 0.8], { color: K.grey, width: 2 });
    var axl = [S.tex([GX - 0.4, R + 0.9], 'x', { color: K.green, size: 0.9 }), S.tex([GX + 7.7, 0], 't', { color: K.white, size: 0.9 })];
    var trace = S.path(function () { var p = [], n = Math.max(2, Math.floor(t.s.v / 0.05)), i; for (i = 0; i <= n; i++) { var u = t.s.v * i / n; p.push([GX + u * TS, SC * A * Math.cos(w * u + ph) / A * A / A * 1]); } return p; }, { color: K.green, width: 3 });
    var H = S.point(function () { return [GX + t.s.v * TS, SC * xv()]; }, { color: K.green, r: 5 });
    var eq = S.tex([1.9, 4.2], 'x = A\\cos(\\omega t + \\varphi)', { color: K.yellow, size: 1.25 });
    var nums = S.tex([1.9, -4.1], 'A = 3\\ \\text{cm},\\ \\omega = \\dfrac{2\\pi}{3}\\ \\text{rad/s},\\ \\varphi = \\dfrac{\\pi}{3}', { color: K.white, size: 0.9 });
    var hv = function () { return [GX + t.s.v * TS + 0.15, SC * xv()]; };
    var va = S.arrow(hv, function () { var p = hv(); return [p[0], p[1] + vv() * 0.28]; }, { color: K.blue, width: 4, visible: function () { return Math.abs(vv()) > 0.05; } });
    var aa = S.arrow(function () { var p = hv(); return [p[0] + 0.3, p[1]]; }, function () { var p = hv(); return [p[0] + 0.3, p[1] + av() * 0.14]; }, { color: K.red, width: 4, visible: function () { return Math.abs(av()) > 0.05; } });
    var vt = S.tex([4.6, 2.3], function () { return 'v = ' + S.fmt(vv(), 2) + '\\ \\text{cm/s}'; }, { color: K.blue, size: 0.95 });
    var at = S.tex([4.6, 1.2], function () { return 'a = ' + S.fmt(av(), 2) + '\\ \\text{cm/s}^2'; }, { color: K.red, size: 0.95 });
    var vm = S.tex([4.6, -3.1], 'v_{\\max} = A\\omega = ' + S.fmt(vmax, 2) + '\\ \\text{cm/s}', { color: K.blue, size: 0.9 });
    var am = S.tex([4.6, -3.9], 'a_{\\max} = A\\omega^2 = ' + S.fmt(amax, 2) + '\\ \\text{cm/s}^2', { color: K.red, size: 0.9 });
    var ar = S.tex([4.6, -2.0], 'a = -\\omega^2 x', { color: K.red, size: 1.1 });
    var vph = S.tex([4.6, -1.0], 'v\\ \\text{sớm pha}\\ \\dfrac{\\pi}{2}\\ \\text{so với}\\ x', { color: K.blue, size: 0.85 });

    S.step('Một chất điểm chuyển động <b>tròn đều</b> trên đường tròn bán kính $A$. Hình chiếu của nó lên trục đứng là điểm màu xanh lá.',
      [S.create([circ, axv]), S.create(rad, { delay: 0.8 }), S.create(P, { delay: 1 }), S.write([Al, xl], { delay: 1.2 }), S.create(M, { delay: 1.4 })]);
    S.step('Bán kính $OP$ tạo với trục đứng góc $\\varphi$ lúc $t = 0$. Li độ khi đó là $x = A\\cos\\varphi$.',
      [S.create(arc), S.write(phl, { delay: 0.5 }), S.fadeIn(proj, { delay: 0.8 })]);
    S.step('Cho $P$ quay đều với tốc độ góc $\\omega$. Hình chiếu dao động qua lại, và đồ thị $x$–$t$ là một đường <b>hình sin</b>.',
      [S.fadeIn([ax1, ax2, axl[0], axl[1], trace, H]), S.set(t, { v: 3, dur: 3, delay: 0.5, ease: 'linear' })]);
    S.step('Phương trình dao động điều hòa: $x = A\\cos(\\omega t + \\varphi)$, với $\\omega t + \\varphi$ là <b>pha</b>, $\\varphi$ là pha ban đầu.',
      [S.write(eq), S.write(nums, { delay: 0.8 }), S.set(t, { v: 4.5, dur: 1.5, delay: 0.5, ease: 'linear' })]);
    S.step('Vận tốc $v = -A\\omega\\sin(\\omega t + \\varphi)$ (mũi tên xanh dương). Vận tốc lớn nhất khi vật qua $x = 0$, bằng $0$ ở hai biên.',
      [S.fadeIn([va, vt, vph]), S.set(t, { v: 6, dur: 4, ease: 'linear' })]);
    S.step('Gia tốc $a = -\\omega^2 x$ (mũi tên đỏ): luôn ngược chiều li độ, lớn nhất ở biên, bằng $0$ ở VTCB.',
      [S.fadeIn([aa, at, ar]), S.set(t, { v: 7.5, dur: 4, ease: 'linear' })]);
    S.step('Giá trị cực đại: $v_{\\max} = A\\omega$ và $a_{\\max} = A\\omega^2$ với số liệu của bài.',
      [S.write([vm, am]), S.indicate([vm, am], { delay: 0.8 })]);
    S.step('<b>Tổng kết:</b> $x = A\\cos(\\omega t + \\varphi)$ là hình chiếu của chuyển động tròn đều; $v$ sớm pha $\\dfrac{\\pi}{2}$ so với $x$, $a = -\\omega^2 x$.',
      [S.indicate(eq, { dur: 1.2 })], { wait: 1.5 });
  }
});
