/* Hoạt hình ch21 bài 9: tiếp tuyến của hypebol x^2/25 - y^2/7 = 1, tiếp tuyến chung với đường tròn, giao điểm */
GeoAnim.register('ch21_tiep_tuyen', {
  bbox: [-9, 5.6, 9, -5.6], axes: 'numbers',
  build: function (S, K) {
    var a = 5, b2 = 7, b = Math.sqrt(b2), r0 = 3;
    var mv = S.value(3), rv = S.value(r0), pu = S.value(0.3);
    function Tm() { return Math.min(Math.asinh(5.2 / b), Math.acosh(8.7 / a)); }
    function br(sg) { return function () { var T = Tm(), q = [], i, t; for (i = 0; i <= 120; i++) { t = -T + 2 * T * i / 120; q.push([sg * a * Math.cosh(t), b * Math.sinh(t)]); } return q; }; }
    function cOf(m) { return Math.sqrt(a * a * m * m - b2); }
    function dOf(m) { return cOf(m) / Math.sqrt(1 + m * m); }
    var hyp = [S.path(br(1), { color: K.teal, width: 3.5 }), S.path(br(-1), { color: K.teal, width: 3.5 })];
    var circ = S.circle([0, 0], function () { return rv.s.v; }, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.06 });
    var hl = S.tex([-6.4, 4.7], '\\dfrac{x^2}{25} - \\dfrac{y^2}{7} = 1', { color: K.teal, size: 0.95 });
    var cl = S.tex([6.2, 4.7], function () { return 'x^2 + y^2 = ' + S.fmt(rv.s.v * rv.s.v, 0); }, { color: K.blue, size: 0.95 });
    /* tiếp tuyến tại P */
    function P() { return [a * Math.cosh(pu.s.v), b * Math.sinh(pu.s.v)]; }
    function dir() { var p = P(); var dx = p[1] / b2, dy = p[0] / (a * a), n = Math.hypot(dx, dy); return [dx / n, dy / n]; }
    var Pp = S.point(P, { color: K.yellow, r: 6, label: 'M_0', labelDir: [0.5, -0.5] });
    var tg = S.line(function () { var p = P(), d = dir(); return [p[0] - 12 * d[0], p[1] - 12 * d[1]]; }, function () { var p = P(), d = dir(); return [p[0] + 12 * d[0], p[1] + 12 * d[1]]; }, { color: K.yellow, width: 2.5 });
    var tgt = S.tex([-5.2, -4.6], '\\dfrac{x_0x}{25} - \\dfrac{y_0y}{7} = 1', { color: K.yellow, size: 0.95 });
    /* đường thẳng y = mx - c luôn tiếp xúc hypebol */
    function Tp() { var m = mv.s.v, c = cOf(m); return [m * a * a / c, b2 / c]; }
    var ln = S.line(function () { return [-9, -9 * mv.s.v - cOf(mv.s.v)]; }, function () { return [9, 9 * mv.s.v - cOf(mv.s.v)]; }, { color: function () { return Math.abs(dOf(mv.s.v) - r0) < 0.03 ? K.yellow : K.purple; }, width: 2.5 });
    var tp = S.point(Tp, { color: K.purple, r: 5 });
    var mt = S.tex([6.0, -3.9], function () { return 'm = ' + S.fmt(mv.s.v, 2) + ',\\; c^2 = a^2m^2 - b^2 = ' + S.fmt(cOf(mv.s.v) * cOf(mv.s.v), 1); }, { color: K.purple, size: 0.85, anchor: 'right' });
    var dt = S.tex([6.0, -4.7], function () { return 'd(O,\\,\\ell) = ' + S.fmt(dOf(mv.s.v), 2) + (Math.abs(dOf(mv.s.v) - r0) < 0.03 ? ' = r' : ''); }, { color: K.blue, size: 0.95, anchor: 'right' });
    /* bốn tiếp tuyến chung */
    var cc = Math.sqrt(r0 * r0 * 2);
    var more = [S.line([-9, -9 + cc], [9, 9 + cc], { color: K.yellow, width: 2.5 }), S.line([-9, 9 - cc], [9, -9 - cc], { color: K.yellow, width: 2.5 }), S.line([-9, 9 + cc], [9, -9 + cc], { color: K.yellow, width: 2.5 })];
    var ct = S.tex([-5.2, -4.6], 'm^2 = \\dfrac{r^2 + b^2}{a^2 - r^2} = \\dfrac{9 + 7}{25 - 9} = 1', { color: K.yellow, size: 0.95 });
    /* giao điểm */
    function X() { return Math.sqrt(a * a * (b2 + rv.s.v * rv.s.v) / (a * a + b2)); }
    function Y() { return Math.sqrt(Math.max(0, rv.s.v * rv.s.v - X() * X())); }
    var vis = function () { return rv.s.v > 5.001; };
    var ips = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(function (s) { return S.point(function () { return [s[0] * X(), s[1] * Y()]; }, { color: K.red, r: 5, visible: vis }); });
    var xt = S.tex([-5.2, -4.6], function () { return 'x^2 = \\dfrac{a^2(b^2 + r^2)}{a^2 + b^2} = ' + S.fmt(X() * X(), 1) + ',\\; y^2 = ' + S.fmt(Y() * Y(), 1); }, { color: K.red, size: 0.9 });
    var cnt = S.tex([6.2, -4.6], function () { return rv.s.v > 5.001 ? '4\\text{ giao điểm}' : (rv.s.v > 4.999 ? '\\text{tiếp xúc tại đỉnh}' : '\\text{không giao nhau}'); }, { color: K.red, size: 0.9, anchor: 'right' });

    S.step('Cho hypebol $\\dfrac{x^2}{25} - \\dfrac{y^2}{7} = 1$ và đường tròn tâm $O$ bán kính $3$. Ta tìm <b>tiếp tuyến</b> và <b>giao điểm</b> của chúng.',
      [S.create(hyp, { dur: 1.6 }), S.create(circ, { delay: 0.8, dur: 1.2 }), S.write([hl, cl], { delay: 1.2 })]);
    S.step('Tại điểm $M_0(x_0;\\,y_0)$ trên hypebol, tiếp tuyến có phương trình $\\dfrac{x_0x}{a^2} - \\dfrac{y_0y}{b^2} = 1$. Cho $M_0$ trượt, tiếp tuyến “lăn” theo đường cong.',
      [S.create(Pp), S.create(tg, { delay: 0.4 }), S.write(tgt, { delay: 0.8 }), S.set(pu, { v: 1.0 }, { dur: 2.4, delay: 1.4 }), S.set(pu, { v: -0.8 }, { dur: 3, delay: 3.8 }), S.set(pu, { v: 0.6 }, { dur: 1.6, delay: 6.8 })]);
    S.step('Đường thẳng $y = mx + c$ tiếp xúc hypebol khi $c^2 = a^2m^2 - b^2$. Với mỗi $m$ ta có đúng một tiếp tuyến (tím).',
      [S.fadeOut([Pp, tg, tgt], { dur: 0.4 }), S.create([ln, tp], { delay: 0.4 }), S.write(mt, { delay: 0.8 })]);
    S.step('Giảm $m$ từ $3$ xuống: tiếp tuyến tiến vào gần tâm. Khoảng cách $d(O,\\,\\ell) = \\dfrac{|c|}{\\sqrt{1+m^2}}$ giảm dần.',
      [S.fadeIn(dt), S.set(mv, { v: 1.6 }, { dur: 3 })]);
    S.step('Tại $m = 1$ khoảng cách đúng bằng $r = 3$: đường thẳng vừa tiếp xúc hypebol vừa tiếp xúc đường tròn, đó là <b>tiếp tuyến chung</b>.',
      [S.set(mv, { v: 1 }, { dur: 2 }), S.indicate(ln, { delay: 2 })]);
    S.step('Cho $r^2(1+m^2) = a^2m^2 - b^2$ ta được $m^2 = 1$: có bốn tiếp tuyến chung $y = \\pm x \\pm 3\\sqrt{2}$.',
      [S.fadeOut([mt, dt], { dur: 0.4 }), S.create(more, { delay: 0.3 }), S.write(ct, { delay: 0.6 })]);
    S.step('Muốn có giao điểm, phải phóng to đường tròn: với $r > 5$ ta giải hệ bằng cách thế $y^2 = r^2 - x^2$, được bốn điểm $(\\pm x;\\,\\pm y)$.',
      [S.fadeOut([ln, tp, more, ct], { dur: 0.4 }), S.show(ips), S.write([xt, cnt], { delay: 0.4 }), S.set(rv, { v: 6 }, { dur: 3, delay: 0.6 })]);
    S.step('Tóm lại: tiếp tuyến chung thỏa cả hai điều kiện $c^2 = a^2m^2 - b^2$ và $c^2 = r^2(1+m^2)$; giao điểm tìm bằng cách thế $y^2$ vào phương trình hypebol.',
      [S.indicate(ips), S.indicate(xt, { delay: 0.5 })], { wait: 1.5 });
  }
});
