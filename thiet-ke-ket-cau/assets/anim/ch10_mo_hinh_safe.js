/* Hoạt hình ch10 bài 2: từ ETABS sang SAFE, tải, hai tổ hợp, design strip và biểu đồ moment dải */
GeoAnim.register('ch10_mo_hinh_safe', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var p = 25, sw = 3.75, c1 = 1.2 * (sw + 2) + 1.2 * 5, c2 = 0.9 * sw - 1.2 * p;
    var L = 4.2, i, j;
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    function mom(q, t) { return q * L * L * (t * (1 - t) / 2 - 1 / 12); }

    // bước 1-3: quy trình
    var bE = rect(-7.5, 1.1, -2.5, 3.9, { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var bS = rect(2.5, 1.1, 7.5, 3.9, { color: K.green, fill: K.green, fillOpacity: 0.12, width: 3 });
    var tE1 = S.text([-5, 3.2], 'ETABS', { color: K.blue, size: 1.1 });
    var tE2 = S.text([-5, 2.1], 'khung + tải đứng', { color: K.text, size: 0.8 });
    var tS1 = S.text([5, 3.2], 'SAFE', { color: K.green, size: 1.1 });
    var tS2 = S.text([5, 2.1], 'sàn hầm dày 150', { color: K.text, size: 0.8 });
    var ar = S.arrow([-2.4, 2.5], [2.4, 2.5], { color: K.yellow, width: 3.5 });
    var tAr = S.tex([0, 3.2], '\\text{.f2k}', { color: K.yellow, size: 0.9 });
    var p1 = S.tex([-6.2, -0.1], 'LL = 5\\ \\text{kN/m}^2\\ (\\text{xe})', { color: K.green, size: 0.85, anchor: 'left' });
    var p2 = S.tex([-6.2, -1.1], 'SDL = 2\\ \\text{kN/m}^2', { color: K.orange, size: 0.85, anchor: 'left' });
    var p3 = S.tex([-6.2, -2.1], 'P_{nuoc} = -' + S.fmt(p, 0) + '\\ \\text{kN/m}^2\\ (\\text{hướng lên})', { color: K.blue, size: 0.85, anchor: 'left' });
    var k1 = S.tex([-6.2, -3.2], '\\text{Case 1: } 1{,}2DL + 1{,}2LL', { color: K.green, size: 0.9, anchor: 'left' });
    var k2 = S.tex([-6.2, -4.2], '\\text{Case 2: } 0{,}9TT + 1{,}2P_{nuoc}', { color: K.orange, size: 0.9, anchor: 'left' });
    var flow = [bE, bS, tE1, tE2, tS1, tS2, ar, tAr, p1, p2, p3, k1, k2];

    // bước 4: mặt bằng và design strip
    var xs = [], ys = [];
    for (i = 0; i < 5; i++) xs.push(-6.8 + 3.4 * i);
    for (j = 0; j < 4; j++) ys.push(0.3 + 1.3 * j);
    var plan = rect(-7.2, -0.1, 7.2, 4.5, { color: K.muted, width: 2 });
    var cols = [];
    for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) cols.push(S.polygon([[xs[i] - 0.15, ys[j] - 0.15], [xs[i] + 0.15, ys[j] - 0.15], [xs[i] + 0.15, ys[j] + 0.15], [xs[i] - 0.15, ys[j] + 0.15]], { color: K.white, fill: K.white, fillOpacity: 0.6, width: 1.5 }));
    var stA = ys.map(function (y) { return rect(-6.95, y - 0.2, 6.95, y + 0.2, { color: K.teal, fill: K.teal, fillOpacity: 0.28, width: 0 }); });
    var stB = xs.map(function (x) { return rect(x - 0.2, 0.1, x + 0.2, 4.3, { color: K.purple, fill: K.purple, fillOpacity: 0.28, width: 0 }); });
    var tA = S.text([-7.2, 4.75], 'Strip A', { color: K.teal, anchor: 'left', size: 0.8 });
    var tB = S.text([7.2, 4.75], 'Strip B', { color: K.purple, anchor: 'right', size: 0.8 });
    var hi = rect(-6.95, ys[0] - 0.3, 6.95, ys[0] + 0.3, { color: K.yellow, width: 3 });

    // bước 5-6: biểu đồ moment
    var base = -2.5, kk = 0.05, x0 = xs[0], Lx = 3.4;
    function fq(q) { return function (x) { var u = (x - x0) / Lx, t = u - Math.floor(u); if (x >= x0 + 4 * Lx - 1e-9) t = 0; return base - kk * mom(q, t); }; }
    var bl = S.segment([x0, base], [x0 + 4 * Lx, base], { color: K.grey, width: 2 });
    var sup = xs.map(function (x) { return S.point([x, base], { color: K.white, r: 5 }); });
    var g1 = S.graph(fq(c1), x0, x0 + 4 * Lx, { color: K.green, width: 3.5 });
    var g2 = S.graph(fq(c2), x0, x0 + 4 * Lx, { color: K.orange, width: 3.5 });
    var lg1 = S.tex([-7.4, -0.65], '\\text{Case 1}', { color: K.green, size: 0.8, anchor: 'left' });
    var lg2 = S.tex([7.4, -0.65], '\\text{Case 2}', { color: K.orange, size: 0.8, anchor: 'right' });
    var m1 = Math.abs(mom(c1, 0)), m2 = Math.abs(mom(c2, 0));
    var v1 = S.tex([xs[1], base + kk * m1 + 0.55], '-' + S.fmt(m1, 1), { color: K.green, size: 0.8 });
    var v2 = S.tex([xs[1] + 0.15, base - kk * m2 - 0.1], '+' + S.fmt(m2, 1), { color: K.orange, size: 0.8, anchor: 'left' });
    var fin = S.tex([0, 5 - 0.2], '', { size: 0.1 });

    S.step('Mô hình ETABS giữ phần khung và tải. Sàn hầm chịu thêm nước nên <b>xuất sang SAFE</b> bằng tệp .f2k (chỉ tải đứng, không gió).',
      [S.create([bE, bS]), S.write([tE1, tE2, tS1, tS2], { delay: 0.6 }), S.create(ar, { delay: 1.2 }), S.write(tAr, { delay: 1.6 })]);
    S.step('Trong SAFE khai báo các <b>Load Pattern</b>: hoạt tải xe $5$, hoàn thiện $2$ và áp lực nước <b>âm</b> $-25$ vì hướng lên.',
      S.lag([S.write(p1), S.write(p2), S.write(p3)], 0.6));
    S.step('Rồi hai <b>tổ hợp</b>: Case 1 là tải đứng, Case 2 là bản thân sàn cộng áp lực nước.',
      S.lag([S.write(k1), S.write(k2)], 0.7));
    S.step('Trên mặt bằng, vẽ các <b>Design Strip</b> hai phương qua tâm cột: Layer A theo phương X, Layer B theo phương Y.',
      [S.fadeOut(flow, { dur: 0.6 }), S.create(plan, { delay: 0.6 }), S.lag(S.fadeIn(cols, { scale: 0.3, dur: 0.4 }), 0.04, 0.8),
        S.lag(S.fadeIn(stA, { dur: 0.5 }), 0.25, 1.8), S.lag(S.fadeIn(stB, { dur: 0.5 }), 0.15, 2.4), S.fadeIn([tA, tB], { delay: 2.8 })]);
    S.step('Xét một dải theo phương X. <b>Case 1</b>: moment tại gối cột căng thớ trên, giữa nhịp căng thớ dưới như sàn thường.',
      [S.create(hi), S.create(bl, { delay: 0.5 }), S.fadeIn(sup, { delay: 0.6 }), S.write(lg1, { delay: 0.8 }), S.create(g1, { dur: 2.4, delay: 1 }), S.write(v1, { delay: 3 })]);
    S.step('<b>Case 2</b>: nước đẩy lên nên moment <b>đảo chiều</b>, gối căng thớ dưới, và lớn hơn nhiều vì $\\dfrac{q L^2}{12}$ với $q = ' + S.fmt(Math.abs(c2), 1) + '$.',
      [S.write(lg2), S.create(g2, { dur: 2.4, delay: 0.4 }), S.write(v2, { delay: 2.6 })]);
    S.step('Đọc kết quả ở <b>Show Strip Forces</b>: moment lớn nhất đạt khoảng $' + S.fmt(m2, 0) + '$ kN·m/m ở Case 2, gấp hơn hai lần Case 1 ($' + S.fmt(m1, 0) + '$).',
      [S.indicate(v2, { dur: 1.2 }), S.indicate(g2, { delay: 0.5, dur: 1.2 })]);
    S.step('Tóm lại: ETABS sang SAFE, nhập nước âm, hai tổ hợp, design strip hai phương. Sàn đặt trên đất nên không kiểm tra chọc thủng.',
      [S.indicate([g1, g2], { dur: 1.2 })], { wait: 1.5 });
  }
});
