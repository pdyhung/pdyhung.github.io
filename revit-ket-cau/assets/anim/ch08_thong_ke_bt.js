/* Hoạt hình ch08 b1: thống kê khối lượng bê tông — cột, dầm, sàn → bảng Schedule */
GeoAnim.register('ch08_thong_ke_bt', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function box(x, y, w, h, dx, dy, col, fo) {
      fo = fo || 1;
      var o = { color: col, width: 2.5 };
      function P(pts, a) { return S.polygon(pts, { color: col, fill: col, fillOpacity: a * fo, width: 2.5 }); }
      return [P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 0.25),
        P([[x, y + h], [x + w, y + h], [x + w + dx, y + h + dy], [x + dx, y + h + dy]], 0.42),
        P([[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]], 0.14),
        S.segment([x, y], [x + dx, y + dy], { color: col, width: 1.5, dash: 6 }),
        S.segment([x + dx, y + dy], [x + w + dx, y + dy], { color: col, width: 1.5, dash: 6 }),
        S.segment([x + dx, y + dy], [x + dx, y + h + dy], { color: col, width: 1.5, dash: 6 })];
    }

    var b = 0.22, hc = 3.6;
    var vC1 = b * b * hc, vC2 = 0.22 * 0.3 * hc, n1 = 8, n2 = 4;
    var bm = [[3.38, 6], [3.98, 3], [4.28, 4], [2.78, 4]];
    var sumL = 0, nB = 0; bm.forEach(function (x) { sumL += x[0] * x[1]; nB += x[1]; });
    var vB = 0.22 * 0.4 * sumL, vS = 11.4 * 7.5 * 0.12, vCol = n1 * vC1 + n2 * vC2, tot = vCol + vB + vS;
    var F = function (x, d) { return S.fmt(x, d); };

    // Bước 1: ba loại cấu kiện -> bảng
    var chips = [], arr = [], names = [['Cột', K.blue, 2.6], ['Dầm', K.green, 0], ['Sàn', K.orange, -2.6]];
    names.forEach(function (n) {
      var p = [[-6.5, n[2] - 0.6], [-3.5, n[2] - 0.6], [-3.5, n[2] + 0.6], [-6.5, n[2] + 0.6]];
      chips.push(S.polygon(p, { color: n[1], fill: n[1], fillOpacity: 0.2 }));
      chips.push(S.text([-5, n[2]], n[0] + ' · Volume', { color: n[1], size: 0.95 }));
      arr.push(S.arrow([-3.3, n[2]], [1.2, n[2] * 0.35], { color: n[1], width: 3 }));
    });
    var schBox = S.polygon([[1.4, -1.4], [6.6, -1.4], [6.6, 1.4], [1.4, 1.4]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.12 });
    var schT = S.text([4, 0.5], 'Bảng Schedule', { color: K.yellow, size: 1 });
    var schS = S.tex([4, -0.5], '\\Sigma\\, V', { color: K.yellow, size: 1.5 });

    // Bước 2: cột
    var col = box(-5.2, -3.4, 0.9, 6, 0.6, 0.45, K.blue);
    var lh = S.tex([-6.3, -0.4], 'h = 3{,}6\\text{ m}', { color: K.blue, size: 0.9 });
    var lb = S.tex([-4.5, -4.0], 'b = 0{,}22\\text{ m}', { color: K.blue, size: 0.9 });
    var cf1 = S.tex([3.2, 2.6], 'V = b\\cdot b\\cdot h', { color: K.white, size: 1.1 });
    var cf2 = S.tex([3.2, 1.3], '= 0{,}22\\cdot 0{,}22\\cdot 3{,}6 = ' + F(vC1, 3) + '\\text{ m}^3', { color: K.blue, size: 1 });
    var cf3 = S.tex([3.2, -0.1], '8\\text{ cột C1}:\\ 8\\cdot ' + F(vC1, 3) + ' = ' + F(n1 * vC1, 2) + '\\text{ m}^3', { color: K.blue, size: 1 });
    var cf4 = S.tex([3.2, -1.4], '\\text{Tính cả 4 cột C2: } V_{cột} = ' + F(vCol, 2) + '\\text{ m}^3', { color: K.yellow, size: 1 });

    // Bước 3: dầm
    var bmShape = box(-6.2, -0.6, 5.4, 0.9, 0.8, 0.6, K.green);
    var bL = S.tex([-3.8, -1.3], 'L = 3{,}38\\text{ m (thông thủy)}', { color: K.green, size: 0.85 });
    var bH = S.tex([-6.95, -0.15], '0{,}40', { color: K.green, size: 0.85 });
    var bf1 = S.tex([3.4, 2.7], 'V = b\\cdot h\\cdot \\textstyle\\sum L', { color: K.white, size: 1.1 });
    var sumStr = bm.map(function (x) { return x[1] + '\\cdot' + F(x[0], 2); }).join('+');
    var bf2 = S.tex([3.4, 1.4], '\\sum L = ' + sumStr, { color: K.green, size: 0.62 });
    var bf3 = S.tex([3.4, 0.4], '= ' + F(sumL, 2) + '\\text{ m}\\quad(' + nB + '\\text{ dầm})', { color: K.green, size: 0.95 });
    var bf4 = S.tex([3.4, -0.9], 'V_{dầm} = 0{,}22\\cdot 0{,}40\\cdot ' + F(sumL, 2) + ' = ' + F(vB, 2) + '\\text{ m}^3', { color: K.yellow, size: 0.95 });

    // Bước 4: sàn
    var sl = box(-5.8, -2.2, 6, 0.35, 2.2, 1.9, K.orange);
    var sA = S.tex([-2.8, -2.9], '11{,}4\\text{ m}', { color: K.orange, size: 0.9 });
    var sB = S.tex([2.3, -1.5], '7{,}5\\text{ m}', { color: K.orange, size: 0.9 });
    var sT = S.tex([-6.7, -2.0], 't = 0{,}12', { color: K.orange, size: 0.85 });
    var sf1 = S.tex([4.6, 2.8], 'V = A\\cdot t', { color: K.white, size: 1.1 });
    var sf2 = S.tex([4.6, 1.6], '= 11{,}4\\cdot 7{,}5\\cdot 0{,}12', { color: K.orange, size: 1 });
    var sf3 = S.tex([4.6, 0.4], '= ' + F(vS, 2) + '\\text{ m}^3', { color: K.yellow, size: 1.2 });

    // Bước 5: bảng
    var xs = [-7.4, -1.2, 3.3], rows = [
      ['Cột C1', n1, n1 * vC1, K.blue], ['Cột C2', n2, n2 * vC2, K.blue],
      ['Dầm', nB, vB, K.green], ['Sàn', 1, vS, K.orange]];
    var tb = [], y0 = 3.4, dy = 1.15;
    tb.push(S.text([xs[0], y0], 'Loại', { color: K.muted, anchor: 'left', size: 0.9 }));
    tb.push(S.text([xs[1], y0], 'Count', { color: K.muted, anchor: 'left', size: 0.9 }));
    tb.push(S.text([xs[2], y0], 'Volume (m³)', { color: K.muted, anchor: 'left', size: 0.9 }));
    tb.push(S.segment([-7.6, y0 - 0.5], [7.6, y0 - 0.5], { color: K.grey, width: 2 }));
    var rowObjs = [];
    rows.forEach(function (r, i) {
      var y = y0 - 1.1 - i * dy;
      rowObjs.push([S.text([xs[0], y], r[0], { color: r[3], anchor: 'left' }), S.tex([xs[1] + 0.3, y], String(r[1]), { color: r[3] }), S.tex([xs[2] + 0.5, y], F(r[2], 2), { color: r[3] })]);
    });
    var yT = y0 - 1.1 - 4 * dy;
    var lineT = S.segment([-7.6, yT + 0.55], [7.6, yT + 0.55], { color: K.yellow, width: 2 });
    var rowT = [S.text([xs[0], yT], 'Grand totals', { color: K.yellow, anchor: 'left' }), S.tex([xs[1] + 0.3, yT], String(n1 + n2 + nB + 1), { color: K.yellow }), S.tex([xs[2] + 0.5, yT], F(tot, 2), { color: K.yellow, size: 1.2 })];

    // Bước 6: thanh chồng
    var bw = 14, bx = -7, by = 0.2, bh = 1.0, parts = [[vCol, K.blue, 'Cột'], [vB, K.green, 'Dầm'], [vS, K.orange, 'Sàn']];
    var barObjs = [], acc = 0;
    parts.forEach(function (p) {
      var w = bw * p[0] / tot, x = bx + bw * acc / tot; acc += p[0];
      barObjs.push(S.polygon([[x, by], [x + w, by], [x + w, by + bh], [x, by + bh]], { color: p[1], fill: p[1], fillOpacity: 0.5 }));
      barObjs.push(S.tex([x + w / 2, by - 0.6], '\\text{' + p[2] + '}\\ ' + Math.round(p[0] / tot * 100) + '\\%', { color: p[1], size: 0.8 }));
    });
    var steelT = S.tex([0, -1.8], '\\text{Thép} \\approx 120\\cdot ' + F(tot, 2) + ' \\approx ' + Math.round(120 * tot) + '\\text{ kg}', { color: K.white, size: 0.85 });

    S.step('Mỗi cột, dầm, sàn trong mô hình đã mang sẵn tham số <b>Volume</b>. Bảng thống kê (<b>Schedule</b>) chỉ việc gom và cộng chúng lại.',
      [S.lag(S.fadeIn(chips, { shift: [-0.5, 0] }), 0.2), S.create(schBox, { delay: 0.8 }), S.lag(S.create(arr), 0.2, 1.1), S.write([schT, schS], { delay: 1.6 })]);
    S.step('Để kiểm tra bảng, ta tính tay từng loại. Cột C1 tiết diện $0{,}22 \\times 0{,}22$ m cao $3{,}6$ m: $V = b \\cdot b \\cdot h$.',
      [S.fadeOut([chips, arr, schBox, schT, schS], { dur: 0.5 }), S.lag(S.create(col), 0.1, 0.5), S.write([lh, lb], { delay: 1.2 }), S.write(cf1, { delay: 1.4 }), S.write(cf2, { delay: 2.2 })]);
    S.step('Nhân với số cột: $8$ cột C1 và $4$ cột C2 (tiết diện $0{,}22 \\times 0{,}30$) cho tổng bê tông cột.',
      [S.write(cf3), S.write(cf4, { delay: 1.2 })]);
    S.step('Dầm: $V = b \\cdot h \\cdot \\sum L$ với $L$ là chiều dài <b>thông thủy</b> giữa hai mặt cột (phần dầm trong cột đã thuộc về cột).',
      [S.fadeOut([col, lh, lb, cf1, cf2, cf3, cf4], { dur: 0.5 }), S.create(bmShape, { delay: 0.5 }), S.write([bL, bH], { delay: 1.2 }), S.write(bf1, { delay: 1.2 }), S.write(bf2, { delay: 1.8 }), S.write(bf3, { delay: 2.6 }), S.write(bf4, { delay: 3.4 })], { wait: 1 });
    S.step('Sàn: thể tích bằng <b>diện tích nhân chiều dày</b>, $V = A \\cdot t$.',
      [S.fadeOut([bmShape, bL, bH, bf1, bf2, bf3, bf4], { dur: 0.5 }), S.create(sl, { delay: 0.5 }), S.write([sA, sB, sT], { delay: 1.3 }), S.write(sf1, { delay: 1.3 }), S.write(sf2, { delay: 2 }), S.write(sf3, { delay: 2.8 })]);
    S.step('Revit lập bảng cho ta: mỗi dòng một loại cấu kiện, cột <b>Count</b> và <b>Volume</b>, hàng cuối là <b>Grand totals</b>. Ta đối chiếu với số tính tay.',
      [S.fadeOut([sl, sA, sB, sT, sf1, sf2, sf3], { dur: 0.5 }), S.create(tb, { delay: 0.5 }), S.lag(rowObjs.map(function (r) { return S.fadeIn(r, { shift: [0, -0.2] }); }), 0.5, 1.2), S.create(lineT, { delay: 3.4 }), S.fadeIn(rowT, { delay: 3.6 })], { wait: 1 });
    S.step('Cột chỉ chiếm khoảng $' + Math.round(vCol / tot * 100) + '\\%$, dầm $' + Math.round(vB / tot * 100) + '\\%$, sàn $' + Math.round(vS / tot * 100) + '\\%$ tổng bê tông. Nhân hàm lượng thép $120$ kg/m³ để ước tính cốt thép.',
      [S.fadeOut([tb, rowObjs, lineT, rowT], { dur: 0.5 }), S.create(barObjs, { delay: 0.6, dur: 1.5 }), S.write(steelT, { delay: 2 })]);
    S.step('<b>Tổng kết:</b> $V = V_{cột} + V_{dầm} + V_{sàn} = ' + F(vCol, 2) + ' + ' + F(vB, 2) + ' + ' + F(vS, 2) + ' = ' + F(tot, 2) + '$ m³. Bảng và tính tay phải khớp nhau.',
      [S.indicate(barObjs, { dur: 1.2 })], { wait: 1.5 });
  }
});
