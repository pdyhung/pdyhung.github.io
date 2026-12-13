/* Hoạt hình ch03 b2: tĩnh tải DC, DW trên dải bản 1 m — mô men dải liên tục, wS^2/10, phần hẫng */
GeoAnim.register('ch03_noi_luc_tinh_tai_ban', {
  bbox: [-1.2, 5.2, 10, -2.8],
  build: function (S, K) {
    var L = 2.2, N = 4, gc = 24.5, gp = 22.5, ts = 0.2, tp = 0.075, de = 1.1, Pb = 7.5, cb = 0.25;
    var wdc = ts * gc, wdw = tp * gp, w = wdc + wdw, i;
    var q = w * L * L / 2;
    /* phương trình ba mô men (EI không đổi): M(i-1) + 4 M(i) + M(i+1) = -wL^2/2; đối xứng M1 = M3 */
    var M1 = -3 * q / 14, M2 = -q - 4 * M1, Ms = [0, M1, M2, M1, 0];
    function Mx(s, x) { return Ms[s - 1] * (1 - x / L) + Ms[s] * x / L + w * x * (L - x) / 2; }
    function Mtot(X) { var s = Math.min(N, Math.floor(X / L) + 1); return Mx(s, X - (s - 1) * L); }
    var k = 0.25, y0 = -0.2, yb = 1.5;
    var pts = []; for (i = 0; i <= 176; i++) { var X = i * 0.05; pts.push([X, y0 - k * Mtot(X)]); }
    var argmax = function (s) { var b = 0, bx = 0; for (var x = 0; x <= L; x += 0.01) { var m = Mx(s, x); if (m > b) { b = m; bx = x; } } return [(s - 1) * L + bx, b]; };
    var P1 = argmax(1), P2 = argmax(2);
    var slab = S.polygon([[0, yb], [N * L, yb], [N * L, yb + 0.4], [0, yb + 0.4]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 });
    var over = S.polygon([[0, yb + 0.4], [N * L, yb + 0.4], [N * L, yb + 0.55], [0, yb + 0.55]], { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var tDC = S.tex([2.2, 3.7], 'w_{DC} = 0{,}200 \\times 24{,}5 = ' + S.fmt(wdc, 2) + '\\ \\text{kN/m}^2', { color: K.blue, size: 0.9 });
    var tDW = S.tex([6.8, 3.7], 'w_{DW} = 0{,}075 \\times 22{,}5 = ' + S.fmt(wdw, 2), { color: K.orange, size: 0.9 });
    var sup = []; for (i = 0; i <= N; i++) sup.push(S.polygon([[i * L, yb], [i * L - 0.2, yb - 0.4], [i * L + 0.2, yb - 0.4]], { color: K.white, fill: K.white, fillOpacity: 0.2, width: 2 }));
    var arrows = []; for (i = 0; i <= 17; i++) arrows.push(S.arrow([0.1 + i * 0.5, 3.3], [0.1 + i * 0.5, yb + 0.62], { color: K.red, width: 2 }));
    var tW = S.tex([4.4, 3.65], 'w = w_{DC} + w_{DW} = ' + S.fmt(w, 2) + '\\ \\text{kN/m}', { color: K.red, size: 0.95 });
    var base = S.segment([0, y0], [N * L, y0], { color: K.muted, width: 1.5, dash: 5 });
    var mdiag = S.path(pts, { color: K.green, width: 3.5 });
    var pB = S.point([L, y0 - k * M1], { color: K.green, r: 5, label: 'M_B = ' + S.fmt(M1, 2), labelDir: [0, 0.5] });
    var pC = S.point([2 * L, y0 - k * M2], { color: K.green, r: 5, label: 'M_C = ' + S.fmt(M2, 2), labelDir: [0, 0.5] });
    var pm1 = S.point([P1[0], y0 - k * P1[1]], { color: K.green, r: 5, label: 'M^{+}_1 = ' + S.fmt(P1[1], 2), labelDir: [-0.1, -0.55] });
    var pm2 = S.point([P2[0], y0 - k * P2[1]], { color: K.green, r: 5, label: 'M^{+}_2 = ' + S.fmt(P2[1], 2), labelDir: [0, -0.55] });
    var appr = w * L * L / 10;
    var l1 = S.segment([0, y0 - k * appr], [N * L, y0 - k * appr], { color: K.yellow, width: 2, dash: 8 });
    var l2 = S.segment([0, y0 + k * appr], [N * L, y0 + k * appr], { color: K.yellow, width: 2, dash: 8 });
    var tAp = S.tex([4.4, -2.1], 'M \\approx \\dfrac{wS^2}{10} = \\dfrac{' + S.fmt(w, 2) + ' \\times ' + S.fmt(L, 1) + '^2}{10} = ' + S.fmt(appr, 2) + '\\ \\text{kN·m/m}', { color: K.yellow, size: 1.05 });
    var tUnit = S.text([9.8, y0 + 0.28], 'kN·m/m', { color: K.green, size: 0.75, anchor: 'right' });
    /* phần hẫng, vẽ ở tỉ lệ x4 */
    var sc = 4, ox = 1.2, yh = 1.2;
    var wall = S.polygon([[ox - 0.5, yh - 1.6], [ox, yh - 1.6], [ox, yh + 1.6], [ox - 0.5, yh + 1.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var cant = S.polygon([[ox, yh], [ox + de * sc, yh], [ox + de * sc, yh + 0.3], [ox, yh + 0.3]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2.5 });
    var ca = []; for (i = 0; i < 8; i++) ca.push(S.arrow([ox + 0.3 + i * 0.5, yh + 1.5], [ox + 0.3 + i * 0.5, yh + 0.35], { color: K.blue, width: 2 }));
    var xb = ox + (de - cb) * sc;
    var pbA = S.arrow([xb, yh + 1.6], [xb, yh + 0.35], { color: K.red, width: 4 });
    var pbL = S.tex([xb + 0.2, yh + 1.5], 'P_b = 7{,}5\\ \\text{kN/m}', { color: K.red, size: 0.8, anchor: 'left' });
    var wL = S.tex([ox + 1.5, yh + 1.85], 'w_{DC} = ' + S.fmt(wdc, 2), { color: K.blue, size: 0.8 });
    var Mh = wdc * de * de / 2 + Pb * (de - cb);
    var tH = S.tex([5.3, -1.0], 'M_{DC,h} = \\dfrac{w_{DC}\\,d_e^2}{2} + P_b (d_e - c_b)', { color: K.white, size: 0.95 });
    var tH2 = S.tex([5.3, -1.9], '= ' + S.fmt(wdc * de * de / 2, 2) + ' + ' + S.fmt(Pb * (de - cb), 2) + ' = ' + S.fmt(Mh, 2) + '\\ \\text{kN·m/m}', { color: K.yellow, size: 1.05 });
    var all1 = [slab, over, tDC, tDW, tW, base, mdiag, pB, pC, pm1, pm2, l1, l2, tAp, tUnit].concat(sup, arrows);

    S.step('Trên mỗi mét vuông bản có hai tĩnh tải: bản bê tông $w_{DC} = t_s\\gamma_c$ và lớp phủ $w_{DW} = t_p\\gamma_p$.',
      [S.create(slab, { dur: 1 }), S.create(over, { delay: 0.8 }), S.write(tDC, { delay: 1.2 }), S.write(tDW, { delay: 2 })]);
    S.step('Dải bản rộng 1 m là <b>dầm liên tục 4 nhịp</b> $S = 2{,}2$ m, gối là các dầm chủ. Cộng hai tải: $w = ' + S.fmt(w, 2) + '$ kN/m.',
      [S.fadeOut([tDC, tDW]), S.lag(sup.map(function (s) { return S.fadeIn(s, { shift: [0, -0.2] }); }), 0.1), S.lag(arrows.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.04, 0.5), S.write(tW, { delay: 1.8 })]);
    S.step('Giải bằng <b>phương trình ba mô men</b>, ta vẽ được biểu đồ mô men: gối căng thớ trên (âm), giữa nhịp căng thớ dưới (dương).',
      [S.create(base), S.create(mdiag, { dur: 3 }), S.fadeIn(tUnit, { delay: 2.5 })]);
    S.step('Mô men âm lớn nhất ở gối thứ nhất $M_B = -0{,}107wS^2 = ' + S.fmt(M1, 2) + '$; ở gối giữa $M_C = ' + S.fmt(M2, 2) + '$; mô men dương nhịp biên ' + S.fmt(P1[1], 2) + ', nhịp giữa ' + S.fmt(P2[1], 2) + '.',
      S.lag([S.fadeIn(pB, { scale: 0.4 }), S.fadeIn(pC, { scale: 0.4 }), S.fadeIn(pm1, { scale: 0.4 }), S.fadeIn(pm2, { scale: 0.4 })], 0.5));
    S.step('Thực hành dùng một công thức nhanh: $M = wS^2/10 = ' + S.fmt(appr, 2) + '$ kN·m/m, nằm sát cỡ các mô men trên.',
      [S.create([l1, l2], { dur: 1.2 }), S.write(tAp, { delay: 0.8 }), S.indicate([l1, l2], { delay: 2, color: K.yellow })]);
    S.step('Phần hẫng tính như <b>công-xôn</b> ngàm tại tim dầm biên, chịu bản $w_{DC}$ và lực lan can $P_b$ tại $c_b = 0{,}25$ m cách mép.',
      [S.fadeOut(all1, { dur: 0.6 }), S.create(wall, { delay: 0.7 }), S.create(cant, { delay: 0.9 }),
       S.lag(ca.map(function (a) { return S.create(a, { dur: 0.3 }); }), 0.05, 1.4), S.create(pbA, { delay: 2 }), S.write([pbL, wL], { delay: 2.4 })]);
    S.step('Mô men tại ngàm: $M_{DC,h} = w_{DC}d_e^2/2 + P_b(d_e - c_b) = ' + S.fmt(Mh, 2) + '$ kN·m/m — lan can chiếm phần lớn.',
      [S.write(tH), S.write(tH2, { delay: 1.3 }), S.indicate(pbA, { delay: 2.5 })]);
    S.step('<b>Tổng kết:</b> $w_{DC} = ' + S.fmt(wdc, 2) + '$, $w_{DW} = ' + S.fmt(wdw, 2) + '$ kN/m²; mô men tĩnh tải dải bản $\\approx wS^2/10$; phần hẫng tính như công-xôn.',
      [S.indicate(tH2, { dur: 1.2 })], { wait: 1.5 });
  }
});
