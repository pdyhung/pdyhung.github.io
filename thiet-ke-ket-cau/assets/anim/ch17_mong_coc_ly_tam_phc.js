/* Hoạt hình ch17 bài 3: cọc ly tâm PHC — ma sát bên + sức chống mũi, hệ số an toàn, lực ép dừng, đài cọc */
GeoAnim.register('ch17_mong_coc_ly_tam_phc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    // ---- số liệu: cọc D600, u = 1,885 m, Ab = 0,283 m2 (địa tầng minh họa của bài)
    var u = 1.885, Ab = 0.283, gk = 1.75, gn = 1.15;
    var ls = [14, 10, 8], f = [6.25 * 3 * 0.6, 3.33 * 15, 3.33 * 25], Ri = [], Rf = 0, i;
    for (i = 0; i < 3; i++) { Ri.push(u * f[i] * ls[i]); Rf += Ri[i]; }
    var qb = 300 * 25, Rb = qb * Ab, Rcu = Rf + Rb;
    var Rck1 = Rcu / (gk * gn), Rck2 = 1.15 * Rcu / (gk * gn);
    // ---- đất nền (bên trái), 0,21 đơn vị / m
    var k = 0.21, gy = 3.6, xl = -7.2, xr = -1.6, px = -3.0, pw = 0.6;
    var ly = [gy, gy - ls[0] * k, gy - (ls[0] + ls[1]) * k, gy - (ls[0] + ls[1] + ls[2]) * k];
    var lc = [K.grey, K.yellow, K.orange], lt = ['\\text{sét } N = 3,\\ 14\\ \\text{m}', '\\text{cát } N = 15,\\ 10\\ \\text{m}', '\\text{cát } N = 25,\\ 8\\ \\text{m}'];
    var layers = [], ltx = [];
    for (i = 0; i < 3; i++) {
      layers.push(rect(xl, ly[i + 1], xr, ly[i], { color: lc[i], fill: lc[i], fillOpacity: 0.16, width: 1.5 }));
      ltx.push(S.tex([xl + 0.15, (ly[i] + ly[i + 1]) / 2 + (i === 0 ? 0.6 : 0.5)], lt[i], { color: lc[i], size: 0.75, anchor: 'left' }));
    }
    var gline = S.segment([xl, gy], [xr, gy], { color: K.white, width: 2.5 });
    var dv = S.value(0), tipTop = 4.55, tipEnd = ly[3] + 0.05;
    var pile = S.polygon(function () { var yt = tipTop + (tipEnd - tipTop) * dv.s.v; return [[px - pw / 2, tipTop], [px + pw / 2, tipTop], [px + pw / 2, yt], [px, yt - 0.25], [px - pw / 2, yt]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.35, width: 2.5 });
    var pname = S.tex([px, 4.85], '\\text{PHC D600}', { color: K.white, size: 0.7 });
    // ---- ma sát bên: mũi tên hướng lên, độ dài tỉ lệ f
    var fric = [], frt = [], mids = [];
    for (i = 0; i < 3; i++) {
      var ym = (ly[i] + ly[i + 1]) / 2, L = f[i] * 0.011 + 0.2; mids.push(ym);
      fric.push(S.arrow([px + 0.55, ym - L / 2], [px + 0.55, ym + L / 2], { color: K.blue, width: 3 }));
      fric.push(S.arrow([px - 0.55, ym - L / 2], [px - 0.55, ym + L / 2], { color: K.blue, width: 3 }));
      frt.push(S.tex([-0.9, ym], 'R_' + (i + 1) + ' = u\\,f\\,l = ' + S.fmt(Ri[i], 0), { color: K.blue, size: 0.8, anchor: 'left' }));
    }
    var fs = S.tex([-0.9, ly[3] - 0.45], 'R_f = ' + S.fmt(Rf, 0) + '\\ \\text{kN}', { color: K.blue, size: 0.95, anchor: 'left' });
    var tip = S.arrow([px, ly[3] - 1.3], [px, ly[3] - 0.2], { color: K.orange, width: 4 });
    var tipT = S.tex([-0.9, ly[3] - 1.3], 'R_b = q_b A_b = 7500 \\cdot 0{,}283 = ' + S.fmt(Rb, 0), { color: K.orange, size: 0.85, anchor: 'left' });
    // ---- cộng: thanh xếp chồng
    var bx0 = -0.9, bsc = 7.6 / Rcu, g = S.value(1), by = 1.4;
    var barF = S.polygon(function () { var L = Rf * bsc / g.s.v; return [[bx0, by - 0.4], [bx0 + L, by - 0.4], [bx0 + L, by + 0.4], [bx0, by + 0.4]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2.5 });
    var barB = S.polygon(function () { var a = Rf * bsc / g.s.v, L = Rb * bsc / g.s.v; return [[bx0 + a, by - 0.4], [bx0 + a + L, by - 0.4], [bx0 + a + L, by + 0.4], [bx0 + a, by + 0.4]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2.5 });
    var cu = S.tex([bx0, by + 1.1], 'R_{c,u} = R_f + R_b = ' + S.fmt(Rcu, 0) + '\\ \\text{kN}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var pf = S.tex([bx0, by - 1.0], '\\text{ma sát chiếm } ' + S.fmt(100 * Rf / Rcu, 0) + '\\ \\%', { color: K.muted, size: 0.8, anchor: 'left' });
    var ck = S.tex([bx0, by + 1.1], function () { return 'R_{c,k} = \\dfrac{R_{c,u}}{\\gamma_k\\gamma_n} = \\dfrac{' + S.fmt(Rcu, 0) + '}{' + S.fmt(g.s.v, 2) + '} = ' + S.fmt(Rcu / g.s.v, 0); }, { color: K.yellow, size: 0.95, anchor: 'left' });
    var ck2 = S.tex([bx0, by - 1.4], '\\gamma_k = 1{,}75,\\ \\gamma_n = 1{,}15;\\ \\ \\text{nhóm cọc } \\gamma_0 = 1{,}15 \\Rightarrow ' + S.fmt(Rck2, 0), { color: K.muted, size: 0.78, anchor: 'left' });
    // ---- lực ép dừng
    var Ptk = 2200, Pmin = 2 * Ptk, Pmax = 2.25 * Ptk, gx = 2.4, gsc = 8 / 5500, gb = -4.2, fv = S.value(0);
    var gauge = rect(gx, gb, gx + 0.9, gb + 5500 * gsc, { color: K.grey, width: 2 });
    var gfill = S.polygon(function () { var h = fv.s.v * gsc; return [[gx, gb], [gx + 0.9, gb], [gx + 0.9, gb + h], [gx, gb + h]]; },
      { color: function () { return fv.s.v >= Pmin ? K.green : K.orange; }, fill: function () { return fv.s.v >= Pmin ? K.green : K.orange; }, fillOpacity: 0.5, width: 2.5 });
    function gl(P, c, t, dsh) {
      return [S.segment([gx - 0.2, gb + P * gsc], [gx + 1.1, gb + P * gsc], { color: c, width: 2.5, dash: dsh }), S.tex([gx + 1.3, gb + P * gsc], t, { color: c, size: 0.85, anchor: 'left' })];
    }
    var gP = gl(Ptk, K.white, 'P_{tk} = 2200', 0), gm = gl(Pmin, K.yellow, 'P_{min} = 2{,}00\\,P_{tk} = ' + S.fmt(Pmin, 0), 0), gM = gl(Pmax, K.red, 'P_{max} = 2{,}25\\,P_{tk} = ' + S.fmt(Pmax, 0), 6);
    var gtt = S.text([2.9, 4.4], 'lực ép (kN)', { color: K.muted, size: 0.85 });
    var gnote = S.text([-3.7, 4.55], 'ép đến lúc đạt P_min', { color: K.muted, size: 0.8 });
    // ---- đài cọc (mặt bằng), 0,0016 đơn vị / mm
    var d = 0.0016, rp = 300 * d, c2 = [-4.2, 0.1], c3 = [2.9, 0.0];
    var r2 = rect(c2[0] - 550 * d, c2[1] - 1450 * d, c2[0] + 550 * d, c2[1] + 1450 * d, { color: K.yellow, fill: K.yellow, fillOpacity: 0.1, width: 2.5 });
    var h3 = 1800 * Math.sin(Math.PI / 3), b3y = c3[1] - h3 * d / 2;
    var r3 = rect(c3[0] - 1450 * d, b3y - 550 * d, c3[0] + 1450 * d, b3y + h3 * d + 550 * d, { color: K.yellow, fill: K.yellow, fillOpacity: 0.1, width: 2.5 });
    var pl = [S.circle([c2[0], c2[1] - 900 * d], rp, { color: K.white, fill: K.white, fillOpacity: 0.4, width: 2.5 }), S.circle([c2[0], c2[1] + 900 * d], rp, { color: K.white, fill: K.white, fillOpacity: 0.4, width: 2.5 }),
      S.circle([c3[0] - 900 * d, b3y], rp, { color: K.white, fill: K.white, fillOpacity: 0.4, width: 2.5 }), S.circle([c3[0] + 900 * d, b3y], rp, { color: K.white, fill: K.white, fillOpacity: 0.4, width: 2.5 }),
      S.circle([c3[0], b3y + h3 * d], rp, { color: K.white, fill: K.white, fillOpacity: 0.4, width: 2.5 })];
    var n2 = S.text([c2[0], 3.2], '2PA: 2 cọc D600', { color: K.yellow, size: 0.95 }), n3 = S.text([c3[0], 3.2], '3PA: 3 cọc D600', { color: K.yellow, size: 0.95 });
    var e2 = S.tex([c2[0], -3.5], '1800 + 2 \\cdot 550 = ' + S.fmt(1800 + 1100, 0) + '\\ \\text{mm}', { color: K.white, size: 0.85 });
    var e3 = S.tex([c3[0], -3.5], '1800\\sin 60^\\circ + 2 \\cdot 550 = ' + S.fmt(h3 + 1100, 0) + '\\ \\text{mm}', { color: K.white, size: 0.85 });
    var e4 = S.text([0, -4.4], 'tim cọc cách nhau 3D = 1800 mm, mép đài cách tâm cọc 550 mm', { color: K.muted, size: 0.85 });
    // ---- tổng kết
    var s1 = S.tex([0, 2.4], 'R_{c,u} = R_f + R_b', { color: K.blue, size: 1.4 });
    var s2 = S.tex([0, 1.0], 'R_{c,k} = \\dfrac{\\gamma_0\\,R_{c,u}}{\\gamma_n\\,\\gamma_k}', { color: K.yellow, size: 1.3 });
    var s3 = S.tex([0, -0.7], 'P_{min} = 2{,}00\\,P_{tk},\\quad P_{max} = 2{,}25\\,P_{tk}', { color: K.orange, size: 1 });

    S.step('Nền đất yếu sâu, hồ sơ dùng <b>cọc ly tâm PHC</b>. Ta ép cọc D600 xuyên qua các lớp: sét, rồi cát chặt dần.',
      [S.create([gline].concat(layers), { delay: 0.1 }), S.fadeIn(ltx, { delay: 0.7 }), S.fadeIn(pname, { delay: 0.8 }), S.fadeIn(pile, { delay: 0.8 }), S.set(dv, { v: 1, dur: 3, delay: 1.2, ease: 'inOut' })]);
    S.step('<b>Ma sát bên</b>: mỗi lớp cho $f_i$ (sét $6{,}25N\\alpha_p f_L$; cát $3{,}33N$), nên $R_f = u \\sum f_i l_i$ — cát chặt cho nhiều nhất.',
      [S.lag(S.create(fric), 0.3, 0.2), S.lag(S.write(frt), 0.35, 0.6), S.write(fs, { delay: 2.2 })], { wait: 1 });
    S.step('<b>Sức chống mũi</b>: mũi cọc nằm trong cát $N = 25$, $q_b = 300N = 7500$ kPa nên $R_b = q_b A_b$.',
      [S.create(tip), S.write(tipT, { delay: 0.6 })]);
    S.step('Cộng lại: <b>sức chịu tải cực hạn</b> $R_{c,u} = R_f + R_b$. Trong thanh này, ma sát là phần lớn.',
      [S.fadeOut(frt.concat([fs, tipT]), { dur: 0.4 }), S.fadeIn([barF, barB], { delay: 0.4 }), S.write(cu, { delay: 0.7 }), S.fadeIn(pf, { delay: 1.4 })], { wait: 1 });
    S.step('Chia cho hệ số an toàn $\\gamma_k\\gamma_n = 1{,}75 \\cdot 1{,}15 \\approx 2{,}01$ ta được <b>sức chịu tải đặc trưng</b> $R_{c,k}$ dùng để thiết kế.',
      [S.fadeOut([cu, pf], { dur: 0.3 }), S.fadeIn(ck, { delay: 0.3 }), S.set(g, { v: gk * gn, dur: 2.2, delay: 0.6, ease: 'inOut' }), S.fadeIn(ck2, { delay: 2.6 })], { wait: 1 });
    S.step('Khi thi công, ép đến <b>lực ép dừng</b>: tối thiểu $P_{min} = 2{,}00P_{tk}$, và không vượt $P_{max} = 2{,}25P_{tk}$. Với $P_{tk} = 2200$ kN: $4400$ và $4950$ kN.',
      [S.fadeOut([barF, barB, ck, ck2].concat(fric, tip), { dur: 0.4 }), S.create(gauge, { delay: 0.4 }), S.fadeIn(gtt, { delay: 0.5 }), S.fadeIn([gfill], { delay: 0.5 }), S.write(gP, { delay: 0.8 }),
        S.set(fv, { v: 4500, dur: 3, delay: 1.2, ease: 'linear' }), S.write(gm, { delay: 2.2 }), S.write(gM, { delay: 2.6 })], { wait: 1 });
    S.step('Cọc nằm trong <b>đài</b>. Kích thước đài suy từ khoảng cách cọc: hai cọc $1800 + 2 \\cdot 550 = 2900$ mm; ba cọc cao $1800\\sin 60^\\circ + 1100 \\approx 2660$ mm.',
      [S.fadeOut([gauge, gfill, gtt].concat(gP, gm, gM, layers, ltx, [gline, pile, pname]), { dur: 0.5 }), S.create([r2, r3], { delay: 0.6 }), S.fadeIn(pl, { delay: 1 }), S.fadeIn([n2, n3], { delay: 1.2 }),
        S.write([e2, e3], { delay: 1.8 }), S.fadeIn(e4, { delay: 2.6 })], { wait: 1 });
    S.step('Tóm lại: đất cho $R_{c,u} = R_f + R_b$, chia hệ số an toàn thành $R_{c,k}$, ép dừng theo $P_{min}$, $P_{max}$, rồi bố trí đài theo khoảng cách cọc.',
      [S.fadeOut([r2, r3, n2, n3, e2, e3, e4].concat(pl), { dur: 0.4 }), S.lag(S.write([s1, s2, s3]), 0.4, 0.5), S.indicate(s2, { delay: 2 })], { wait: 1.5 });
  }
});
