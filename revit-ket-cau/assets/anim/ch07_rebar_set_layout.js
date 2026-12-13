/* Hoạt hình ch07 bài 5: bốn quy tắc bố trí Rebar Set trên cùng vùng L = 1560 mm */
GeoAnim.register('ch07_rebar_set_layout', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 1560, s = 200, d = 12, i;
    var nMax = Math.ceil(L / s - 1e-9) + 1, pMax = L / (nMax - 1);
    var nFix = 8, pFix = L / (nFix - 1);
    var nSp = 8, sSp = 150, used = (nSp - 1) * sSp, free = L - used;
    var sc = 16, dc = 50, nCl = Math.floor(L / (dc + sc) + 1e-9) + 1, pCl = L / (nCl - 1), gCl = pCl - sc;
    var X0 = -6.5, X1 = 6.5, k = (X1 - X0) / L, hb = 0.55;
    var rows = [2.9, 0.9, -1.1, -3.1];
    function bars(y, n, p, col, w) { var a = []; for (var j = 0; j < n; j++) a.push(S.segment([X0 + j * p * k, y - hb / 2], [X0 + j * p * k, y + hb / 2], { color: col, width: w || 4 })); return a; }
    function base(y, col) { return S.segment([X0, y], [X1, y], { color: col || K.grey, width: 1.5, dash: 6 }); }
    var zone = S.segment([X0, 4.3], [X1, 4.3], { color: K.white, width: 2.5 });
    var tL = S.tex([0, 4.65], 'L = 1560\\ \\text{mm (vùng phân bố)}', { color: K.white, size: 0.8 });
    var one = bars(0, 1, 0, K.blue, 5);
    var tOne = S.text([0, 2.4], 'Đặt <b>một thanh</b> rồi nhân thành bộ bằng quy tắc bố trí', { size: 1 });
    // hàng 1: Maximum Spacing
    var b1 = bars(rows[0], nMax, pMax, K.blue), l1 = base(rows[0]);
    var t1 = S.tex([X0, rows[0] + 0.7], '\\text{Maximum Spacing } s = 200: \\ n = \\lceil 1560/200 \\rceil + 1 = ' + nMax + ',\\ p = ' + S.fmt(pMax, 1), { color: K.blue, size: 0.68, anchor: 'left' });
    // hàng 2: Fixed Number
    var b2 = bars(rows[1], nFix, pFix, K.green), l2 = base(rows[1]);
    var t2 = S.tex([X0, rows[1] + 0.7], '\\text{Fixed Number } n = 8: \\ p = 1560/7 \\approx ' + S.fmt(pFix, 1), { color: K.green, size: 0.68, anchor: 'left' });
    // hàng 3: Number with Spacing
    var b3 = bars(rows[2], nSp, sSp, K.orange), l3 = base(rows[2]);
    var emp = S.segment([X0 + used * k, rows[2]], [X1, rows[2]], { color: K.red, width: 3, dash: 6 });
    var t3 = S.tex([X0, rows[2] + 0.7], '\\text{Number with Spacing } n = 8,\\ s = 150: \\ 7 \\cdot 150 = ' + used + ',\\ \\text{còn trống } ' + free, { color: K.orange, size: 0.68, anchor: 'left' });
    // hàng 4: Minimum Clear Spacing
    var b4 = bars(rows[3], nCl, pCl, K.purple, 3), l4 = base(rows[3]);
    var t4 = S.tex([X0, rows[3] + 0.7], '\\text{Minimum Clear Spacing } 50,\\ \\varnothing 16: \\ n = \\lfloor 1560/66 \\rfloor + 1 = ' + nCl, { color: K.purple, size: 0.68, anchor: 'left' });
    var gx = X0 + 3 * pCl * k;
    var gapLine = S.arrow([gx + 0.02, rows[3] - 0.5], [gx + pCl * k - 0.02, rows[3] - 0.5], { color: K.yellow, width: 2 });
    var tGap = S.tex([gx + pCl * k / 2, rows[3] - 0.85], 'a = p - d \\approx ' + S.fmt(gCl, 1), { color: K.yellow, size: 0.7 });
    var sum1 = S.tex([0, 0.3], 'n_{\\max} = \\lceil L/s \\rceil + 1 \\ \\ (p \\le s)', { color: K.blue, size: 0.85 });
    var sum2 = S.tex([0, -0.7], 'n_{\\text{Fixed}} = n \\ \\ (p = L/(n-1))', { color: K.green, size: 0.85 });
    var sum3 = S.tex([0, -1.7], 'n_{\\text{Spacing}} = n \\ \\ (\\text{dùng } (n-1)s)', { color: K.orange, size: 0.85 });
    var sum4 = S.tex([0, -2.7], 'n_{\\text{Clear}} = \\lfloor L/(s+d) \\rfloor + 1', { color: K.purple, size: 0.85 });

    S.step('Một vùng cần thép dài $L = 1560$ mm. Ta chỉ đặt <b>một thanh</b> rồi để Revit nhân thành cả bộ (Rebar Set).',
      [S.create(zone), S.write(tL, { delay: 0.5 }), S.fadeIn(one, { delay: 0.8 }), S.write(tOne, { delay: 1.2 })]);
    S.step('<b>Maximum Spacing</b>: nhập bước tối đa $s = 200$. Số thanh làm tròn lên rồi chia đều: $n = ' + nMax + '$ và bước thực $' + S.fmt(pMax, 1) + '$ mm, nhỏ hơn $200$.',
      [S.fadeOut([tOne].concat(one), { dur: 0.3 }), S.create(l1[0] ? l1 : []), S.lag(S.create(b1, { dur: 0.3 }), 0.12, 0.4), S.write(t1, { delay: 1.8 })]);
    S.step('<b>Fixed Number</b>: biết đúng số thanh $n = 8$ thì bước tự suy ra $p = 1560/7 \\approx ' + S.fmt(pFix, 1) + '$ mm.',
      [S.create(l2), S.lag(S.create(b2, { dur: 0.3 }), 0.12, 0.3), S.write(t2, { delay: 1.5 })]);
    S.step('<b>Number with Spacing</b>: nhập cả $n = 8$ và $s = 150$. Bộ thanh chỉ chiếm $7 \\cdot 150 = ' + used + '$ mm, còn trống $' + free + '$ mm.',
      [S.create(l3), S.lag(S.create(b3, { dur: 0.3 }), 0.12, 0.3), S.create(emp, { delay: 1.5 }), S.write(t3, { delay: 1.5 })]);
    S.step('<b>Minimum Clear Spacing</b>: giữ khoảng hở tối thiểu $50$ mm giữa các thanh Ø16, nên bước tim tối thiểu là $50 + 16 = 66$ mm.',
      [S.create(l4), S.lag(S.create(b4, { dur: 0.2 }), 0.05, 0.3), S.write(t4, { delay: 1.8 })]);
    S.step('Khoảng hở giữa hai thanh bằng bước tim trừ đường kính: $a = p - d = ' + S.fmt(pCl, 2) + ' - 16 \\approx ' + S.fmt(gCl, 1) + '$ mm, lớn hơn $50$ nên bê tông chảy lọt.',
      [S.create(gapLine), S.write(tGap, { delay: 0.5 }), S.indicate(tGap, { delay: 1.2 })]);
    var all = [].concat(b1, b2, b3, b4, l1, l2, l3, l4, [t1, t2, t3, t4, emp, gapLine, tGap, zone, tL]);
    S.step('<b>Tóm lại:</b> chọn quy tắc theo điều đã biết. Cần không thưa hơn thiết kế thì Maximum Spacing; biết số thanh thì Fixed Number; kiểm tra bê tông chảy lọt thì Minimum Clear Spacing.',
      [S.fadeOut(all, { dur: 0.6 }), S.write(sum1, { delay: 0.7 }), S.write(sum2, { delay: 1.2 }), S.write(sum3, { delay: 1.7 }), S.write(sum4, { delay: 2.2 })], { wait: 1.5 });
  }
});
