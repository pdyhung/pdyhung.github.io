/* Hoạt hình ch09 b3: dim kiểu Việt Nam cho cột SC-1 (tổng, chuỗi gá, lỗ) và mặt cắt 1:10 */
GeoAnim.register('ch09_kich_thuoc_dim_va_mat_cat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rect = function (x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
    var cx = -3, y0 = -3.5, k = 7 / 6000;
    var yy = function (mm) { return y0 + mm * k; };
    function tick(x, y, c) { return S.segment([x - 0.1, y - 0.1], [x + 0.1, y + 0.1], { color: c, width: 2 }); }
    function ext(y, x1, x2) { return S.segment([x1, y], [x2, y], { color: K.grey, width: 1, dash: 4 }); }
    function fmt(n) { return String(n); }

    /* cột SC-1 và hai bản mã */
    var co = { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 };
    var po = { color: K.orange, fill: K.orange, fillOpacity: 0.28, width: 3 };
    var shaft = S.polygon(rect(cx - 0.25, y0, cx + 0.25, y0 + 7), co);
    var base = S.polygon(rect(cx - 0.9, y0 - 0.1, cx + 0.9, y0 + 0.1), po);
    var p1 = S.polygon(rect(cx + 0.25, yy(2765), cx + 0.95, yy(2985)), po);
    var p2 = S.polygon(rect(cx + 0.25, yy(5765), cx + 0.95, yy(5985)), po);
    var tag = S.tex([cx, 4.35], '\\mathrm{SC\\text{-}1}', { color: K.white, size: 1 });
    var colObjs = [shaft, base, p1, p2, tag];

    /* dim tổng 6000 */
    var xT = -6.3, xC = -4.7;
    var tot = [S.segment([xT, yy(0)], [xT, yy(6000)], { color: K.yellow, width: 2.5 }), tick(xT, yy(0), K.yellow), tick(xT, yy(6000), K.yellow),
      ext(yy(0), cx - 0.9, xT - 0.1), ext(yy(6000), cx - 0.25, xT - 0.1)];
    var totL = S.tex([-7.2, 0], '6000', { color: K.yellow, size: 0.85 });

    /* chuỗi dim gá: 0, 2765, 2985, 5765, 5985, 6000 */
    var pts = [0, 2765, 2985, 5765, 5985, 6000];
    var gaps = [], i;
    for (i = 1; i < pts.length; i++) gaps.push(pts[i] - pts[i - 1]);
    var chainSeg = [], chainLab = [], chainExt = [];
    for (i = 0; i < gaps.length; i++) {
      var ya = yy(pts[i]), yb = yy(pts[i + 1]);
      chainSeg.push([S.segment([xC, ya], [xC, yb], { color: K.blue, width: 2.5 }), tick(xC, yb, K.blue)]);
      chainExt.push(ext(yy(pts[i + 1]), cx - 0.3, xC - 0.1));
      var ly = (ya + yb) / 2, lx = -5.4;
      if (i === 4) { ly = yy(6000) + 0.6; chainLab.push(S.segment([-5.25, ly - 0.1], [xC, yb], { color: K.blue, width: 1.5 })); }
      chainLab.push(S.tex([lx, ly], fmt(gaps[i]), { color: K.blue, size: 0.75 }));
    }
    var chain0 = tick(xC, yy(0), K.blue);
    var sumTxt = S.tex([3.6, 3.5], fmt(gaps[0]) + '+' + gaps[1] + '+' + gaps[2] + '+' + gaps[3] + '+' + gaps[4] + '=' + gaps.reduce(function (a, b) { return a + b; }, 0), { color: K.white, size: 1.05 });
    var sumOk = S.tex([3.6, 2.5], '= \\text{dim tổng } 6000 \\;\\checkmark', { color: K.yellow, size: 1.05 });

    /* chi tiết bản mã 220 với 3 lỗ */
    var px = 2.6, py = -1.9, sc = 0.02, wP = 2.8;
    var PY = function (mm) { return py + mm * sc; };
    var plate = S.polygon(rect(px, py, px + wP, PY(220)), { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var holes = [50, 110, 170].map(function (m) { return S.circle([px + wP / 2, PY(m)], 0.24, { color: K.green, width: 2.5 }); });
    var xD = px + wP + 0.6, dp = [0, 50, 110, 170, 220], dseg = [], dlab = [];
    for (i = 0; i < 4; i++) {
      dseg.push([S.segment([xD, PY(dp[i])], [xD, PY(dp[i + 1])], { color: K.green, width: 2.5 }), tick(xD, PY(dp[i + 1]), K.green)]);
      dlab.push(S.tex([xD + 0.55, (PY(dp[i]) + PY(dp[i + 1])) / 2], String(dp[i + 1] - dp[i]), { color: K.green, size: 0.75 }));
    }
    var d0 = tick(xD, PY(0), K.green);
    var lbPl = S.tex([px + wP / 2, PY(220) + 0.5], '\\text{PL10}', { color: K.orange, size: 0.9 });
    var lbBolt = S.tex([px + wP / 2 - 2.5, PY(110)], '3\\text{D}22', { color: K.green, size: 1 });
    var lbSum = S.tex([px + wP / 2 + 0.5, py - 0.6], '50+60+60+50=' + (50 + 60 + 60 + 50), { color: K.white, size: 0.95 });
    var panel = [plate, lbPl, lbBolt, lbSum, d0].concat(holes, dlab, dseg);

    /* mặt cắt 1:10 */
    var cut = S.polygon(rect(cx - 0.45, yy(2765) - 0.25, cx + 1.25, yy(2985) + 0.25), { color: K.yellow, width: 2.5, dash: 8 });
    var cutArrow = S.arrow([cx + 1.4, yy(2875)], [2.0, -0.2], { color: K.yellow, width: 2.5 });
    var h25 = 220 / 25 * 0.15, h10 = 220 / 10 * 0.15, bY = -3.3;
    var b25 = S.polygon(rect(3.0, bY, 3.8, bY + h25), { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 3 });
    var b10 = S.polygon(rect(5.2, bY, 6.0, bY + h10), { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 3 });
    var t25 = S.tex([3.4, bY + h25 + 0.45], S.fmt(220 / 25, 1) + '\\ \\text{mm}', { color: K.teal, size: 0.9 });
    var t10 = S.tex([5.6, bY + h10 + 0.45], S.fmt(220 / 10, 0) + '\\ \\text{mm}', { color: K.yellow, size: 0.9 });
    var s25 = S.tex([3.4, bY - 0.5], '1:25', { color: K.teal, size: 0.95 });
    var s10 = S.tex([5.6, bY - 0.5], '1:10', { color: K.yellow, size: 0.95 });
    var mcTag = S.tex([4.5, 3.6], '\\text{@MC 1-10}', { color: K.yellow, size: 1.05 });
    var cutObjs = [cut, cutArrow, b25, b10, t25, t10, s25, s10, mcTag];

    var l1 = S.text([2.4, 3.4], 'phôi: cắt tấm', { color: K.orange, size: 1.05, anchor: 'left' });
    var l2 = S.text([2.4, 2.3], 'gá: vị trí bản mã', { color: K.blue, size: 1.05, anchor: 'left' });
    var l3 = S.text([2.4, 1.2], 'lỗ: tâm và Ø', { color: K.green, size: 1.05, anchor: 'left' });
    var l4 = S.text([2.4, 0.1], 'mặt cắt 1:10: vùng khó', { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Bản shop <b>đủ thông tin</b> khi thợ không phải hỏi lại. Ví dụ: cột SC-1 dài 6000 mm có hai bản mã cao 220 mm.',
      [S.lag(S.create([shaft, base, p1, p2]), 0.2), S.write(tag, { delay: 0.8 })]);
    S.step('Trước hết là <b>dim tổng</b>: từ đáy bản đế lên đỉnh cột, $6000$ mm.',
      [S.create(tot, { dur: 1.2 }), S.write(totL, { delay: 0.8 })]);
    S.step('Rồi <b>Add dimension point</b> tại mép từng bản mã, lấy chân cột làm gốc: đó là các <b>kích thước gá</b>.',
      [S.fadeIn(chain0, { dur: 0.3 }), S.lag(chainSeg.map(function (a, j) { return S.create(a, { dur: 0.6 }); }), 0.5),
       S.lag(chainExt.map(function (e) { return S.fadeIn(e, { dur: 0.3 }); }), 0.5), S.lag(chainLab.map(function (e) { return S.write(e, { dur: 0.5 }); }), 0.45, 0.2)], { wait: 1 });
    S.step('Kiểm tra: các đoạn liên tiếp cộng lại phải <b>khép kín</b> với dim tổng.',
      [S.write(sumTxt), S.write(sumOk, { delay: 1 }), S.indicate(tot, { dur: 1.2, delay: 1.2 })]);
    S.step('Đến <b>kích thước lỗ</b>: bản mã cao 220 có 3 lỗ Ø22 cách nhau 60, cách mép 50. Ghi chú lỗ là <b>3D22</b>.',
      [S.fadeOut([sumTxt, sumOk], { dur: 0.4 }), S.create(plate, { delay: 0.5 }), S.lag(S.create(holes), 0.2, 1), S.fadeIn(d0, { delay: 1.4 }),
       S.lag(dseg.map(function (a) { return S.create(a, { dur: 0.5 }); }), 0.35, 1.5), S.lag(dlab.map(function (e) { return S.write(e, { dur: 0.4 }); }), 0.35, 1.7),
       S.write(lbPl, { delay: 2.2 }), S.write(lbBolt, { delay: 2.4 }), S.write(lbSum, { delay: 2.9 })], { wait: 1 });
    S.step('Vùng nhỏ khó đọc ở 1:25 thì cắt riêng bằng <b>Section view 1:10</b> (@MC 1-10): bản mã $220/10 = 22$ mm trên giấy, thay vì $8{,}8$ mm.',
      [S.fadeOut(panel, { dur: 0.6 }), S.create(cut, { delay: 0.7 }), S.create(cutArrow, { delay: 1.1 }), S.write(mcTag, { delay: 1.4 }),
       S.create([b25, b10], { delay: 1.6 }), S.write([s25, s10], { delay: 2 }), S.write([t25, t10], { delay: 2.4 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> ba loại số cho thợ — phôi, gá, lỗ — cùng mặt cắt khi cần; dim tay, mỗi mặt cắt dim một lần.',
      [S.fadeOut(cutObjs, { dur: 0.6 }), S.lag([S.write(l1), S.write(l2), S.write(l3), S.write(l4)], 0.5, 0.6), S.indicate(chainSeg.reduce(function (a, b) { return a.concat(b); }, []), { delay: 2.5 })], { wait: 1.5 });
  }
});
