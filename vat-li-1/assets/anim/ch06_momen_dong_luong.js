/* Hoạt hình ch06 bài 3: mômen động lượng L = m v d (chất điểm chuyển động thẳng) và xung lượng góc τΔt = ΔL */
GeoAnim.register('ch06_momen_dong_luong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var m = 2, v = 5, O = [-1, -3.2];
    var dv = S.value(3), xv = S.value(-4);                      // dv: khoảng cách vuông góc d (m); xv: hoành độ chất điểm so với O
    var Pm = function () { return [O[0] + xv.s.v, O[1] + dv.s.v]; };
    var rr = function () { return Math.sqrt(xv.s.v * xv.s.v + dv.s.v * dv.s.v); };
    var sinT = function () { var r = rr(); return r < 1e-6 ? 0 : dv.s.v / r; };
    var Lval = function () { return m * v * dv.s.v; };
    var thDeg = function () { return Math.atan2(dv.s.v, xv.s.v) * 180 / Math.PI; };   // góc của r so với trục x
    var pO = S.point(O, { color: K.white, r: 5, label: 'O', labelDir: [-0.5, -0.5] });
    var track = S.segment(function () { return [-7.5, O[1] + dv.s.v]; }, function () { return [7.5, O[1] + dv.s.v]; }, { color: K.grey, dash: 8, width: 1.8 });
    var body = S.point(Pm, { color: K.blue, r: 9 });
    var lm = S.tex([3.0, 3.8], 'm = 2\\text{ kg},\\ v = 5\\text{ m/s}', { color: K.blue, size: 0.9, anchor: 'left' });
    var va = S.arrow(function () { var p = Pm(); return [p[0] + 0.3, p[1]]; }, function () { var p = Pm(); return [p[0] + 2.1, p[1]]; }, { color: K.blue, width: 4.5 });
    var lv = S.tex(function () { var p = Pm(); return [p[0] + 1.2, p[1] - 0.5]; }, '\\vec v', { color: K.blue, size: 0.95 });
    var rv = S.arrow(O, Pm, { color: K.green, width: 3.5 });
    var lr = S.tex(function () { var p = Pm(); return [(p[0] + O[0]) / 2 - 0.45, (p[1] + O[1]) / 2 + 0.1]; }, 'r', { color: K.green, size: 0.95 });
    var thArc = S.arc(Pm, 0.8, 0, thDeg, { color: K.red, width: 2.5 });
    var lth = S.tex(function () { var p = Pm(), a = thDeg() * Math.PI / 360; return [p[0] + 1.25 * Math.cos(a), p[1] + 1.25 * Math.sin(a)]; }, '\\theta', { color: K.red, size: 0.9 });
    var perp = S.segment(O, function () { return [O[0], O[1] + dv.s.v]; }, { color: K.yellow, width: 4 });
    var ld = S.tex(function () { return [O[0] - 0.55, O[1] + dv.s.v / 2]; }, 'd', { color: K.yellow, size: 0.95 });
    var t1 = S.tex([-7.6, 4.2], function () { return 'r = ' + S.fmt(rr(), 2) + '\\text{ m},\\quad \\sin\\theta = d/r = ' + S.fmt(sinT(), 2); }, { color: K.green, size: 0.95, anchor: 'left' });
    var t2 = S.tex([-7.6, 3.2], function () { return 'L = mvr\\sin\\theta = ' + S.fmt(m * v * rr() * sinT(), 1) + '\\text{ kg}\\cdot\\text{m}^2/\\text{s}'; }, { color: K.orange, size: 1.0, anchor: 'left' });
    var t3 = S.tex([-7.6, 2.2], function () { return 'L = mvd = ' + S.fmt(m, 0) + '\\cdot ' + S.fmt(v, 0) + '\\cdot ' + S.fmt(dv.s.v, 1) + ' = ' + S.fmt(Lval(), 1); }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var t4 = S.text([-7.6, 1.3], 'Đi thẳng đều nhưng vẫn có $L \\neq 0$ đối với $O$.', { color: K.muted, size: 0.85, anchor: 'left' });
    /* phần xung lượng góc: đồ thị τ–t của bánh đà I = 2 kg·m² */
    var I = 2, T1 = 2, T2 = 5, tauMax = 6;
    var ox = -6, oy = -3.4, sx = 1.8, sy = 0.65, tt = S.value(0);
    var tauF = function (t) { return t <= T1 ? tauMax * t / T1 : tauMax; };
    var cur = function () { var n = 40, a = []; for (var i = 0; i <= n; i++) { var t = Math.max(tt.s.v, 0.001) * i / n; a.push([ox + sx * t, oy + sy * tauF(t)]); } return a; };
    var ax1 = S.arrow([ox - 0.2, oy], [ox + 10, oy], { color: K.grey, width: 2 });
    var ax2 = S.arrow([ox, oy - 0.2], [ox, oy + 4.2], { color: K.grey, width: 2 });
    var lax = S.tex([ox + 9.9, oy - 0.5], 't\\ (\\text{s})', { color: K.blue, size: 0.85 });
    var lay = S.tex([ox + 0.1, oy + 4.6], '\\tau\\ (\\text{N}\\cdot\\text{m})', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tk6 = S.tex([ox - 0.5, oy + sy * tauMax], '6', { color: K.yellow, size: 0.85 });
    var tk2 = S.tex([ox + sx * T1, oy - 0.45], '2', { color: K.blue, size: 0.85 });
    var tk5 = S.tex([ox + sx * T2, oy - 0.45], '5', { color: K.blue, size: 0.85 });
    var curve = S.path(cur, { color: K.yellow, width: 4 });
    var area = S.polygon(function () { var c = cur(); return [[ox, oy]].concat(c, [[c[c.length - 1][0], oy]]); }, { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 0 });
    var dL = function () { var t = tt.s.v; return t <= T1 ? 0.5 * tauMax / T1 * t * t : 0.5 * tauMax * T1 + tauMax * (t - T1); };
    var tI = S.tex([-0.3, 4.3], 'I = 2\\text{ kg}\\cdot\\text{m}^2,\\ L_i = 0', { color: K.white, size: 0.95, anchor: 'left' });
    var tD = S.tex([-0.3, 3.3], function () { return '\\Delta L = \\int\\tau\\,dt = ' + S.fmt(dL(), 1) + '\\text{ kg}\\cdot\\text{m}^2/\\text{s}'; }, { color: K.orange, size: 1.0, anchor: 'left' });
    var tW = S.tex([-0.3, 2.4], function () { return '\\omega = L/I = ' + S.fmt(dL() / I, 1) + '\\text{ rad/s}'; }, { color: K.yellow, size: 1.0, anchor: 'left' });
    var tF = S.tex([-0.3, 1.5], '\\tau\\,\\Delta t = \\Delta L', { color: K.yellow, size: 1.3, anchor: 'left' });
    var fin = S.tex([-7.6, 4.2], 'L = I\\omega,\\quad L = mvd,\\quad \\tau_{net}\\Delta t = \\Delta L', { color: K.yellow, size: 1.15, anchor: 'left' });

    S.step('Một chất điểm $m = 2$ kg chạy thẳng đều với $v = 5$ m/s, trên đường thẳng cách điểm $O$ một khoảng vuông góc $d = 3$ m. Nó không quay mà vẫn có <b>mômen động lượng</b> đối với $O$.',
      [S.fadeIn([pO, track]), S.fadeIn(body, { delay: 0.5 }), S.write(lm, { delay: 0.7 }), S.create(va, { delay: 1 }), S.write(lv, { delay: 1.3 })]);
    S.step('Nối $O$ tới chất điểm bằng vectơ $\\vec r$. Chỉ thành phần của $\\vec v$ vuông góc với $\\vec r$ mới "làm quay": $L = mvr\\sin\\theta$.',
      [S.create(rv), S.write(lr, { delay: 0.5 }), S.create(thArc, { delay: 0.6 }), S.write(lth, { delay: 0.8 }), S.write(t1, { delay: 0.8 }), S.write(t2, { delay: 1.2 })]);
    S.step('Cho chất điểm chạy từ $x = -4$ tới $x = +4$ m: $r$ và $\\sin\\theta$ đổi liên tục, nhưng $L$ vẫn <b>không đổi</b>.',
      [S.set(xv, { v: 4, dur: 5, ease: 'inOut' }), S.indicate(t2, { delay: 4.5 })], { wait: 0.5 });
    S.step('Vì $r\\sin\\theta$ chính là khoảng cách vuông góc $d$ từ $O$ tới đường đi (cánh tay đòn): $L = mvd = 2\\cdot 5\\cdot 3 = 30$ kg·m²/s.',
      [S.set(xv, { v: -2, dur: 1.2 }), S.create(perp, { delay: 1 }), S.write(ld, { delay: 1.4 }), S.fadeOut([t1, t2], { delay: 0.8, dur: 0.5 }), S.write(t3, { delay: 1.8 }), S.write(t4, { delay: 2.4 })]);
    S.step('Dời đường đi sát về phía $O$: $d$ giảm thì $L$ giảm. Khi đường đi qua $O$ ($d = 0$, $\\sin\\theta = 0$) thì $L = 0$.',
      [S.set(dv, { v: 0.0, dur: 3, ease: 'inOut' }), S.set(xv, { v: -3.5, dur: 3, ease: 'inOut' }), S.indicate(t3, { delay: 3 })]);
    S.step('Bây giờ chuyển sang chuyện <b>đổi</b> mômen động lượng. Bánh đà $I = 2$ kg·m² đứng yên chịu mômen lực $\\tau$ tăng đều từ $0$ đến $6$ N·m trong $2$ s đầu, rồi giữ $6$ N·m.',
      [S.fadeOut([pO, track, body, lm, va, lv, rv, lr, thArc, lth, perp, ld, t3, t4], { dur: 0.6 }), S.fadeIn([ax1, ax2, lax, lay, tk6, tk2, tk5], { delay: 0.7 }), S.write(tI, { delay: 1.2 }), S.fadeIn(curve, { delay: 1.4 })]);
    S.step('Xung lượng góc $\\tau\\Delta t$ là <b>diện tích dưới đồ thị</b> $\\tau$–$t$: tam giác $\\tfrac12\\cdot 6\\cdot 2 = 6$, rồi hình chữ nhật $6\\cdot 3 = 18$.',
      [S.fadeIn(area, { dur: 0.3 }), S.set(tt, { v: 5, dur: 7, ease: 'linear' }), S.write(tD, { delay: 0.5 }), S.write(tW, { delay: 1 })]);
    S.step('Diện tích bằng độ biến thiên mômen động lượng: $\\Delta L = 24$ kg·m²/s, nên $\\omega = 24/2 = 12$ rad/s sau $5$ s.',
      [S.write(tF), S.indicate(tD, { delay: 0.8 }), S.indicate(tW, { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> $L = I\\omega$ (vật rắn), $L = mvd$ (chất điểm), và xung lượng góc $\\tau_{net}\\Delta t = \\Delta L$.',
      [S.fadeOut([ax1, ax2, lax, lay, tk6, tk2, tk5, curve, area, tI, tD, tW, tF], { dur: 0.6 }), S.write(fin, { delay: 0.7 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
