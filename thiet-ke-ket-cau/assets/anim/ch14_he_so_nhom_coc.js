/* Hoạt hình ch14 bài 6: hiệu ứng nhóm cọc — γ0/(γn·γk) tăng theo số cọc; 250 T × 1,15 × 4 = 1150 T > 1050 T */
GeoAnim.register('ch14_he_so_nhom_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var g0 = [1, 1.15, 1.15, 1.15, 1.15], gk = [1.75, 1.75, 1.65, 1.55, 1.40], gn = 1.2;
    var fac = g0.map(function (g, i) { return g / gn / gk[i]; });
    var Q1 = 250, load = 1050, Qg = Q1 * 1.15, Q4 = 4 * Qg, naive = 4 * Q1, Qwind = 270 * 1.2;
    var cost = 30 * 550000, cost100 = 100 * cost;
    var C = [-4, -0.8], tS = S.value(3);
    // ---- cọc đơn ----
    var single = S.circle(C, 0.5, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 3 });
    var singleZ = S.circle(C, 1.5, { color: K.teal, fill: K.teal, fillOpacity: 0.12, width: 1.5, dash: 6 });
    var singleT = S.tex([C[0], C[1] + 2.3], '1\\ \\text{cọc}:\\ 250\\ \\text{T}', { color: K.blue, size: 1 });
    // ---- nhóm 4 cọc ----
    var sg = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
    function pos(s) { return function () { return [C[0] + s[0] * tS.s.v / 2, C[1] + s[1] * tS.s.v / 2]; }; }
    var zones = sg.map(function (s) { return S.circle(pos(s), 1.5, { color: K.teal, fill: K.teal, fillOpacity: 0.12, width: 1.5, dash: 6 }); });
    var piles = sg.map(function (s) { return S.circle(pos(s), 0.5, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 3 }); });
    var spT = S.tex([C[0], C[1] - 3.4], function () { return 's=' + S.fmt(tS.s.v, 1) + 'D'; }, { color: K.teal, size: 0.95 });
    var zT = S.text([C[0], C[1] + 3.8], 'đất giữa các cọc bị ép chặt hơn', { color: K.teal, size: 0.75 });
    // ---- thanh so sánh (tấn) ----
    var sc = 0.0058, rx = 1.2;
    function row(y, v, col, lab, o) {
      return [S.tex([rx, y + 0.5], lab, { color: col, size: 0.8, anchor: 'left' }),
        S.polygon(rect(rx, y - 0.2, rx + v * sc, y + 0.2), { color: col, fill: col, fillOpacity: 0.45, width: 2 })];
    }
    var rLoad = row(3.4, load, K.red, '\\text{tải cột}=1050\\ \\text{T}');
    var rNaive = row(2.0, naive, K.blue, '4\\times250=' + naive + '\\ \\text{T}<1050');
    var rOk = row(0.6, Q4, K.green, '4\\times' + S.fmt(Qg, 1) + '=' + S.fmt(Q4, 0) + '\\ \\text{T}>1050');
    var lim = S.segment([rx + load * sc, 4.1], [rx + load * sc, -0.2], { color: K.red, width: 2, dash: 7 });
    var rWind = [S.tex([rx, -1.0], '\\text{có gió: }270\\times1{,}2=' + S.fmt(Qwind, 0) + '\\ \\text{T}', { color: K.purple, size: 0.9, anchor: 'left' }),
      S.text([rx, -1.7], 'động đất thì không tăng', { color: K.muted, size: 0.65, anchor: 'left' })];
    // ---- biểu đồ hệ số ----
    var fy = -4.0, fs = 5.2, labs = ['1', '2–5', '6–10', '11–20', '>20'], g4 = [];
    fac.forEach(function (f, i) {
      var cx = 2.0 + i * 1.3;
      g4.push(S.polygon(rect(cx - 0.4, fy, cx + 0.4, fy + f * fs), { color: i === 1 ? K.yellow : K.grey, fill: i === 1 ? K.yellow : K.grey, fillOpacity: 0.45, width: 2 }));
      g4.push(S.tex([cx, fy + f * fs + 0.3], S.fmt(f, 3), { color: i === 1 ? K.yellow : K.text, size: 0.7 }));
      g4.push(S.text([cx, fy - 0.4], labs[i], { color: K.muted, size: 0.65 }));
    });
    var g4t = [S.tex([4.8, 3.5], 'N_{c,d}\\le\\dfrac{\\gamma_0}{\\gamma_n}\\cdot\\dfrac{R_{c,k}}{\\gamma_k}', { color: K.white, size: 0.95 }),
      S.tex([4.8, 1.9], '\\dfrac{\\gamma_0}{\\gamma_n\\gamma_k}\\ (\\gamma_n=1{,}2)', { color: K.yellow, size: 0.85 })];
    // ---- kinh tế: 100 móng ----
    var grid = [], i, j;
    for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) grid.push(S.polygon(rect(-6.4 + i * 0.55, -3.2 + j * 0.55, -6.4 + i * 0.55 + 0.4, -3.2 + j * 0.55 + 0.4), { color: K.red, fill: K.red, fillOpacity: 0.45, width: 1.5 }));
    var gT = S.text([-3.9, 2.9], '100 móng, mỗi móng bớt 1 cọc', { color: K.red, size: 0.85 });
    var e1 = S.tex([rx, 2.9], '1\\ \\text{cọc}=30\\times550\\,000=' + S.fmt(cost / 1e6, 1) + '\\ \\text{triệu}', { color: K.white, size: 0.9, anchor: 'left' });
    var e2 = S.tex([rx, 1.3], '\\times100\\ \\text{móng}=' + S.fmt(cost100 / 1e9, 2) + '\\ \\text{tỉ đồng}', { color: K.yellow, size: 1.15, anchor: 'left' });
    var e3 = S.text([rx, -0.2], 'chưa kể đài nhỏ đi, tiết kiệm bê tông và thép', { color: K.muted, size: 0.7, anchor: 'left' });
    var e4 = [S.text([rx, -1.4], 'Nhưng nhóm cọc cũng lún nhiều hơn:', { color: K.orange, size: 0.7, anchor: 'left' }), S.text([rx, -2.0], 'phải tính lún theo nhóm cọc.', { color: K.orange, size: 0.7, anchor: 'left' })];

    S.step('Một cọc đơn chịu được $250$ tấn. Quanh cọc, đất bị cọc ép chặt trong một vùng (vòng nét đứt).',
      [S.create(singleZ), S.create(single, { delay: 0.5 }), S.write(singleT, { delay: 1 })], { wait: 1 });
    S.step('Cột nặng $1050$ tấn. Nếu cứ nhân bốn: $4\\times250=1000$ tấn, nhỏ hơn 1050, tưởng chưa đủ và phải thêm cọc thứ năm.',
      [S.fadeOut([single, singleZ, singleT]), S.lag(zones.map(function (z) { return S.create(z); }), 0.2, 0.5), S.lag(piles.map(function (p) { return S.create(p); }), 0.2, 0.8),
        S.create(rLoad, { delay: 1.5 }), S.create(lim, { delay: 1.8 }), S.create(rNaive, { delay: 2.2 })], { wait: 1.5 });
    S.step('Nhưng cọc đặt gần nhau thì vùng đất ép chặt <b>chồng lên nhau</b>: mỗi cọc trong nhóm chịu tải lớn hơn cọc đơn. Khoảng cách càng tăng, hiệu ứng càng giảm; khuyến nghị $3D$.',
      [S.write(spT), S.set(tS, { v: 1.8 }, { dur: 2 }), S.set(tS, { v: 3 }, { dur: 2, delay: 2.4 }), S.fadeIn(zT, { delay: 0.5 })], { wait: 1.5 });
    S.step('TCVN 10304:2014 (điều 7.1.11) kể hiệu ứng nhóm bằng ba hệ số: $\\gamma_0$ tăng từ 1 lên 1,15 và $\\gamma_k$ giảm khi số cọc tăng. Hệ số $\\dfrac{\\gamma_0}{\\gamma_n\\gamma_k}$ lớn dần.',
      [S.fadeOut([rLoad, rNaive, lim, zT]), S.write(g4t[0], { delay: 0.5 }), S.fadeIn(g4, { delay: 1 }), S.write(g4t[1], { delay: 1.6 })], { wait: 1.5 });
    S.step('Móng 4 cọc thuộc nhóm 2–5 cọc: $250\\times1{,}15=287{,}5$ T mỗi cọc, nhân 4 được $1150$ T lớn hơn $1050$ T. <b>Bốn cọc đủ</b>, không cần cọc thứ năm.',
      [S.fadeOut([g4, g4t]), S.create(rLoad, { delay: 0.6 }), S.create(lim, { delay: 0.6 }), S.create(rNaive, { delay: 0.6 }), S.create(rOk, { delay: 1.4 }), S.indicate(rOk[1], { delay: 2.4 })], { wait: 1.5 });
    S.step('Khi tổ hợp có <b>gió</b>, sức chịu tải cọc tăng thêm $20\\%$: nhóm 270 T thành $324$ T. Động đất thì không tăng.',
      [S.fadeIn(rWind, { delay: 0.3 })], { wait: 1.5 });
    S.step('Hiệu quả kinh tế: ép cọc khoảng 550 nghìn đồng một mét. Cọc dài 30 m tốn $' + S.fmt(cost / 1e6, 1) + '$ triệu; công trình 100 móng bớt mỗi móng một cọc sẽ tiết kiệm $' + S.fmt(cost100 / 1e9, 2) + '$ tỉ đồng.',
      [S.fadeOut([rLoad, rNaive, rOk, lim, rWind, piles, zones, spT]), S.lag(grid.map(function (g) { return S.create(g, { dur: 0.3 }); }), 0.02, 0.5), S.create(gT, { delay: 1 }), S.write(e1, { delay: 2 }), S.write(e2, { delay: 3.2 }), S.create(e3, { delay: 3.8 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> cọc trong nhóm chịu tải lớn hơn cọc đơn nhờ $\\gamma_0$, $\\gamma_k$; chọn đúng mục số cọc trong bảng tính, không nhân thêm lần nữa. Nhóm cọc tăng sức chịu tải nhưng cũng tăng độ lún.',
      [S.create(e4), S.indicate(e2, { delay: 0.8, dur: 1.2 })], { wait: 2 });
  }
});
