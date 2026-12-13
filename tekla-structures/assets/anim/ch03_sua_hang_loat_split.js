/* Hoạt hình ch03 b5: sửa hàng loạt (chỉ tích ô Top) và Split / Combine dầm: bảo toàn chiều dài, khối lượng */
GeoAnim.register('ch03_sua_hang_loat_split', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var Ac = 2 * 150 * 9 + (300 - 18) * 6.5, gc = Ac * 7850e-6;      /* H300: kg/m */
    var Ab = 2 * 125 * 9 + (250 - 18) * 6, gb = Ab * 7850e-6;        /* H250: kg/m */
    var Lm = 6, mTot = Lm * gb, mHalf = mTot / 2, dm = 3 * gc;
    function f(x, d) { return S.fmt(x, d); }
    /* ---- phần A: ba cột, sửa riêng Top ---- */
    var gy = -3.6, sc = 0.7, hv = S.value(6), cxs = [-6.2, -4.6, -3.0];
    var ground = S.segment([-7.2, gy], [-1.8, gy], { color: K.muted, width: 3 });
    var cols = cxs.map(function (cx) {
      return S.polygon(function () { return [[cx - 0.25, gy], [cx + 0.25, gy], [cx + 0.25, gy + hv.s.v * sc], [cx - 0.25, gy + hv.s.v * sc]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    });
    var topLn = S.segment(function () { return [-7.2, gy + hv.s.v * sc]; }, function () { return [-1.8, gy + hv.s.v * sc]; }, { color: K.yellow, dash: 8, width: 2 });
    var topTx = S.tex(function () { return [-4.6, gy + hv.s.v * sc + 0.55]; }, function () { return '\\text{Top} = ' + Math.round(hv.s.v * 1000); }, { color: K.yellow, size: 0.85 });
    var rows = [['Profile', K.blue], ['Class', K.purple], ['Top', K.yellow]];
    var bx = [], bl = [], by = [2.4, 1.2, 0];
    rows.forEach(function (r, i) {
      bx.push(S.polygon([[1.3, by[i] - 0.25], [1.8, by[i] - 0.25], [1.8, by[i] + 0.25], [1.3, by[i] + 0.25]], { color: r[1], fill: r[1], fillOpacity: 0.8, width: 2 }));
      bl.push(S.text([2.1, by[i]], r[0], { color: r[1], size: 0.85, anchor: 'left' }));
    });
    var hd = S.text([2.6, 3.5], 'Ô tích trong hộp thoại', { color: K.muted, size: 0.75 });
    var dTx = S.tex([2.4, -1.4], '3\\cdot ' + f(gc, 2) + ' \\approx ' + f(dm, 2) + '\\ \\text{kg/cột}', { color: K.green, size: 0.8, anchor: 'left' });
    var gTx = S.tex([2.4, -2.5], 'g_{H300} = ' + f(gc, 2) + '\\ \\text{kg/m}', { color: K.muted, size: 0.8, anchor: 'left' });
    var A = [ground].concat(cols, [topLn, topTx, hd, dTx, gTx], bx, bl);
    /* ---- phần B: dầm 6000, Split và Combine ---- */
    var gap = S.value(0), by0 = 1.0, hh = 0.3, xa = -4, xb = 4, xm = 0, u = (xb - xa) / Lm;
    var whole = S.polygon([[xa, by0 - hh], [xb, by0 - hh], [xb, by0 + hh], [xa, by0 + hh]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var pl = S.polygon(function () { return [[xa, by0 - hh], [xm - gap.s.v, by0 - hh], [xm - gap.s.v, by0 + hh], [xa, by0 + hh]]; }, { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var pr = S.polygon(function () { return [[xm + gap.s.v, by0 - hh], [xb, by0 - hh], [xb, by0 + hh], [xm + gap.s.v, by0 + hh]]; }, { color: K.teal, fill: K.teal, fillOpacity: 0.35, width: 3 });
    var cutPt = S.point([xm, by0 + 0.75], { color: K.red, r: 6, label: 'Split', labelDir: [0.25, 0.35] });
    var cutLn = S.segment([xm, by0 + 0.6], [xm, by0 - 0.6], { color: K.red, dash: 6, width: 2 });
    var dimA = S.arrow([xa, -0.5], [xb, -0.5], { color: K.white, width: 2 }), dimB = S.arrow([xb, -0.5], [xa, -0.5], { color: K.white, width: 2 });
    var lenTx = S.tex([0, -1.1], 'L = ' + Lm * 1000 + '\\ \\text{mm}', { color: K.white, size: 0.9 });
    var mWhole = S.tex([0, -2.1], 'm = 6\\cdot' + f(gb, 2) + ' = ' + f(mTot, 2) + '\\ \\text{kg}', { color: K.yellow, size: 0.9 });
    var h1 = S.arrow([xa, -0.5], [xm - 0.2, -0.5], { color: K.green, width: 2 }), h2 = S.arrow([xm + 0.2, -0.5], [xb, -0.5], { color: K.teal, width: 2 });
    var l1 = S.tex([-2, -1.1], '3000\\ \\text{mm}', { color: K.green, size: 0.85 }), l2 = S.tex([2, -1.1], '3000\\ \\text{mm}', { color: K.teal, size: 0.85 });
    var m1 = S.tex([-2, -2.1], f(mHalf, 2) + '\\ \\text{kg}', { color: K.green, size: 0.85 }), m2 = S.tex([2, -2.1], f(mHalf, 2) + '\\ \\text{kg}', { color: K.teal, size: 0.85 });
    var sum = S.tex([0, -3.3], f(mHalf, 2) + ' + ' + f(mHalf, 2) + ' = ' + f(mTot, 2) + '\\ \\text{kg: không đổi}', { color: K.yellow, size: 0.9 });
    var cnt = S.tex([0, -4.3], '\\text{part: } 1 \\to 2,\\quad \\text{đầu liên kết: } +2(k-1) = +2', { color: K.orange, size: 0.85 });
    var e1 = S.point([xm - 0.25, by0], { color: K.orange, r: 6 }), e2 = S.point([xm + 0.25, by0], { color: K.orange, r: 6 });
    var cmb = S.text([0, 3.4], 'Combine: nối hai nửa cùng profile, thẳng hàng', { color: K.muted, size: 0.8 });
    var B = [whole, pl, pr, cutPt, cutLn, dimA, dimB, lenTx, mWhole, h1, h2, l1, l2, m1, m2, sum, cnt, e1, e2, cmb];
    var fin = S.tex([0, 3.2], '\\text{Modify: chỉ ô được tích bị ghi đè}', { color: K.green, size: 1 });
    var fin2 = S.tex([0, 1.8], '\\text{Split: } \\textstyle\\sum L,\\ \\sum m \\text{ không đổi; số part } +(k-1)', { color: K.yellow, size: 1 });

    S.step('Ba cột trục C đang cao 6 m (Top = 6000), bản vẽ chỉ cần 3 m. Sửa từng cột thì chậm.',
      [S.create(ground), S.lag(S.create(cols, { dur: 1 }), 0.3, 0.3), S.create(topLn, { delay: 1.2 }), S.write(topTx, { delay: 1.4 })]);
    S.step('Chọn cả ba cột, mở hộp thoại: các ô tích ở đầu dòng quyết định thông số nào bị <b>Modify</b> ghi đè. Nếu tích hết, cả Profile và Class cũng bị đổi theo.',
      [S.fadeIn(hd), S.lag(S.fadeIn(bx), 0.25, 0.3), S.lag(S.fadeIn(bl), 0.25, 0.3), S.indicate(bx, { delay: 1.5 })]);
    S.step('Bỏ tích Profile và Class, chỉ giữ ô <b>Top</b>, nhập 3000 rồi Modify: cả ba cột hạ xuống cùng lúc.',
      [S.set([bx[0], bx[1]], { fillOpacity: 0, dur: 0.6 }), S.set(hv, { v: 3, delay: 1, dur: 1.8 }), S.indicate(bx[2], { delay: 0.6 })]);
    S.step('Mỗi cột H300 nhẹ đi $3 \\times ' + f(gc, 2) + ' \\approx ' + f(dm, 2) + '$ kg; đơn trọng $g = A \\cdot 7850 \\cdot 10^{-6}$.',
      [S.write(gTx), S.write(dTx, { delay: 0.8 })]);
    S.step('Sang bài toán <b>Split</b>: một dầm H250 dài 6000 mm nặng $6 \\times ' + f(gb, 2) + ' = ' + f(mTot, 2) + '$ kg.',
      [S.fadeOut(A, { dur: 0.6 }), S.create(whole, { delay: 0.6, dur: 1 }), S.create([dimA, dimB], { delay: 1.4 }), S.write(lenTx, { delay: 1.6 }), S.write(mWhole, { delay: 2.1 })]);
    S.step('Nhấp dầm rồi nhấp <b>trung điểm</b> (Snap Middle point): dầm tách thành hai cấu kiện độc lập, mỗi nửa dài 3000 mm.',
      [S.create(cutPt), S.create(cutLn, { delay: 0.5 }), S.hide(whole, { delay: 1 }), S.show([pl, pr], { delay: 1 }), S.set(gap, { v: 0.2, delay: 1.1, dur: 0.8 }),
        S.fadeOut([dimA, dimB, lenTx, mWhole], { delay: 0.8, dur: 0.4 }), S.create([h1, h2], { delay: 1.6 }), S.write([l1, l2], { delay: 1.8 })]);
    S.step('Mỗi nửa nặng ' + (+mHalf.toFixed(2)).toString().replace('.', ',') + ' kg. Tổng chiều dài và khối lượng không đổi, nhưng số cấu kiện tăng và có thêm hai đầu liên kết cần làm.',
      [S.write([m1, m2]), S.write(sum, { delay: 1 }), S.create([e1, e2], { delay: 1.8 }), S.write(cnt, { delay: 2.2 })]);
    S.step('<b>Combine</b> làm ngược lại: nhấp lần lượt hai nửa, chúng nối lại thành một dầm 6000 mm.',
      [S.fadeOut([e1, e2, cnt, sum, h1, h2, l1, l2, m1, m2, cutPt, cutLn], { dur: 0.5 }), S.fadeIn(cmb, { delay: 0.3 }), S.set(gap, { v: 0, delay: 0.6, dur: 0.8 }), S.set([pl, pr], { color: K.blue, fill: K.blue, delay: 0.8, dur: 0.8 }), S.create([dimA, dimB], { delay: 1.4 }), S.write(lenTx, { delay: 1.5 })]);
    S.step('Tóm lại: Modify chỉ ghi đè ô được tích; Split giữ nguyên tổng chiều dài và khối lượng, chỉ tăng số cấu kiện.',
      [S.fadeOut(B, { dur: 0.6 }), S.write(fin, { delay: 0.6 }), S.write(fin2, { delay: 1.6 }), S.indicate([fin, fin2], { delay: 2.8 })], { wait: 1.2 });
  }
});
