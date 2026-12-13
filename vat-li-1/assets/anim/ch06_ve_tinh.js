/* Hoạt hình ch06 bài 6: vệ tinh — v = √(GM/r), T = 2π√(r³/GM), Kepler III, năng lượng E = −GMm/2r, quỹ đạo elip, vệ tinh địa tĩnh */
GeoAnim.register('ch06_ve_tinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var G = 6.67e-11, ME = 5.97e24, RE = 6.37e6, GM = G * ME, PI = Math.PI;
    var sci = function (x, d) { var e = Math.floor(Math.log10(Math.abs(x))); return S.fmt(x / Math.pow(10, e), d) + '\\cdot 10^{' + e + '}'; };
    var sc = 0.3 / 1e6, C = [-1.6, 0.4];                          // 0,3 đơn vị cho mỗi 10^6 m
    var r1 = 7e6, r2 = 14e6, m = 1000;
    var v1 = Math.sqrt(GM / r1), v2 = Math.sqrt(GM / r2), T1 = 2 * PI * Math.sqrt(r1 * r1 * r1 / GM), T2 = 2 * PI * Math.sqrt(r2 * r2 * r2 / GM);
    var Kn = GM * m / (2 * r1), Un = -GM * m / r1, En = Kn + Un;
    var tv = S.value(0);                                          // thời gian tính bằng số chu kì T1
    var pos = function (c, r, a) { return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
    var a1 = function () { return PI / 2 + 2 * PI * tv.s.v; };
    var a2 = function () { return PI / 2 + 2 * PI * tv.s.v * T1 / T2; };
    var earth = S.circle(C, RE * sc, { color: K.teal, width: 3, fill: K.teal, fillOpacity: 0.3 });
    var eL = S.tex([C[0], C[1] + 0.8], '\\text{Trái Đất}', { color: K.teal, size: 0.6 });
    var orb1 = S.circle(C, r1 * sc, { color: K.grey, width: 1.8, dash: 6 });
    var sat1 = S.point(function () { return pos(C, r1 * sc, a1()); }, { color: K.white, r: 7 });
    var Fv = S.arrow(function () { return pos(C, r1 * sc, a1()); }, function () { return pos(C, r1 * sc - 1.0, a1()); }, { color: K.red, width: 4 });
    var Fl = S.tex(function () { return pos(C, r1 * sc - 1.35, a1() + 0.15); }, '\\vec F', { color: K.red, size: 0.85 });
    var vv = S.arrow(function () { return pos(C, r1 * sc, a1()); }, function () { var p = pos(C, r1 * sc, a1()), a = a1() + PI / 2; return [p[0] + 1.1 * Math.cos(a), p[1] + 1.1 * Math.sin(a)]; }, { color: K.blue, width: 4 });
    var vl = S.tex(function () { var p = pos(C, r1 * sc, a1()), a = a1() + PI / 2; return [p[0] + 1.5 * Math.cos(a) + 0.2 * Math.cos(a1()), p[1] + 1.5 * Math.sin(a) + 0.2 * Math.sin(a1())]; }, '\\vec v', { color: K.blue, size: 0.85 });
    var tF = S.tex([3.4, 3.9], '\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}', { color: K.red, size: 0.95, anchor: 'left' });
    var tv1 = S.tex([3.4, 2.5], 'v = \\sqrt{\\dfrac{GM}{r}} = ' + S.fmt(v1 / 1000, 2) + '\\text{ km/s}', { color: K.blue, size: 0.9, anchor: 'left' });
    var tT = S.tex([3.4, 1.3], 'T = \\dfrac{2\\pi r}{v} = 2\\pi\\sqrt{\\dfrac{r^3}{GM}} = ' + S.fmt(T1 / 60, 1) + '\\text{ phút}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var tNote = S.text([3.4, 0.3], 'Không phụ thuộc khối lượng $m$.', { color: K.muted, size: 0.8, anchor: 'left' });
    var orb2 = S.circle(C, r2 * sc, { color: K.grey, width: 1.8, dash: 6 });
    var sat2 = S.point(function () { return pos(C, r2 * sc, a2()); }, { color: K.orange, r: 7 });
    var k1 = S.tex([2.7, 3.9], 'r_2 = 2r_1 \\Rightarrow v_2 = ' + S.fmt(v2 / 1000, 2) + '\\text{ km/s}', { color: K.orange, size: 0.72, anchor: 'left' });
    var k2 = S.tex([2.7, 2.9], 'T_2 = ' + S.fmt(T2 / T1, 2) + '\\,T_1 = 2^{3/2}T_1', { color: K.orange, size: 0.85, anchor: 'left' });
    var k3 = S.tex([3.4, 1.5], '\\dfrac{T_1^2}{r_1^3} = ' + sci(T1 * T1 / Math.pow(r1, 3), 3), { color: K.white, size: 0.8, anchor: 'left' });
    var k4 = S.tex([3.4, 0.4], '\\dfrac{T_2^2}{r_2^3} = ' + sci(T2 * T2 / Math.pow(r2, 3), 3), { color: K.white, size: 0.8, anchor: 'left' });
    var k5 = S.tex([3.4, -0.9], '\\dfrac{T^2}{a^3} = \\dfrac{4\\pi^2}{GM}', { color: K.yellow, size: 0.95, anchor: 'left' });
    /* năng lượng */
    var y0 = 0.5, bs = 0.05e-9, bx = [4.3, 5.6, 6.9];
    var bar = function (x, val, col) { return S.polygon([[x - 0.4, y0], [x + 0.4, y0], [x + 0.4, y0 + val * bs], [x - 0.4, y0 + val * bs]], { color: col, fill: col, fillOpacity: 0.4, width: 2.5 }); };
    var base0 = S.segment([3.6, y0], [7.7, y0], { color: K.grey, width: 2 });
    var bK = bar(bx[0], Kn, K.red), bU = bar(bx[1], Un, K.purple), bE = bar(bx[2], En, K.yellow);
    var lK = S.tex([bx[0], y0 + Kn * bs + 0.45], 'K', { color: K.red, size: 0.95 });
    var lU = S.tex([bx[1], y0 + Un * bs - 0.5], 'U', { color: K.purple, size: 0.95 });
    var lE = S.tex([bx[2], y0 + En * bs - 0.5], 'E', { color: K.yellow, size: 0.95 });
    var e1 = S.tex([3.4, 4.5], 'm = 1000\\text{ kg},\\ r = 7\\cdot 10^6\\text{ m}', { color: K.muted, size: 0.75, anchor: 'left' });
    var e2 = S.tex([3.4, 3.7], 'K = \\dfrac{GMm}{2r} = ' + S.fmt(Kn / 1e9, 1) + '\\text{ GJ}', { color: K.red, size: 0.8, anchor: 'left' });
    var e3 = S.tex([-7.6, 4.2], 'U = -\\dfrac{GMm}{r} = ' + S.fmt(Un / 1e9, 1) + '\\text{ GJ}', { color: K.purple, size: 0.85, anchor: 'left' });
    var e4 = S.tex([-7.6, -3.9], 'E = K + U = -\\dfrac{GMm}{2r} = ' + S.fmt(En / 1e9, 1) + '\\text{ GJ}', { color: K.yellow, size: 0.95, anchor: 'left' });
    /* quỹ đạo elip: r_p = 7·10^6 m, v_p = 9 km/s */
    var vp = 9000, lam = vp * vp * r1 / GM, ra = r1 * lam / (2 - lam), va = r1 * vp / ra, a = (r1 + ra) / 2, ecc = (ra - r1) / (ra + r1), Tel = 2 * PI * Math.sqrt(a * a * a / GM);
    var A = a * sc, Bb = A * Math.sqrt(1 - ecc * ecc);
    var ellPt = function (E) { return [C[0] + A * (Math.cos(E) - ecc), C[1] + Bb * Math.sin(E)]; };
    var kep = function (M) { var E = M; for (var i = 0; i < 12; i++) E = E - (E - ecc * Math.sin(E) - M) / (1 - ecc * Math.cos(E)); return E; };
    var ellPts = []; for (var i = 0; i <= 120; i++) ellPts.push(ellPt(2 * PI * i / 120));
    var ell = S.path(ellPts, { color: K.grey, width: 1.8, dash: 6 });
    var tw = S.value(0);
    var sat3 = S.point(function () { return ellPt(kep(2 * PI * tw.s.v / (Tel / T1))); }, { color: K.white, r: 7 });
    var vpA = S.arrow(ellPt(0), [ellPt(0)[0], ellPt(0)[1] + vp / 1000 * 0.25], { color: K.blue, width: 4 });
    var vaA = S.arrow(ellPt(PI), [ellPt(PI)[0], ellPt(PI)[1] - va / 1000 * 0.25], { color: K.blue, width: 4 });
    var lp = S.tex([ellPt(0)[0] + 1.0, ellPt(0)[1] + 1.0], 'v_p = 9\\text{ km/s}', { color: K.blue, size: 0.8 });
    var la = S.tex([ellPt(PI)[0] + 0.2, ellPt(PI)[1] - 1.9], 'v_a', { color: K.blue, size: 0.9 });
    var lpe = S.tex([ellPt(0)[0] + 0.5, C[1] - 0.45], 'r_p', { color: K.green, size: 0.85 });
    var rpS = S.segment(C, ellPt(0), { color: K.green, width: 2.5 });
    var raS = S.segment(C, ellPt(PI), { color: K.green, width: 2.5 });
    var lae = S.tex([C[0] - 2.8, C[1] - 0.45], 'r_a', { color: K.green, size: 0.85 });
    var g1 = S.tex([3.4, 4.0], 'r_pv_p = r_av_a', { color: K.orange, size: 0.95, anchor: 'left' });
    var g2 = S.tex([3.4, 2.9], 'r_a = ' + S.fmt(ra / 1e6, 1) + '\\cdot 10^6\\text{ m}', { color: K.green, size: 0.85, anchor: 'left' });
    var g3 = S.tex([3.4, 1.9], 'v_a = ' + S.fmt(va / 1000, 2) + '\\text{ km/s}', { color: K.blue, size: 0.85, anchor: 'left' });
    var g4 = S.tex([3.4, 0.7], 'E = -\\dfrac{GMm}{2a}', { color: K.yellow, size: 0.8, anchor: 'left' });
    /* vệ tinh địa tĩnh (tỉ lệ khác: 0,1 đơn vị cho mỗi 10^6 m) */
    var Tg = 86164, rg = Math.pow(GM * Tg * Tg / (4 * PI * PI), 1 / 3), vg = 2 * PI * rg / Tg, sg = 0.1 / 1e6, C2 = [-3.4, 0.3];
    var tg = S.value(0);
    var ang = function () { return PI / 2 + 2 * PI * tg.s.v; };
    var earth2 = S.circle(C2, RE * sg, { color: K.teal, width: 3, fill: K.teal, fillOpacity: 0.3 });
    var orbg = S.circle(C2, rg * sg, { color: K.grey, width: 1.8, dash: 6 });
    var satg = S.point(function () { return pos(C2, rg * sg, ang()); }, { color: K.white, r: 7 });
    var city = S.point(function () { return pos(C2, RE * sg, ang()); }, { color: K.yellow, r: 5 });
    var link = S.segment(function () { return pos(C2, RE * sg, ang()); }, function () { return pos(C2, rg * sg, ang()); }, { color: K.yellow, width: 1.8, dash: 5 });
    var h1 = S.tex([1.6, 3.9], 'T = 86\\,164\\text{ s} \\approx 24\\text{ h}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var h2 = S.tex([1.6, 2.7], 'r = \\Big(\\dfrac{GMT^2}{4\\pi^2}\\Big)^{1/3} = ' + S.fmt(rg / 1e6, 1) + '\\cdot 10^6\\text{ m}', { color: K.green, size: 0.85, anchor: 'left' });
    var h3 = S.tex([1.6, 1.4], 'h = r - R_E \\approx ' + S.fmt((rg - RE) / 1e3, 0) + '\\text{ km}', { color: K.green, size: 0.85, anchor: 'left' });
    var h4 = S.tex([1.6, 0.4], 'v = 2\\pi r/T = ' + S.fmt(vg / 1000, 2) + '\\text{ km/s}', { color: K.blue, size: 0.85, anchor: 'left' });
    var fin = S.tex([-7.6, 4.2], 'v = \\sqrt{GM/r},\\quad T = 2\\pi\\sqrt{r^3/GM},\\quad E = -\\dfrac{GMm}{2r}', { color: K.yellow, size: 1.0, anchor: 'left' });
    var fin2 = S.tex([-7.6, 2.6], '\\dfrac{T^2}{a^3} = \\dfrac{4\\pi^2}{GM},\\quad r_pv_p = r_av_a', { color: K.yellow, size: 1.0, anchor: 'left' });

    S.step('Vệ tinh không có động cơ mà vẫn không rơi xuống: nó đang <b>rơi tự do</b> mãi quanh Trái Đất, vì đường rơi cong theo đúng độ cong của mặt đất.',
      [S.create(earth), S.write(eL, { delay: 0.5 }), S.create(orb1, { delay: 0.7, dur: 1.5 }), S.fadeIn(sat1, { delay: 1.6 }), S.set(tv, { v: 0.4, dur: 3, delay: 1.2, ease: 'linear' })]);
    S.step('Chỉ có lực hấp dẫn $\\vec F$ (hướng tâm) tác dụng: $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, suy ra $v = \\sqrt{GM/r}$. Với $r = 7\\cdot 10^6$ m: $v \\approx 7{,}54$ km/s.',
      [S.create([Fv, vv]), S.write([Fl, vl], { delay: 0.5 }), S.write(tF, { delay: 0.8 }), S.write(tv1, { delay: 1.6 }), S.set(tv, { v: 1.0, dur: 5, ease: 'linear' })]);
    S.step('Đi một vòng $2\\pi r$ hết chu kì $T = 2\\pi\\sqrt{r^3/GM} \\approx 96{,}6$ phút. $v$ và $T$ không phụ thuộc khối lượng vệ tinh.',
      [S.write(tT), S.write(tNote, { delay: 0.8 }), S.set(tv, { v: 2.0, dur: 6, ease: 'linear' })]);
    S.step('Quỹ đạo cao gấp đôi ($r_2 = 2r_1$): vệ tinh bay <b>chậm hơn</b> và chu kì dài hơn, $T_2 = 2^{3/2}T_1 \\approx 2{,}83T_1$.',
      [S.fadeOut([tF, tv1, tT, tNote, Fv, vv, Fl, vl], { dur: 0.5 }), S.create(orb2, { delay: 0.5 }), S.fadeIn(sat2, { delay: 1 }), S.write([k1, k2], { delay: 1.2 }), S.set(tv, { v: 4.0, dur: 8, ease: 'linear' })]);
    S.step('Hai quỹ đạo cho cùng một tỉ số: $T^2/a^3 = 4\\pi^2/GM$ — <b>định luật III Kepler</b>.',
      [S.write([k3, k4], { delay: 0.2 }), S.lag(S.write(k5), 0.3, 1.2), S.indicate(k5, { delay: 2 })], { wait: 1.5 });
    S.step('Năng lượng ($m = 1000$ kg, $r = 7\\cdot 10^6$ m): $K = \\dfrac{GMm}{2r}$ dương, $U = -\\dfrac{GMm}{r}$ âm, nên $E = -K$ âm: vệ tinh bị "trói" vào Trái Đất.',
      [S.fadeOut([k1, k2, k3, k4, k5, orb2, sat2], { dur: 0.5 }), S.fadeIn([base0, e1], { delay: 0.5 }), S.create([bK, bU, bE], { delay: 0.8 }), S.write([lK, lU, lE], { delay: 1.4 }), S.write(e2, { delay: 1.2 }), S.write(e3, { delay: 1.8 }), S.write(e4, { delay: 2.4 }), S.set(tv, { v: 4.5, dur: 4, ease: 'linear' })]);
    S.step('Tăng tốc ở cận điểm lên $9$ km/s (lớn hơn $7{,}54$): quỹ đạo thành <b>elip</b>. Bảo toàn mômen động lượng $r_pv_p = r_av_a$: ở viễn điểm vệ tinh chậm hơn nhiều.',
      [S.fadeOut([orb1, sat1, base0, e1, e2, e3, e4, bK, bU, bE, lK, lU, lE], { dur: 0.6 }), S.create(ell, { delay: 0.6, dur: 1.5 }), S.fadeIn([sat3, rpS, raS, lpe, lae], { delay: 1.2 }), S.create([vpA, vaA], { delay: 1.8 }), S.write([lp, la], { delay: 2.2 }), S.write([g1, g2, g3, g4], { delay: 2.5 }), S.set(tw, { v: 1.2, dur: 6, delay: 1.2, ease: 'linear' })]);
    S.step('Vệ tinh <b>địa tĩnh</b> có chu kì đúng bằng chu kì tự quay của Trái Đất ($24$ h): $r = (GMT^2/4\\pi^2)^{1/3}$ nên luôn nằm trên đỉnh đầu cùng một điểm.',
      [S.fadeOut([ell, sat3, rpS, raS, lpe, lae, vpA, vaA, lp, la, g1, g2, g3, g4, earth, eL], { dur: 0.6 }), S.create([earth2, orbg], { delay: 0.7 }), S.fadeIn([satg, city, link], { delay: 1.2 }), S.write([h1, h2, h3, h4], { delay: 1.4 }), S.set(tg, { v: 1.5, dur: 7, delay: 1.2, ease: 'linear' })]);
    S.step('<b>Tổng kết:</b> quỹ đạo càng cao thì vệ tinh càng chậm, chu kì càng dài; $E < 0$ và elip bảo toàn $L$ cùng $E$.',
      [S.fadeOut([earth2, orbg, satg, city, link, h1, h2, h3, h4], { dur: 0.6 }), S.write(fin, { delay: 0.7 }), S.write(fin2, { delay: 1.2 }), S.indicate(fin, { delay: 2 })], { wait: 1.5 });
  }
});
