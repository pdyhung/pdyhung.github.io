/* Hoạt hình ch13 bài 1: sơ đồ chọn chiến lược phân tích tam thức 6x² + 5x − 4 = (3x + 4)(2x − 1) */
GeoAnim.register('ch13_chien_luoc', {
  bbox: [-9, 5, 9, -5],
  build: function (S, K) {
    var cx = -5.4, ys = [3.6, 1.7, -0.2, -2.1];
    var names = ['1. Nhân tử chung', '2. Đếm số hạng', '3. Phân tích tiếp', '4. Nhân lại, kiểm tra'];
    var boxes = [], labels = [], arrows = [];
    names.forEach(function (n, i) {
      var y = ys[i];
      boxes.push(S.polygon([[cx - 3, y + 0.6], [cx + 3, y + 0.6], [cx + 3, y - 0.6], [cx - 3, y - 0.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 2 }));
      labels.push(S.text([cx, y], n, { color: K.white, size: 1 }));
      if (i < 3) arrows.push(S.arrow([cx, y - 0.65], [cx, ys[i + 1] + 0.65], { color: K.muted, width: 2 }));
    });
    var X = 4.8;
    var e0 = S.tex([X, 3.6], '6x^2 + 5x - 4', { color: K.white, size: 1.5 });
    var ac = 6 * (-4), b = 5;
    var e1 = S.tex([X, 2.4], 'ac = 6\\cdot(-4) = ' + ac + ',\\quad b = ' + b, { color: K.yellow, size: 1 });
    var rows = [], target = null;
    for (var m = 1; m <= 24; m++) {
      if (ac % m === 0 && (m === 1 || m === 2 || m === 3 || m === 4 || m === 6 || m === 8 || m === 12 || m === 24)) {
        var n = ac / m, ok = (m + n === b);
        var r = S.tex([X, 1.5 - rows.length * 0.55], '(' + m + ';\\,' + n + ')\\ \\to\\ ' + m + '+(' + n + ') = ' + (m + n), { color: ok ? K.green : K.muted, size: ok ? 0.95 : 0.8 });
        rows.push(r); if (ok) target = r;
      }
    }
    var s1 = S.tex([X, 1.4], '6x^2 + 8x - 3x - 4', { color: K.white, size: 1.15 });
    var s2 = S.tex([X, 0.3], '= 2x(3x+4) - (3x+4)', { color: K.white, size: 1.15 });
    var s3 = S.tex([X, -0.9], '= (3x+4)(2x-1)', { color: K.yellow, size: 1.4 });
    var chk = (3 * 2) + 'x^2 + (' + (-3 + 8) + ')x - 4';
    var s4 = S.tex([X, -2.1], '(3x+4)(2x-1) = ' + chk.replace('(5)', '5'), { color: K.green, size: 0.95 });
    var q1 = S.tex([X, 1.6], '9x^2 - 30x + 25 = (3x - 5)^2', { color: K.teal, size: 1 });
    var q2 = S.tex([X, 0.5], '16x^2 - 25y^2 = (4x - 5y)(4x + 5y)', { color: K.orange, size: 1 });
    var q3 = S.tex([X, -0.6], 'x^4 - 13x^2 + 36 = (x^2-4)(x^2-9)', { color: K.purple, size: 1 });
    var q4 = S.tex([X, -1.6], '= (x-2)(x+2)(x-3)(x+3)', { color: K.purple, size: 1 });

    S.step('Gặp một đa thức, ta đi theo <b>sơ đồ</b>: rút nhân tử chung, đếm số hạng, phân tích tiếp, rồi nhân lại để kiểm tra.',
      [S.lag(boxes.map(function (bx, i) { return S.create(bx, { dur: 0.6 }); }), 0.45), S.lag(labels.map(function (l) { return S.write(l); }), 0.45, 0.2), S.lag(arrows.map(function (a) { return S.create(a); }), 0.45, 0.6)]);
    S.step('Thử với tam thức $6x^2+5x-4$. Không có nhân tử chung, có ba hạng tử, nên ta tính $ac=-24$ và $b=5$.',
      [S.indicate(boxes[0]), S.write(e0), S.write(e1, { delay: 1 }), S.indicate(boxes[1], { delay: 1 })]);
    S.step('Tìm hai số có <b>tích bằng $-24$</b> và <b>tổng bằng $5$</b>: liệt kê các cặp có tích $-24$ rồi cộng thử.',
      [S.fadeOut(e1, { dur: 0.4 }), S.lag(rows.map(function (r) { return S.fadeIn(r, { shift: [0.4, 0] }); }), 0.45, 0.4)], { wait: 0.8 });
    S.step('Cặp $(8;-3)$ có tổng bằng $5$. Đó là cặp ta cần!',
      [S.indicate(target, { color: K.green }), S.set(target, { size: 1.2 })]);
    S.step('Tách $5x = 8x - 3x$ rồi <b>nhóm</b>: $2x(3x+4) - (3x+4)$, hai nhóm có chung nhân tử $(3x+4)$.',
      [S.fadeOut(rows, { dur: 0.5 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.8 })]);
    S.step('Đặt nhân tử chung ra ngoài: $6x^2+5x-4 = (3x+4)(2x-1)$. Nhân lại để kiểm tra: đúng!',
      [S.write(s3), S.indicate(boxes[2], { delay: 0.5 }), S.write(s4, { delay: 1.4 }), S.indicate(boxes[3], { delay: 1.6 })]);
    S.step('Hai dạng đặc biệt nên nhận ra ngay: <b>bình phương đúng</b> và <b>hiệu hai bình phương</b>. Đa thức có cấu trúc lặp thì đặt ẩn phụ $u=x^2$.',
      [S.fadeOut([e0, s1, s2, s3, s4], { dur: 0.5 }), S.lag([S.write(q1), S.write(q2), S.write(q3), S.write(q4)], 1.0, 0.6)], { wait: 1 });
    S.step('<b>Tóm lại:</b> nhân tử chung, đếm số hạng, phân tích tiếp, nhân lại kiểm tra. Nhớ: tổng hai bình phương không phân tích được trên số thực.',
      [S.lag(boxes.map(function (bx) { return S.indicate(bx); }), 0.3)], { wait: 1.2 });
  }
});
