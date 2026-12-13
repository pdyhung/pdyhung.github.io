/* Hoạt hình ch11 bài 3: ứng suất thớ dưới giữa nhịp dầm I33 dự ứng lực ở Sử dụng III (cộng dồn từng thành phần) */
GeoAnim.register('ch11_dam_chu', {
  bbox: [-8, 5, 8, -4.5],
  build: function (S, K) {
    var f = S.fmt, L8 = 32.4 * 32.4 / 8;
    var DW = Math.round(0.075 * 22.5 * 8 / 5 * 100) / 100;
    var fpe = 1395 - 40.0 - 32.7 - 45.0 - 156.3, Pe = 48 * 98.7 * fpe / 1000;
    var A = 0.5647e6, Sb = 235.9e6, Sbc = 0.3848e12 / 1180.6, e = 818 - 175;
    var Mdb = 13.84 * L8, Mbn = 1632.8, Mdc2 = 3.87 * L8, Mdw = DW * L8, MLL = 2655.7;
    var v = [Pe * 1000 / A, Pe * 1000 * e / Sb, -(Mdb + Mbn) * 1e6 / Sb, -(Mdc2 + Mdw) * 1e6 / Sbc, -0.8 * MLL * 1e6 / Sbc];
    var names = ['P_e/A', 'P_e e/S_b', 'DC_1', 'DC_2+DW', 'LL'];
    var cols = [K.blue, K.blue, K.orange, K.orange, K.red];
    var cum = [0], i; for (i = 0; i < 5; i++) cum.push(cum[i] + v[i]);
    var base = -2.2, sc = 0.17, W = 0.55, xs = [-5.8, -3.6, -1.4, 0.8, 3.0, 5.4];
    function yy(c) { return base + sc * c; }
    var bars = [], vals = [], nm = [];
    for (i = 0; i < 5; i++) {
      var a = yy(cum[i]), b = yy(cum[i + 1]);
      bars.push(S.polygon([[xs[i] - W, a], [xs[i] + W, a], [xs[i] + W, b], [xs[i] - W, b]], { color: cols[i], fill: cols[i], fillOpacity: 0.45, width: 2.5 }));
      vals.push(S.tex([xs[i], Math.max(a, b) + 0.4], (v[i] >= 0 ? '+' : '-') + f(Math.abs(v[i]), 1), { color: cols[i], size: 0.85 }));
      nm.push(S.tex([xs[i], base - 0.55], names[i], { color: cols[i], size: 0.8 }));
    }
    var fin = cum[5];
    var rf = S.polygon([[xs[5] - W, base], [xs[5] + W, base], [xs[5] + W, yy(fin) + 0.06], [xs[5] - W, yy(fin) + 0.06]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.6, width: 2.5 });
    var rv = S.tex([xs[5], yy(fin) + 0.5], f(fin, 2), { color: K.yellow, size: 0.9 });
    var rn = S.tex([xs[5], base - 0.55], 'f_{b}', { color: K.yellow, size: 0.85 });
    var axis = S.segment([-6.8, base], [6.4, base], { color: K.grey, width: 2 });
    var unit = S.text([-7.6, 4.2], 'MPa, thớ dưới giữa nhịp', { color: K.muted, size: 0.85, anchor: 'left' });
    var tPe = S.tex([0, 4.2], 'P_e = 48\\cdot 98{,}7\\cdot ' + f(fpe, 1) + '/1000 = ' + f(Pe, 0) + '\\ \\mathrm{kN}', { color: K.blue, size: 0.9 });
    var tLim = S.tex([0, 3.3], '\\text{giới hạn kéo } 0{,}5\\sqrt{f\'_c} = ' + f(0.5 * Math.sqrt(45), 2), { color: K.green, size: 0.85 });
    S.step('Dầm I33 có 48 tao cáp 12,7 mm. Sau mất mát, ứng suất cáp còn $f_{pe} = ' + f(fpe, 1) + '$ MPa nên lực cáp hữu hiệu $P_e = ' + f(Pe, 0) + '$ kN.',
      [S.create(axis), S.write(tPe), S.fadeIn(unit)]);
    S.step('Lực $P_e$ gây <b>nén đều</b> $P_e/A = ' + f(v[0], 1) + '$ MPa lên cả mặt cắt.',
      [S.create(bars[0]), S.write([vals[0], nm[0]], { delay: 0.5 })]);
    S.step('Cáp lệch tâm $e = 643$ mm nên còn gây mô men $P_e e$: nén thớ dưới thêm $' + f(v[1], 1) + '$ MPa.',
      [S.create(bars[1]), S.write([vals[1], nm[1]], { delay: 0.5 })]);
    S.step('Trọng lượng bản thân và bản mặt cầu (DC1) uốn dầm xuống, <b>kéo thớ dưới</b>: trừ đi $' + f(-v[2], 1) + '$ MPa.',
      [S.create(bars[2]), S.write([vals[2], nm[2]], { delay: 0.5 })]);
    S.step('Phần tĩnh tải sau (lan can, lớp phủ) tác dụng trên mặt cắt liên hợp: trừ thêm $' + f(-v[3], 1) + '$ MPa.',
      [S.create(bars[3]), S.write([vals[3], nm[3]], { delay: 0.5 })]);
    S.step('Hoạt tải xe (hệ số $0{,}8$ ở Sử dụng III) trừ thêm $' + f(-v[4], 1) + '$ MPa.',
      [S.create(bars[4]), S.write([vals[4], nm[4]], { delay: 0.5 })]);
    S.step('Cộng dồn: ứng suất thớ dưới còn $' + f(fin, 2) + '$ MPa (nén), không bị kéo nên <b>đạt</b> giới hạn kéo $' + f(0.5 * Math.sqrt(45), 2) + '$ MPa.',
      [S.create(rf), S.write([rv, rn]), S.write(tLim, { delay: 0.6 }), S.indicate(rf, { delay: 1 })]);
  }
});
