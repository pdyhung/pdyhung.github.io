/* Hoạt hình ch06 bài 4: tag thép tự cập nhật, Multi-Rebar Annotation, hàm lượng và dòng thống kê */
GeoAnim.register('ch06_ghi_chu_thep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function kgm(d) { return 0.00617 * d * d; }
    function rad(Db, d) { return (Db + d) / 2; }
    function stirL(b, h, c, d, Db, hl) { return 2 * ((b - 2 * c - d) + (h - 2 * c - d)) - 4 * (2 - Math.PI / 2) * rad(Db, d) + 2 * hl; }
    function nStir(L, a, s1, s2) { var nE = Math.floor((a - 50) / s1) + 1, iv = Math.ceil((L - 2 * a) / s2 - 1e-9); return { nE: nE, iv: iv, nM: iv - 1, n: 2 * nE + iv - 1 }; }
    var b = 220, h = 400, c = 25, ds = 8, k = 0.0125, X0 = -4.6, Y0 = -2.2;
    function P(x, y) { return [X0 + x * k, Y0 + y * k]; }
    function posN(n, d) { var a = (b - 2 * (c + ds) - n * d) / (n - 1), o = [], i; for (i = 0; i < n; i++) o.push(c + ds + d / 2 + i * (d + a)); return { x: o, a: a }; }
    function bars(n, d, y, col) { return posN(n, d).x.map(function (x) { return S.circle(P(x, y), d / 2 * k, { color: col, fill: col, fillOpacity: 0.8, width: 2 }); }); }
    var yB = c + ds + 10, yT = h - c - ds - 8;
    var sec = S.polygon([P(0, 0), P(b, 0), P(b, h), P(0, h)], { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var stir = S.polygon([P(c, c), P(b - c, c), P(b - c, h - c), P(c, h - c)], { color: K.green, width: 3 });
    var b3 = bars(3, 20, yB, K.blue), b4 = bars(4, 18, c + ds + 9, K.blue), top2 = bars(2, 16, yT, K.teal);
    var cap = S.tex([X0 + b * k / 2, Y0 + h * k + 0.5], '\\text{Mặt cắt ngang}', { size: 0.75, color: K.muted });
    /* dải đai nhìn dọc */
    var sx0 = 2.2, sp = 0.55, ys1 = 2.4, ys2 = -0.2, strips = [], i;
    var base = S.polygon([[sx0 - 0.7, ys1 + 0.35], [sx0 + 5 * sp + 0.7, ys1 + 0.35], [sx0 + 5 * sp + 0.7, ys2 - 0.35], [sx0 - 0.7, ys2 - 0.35]], { color: K.white, fillOpacity: 0, width: 2 });
    for (i = 0; i < 6; i++) strips.push(S.segment([sx0 + i * sp, ys1], [sx0 + i * sp, ys2], { color: K.green, width: 3 }));
    var capS = S.tex([sx0 + 2.5 * sp, ys1 + 0.8], '\\text{Mặt cắt dọc}', { size: 0.75, color: K.muted });
    var dS = S.arrow([sx0 + 2 * sp, ys2 - 0.65], [sx0 + 3 * sp, ys2 - 0.65], { color: K.green, width: 2 });
    var dS2 = S.arrow([sx0 + 3 * sp, ys2 - 0.65], [sx0 + 2 * sp, ys2 - 0.65], { color: K.green, width: 2 });
    var tS = S.tex([sx0 + 2.5 * sp, ys2 - 1.1], '150', { color: K.green, size: 0.75 });
    /* tag */
    var ldB = S.polyline([P(posN(3, 20).x[0], yB), P(-30, yB), [-6.3, Y0 + yB * k]], { color: K.blue, width: 2 });
    var tgB = S.tex([-6.9, Y0 + yB * k - 0.5], '3\\varnothing 20', { color: K.blue, size: 0.9 });
    var ldT = S.polyline([P(posN(2, 16).x[0], yT), P(-30, yT), [-6.3, Y0 + yT * k]], { color: K.teal, width: 2 });
    var tgT = S.tex([-6.9, Y0 + yT * k + 0.5], '2\\varnothing 16', { color: K.teal, size: 0.9 });
    var tgS = S.tex([sx0 + 2.5 * sp, ys1 + 1.5], '\\varnothing 8\\text{a}150', { color: K.green, size: 0.9 });
    var ldS = S.polyline([[sx0 + 2.5 * sp, ys1 + 1.15], [sx0 + 2.5 * sp, ys1 + 0.4]], { color: K.green, width: 2 });
    var tg4 = S.tex([-6.9, Y0 + yB * k - 0.5], '4\\varnothing 18', { color: K.orange, size: 0.9 });
    /* multi-rebar annotation */
    var p4 = posN(4, 18), dimY = -0.55, mra = [], mraT = [];
    for (i = 0; i < 3; i++) {
      var xa = p4.x[i] + 9, xb = p4.x[i + 1] - 9;
      mra.push(S.segment(P(xa, -35), P(xb, -35), { color: K.yellow, width: 4 }));
    }
    var tGap = S.tex(P(b / 2, -95), 'a = ' + S.fmt(p4.a, 1), { color: K.yellow, size: 0.8 });
    var tMra = S.tex(P(b / 2, -145), '4\\varnothing 18\\ @\\ ' + S.fmt(p4.a + 18, 0), { color: K.yellow, size: 0.85 });
    var d0 = 18, As4 = 4 * Math.PI * d0 * d0 / 4, h0 = h - c - ds - d0 / 2, mu = As4 / (b * h0) * 100;
    var f1 = S.tex([3.8, -1.7], 'A_s = 4\\cdot\\dfrac{\\pi\\cdot 18^2}{4} = ' + S.fmt(As4, 1) + '\\ \\text{mm}^2', { size: 0.9 });
    var f2 = S.tex([3.8, -3.0], '\\mu = \\dfrac{A_s}{b\\,h_0}\\cdot 100\\% = \\dfrac{' + S.fmt(As4, 0) + '}{220\\cdot ' + S.fmt(h0, 0) + '}\\cdot 100\\% = ' + S.fmt(mu, 2) + '\\%', { size: 0.95, color: K.yellow });
    var qty = 4, soCK = 4, len = 4.5, TD = qty * soCK * len, TKL = TD * kgm(18);
    var g1 = S.tex([3.8, -2.4], '\\text{Quantity} \\times \\text{So CK} = ' + qty + '\\times ' + soCK + ' = ' + (qty * soCK) + '\\ \\text{thanh}', { size: 0.9 });
    var g2 = S.tex([3.8, -3.3], 'TD = ' + (qty * soCK) + '\\cdot 4{,}5 = ' + S.fmt(TD, 1) + '\\ \\text{m}', { size: 0.95, color: K.orange });
    var g3 = S.tex([3.8, -4.2], 'TKL = ' + S.fmt(TD, 1) + '\\cdot ' + S.fmt(kgm(18), 3) + ' = ' + S.fmt(TKL, 1) + '\\ \\text{kg}', { size: 1, color: K.yellow });

    S.step('Một mặt cắt dầm D1 (220×400) và một đoạn nhìn dọc: lớp dưới 3Ø20, lớp trên 2Ø16, đai Ø8 cách nhau 150 mm. Bản vẽ cần ghi chú gọn các thông tin này.',
      [S.create(sec, { dur: 1 }), S.create(stir, { delay: 0.5 }), S.create(b3, { delay: 1 }), S.create(top2, { delay: 1.3 }), S.write(cap, { delay: 1 }),
       S.create(base, { delay: 1.2 }), S.lag(S.create(strips, { dur: 0.3 }), 0.1, 1.5), S.write(capS, { delay: 1.5 }), S.create([dS, dS2], { delay: 2.2 }), S.write(tS, { delay: 2.4 })]);
    S.step('<b>Tag thép chủ</b> kiểu Quantity & Type: kéo leader từ nhóm thép ra, Revit tự đọc "3Ø20" và "2Ø16" từ mô hình, không ai gõ tay.',
      [S.create([ldB, ldT], { dur: 0.8 }), S.write([tgB, tgT], { delay: 0.7 })]);
    S.step('<b>Tag cốt đai</b> kiểu Type & Spacing: ghi "Ø8a150" (đường kính 8, cách nhau 150 mm).',
      [S.create(ldS, { dur: 0.5 }), S.write(tgS, { delay: 0.4 })]);
    S.step('Vì tag lấy dữ liệu từ mô hình, đổi lớp dưới thành 4Ø18 thì ghi chú <b>tự cập nhật</b> thành "4Ø18".',
      [S.fadeOut(b3.concat([tgB]), { dur: 0.5 }), S.fadeIn(b4, { delay: 0.5 }), S.write(tg4, { delay: 0.8 }), S.indicate(tg4, { delay: 1.6 })], { wait: 1 });
    S.step('<b>Multi-Rebar Annotation</b> trên mặt cắt: đường dim đi qua các thanh, ghi bước tim ' + S.fmt(p4.a + 18, 0) + ' mm và hở $a = ' + S.fmt(p4.a, 1) + '$ mm.',
      [S.create(mra, { dur: 0.8 }), S.write(tGap, { delay: 0.6 }), S.write(tMra, { delay: 1 })], { wait: 1 });
    S.step('Từ nhóm thép đã tag tính được hàm lượng: $A_s = ' + S.fmt(As4, 1) + '$ mm², $h_0 = ' + S.fmt(h0, 0) + '$ mm nên $\\mu = ' + S.fmt(mu, 2) + '\\%$.',
      [S.write(f1), S.write(f2, { delay: 1 })], { wait: 1 });
    S.step('Dòng thống kê: Quantity ' + qty + ' thanh/cấu kiện × So CK ' + soCK + ' = ' + (qty * soCK) + ' thanh; dài 4,5 m mỗi thanh nên TD = ' + S.fmt(TD, 1).replace('{,}', ',') + ' m và khối lượng TKL = ' + S.fmt(TKL, 1).replace('{,}', ',') + ' kg.',
      [S.fadeOut([f1, f2], { dur: 0.4 }), S.write(g1, { delay: 0.5 }), S.write(g2, { delay: 1.3 }), S.write(g3, { delay: 2.1 })], { wait: 1.2 });
    S.step('<b>Tóm lại:</b> tag và Multi-Rebar Annotation đọc thẳng từ mô hình nên luôn khớp; từ cùng dữ liệu đó tính ra hàm lượng, chiều dài và khối lượng thép.',
      [S.indicate([tg4, g3], { dur: 1.2 })], { wait: 1.2 });
  }
});
