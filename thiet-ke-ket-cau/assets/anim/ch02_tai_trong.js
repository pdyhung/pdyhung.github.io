/* Hoạt hình ch02 bài 2: tải sàn cộng dồn theo lớp (q = γ·t), tải tường, hệ số tin cậy n */
GeoAnim.register('ch02_tai_trong', {
  bbox: [-1, 7.8, 16, -2.6],
  build: function (S, K) {
    var q1 = 10 * 2000 * 0.001, q2 = 35 * 1800 * 0.001, q3 = 50, qs = q1 + q2 + q3, qk = qs * 9.81 / 1000;
    var wall = 330 * 3, wallk = wall * 9.81 / 1000, qtt = 1.1 * qk;
    function R(x0, y0, x1, y1, c, o) { o = o || {}; return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: o.fo || 0.4, width: 2.5, dash: o.dash }); }
    var slab = R(0, 0, 6, 1.4, K.blue), ceil = R(0, -0.6, 6, 0, K.green, { dash: 6 });
    var mor = R(0, 1.4, 6, 2.2, K.green), gran = R(0, 2.2, 6, 2.6, K.green, { fo: 0.7 });
    var tSlab = S.text([6.5, 0.7], 'Bản sàn BTCT (DEAD)', { color: K.blue, size: 0.9, anchor: 'left' });
    var tGran = S.text([6.5, 2.4], 'Granite 10 mm', { color: K.green, size: 0.9, anchor: 'left' });
    var tMor = S.text([6.5, 1.8], 'Vữa lót 35 mm', { color: K.green, size: 0.9, anchor: 'left' });
    var tCei = S.text([6.5, -0.3], 'Trần + thiết bị', { color: K.green, size: 0.9, anchor: 'left' });
    var live = [1, 2.5, 4, 5.2].map(function (x) { return S.arrow([x, 5], [x, 2.9], { color: K.purple, width: 3 }); });
    var tLive = S.text([6.5, 4], 'Hoạt tải LIVE (tạm thời)', { color: K.purple, size: 0.9, anchor: 'left' });
    var fGran = S.tex([11.2, 2.4], '10\\cdot 2000\\cdot 10^{-3} = ' + q1, { color: K.green, size: 0.8, anchor: 'left' });
    var fMor = S.tex([11.2, 1.8], '35\\cdot 1800\\cdot 10^{-3} = ' + q2, { color: K.green, size: 0.8, anchor: 'left' });
    var fCei = S.tex([11.2, -0.3], '= ' + q3, { color: K.green, size: 0.8, anchor: 'left' });
    var tot = S.tex([6.5, -1.5], 'q_{tc} = ' + q1 + ' + ' + q2 + ' + ' + q3 + ' = ' + qs + '\\ \\text{kG/m}^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var totk = S.tex([6.5, -1.5], 'q_{tc} = ' + qs + '\\ \\text{kG/m}^2 \\approx ' + S.fmt(qk, 2) + '\\ \\text{kN/m}^2', { color: K.yellow, size: 0.9, anchor: 'left' });
    var form = S.tex([6.5, 3.3], 'q_{tc} = \\gamma\\cdot t', { color: K.yellow, size: 1.2, anchor: 'left' });
    /* tải tường */
    var beam = R(0, 0, 8, 0.6, K.blue), wl = R(0.5, 0.6, 7.5, 3.6, K.orange);
    var tBeam = S.text([4, 0.3], 'dầm', { color: K.white, size: 0.7 });
    var wArr = [1.2, 2.6, 4, 5.4, 6.8].map(function (x) { return S.arrow([x, 4.9], [x, 3.8], { color: K.orange, width: 3 }); });
    var tH = S.tex([4, 2.1], 'H = 3\\ \\text{m}', { color: K.white, size: 0.95 });
    var w1 = S.tex([9, 3.4], '330\\ \\text{kG/m}^2\\ \\text{(tường 200)}', { color: K.orange, size: 0.85, anchor: 'left' });
    var w2 = S.tex([9, 2.3], '330 \\times 3 = ' + wall + '\\ \\text{kG/m}', { color: K.orange, size: 0.85, anchor: 'left' });
    var w3 = S.tex([9, 1.2], '\\approx ' + S.fmt(wallk, 1) + '\\ \\text{kN/m}\\ \\approx 10', { color: K.yellow, size: 1, anchor: 'left' });
    /* hệ số tin cậy */
    var sc = 2.6;
    var bt = R(1, 0, 3, qk * sc, K.blue), bn = R(4.5, 0, 6.5, qtt * sc, K.orange);
    var bl1 = S.tex([2, -0.7], 'q_{tc}', { color: K.blue, size: 0.9 }), bl2 = S.tex([5.5, -0.7], 'q_{tt}', { color: K.orange, size: 0.9 });
    var bv1 = S.tex([2, qk * sc + 0.5], S.fmt(qk, 2), { color: K.blue, size: 0.9 }), bv2 = S.tex([5.5, qtt * sc + 0.5], S.fmt(qtt, 2), { color: K.orange, size: 0.9 });
    var bb = S.segment([0.5, 0], [7.5, 0], { color: K.grey, width: 2 });
    var n1 = S.tex([9, 4.6], 'q_{tt} = n\\cdot q_{tc}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var n2 = S.tex([9, 3.3], 'n = 1{,}1\\ \\ (\\text{DEAD, SDL, WALL})', { color: K.green, size: 0.85, anchor: 'left' });
    var n3 = S.tex([9, 2.3], '1{,}1\\times ' + S.fmt(qk, 2) + ' = ' + S.fmt(qtt, 2) + '\\ \\text{kN/m}^2', { color: K.orange, size: 0.85, anchor: 'left' });
    var n4 = S.tex([9, 1.3], 'n = 1{,}2\\ \\ (\\text{LIVE})', { color: K.purple, size: 0.85, anchor: 'left' });
    var sm1 = S.tex([7.5, 6.5], 'q_{tc} = \\gamma\\cdot t', { color: K.green, size: 1.3 });
    var sm2 = S.tex([7.5, 4.8], '\\text{tường: } q\\times H\\ \\ (\\text{kG/m})', { color: K.orange, size: 1.1 });
    var sm3 = S.tex([7.5, 3.1], 'q_{tt} = n\\cdot q_{tc}', { color: K.yellow, size: 1.3 });
    var grp = [slab, ceil, mor, gran, tSlab, tGran, tMor, tCei, live, tLive, fGran, fMor, fCei, totk, form];

    S.step('Một sàn nhà phố chịu hai loại tải: <b>tĩnh tải</b> (thường xuyên: bản sàn, hoàn thiện, tường) và <b>hoạt tải</b> (tạm thời: người, đồ đạc).',
      [S.create(slab), S.write(tSlab, { delay: 0.5 }), S.lag(S.create(live), 0.2, 0.8), S.write(tLive, { delay: 1.4 })]);
    S.step('Phần hoàn thiện cũng là tĩnh tải: lớp granite lát, vữa lót phía trên và trần cùng thiết bị phía dưới.',
      [S.lag([S.create(mor), S.create(gran), S.create(ceil)], 0.5), S.lag([S.write(tMor), S.write(tGran), S.write(tCei)], 0.5, 0.4)]);
    S.step('Tải mỗi lớp là <b>trọng lượng riêng nhân bề dày</b>: $q_{tc} = \\gamma \\cdot t$. Với $t$ (mm), $\\gamma$ (kg/m³): $q$ (kG/m²) $= t\\gamma \\cdot 10^{-3}$.',
      [S.write(form), S.lag([S.write(fGran), S.write(fMor), S.write(fCei)], 0.6, 1)]);
    S.step('Cộng các lớp: $q_{tc} = ' + qs + '$ kG/m², đổi sang kN/m² (nhân 9,81/1000) được khoảng $' + S.fmt(qk, 2) + '$ kN/m².',
      [S.write(tot), S.fadeOut(tot, { delay: 2.2, dur: 0.4 }), S.write(totk, { delay: 2.7 }), S.indicate(totk, { delay: 3.7 })], { wait: 0.5 });
    S.step('<b>Tải tường</b> xây trên dầm: tường 200 gạch ống có $330$ kG/m² mặt tường, cao $3$ m nên $330 \\times 3 = 990$ kG/m $\\approx 10$ kN/m.',
      [S.fadeOut(grp, { dur: 0.6 }), S.create(beam, { delay: 0.7 }), S.create(wl, { delay: 1 }), S.write(tBeam, { delay: 1.4 }), S.write(tH, { delay: 1.6 }),
        S.lag(S.create(wArr), 0.15, 2), S.write(w1, { delay: 2.2 }), S.write(w2, { delay: 3 }), S.write(w3, { delay: 3.8 })], { wait: 1 });
    S.step('Tải tiêu chuẩn nhân <b>hệ số tin cậy</b> $n \\ge 1$ để được tải tính toán: tĩnh tải $n = 1{,}1$, hoạt tải $n = 1{,}2$ (TCVN 2737:1995).',
      [S.fadeOut([beam, wl, tBeam, tH, wArr, w1, w2, w3], { dur: 0.6 }), S.create(bb, { delay: 0.7 }), S.create(bt, { delay: 0.8 }), S.write(bl1, { delay: 1 }), S.write(bv1, { delay: 1.3 }),
        S.create(bn, { delay: 1.8 }), S.write(bl2, { delay: 2 }), S.write(bv2, { delay: 2.3 }), S.write(n1, { delay: 2.5 }), S.write(n2, { delay: 3 }), S.write(n3, { delay: 3.6 }), S.write(n4, { delay: 4.2 })], { wait: 1 });
    S.step('Tóm lại: tính từng lớp bằng $\\gamma \\cdot t$, tường bằng $q \\times H$, rồi nhân $n$ để được tải tính toán dùng cho ULS.',
      [S.fadeOut([bt, bn, bl1, bl2, bv1, bv2, bb, n1, n2, n3, n4], { dur: 0.6 }), S.write(sm1, { delay: 0.8 }), S.write(sm2, { delay: 1.6 }), S.write(sm3, { delay: 2.4 }), S.indicate(sm3, { delay: 3.2 })], { wait: 1.5 });
  }
});
