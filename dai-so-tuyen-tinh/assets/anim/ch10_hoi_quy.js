/* Hoạt hình ch10 bài 7: ô vuông sai số; đường hồi quy làm tổng diện tích nhỏ nhất. */
GeoAnim.register('ch10_hoi_quy', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var data = [[0, 1], [1, 3], [2, 2], [3, 5], [4, 5]], O = [-6.8, -4], sx = 1.6, sy = 1.15;
    function P(x, y) { return [O[0] + sx * x, O[1] + sy * y]; }
    var m = S.value(0), c = S.value(3.2);
    function yh(x) { return m.s.v * x + c.s.v; }
    function sse() { return data.reduce(function (s, p) { var r = p[1] - yh(p[0]); return s + r * r; }, 0); }
    var gx = S.segment(O, [1.4, O[1]], { color: K.grey, width: 1.5 }), gy = S.segment(O, P(0, 7), { color: K.grey, width: 1.5 });
    var lx = S.tex([1.7, O[1]], 'x', { color: K.muted }), ly = S.tex(P(0.3, 7), 'y', { color: K.muted });
    var dots = data.map(function (p) { return S.point(P(p[0], p[1]), { color: K.purple, r: 7 }); });
    var line = S.segment(function () { return P(-0.2, yh(-0.2)); }, function () { return P(4.5, yh(4.5)); }, { color: K.blue, width: 4 });
    var sq = data.map(function (p) {
      return S.polygon(function () {
        var a = P(p[0], p[1]), b = P(p[0], yh(p[0])), s = Math.abs(a[1] - b[1]);
        return [b, [b[0] + s, b[1]], [a[0] + s, a[1]], a];
      }, { color: K.red, fill: K.red, fillOpacity: 0.22, width: 1.5 });
    });
    var f1 = S.tex([4.8, 3.7], function () { return 'y = ' + S.fmt(m.s.v, 2) + 'x + ' + S.fmt(c.s.v, 2); }, { color: K.blue, size: 1.15 });
    var f2 = S.tex([4.8, 2.3], function () { return '\\text{tổng diện tích} = ' + S.fmt(sse(), 2); }, { color: K.red, size: 1.05 });
    var f3 = S.tex([4.8, 0.5], '\\begin{bmatrix} 0 & 1 \\\\ 1 & 1 \\\\ 2 & 1 \\\\ 3 & 1 \\\\ 4 & 1 \\end{bmatrix}\\begin{bmatrix} m \\\\ c \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 3 \\\\ 2 \\\\ 5 \\\\ 5 \\end{bmatrix}', { size: 0.85 });
    var f4 = S.tex([4.8, -1.8], '\\begin{bmatrix} 30 & 10 \\\\ 10 & 5 \\end{bmatrix}\\begin{bmatrix} m \\\\ c \\end{bmatrix} = \\begin{bmatrix} 42 \\\\ 16 \\end{bmatrix}', { color: K.yellow, size: 0.95 });
    var f5 = S.tex([4.8, -3.3], 'm = 1,\\quad c = 1{,}2', { color: K.green, size: 1.15 });

    S.step('Năm điểm dữ liệu. Chúng đi lên nhưng không nằm trên một đường thẳng.', [S.create([gx, gy]), S.write([lx, ly], { delay: 0.4 }), S.lag(dots.map(function (p) { return S.fadeIn(p); }), 0.2, 0.6)]);
    S.step('Thử một đường thẳng. Sai số của mỗi điểm là đoạn lệch theo phương đứng; dựng trên đó một <b>ô vuông</b>.', [S.create(line), S.create(sq, { delay: 0.8 }), S.write(f1, { delay: 0.8 }), S.write(f2, { delay: 1.6 })]);
    S.step('Xoay và nâng đường thẳng: tổng diện tích các ô vuông thay đổi.', [S.set(m, { v: 1.5 }, { dur: 2 }), S.set(c, { v: 0.5 }, { dur: 2 })], { wait: 0.8 });
    S.step('Muốn cả năm phương trình $mx_i + c = y_i$ đúng cùng lúc là không thể: hệ vô nghiệm.', [S.write(f3)]);
    S.step('Giải phương trình chuẩn $A^TA\\hat x = A^T\\vec b$.', [S.write(f4)]);
    S.step('Đường $y = x + 1{,}2$ làm tổng diện tích nhỏ nhất: đó là đường hồi quy.', [S.write(f5), S.set(m, { v: 1 }, { delay: 0.8, dur: 2 }), S.set(c, { v: 1.2 }, { delay: 0.8, dur: 2 }), S.indicate(f2, { delay: 3 })], { wait: 1 });
  }
});
