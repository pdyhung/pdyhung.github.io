/* Hoạt hình ch06 bài 3: đẩy tủ, N dời tới mép; b = 2,4; μs = 0,35. */
GeoAnim.register('ch06_day_tu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    var b = 2.4, H = 6, W = 10, mu = 0.35, h = S.value(2), p = S.value(0), x = S.value(0), a = S.value(0);
    var ox = -3, y0 = -3.4;
    var q = function (u, v) { var c = Math.cos(a.s.v * D), s = Math.sin(a.s.v * D), dx = u - b / 2; return [ox + x.s.v + b / 2 + dx * c + v * s, y0 - dx * s + v * c]; };
    var d = function () { return Math.min(b / 2, p.s.v * h.s.v / W); };
    var san = S.segment([-7.5, y0], [2.5, y0], { color: K.grey, width: 4 });
    var tu = S.polygon(function () { return [q(-b / 2, 0), q(b / 2, 0), q(b / 2, H), q(-b / 2, H)]; }, { color: K.white, fill: K.teal, fillOpacity: 0.25 });
    var day = S.arrow(function () { var e = q(-b / 2, h.s.v); return [e[0] - p.s.v * 0.5, e[1]]; }, function () { return q(-b / 2, h.s.v); }, { color: K.blue, width: 6, visible: function () { return p.s.v > 0.2; } });
    var tP = S.tex(function () { var e = q(-b / 2, h.s.v); return [e[0] - p.s.v * 0.5 - 0.4, e[1]]; }, 'P', { color: K.blue, visible: function () { return p.s.v > 0.2; } });
    var mW = S.arrow(function () { return q(0, H / 2); }, function () { var e = q(0, H / 2); return [e[0], e[1] - 2]; }, { color: K.blue, width: 6 });
    var tW = S.tex(function () { var e = q(0, H / 2); return [e[0] + 0.5, e[1] - 1.8]; }, 'W', { color: K.blue });
    var nx = function () { return a.s.v > 0.1 ? q(b / 2, 0)[0] : q(d(), 0)[0]; };
    var mN = S.arrow(function () { return [nx(), y0 - 1.3]; }, function () { return [nx(), y0]; }, { color: K.orange, width: 6 });
    var tN = S.tex(function () { return [nx() + 0.45, y0 - 1]; }, 'N', { color: K.orange });
    var giua = S.segment([ox, y0], [ox, y0 - 1.3], { color: K.grey, width: 2, dash: 6, visible: function () { return x.s.v < 0.05; } });
    var td = S.tex([4.6, 2.6], function () { return '\\delta = \\dfrac{Ph}{W} = ' + S.fmt(d(), 2); }, { color: K.orange });
    var tb = S.tex([4.6, 1.4], '\\dfrac b2 = 1{,}2', { color: K.white });
    var hh = S.tex([4.6, 3.8], function () { return 'h = ' + S.fmt(h.s.v, 1); }, { color: K.blue });
    var c1 = S.tex([4.6, -0.2], 'P_t = \\mu_sW = 3{,}5', { color: K.yellow });
    var c2 = S.tex([4.6, -1.6], function () { return 'P_l = \\dfrac{Wb}{2h} = ' + S.fmt(W * b / (2 * h.s.v), 2); }, { color: K.pink });
    var kl = S.tex([5, -2.8], 'b > 2\\mu_s h \\Rightarrow \\text{trượt trước}', { color: K.green });
    S.step('Cái tủ rộng $b = 2{,}4$, nặng $W = 10$, sàn có $\\mu_s = 0{,}35$. Chưa đẩy, $N$ nằm giữa đáy.', [S.create([san, tu]), S.create([mW, mN], { delay: 0.6 }), S.write([tW, tN], { delay: 1.1 }), S.show(giua)]);
    S.step('Đẩy thấp ở $h = 2$. Để tủ không quay, $N$ phải dời về phía trước một đoạn $\\delta$.', [S.show([day, tP]), S.set(p, { v: 2.5 }, { dur: 2 }), S.write([hh, td, tb])]);
    S.step('Lực đạt $\\mu_sW = 3{,}5$ khi $N$ vẫn còn trong đáy: tủ <b>sắp trượt</b>.', [S.set(p, { v: 3.5 }, { dur: 1.5 }), S.write(c1, { delay: 0.5 })]);
    S.step('Nên tủ trượt đi, không đổ.', [S.set(x, { v: 1.2 }, { dur: 1.8, ease: 'inOut' })]);
    S.step('Làm lại, nhưng đẩy cao ở $h = 5$.', [S.set(x, { v: 0 }, { dur: 0.8 }), S.set(p, { v: 0 }, { dur: 0.8 }), S.set(h, { v: 5 }, { dur: 1.5, delay: 0.8 }), S.write(c2, { delay: 1.5 })]);
    S.step('Mới $P = 2{,}4$ thì $\\delta = 1{,}2$: $N$ đã tới <b>mép</b>. Lực này nhỏ hơn $3{,}5$.', [S.set(p, { v: 2.4 }, { dur: 2.2 }), S.indicate(c2, { color: K.yellow })]);
    S.step('Đẩy thêm chút nữa, tủ quay quanh mép và đổ.', [S.set(p, { v: 2.6 }, { dur: 0.4 }), S.set(a, { v: 25 }, { dur: 2, delay: 0.4, ease: 'inOut' })]);
    S.step('Đẩy thấp thì trượt, đẩy cao thì lật. Ranh giới là $b = 2\\mu_sh$.', [S.write(kl)], { wait: 1.5 });
  }
});
