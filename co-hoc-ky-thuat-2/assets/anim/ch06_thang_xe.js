/* Hoạt hình ch06 bài 5: người leo thang rồi xe tải dồn tải ra cầu sau. */
GeoAnim.register('ch06_thang_xe', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180;
    var th = 60, c = Math.cos(th * D), sn = Math.sin(th * D), L = 5, Wt = 150, Wn = 700, mu = 0.25, k = 1.35, s = S.value(0.3);
    var max = mu * (Wt + Wn), F = function () { return (Wt * L / 2 + Wn * s.s.v) / (L * sn / c); }, sm = (max * L * sn / c - Wt * L / 2) / Wn;
    var truot = S.value(0);
    var O = [-6.8, -3.6], B = function () { return [O[0] + L * k * c + truot.s.v, O[1]]; };
    var T = function () { var x = L * k * c + truot.s.v, len = L * k; return [O[0], O[1] + Math.sqrt(Math.max(0, len * len - x * x))]; };
    var at = function (u) { var b = B(), t = T(); return [b[0] + (t[0] - b[0]) * u / L, b[1] + (t[1] - b[1]) * u / L]; };
    var tuong = S.segment(O, [O[0], 3.4], { color: K.grey, width: 6 }), san = S.segment(O, [0, -3.6], { color: K.grey, width: 4 });
    var thang = S.segment(B, T, { color: K.white, width: 7 });
    var nguoi = S.point(function () { return at(s.s.v); }, { color: K.purple, r: 11 });
    var mW = S.arrow(function () { return at(s.s.v); }, function () { var p = at(s.s.v); return [p[0], p[1] - 1.6]; }, { color: K.blue, width: 6 });
    var tW = S.tex(function () { var p = at(s.s.v); return [p[0] - 0.6, p[1] - 1.3]; }, 'W_n', { color: K.blue });
    var mF = S.arrow(function () { return [B()[0], -4]; }, function () { return [B()[0] - F() / 110, -4]; }, { color: K.orange, width: 6 });
    var tF = S.tex(function () { return [B()[0] + 0.6, -4.1]; }, 'F_1', { color: K.orange });
    var mN = S.arrow(T, function () { var t = T(); return [t[0] + F() / 110, t[1]]; }, { color: K.orange, width: 6 });
    var tN = S.tex(function () { var t = T(); return [t[0] + F() / 110 + 0.45, t[1] + 0.25]; }, 'N_2', { color: K.orange });
    /* thước đo ma sát */
    var x0 = 2, sc = 5 / 300, y = 1.2;
    var thanh = S.polygon(function () { var v = Math.min(F(), 300); return [[x0, y - 0.35], [x0 + v * sc, y - 0.35], [x0 + v * sc, y + 0.35], [x0, y + 0.35]]; }, { color: function () { return F() > max ? K.red : K.orange; }, fill: K.orange, fillOpacity: 0.55 });
    var vach = S.segment([x0 + max * sc, y - 0.7], [x0 + max * sc, y + 0.7], { color: K.yellow, width: 5 });
    var tm = S.tex([x0 + max * sc, y + 1.2], '\\mu_sN_1 = ' + S.fmt(max, 0), { color: K.yellow });
    var tv = S.tex([4.4, -0.2], function () { return 'F_1 = ' + S.fmt(F(), 0) + '\\text{ N}'; }, { color: K.orange });
    var ts2 = S.tex([4.4, -1.4], function () { return 's = ' + S.fmt(s.s.v, 2) + '\\text{ m}'; }, { color: K.purple });
    var ct = S.tex([3.8, 3.8], 'N_2 L\\sin\\theta = \\left(W_t\\tfrac L2 + W_ns\\right)\\cos\\theta', { color: K.white, size: 0.9 });
    var mWt = S.arrow(function () { return at(L / 2); }, function () { var p = at(L / 2); return [p[0], p[1] - 0.9]; }, { color: K.blue, width: 6 });
    var tWt = S.tex(function () { var p = at(L / 2); return [p[0] + 0.75, p[1] - 0.15]; }, 'W_t', { color: K.blue });
    var thangTat = [mWt, tWt, tuong, san, thang, nguoi, mW, tW, mF, tF, mN, tN, thanh, vach, tm, tv, ts2, ct];
    /* xe tải */
    var tx = S.value(0), X = function (p) { return [-2.5 + p[0] * 1.4, -2.6 + p[1] * 1.4]; };
    var than = S.polygon([[-1, 1.2], [2.5, 1.2], [2.5, 2.3], [3.5, 2.3], [4.6, 1.35], [4.6, 0.6], [-1, 0.6]].map(X), { color: K.white, fill: K.teal, fillOpacity: 0.25 });
    var b1 = S.circle(X([0, 0.42]), 0.59, { color: K.white }), b2 = S.circle(X([4, 0.42]), 0.59, { color: K.white });
    var dat = S.segment([-7, -2.6], [5, -2.6], { color: K.grey, width: 4 });
    var cap = S.arrow(X([-1, 1.2]), function () { var p = X([-1, 1.2]); return [p[0] - tx.s.v * 0.14 * Math.cos(25 * D), p[1] - tx.s.v * 0.14 * Math.sin(25 * D)]; }, { color: K.blue, width: 6, visible: function () { return tx.s.v > 0.5; } });
    var kk = Math.sin(25 * D) + 1.2 * Math.cos(25 * D), Nt = function () { return (30 * 2.4 - tx.s.v * kk) / 4; }, Ns = function () { return 30 + tx.s.v * Math.sin(25 * D) - Nt(); };
    var nA = function (px, f) { return S.arrow(function () { var p = X([px, 0]); return [p[0], p[1] - f() * 0.085]; }, X([px, 0]), { color: K.orange, width: 6 }); };
    var as = nA(0, Ns), at2 = nA(4, Nt);
    var ls = S.tex([-4.2, -4.2], function () { return 'N_s = ' + S.fmt(Ns(), 1); }, { color: K.orange }), lt = S.tex([5, -4.2], function () { return 'N_t = ' + S.fmt(Nt(), 1); }, { color: K.orange });
    var lT = S.tex([-5.2, 1.6], function () { return 'T = ' + S.fmt(tx.s.v, 1) + '\\text{ kN}'; }, { color: K.blue });
    var cn = S.tex([0, 3.6], function () { return 'T\\cos\\alpha = ' + S.fmt(tx.s.v * Math.cos(25 * D), 1) + ',\\quad \\mu_sN_s = ' + S.fmt(0.6 * Ns(), 1); }, { color: K.yellow });
    var Tm = 0.6 * 30 * 0.4 / (Math.cos(25 * D) - 0.6 * Math.sin(25 * D) - 0.6 * kk / 4);
    S.step('Thang $5$ m tựa tường nhẵn, sàn $\\mu_s = 0{,}25$. Một người $700$ N bắt đầu leo.', [S.create([tuong, san, thang]), S.show(nguoi, { delay: 0.8 }), S.create(mWt, { delay: 1 }), S.write(tWt, { delay: 1.4 }), S.create([mW, mF, mN], { delay: 1 }), S.write([tW, tF, tN], { delay: 1.4 })]);
    S.step('Ma sát sàn cần có bằng lực tường đẩy, tìm từ mômen quanh chân thang.', [S.write(ct), S.create(thanh, { delay: 0.8 }), S.create(vach, { delay: 1 }), S.write([tm, tv, ts2], { delay: 1.2 })]);
    S.step('Người leo lên: cánh tay đòn của $W_n$ dài ra, ma sát cần thiết tăng.', [S.set(s, { v: 1.4 }, { dur: 2.5, ease: 'linear' })]);
    S.step('Tới $s \\approx 2{,}09$ m, ma sát chạm trần: chân thang <b>sắp trượt</b>.', [S.set(s, { v: sm }, { dur: 2, ease: 'linear' }), S.indicate(vach, { color: K.yellow })]);
    S.step('Leo thêm một bậc, ma sát không đủ, thang trượt ra.', [S.set(s, { v: sm + 0.3 }, { dur: 0.6 }), S.set(truot, { v: 1.6 }, { dur: 1.8, delay: 0.7, ease: 'inOut' })]);
    S.step('Sang xe tải cầu sau chủ động. Chưa kéo, cầu sau đỡ $12$ kN.', [S.fadeOut(thangTat), S.create([dat, than, b1, b2], { delay: 0.8 }), S.create([as, at2], { delay: 1.4 }), S.write([ls, lt, lT], { delay: 1.8 })]);
    S.step('Cáp căng dần: đầu xe nhẹ đi, tải dồn về cầu sau nên trần ma sát cũng tăng.', [S.show(cap), S.write(cn), S.set(tx, { v: 10 }, { dur: 2.5 })]);
    S.step('Đến $T \\approx 16{,}9$ kN thì $T\\cos\\alpha = \\mu_sN_s$: bánh sau sắp quay trượt.', [S.set(tx, { v: Tm }, { dur: 2.2 }), S.indicate(cn, { color: K.yellow })], { wait: 1.5 });
  }
});
