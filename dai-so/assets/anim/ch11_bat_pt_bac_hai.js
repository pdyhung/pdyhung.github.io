/* Hoạt hình ch11 bài 5: nghiệm bất phương trình = phần parabol nằm trên/dưới trục Ox */
GeoAnim.register('ch11_bat_pt_bac_hai', {
  bbox: [-2.5, 6, 8.5, -2.5], axes: 'numbers',
  build: function (S, K) {
    function curve(f, x0, x1, ymin, ymax) { var pts = [], n = 200; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n, y = f(x); if (y >= ymin && y <= ymax) pts.push([x, y]); } return pts; }

    var c = S.value(6);
    var f = function (x) { return x * x - 5 * x + c.s.v; };
    var disc = function () { return 25 - 4 * c.s.v; };
    var xr = function (s) { return (5 + s * Math.sqrt(Math.max(disc(), 0))) / 2; };
    var par = S.path(function () { return curve(f, -2.4, 8.4, -2.4, 5.9); }, { color: K.blue, width: 3 });
    var ft = S.tex([6.2, 5.3], function () { return 'f(x) = x^2 - 5x + ' + S.fmt(c.s.v, 2); }, { color: K.blue, size: 0.95 });
    var X1 = S.point(function () { return [disc() >= -1e-9 ? xr(-1) : 99, 0]; }, { color: K.red, r: 6, visible: function () { return disc() >= -1e-9; } });
    var X2 = S.point(function () { return [disc() >= -1e-9 ? xr(1) : 99, 0]; }, { color: K.red, r: 6, visible: function () { return disc() > 1e-9; } });
    var up = S.path(function () { var d = disc(); if (d < -1e-9) return curve(f, -2.4, 8.4, -2.4, 5.9); return curve(f, -2.4, xr(-1), -1, 5.9); }, { color: K.green, width: 5 });
    var up2 = S.path(function () { var d = disc(); if (d < -1e-9) return [[-2.4, 0], [-2.4, 0]]; return curve(f, xr(1), 8.4, -1, 5.9); }, { color: K.green, width: 5, visible: function () { return disc() > -1e-9; } });
    var dn = S.path(function () { var x1 = xr(-1), x2 = xr(1); return curve(f, x1, x2, -3, 6); }, { color: K.orange, width: 5, visible: function () { return disc() > 1e-9; } });
    var sa = S.segment([-2.4, 0], function () { return [disc() >= -1e-9 ? xr(-1) : 8.4, 0]; }, { color: K.green, width: 6 });
    var sb = S.segment(function () { return [xr(1), 0]; }, [8.4, 0], { color: K.green, width: 6, visible: function () { return disc() > -1e-9; } });
    var sc = S.segment(function () { return [xr(-1), 0]; }, function () { return [xr(1), 0]; }, { color: K.orange, width: 6, visible: function () { return disc() > 1e-9; } });
    var q1 = S.tex([6.2, 4.0], '\\text{Tìm nghiệm: } x = 2,\\; x = 3', { color: K.red, size: 0.9 });
    var q2 = S.tex([6.2, 3.0], 'f(x) > 0 \\Leftrightarrow x < 2 \\text{ hoặc } x > 3', { color: K.green, size: 0.9 });
    var q3 = S.tex([6.2, 2.0], 'f(x) < 0 \\Leftrightarrow 2 < x < 3', { color: K.orange, size: 0.9 });
    var dt = S.tex([6.2, 3.6], function () { return '\\Delta = ' + S.fmt(disc(), 2); }, { color: K.yellow, size: 0.95 });
    var res = S.tex([6.2, 2.5], function () { var d = disc(); return d > 1e-6 ? '\\text{ Δ > 0: hai khoảng}' : (d > -1e-6 ? '\\text{ Δ = 0: mọi } x \\ne 2{,}5' : '\\text{ Δ < 0: mọi } x'); }, { color: K.yellow, size: 0.9 });
    S.step('Giải $x^2 - 5x + 6 > 0$ nghĩa là tìm các $x$ để parabol $y = x^2 - 5x + 6$ nằm <b>phía trên</b> trục $Ox$.',
      [S.write(ft), S.create(par, { dur: 2, delay: 0.5 })]);
    S.step('Trước hết tìm nghiệm của $x^2 - 5x + 6 = 0$: $x = 2$ và $x = 3$ là nơi parabol cắt trục $Ox$.',
      [S.create([X1, X2]), S.write(q1, { delay: 0.5 })]);
    S.step('Phần parabol <b>trên</b> trục $Ox$ ứng với $x < 2$ hoặc $x > 3$ (cùng dấu với $a = 1 > 0$).',
      [S.create([up, up2], { dur: 1.4 }), S.create([sa, sb], { delay: 0.6, dur: 1.2 }), S.write(q2, { delay: 1 })]);
    S.step('Phần parabol <b>dưới</b> trục $Ox$ ứng với $2 < x < 3$ (trái dấu với $a$).',
      [S.create(dn, { dur: 1.2 }), S.create(sc, { delay: 0.4 }), S.write(q3, { delay: 0.8 })]);
    S.step('Nâng parabol lên (tăng hệ số tự do) và theo dõi $\\Delta$: hai nghiệm tiến lại gần nhau.',
      [S.fadeOut([q1, q2, q3]), S.fadeIn(dt), S.set(c, { v: 6.25, dur: 3, delay: 0.5, ease: 'inOut' })]);
    S.step('Khi $\\Delta = 0$: parabol chạm trục tại một điểm, $f(x) > 0$ với mọi $x \\ne 2{,}5$.',
      [S.fadeIn(res), S.indicate(X1, { dur: 1.2 })]);
    S.step('Khi $\\Delta < 0$: parabol nằm hẳn trên trục, $f(x) > 0$ với <b>mọi</b> $x$, còn $f(x) < 0$ vô nghiệm.',
      [S.set(c, { v: 7.5, dur: 2.5, delay: 0.3, ease: 'inOut' })]);
    S.step('Tóm lại: tìm nghiệm, xét $\\Delta$ và dấu của $a$, rồi đọc phần parabol nằm trên hay dưới trục $Ox$.',
      [S.indicate(par, { dur: 1.4 }), S.indicate(dt)], { wait: 1.5 });
  }
});
