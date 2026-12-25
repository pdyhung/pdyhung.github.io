/* Hoạt hình ch01 bài 5: xoay mặt cắt của thanh kéo, đồ thị σ và τ theo θ. */
GeoAnim.register('ch01_cat_nghieng', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, Y = 2.9, h = 0.9, x0 = -7, xc = -2.6, th = S.value(0), mx = S.value(0), tb = function () { return Math.min(th.s.v, 70); }, L = 2.4;
    var ex = function () { return h * Math.tan(tb() * D); }, u = function (a) { return [Math.cos(a * D), Math.sin(a * D)]; };
    var ca = S.polygon([[x0, Y + h], [1.8, Y + h], [1.8, Y - h], [x0, Y - h]], { color: K.muted, dash: 8, width: 2 });
    var trai = S.polygon(function () { var e = ex(); return [[x0, Y + h], [xc - e, Y + h], [xc + e, Y - h], [x0, Y - h]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.32 });
    var cat = S.segment(function () { return [xc - ex(), Y + h]; }, function () { return [xc + ex(), Y - h]; }, { color: K.red, width: 6 });
    var mP = S.arrow([x0 + 1.6, Y], [x0 + 0.1, Y], { color: K.blue, width: 6 }), tP = S.tex([x0 + 1.9, Y], 'P', { color: K.blue });
    var phap = S.segment([xc, Y], function () { var n = u(tb()); return [xc + 1.75 * n[0], Y + 1.75 * n[1]]; }, { color: K.white, width: 2, dash: 6 }), truc = S.segment([xc, Y], [xc + 2.6, Y], { color: K.muted, width: 2, dash: 6 });
    var goc = S.arc([xc, Y], 1.1, 0, tb, { color: K.yellow }), tg = S.tex(function () { var a = u(tb() / 2); return [xc + 1.55 * a[0], Y + 1.55 * a[1]]; }, '\\theta', { color: K.yellow });
    var so = S.tex([4.9, 4.2], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.yellow });
    var ten = [], i; for (i = 0; i < 5; i++) (function (i) { var y = Y + (i - 2) * 0.38; ten.push(S.arrow([xc, y], [xc + 1.3, y], { color: K.blue, width: 3 })); })(i);
    /* lực trên mặt nghiêng: vectơ ngang P tách thành N, V */
    var vN = function () { var c = L * Math.cos(tb() * D), n = u(tb()); return [xc + c * n[0], Y + c * n[1]]; }, vV = function () { var s = L * Math.sin(tb() * D), n = u(tb() - 90); return [xc + s * n[0], Y + s * n[1]]; };
    var mR = S.arrow([xc, Y], [xc + L, Y], { color: K.white, width: 5 }), tR = S.tex([xc + L + 0.4, Y], 'P', { color: K.white });
    var mN = S.arrow([xc, Y], vN, { color: K.blue, width: 6 }), tN = S.tex(function () { var p = vN(); return [p[0] + 0.25, p[1] + 0.4]; }, 'N', { color: K.blue });
    var mV = S.arrow([xc, Y], vV, { color: K.orange, width: 6 }), tV = S.tex(function () { var p = vV(); return [p[0] + 0.35, p[1] - 0.35]; }, 'V', { color: K.orange });
    var c1 = S.tex([4.9, 3.2], 'A_\\theta = \\dfrac{A}{\\cos\\theta}', { color: K.red, size: 0.95 }), c2 = S.tex([4.9, 1.9], 'N = P\\cos\\theta', { color: K.blue }), c3 = S.tex([4.9, 1.2], 'V = P\\sin\\theta', { color: K.orange });
    var f1 = S.tex([5.3, -1.0], '\\sigma = \\frac{P}{A}\\cos^2\\theta', { color: K.blue }), f2 = S.tex([5.3, -2.5], '|\\tau| = \\frac{P}{2A}\\sin 2\\theta', { color: K.orange });
    /* đồ thị */
    var gx = -6.2, gw = 8.6, gy = -4, gh = 3.6, X = function (a) { return gx + gw * a / 90; }, fs = function (a) { return gy + gh * Math.pow(Math.cos(a * D), 2); }, ft = function (a) { return gy + gh * Math.sin(2 * a * D) / 2; };
    var ox = S.arrow([gx, gy], [gx + gw + 0.6, gy], { color: K.grey, width: 3 }), oy = S.arrow([gx, gy], [gx, gy + gh + 0.6], { color: K.grey, width: 3 }), moc = [0, 45, 90].map(function (a) { return S.tex([X(a), gy - 0.5], a + '^\\circ', { color: K.muted, size: 0.85 }); }).concat([S.tex([gx - 0.7, gy + gh], '\\sigma_0', { color: K.muted, size: 0.85 }), S.tex([gx - 0.8, gy + gh / 2], '\\sigma_0/2', { color: K.muted, size: 0.75 })]);
    var ve = function (f) { return function () { var P = [], m = Math.max(0.5, mx.s.v), k; for (k = 0; k <= 60; k++) P.push([X(m * k / 60), f(m * k / 60)]); return P; }; };
    var g1 = S.path(ve(fs), { color: K.blue, width: 5 }), g2 = S.path(ve(ft), { color: K.orange, width: 5 }), d1 = S.point(function () { return [X(th.s.v), fs(th.s.v)]; }, { color: K.blue, r: 6 }), d2 = S.point(function () { return [X(th.s.v), ft(th.s.v)]; }, { color: K.orange, r: 6 });
    var v45 = S.segment([X(45), gy], [X(45), gy + gh], { color: K.yellow, dash: 8, width: 2 });
    S.step('Thanh chịu kéo. Cắt <b>vuông góc</b> với trục: chỉ có ứng suất pháp $\\sigma_0 = P/A$.', [S.create(ca), S.create(trai, { delay: 0.5 }), S.create(mP, { delay: 0.9 }), S.write(tP, { delay: 1.2 }), S.create(cat, { delay: 1.4 }), S.create(ten, { delay: 1.9 })]);
    S.step('Bây giờ nghiêng mặt cắt đi. Góc $\\theta$ đo từ trục thanh tới <b>pháp tuyến</b> của mặt.', [S.fadeOut(ten), S.create([truc, phap], { delay: 0.5 }), S.show([goc]), S.set(th, { v: 35 }, { dur: 2, delay: 0.8 }), S.write([tg, so], { delay: 2 })]);
    S.step('Mặt nghiêng <b>dài hơn</b>, nên diện tích lớn hơn: $A_\\theta = A/\\cos\\theta$.', [S.indicate(cat), S.write(c1, { delay: 0.8 })]);
    S.step('Lực trên mặt cắt vẫn là $P$ nằm ngang. Tách thành $N$ vuông góc với mặt và $V$ nằm trong mặt.', [S.fadeOut([phap, tg, goc]), S.create(mR, { delay: 0.4 }), S.write(tR, { delay: 0.8 }), S.create([mN, mV], { delay: 1.4 }), S.write([tN, tV, c2, c3], { delay: 2 })]);
    S.step('Chia $N$ và $V$ cho $A_\\theta$ ta được hai ứng suất trên mặt nghiêng.', [S.write(f1), S.write(f2, { delay: 1 })]);
    S.step('Quét $\\theta$ từ $0^\\circ$ tới $90^\\circ$: $\\sigma$ giảm dần về 0, còn $\\tau$ tăng rồi lại giảm.', [S.set(th, { v: 0 }, { dur: 1 }), S.create([ox, oy], { delay: 0.3 }), S.write(moc, { delay: 0.6 }), S.show([g1, g2, d1, d2], { delay: 1.1 }), S.set(th, { v: 90 }, { dur: 5, delay: 1.5, ease: 'linear' }), S.set(mx, { v: 90 }, { dur: 5, delay: 1.5, ease: 'linear' })]);
    S.step('Tại $45^\\circ$, ứng suất tiếp lớn nhất và bằng <b>một nửa</b> $\\sigma_0$.', [S.create(v45), S.set(th, { v: 45 }, { dur: 1.8, delay: 0.3 }), S.indicate(f2, { delay: 2.2 })]);
    S.step('Thép dẻo yếu về trượt nên chảy theo mặt $45^\\circ$. Gang yếu về kéo nên gãy theo mặt $0^\\circ$.', [S.indicate(g2), S.indicate(g1, { delay: 1.4 })], { wait: 1.5 });
  }
});
