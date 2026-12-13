/* Hoạt hình ch08 bài 5: Dimension trái/trên, dim tổng, chữ có vừa đoạn dim, Mark, Hatch, Grid trong GA */
GeoAnim.register('ch08_dim_mark_hien_thi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var spans = [10000, 10000, 8000, 8000];         // BT-02 (mm)
    var total = spans.reduce(function (a, b) { return a + b; }, 0);
    var k = 0.2 / 1000, x0 = -7.4;                  // 1 đơn vị = 5000 mm
    var xs = [x0]; spans.forEach(function (s) { xs.push(xs[xs.length - 1] + s * k); });
    var yA = -1.0, yB = 1.0, yT = 1.85, yD = -1.85;
    function vn(x, d) { return S.fmt(x, d); }
    function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }

    // ----- lưới + cột + dầm -----
    var axes = xs.map(function (x) { return S.segment([x, yD], [x, yT], { color: K.grey, width: 1.5, dash: 12 }); });
    var axNum = xs.map(function (x, i) { return S.text([x + 0.2, yT + 0.12], String(i + 1), { color: K.blue, size: 0.8 }); });
    var beams = [yA, yB].map(function (y) { return S.segment([xs[0], y], [xs[4], y], { color: K.green, width: 3 }); });
    var colsP = [];
    xs.forEach(function (x) { [yA, yB].forEach(function (y) { colsP.push(S.polygon(rect(x - 0.1, y - 0.1, 0.2, 0.2), { color: K.purple, fill: K.purple, fillOpacity: 0.8, width: 1 })); }); });
    var plan = [].concat(axes, axNum, beams, colsP);

    // ----- chuỗi dim -----
    function chain(y, yFrom, color, withText) {
      var o = [], t = [], i;
      o.push(S.segment([xs[0], y], [xs[4], y], { color: color, width: 2 }));
      xs.forEach(function (x) {
        o.push(S.segment([x, yFrom], [x, y + (y > 0 ? 0.12 : -0.12)], { color: color, width: 1.2 }));
        o.push(S.segment([x - 0.08, y - 0.08], [x + 0.08, y + 0.08], { color: color, width: 2.5 }));
      });
      spans.forEach(function (s, j) { t.push(S.text([(xs[j] + xs[j + 1]) / 2, y + (y > 0 ? 0.25 : -0.3)], String(s), { color: color, size: 0.8 })); });
      return { lines: o, texts: t };
    }
    var bot = chain(-3.9, yD, K.red), top = chain(2.5, yT, K.green);
    var lBot = S.text([-3.5, -4.55], 'Phía dưới: đường gióng dài', { color: K.red });
    var lTop = S.text([-3.5, 4.35], 'Phía trên: đường gióng ngắn', { color: K.green });
    // dim tổng
    var tot = S.segment([xs[0], 3.5], [xs[4], 3.5], { color: K.yellow, width: 2.5 });
    var totE = [xs[0], xs[4]].map(function (x) { return S.segment([x, yT + 0.1], [x, 3.6], { color: K.yellow, width: 1.2 }); }).concat(
      [xs[0], xs[4]].map(function (x) { return S.segment([x - 0.08, 3.42], [x + 0.08, 3.58], { color: K.yellow, width: 2.5 }); }));
    var totT = S.text([(xs[0] + xs[4]) / 2, 3.8], String(total), { color: K.yellow, size: 1.0 });
    var sumT = S.tex([4.4, 3.0], spans.join(' + ') + ' = ' + total, { color: K.yellow, size: 0.75 });

    // ----- chữ có vừa đoạn dim không (panel phải) -----
    var s = 0.9, tw = 3 * 0.42 * 2.5;               // 1 mm giấy = 0,9 đơn vị; chữ "200" rộng 3,15 mm
    function fitRow(N, yc, name) {
      var L = 200 / N, fit = L >= tw, c = fit ? K.green : K.red, cx = 4.4;
      return {
        obj: [S.segment([cx - L * s / 2, yc], [cx + L * s / 2, yc], { color: c, width: 2.5 }),
          S.segment([cx - L * s / 2, yc - 0.2], [cx - L * s / 2, yc + 0.2], { color: c, width: 2 }), S.segment([cx + L * s / 2, yc - 0.2], [cx + L * s / 2, yc + 0.2], { color: c, width: 2 }),
          S.polygon(rect(cx - tw * s / 2, yc + 0.08, tw * s, 0.4), { color: K.white, width: 1.5, dash: 4 }),
          S.text([cx, yc + 0.28], '200', { color: K.white, size: 0.8 })],
        lab: S.tex([cx, yc - 0.7], '1/' + N + ':\\ ' + vn(L, 2) + (fit ? ' > ' : ' < ') + vn(tw, 2) + '\\ \\mathrm{mm}', { color: c, size: 0.95 })
      };
    }
    var r75 = fitRow(75, 3.0), r50 = fitRow(50, 0.7);
    var tFitT = S.text([4.4, 4.35], 'Nhịp $200$ mm, chữ cao $2.5$', { color: K.white, anchor: 'center' });
    var tFitC = S.text([4.4, -1.4], 'Chữ "200" rộng $' + vn(tw, 2) + '$ mm', { color: K.muted, anchor: 'center' });
    var tFitD = S.text([4.4, -2.1], 'Không vừa: kéo chữ ra ngoài', { color: K.yellow, anchor: 'center' });

    // ----- Mark -----
    var m1 = S.text([xs[1] + 0.55, yA + 0.28], 'SC-1', { color: K.blue, size: 0.8 });
    var m2 = S.text([(xs[0] + xs[1]) / 2, yB + 0.3], 'SB-6', { color: K.blue, size: 0.8 });
    var lead = S.segment([xs[1] + 0.3, yA + 0.2], [xs[1] + 0.12, yA + 0.08], { color: K.blue, width: 1.5 });
    var tM1 = S.text([4.4, 3.3], 'Tab Assembly position', { color: K.blue, anchor: 'center', size: 1.1 });
    var tM2 = S.text([4.4, 2.4], 'Viền khung: màu 8 (mờ)', { color: K.grey, anchor: 'center' });
    var tM3 = S.text([4.4, 1.5], 'Leader: bật khi các cấu kiện sát nhau', { color: K.muted, anchor: 'center' });

    // ----- Object + Hatch -----
    var hA = S.polygon(rect(2.7, 1.6, 1.2, 1.2), { color: K.red, fill: K.red, fillOpacity: 0.85, width: 2 });
    var hB = S.polygon(rect(5.0, 1.6, 1.2, 1.2), { color: K.green, width: 3 });
    var hAL = S.text([3.3, 3.3], 'Bôi đen', { color: K.red, anchor: 'center' });
    var hBL = S.text([5.6, 3.3], 'None', { color: K.green, anchor: 'center' });
    var lg1 = S.segment([2.2, 0.3], [3.3, 0.3], { color: K.yellow, width: 4 }), lg1t = S.text([3.6, 0.3], 'Part: màu vàng', { color: K.yellow, anchor: 'left' });
    var lg2 = S.segment([2.2, -0.5], [3.3, -0.5], { color: K.grey, width: 2, dash: 6 }), lg2t = S.text([3.6, -0.5], 'Hidden: màu 8', { color: K.grey, anchor: 'left' });
    var lg3 = S.segment([2.2, -1.3], [3.3, -1.3], { color: K.grey, width: 2 }), lg3t = S.text([3.6, -1.3], 'Reference: màu 8', { color: K.grey, anchor: 'left' });

    // ----- Grid -----
    var e = S.value(1), ex = S.value(0);
    function ell() { return S.circlePts([4.4, 2.6], 1, 0, 2 * Math.PI, 60).map(function (p) { return [4.4 + (p[0] - 4.4) * (0.45 + 0.45 * e.s.v), 2.6 + (p[1] - 2.6) * 0.45]; }); }
    var bub = S.polygon(ell, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.1 });
    var bubN = S.text([4.4, 2.6], '1', { color: K.blue, size: 1.0, anchor: 'center' });
    var gAx = S.segment([4.4, 2.15], function () { return [4.4, 2.15 - (2.4 - 1.4 * ex.s.v)]; }, { color: K.grey, width: 2, dash: 12 });
    var gT1 = S.text([4.4, 4.2], 'Nhãn: ellipse → circle', { color: K.blue, anchor: 'center' });
    var gT2 = S.text([4.4, -1.0], 'Extension: ngắn còn $5$ hoặc $4$', { color: K.white, anchor: 'center' });
    var gT3 = S.text([4.4, -1.7], 'Center, màu 8; nhãn cao $3.5$', { color: K.muted, anchor: 'center' });
    // ----- tệp @ -----
    var chips = ['@DIM', '@PM', '@DUONG NET', '@GRID'].map(function (n, i) { return S.text([4.4, 2.8 - i * 1.0], n, { color: [K.green, K.blue, K.yellow, K.grey][i], size: 1.3, anchor: 'center' }); });

    S.step('Lưới trục BT-02: bốn nhịp $10000$, $10000$, $8000$, $8000$ mm. Cột (tím) đứng ở giao các trục, dầm (xanh lá) nối giữa các cột.',
      [S.lag(S.create(axes), 0.15), S.lag(S.create(beams), 0.2, 0.6), S.lag(S.fadeIn(colsP, { scale: 0.3 }), 0.04, 1), S.write(axNum, { delay: 1.4 })]);
    S.step('Đặt dim <b>bên dưới</b> thì đường gióng dài, chữ ngồi trên đường gióng. Đặt <b>bên trái và bên trên</b>: đường gióng ngắn, đọc gọn hơn.',
      [S.create(bot.lines.concat(bot.texts), { dur: 1.2 }), S.write(lBot, { delay: 0.8 }), S.fadeOut(bot.lines.concat(bot.texts, [lBot]), { delay: 3.0, dur: 0.5 }),
       S.create(top.lines.concat(top.texts), { dur: 1.2, delay: 3.3 }), S.write(lTop, { delay: 4 })]);
    S.step('Thêm <b>dim tổng</b> từ trục đầu đến trục cuối. Cộng các nhịp để kiểm tra: tổng phải khớp.',
      [S.fadeOut(lTop, { dur: 0.3 }), S.create([tot].concat(totE), { dur: 1 }), S.write(totT, { delay: 0.8 }), S.write(sumT, { delay: 1.2 }), S.indicate(totT, { delay: 2.2 })]);
    S.step('Chữ cao $2.5$ mm rộng khoảng $3.15$ mm cho "200". Nhịp $200$ mm ở $1/75$ chỉ dài $2.67$ mm trên giấy nên chữ đè lên đường gióng; ở $1/50$ dài $4$ mm thì vừa.',
      [S.fadeOut(sumT, { dur: 0.3 }), S.write(tFitT, { delay: 0.3 }), S.create(r75.obj, { delay: 0.5 }), S.write(r75.lab, { delay: 1.3 }), S.create(r50.obj, { delay: 2.3 }), S.write(r50.lab, { delay: 3.1 }),
       S.write(tFitC, { delay: 3.8 }), S.write(tFitD, { delay: 4.4 })], { wait: 1 });
    S.step('<b>Mark</b>: chọn tab <b>Assembly position</b> để ghi tên cấu kiện (SC-1, SB-6…); khung quanh chữ làm mờ bằng màu $8$ cho chữ dễ đọc.',
      [S.fadeOut([tFitT, tFitC, tFitD, r75.lab, r50.lab].concat(r75.obj, r50.obj), { dur: 0.5 }), S.write([m1, m2], { delay: 0.5 }), S.create(lead, { delay: 0.9 }), S.write(tM1, { delay: 0.8 }), S.write(tM2, { delay: 1.2 }), S.write(tM3, { delay: 1.6 })]);
    S.step('<b>Object</b> và <b>Hatch</b>: thép màu vàng, nét ẩn và tham khảo màu $8$. Với thép chọn Hatch = None, nếu không chân cột bị bôi đen.',
      [S.fadeOut([tM1, tM2, tM3], { dur: 0.4 }), S.create([hA, hB], { delay: 0.5 }), S.write([hAL, hBL], { delay: 0.8 }), S.create([lg1, lg2, lg3], { delay: 1.6 }), S.write([lg1t, lg2t, lg3t], { delay: 1.9 })], { wait: 0.8 });
    S.step('<b>Grid</b>: đổi hình bao nhãn từ ellipse sang <b>circle</b>, đường lưới kiểu Center màu $8$ và rút ngắn phần đưa ra ngoài (Extension).',
      [S.fadeOut([hA, hB, hAL, hBL, lg1, lg2, lg3, lg1t, lg2t, lg3t], { dur: 0.4 }), S.create([bub, gAx], { delay: 0.5 }), S.write(bubN, { delay: 0.8 }), S.write(gT1, { delay: 1 }),
       S.set(e, { v: 0, dur: 1.4, delay: 2 }), S.set(ex, { v: 1, dur: 1.4, delay: 3.4 }), S.write([gT2, gT3], { delay: 3.6 })], { wait: 0.8 });
    S.step('<b>Tóm lại:</b> dim ở trái và trên, có dim tổng; mark, object, hatch, grid chỉnh một lần rồi lưu thành tệp @ để dùng cho mọi GA.',
      [S.fadeOut([bub, bubN, gAx, gT1, gT2, gT3], { dur: 0.4 }), S.lag(S.write(chips), 0.3, 0.5), S.indicate([tot, totT], { delay: 1.8 })], { wait: 1.5 });
  }
});
