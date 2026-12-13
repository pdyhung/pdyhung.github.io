/* Hoạt hình ch04 bài 2: tổng cấp số cộng — ghép hai bậc thang thành hình chữ nhật (Gauss) */
GeoAnim.register('ch04_tong_cap_so_cong', {
  bbox: [-1.5, 9.5, 15.5, -2],
  build: function (S, K) {
    var N = 6, k, j, S6 = N * (N + 1) / 2, S100 = 100 * 101 / 2;
    function cell(x, y, c) { return S.polygon([[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], { color: c, fill: c, fillOpacity: 0.5, width: 1.5 }); }
    var blue = [], orange = [], byCol = [];
    for (k = 1; k <= N; k++) {
      var col = [];
      for (j = 0; j < k; j++) { var c1 = cell(k - 1, j, K.blue); blue.push(c1); col.push(c1); }
      byCol.push(col);
      for (j = 0; j < k; j++) orange.push(cell(k - 1 + 8, j, K.orange));
    }
    var sum1 = S.tex([3, 8.7], '1 + 2 + 3 + 4 + 5 + 6', { color: K.blue, size: 1 });
    var sum2 = S.tex([3, 8.7], 'S_6 = 1 + 2 + 3 + 4 + 5 + 6 = ' + S6, { color: K.blue, size: 1 });
    var nlab = S.tex([3, -0.8], 'n = ' + N + ' \\text{ cột}', { size: 0.85 });
    var rect = S.polygon([[0, 0], [N, 0], [N, N + 1], [0, N + 1]], { color: K.yellow, fillOpacity: 0, width: 3 });
    var side = S.tex([-0.9, (N + 1) / 2], String(N + 1), { color: K.yellow, size: 1.1 });
    var t1 = S.tex([11, 6], '2S_6 = 6 \\cdot 7 = ' + 2 * S6, { color: K.yellow, size: 1.1 });
    var t2 = S.tex([11, 4.6], 'S_6 = \\dfrac{6 \\cdot 7}{2} = ' + S6, { color: K.yellow, size: 1.1 });
    var t3 = S.tex([11, 2.9], 'S_n = \\dfrac{n\\,(u_1 + u_n)}{2}', { color: K.yellow, size: 1.15 });
    var t4 = S.tex([11, 1.0], 'S_{100} = \\dfrac{100 \\cdot 101}{2} = ' + S100, { color: K.white, size: 0.95 });
    var c0 = [11, 3.5];

    S.step('Xếp các cột ô vuông: cột 1 có 1 ô, cột 2 có 2 ô, …, cột 6 có 6 ô. Đây là tổng $1 + 2 + 3 + 4 + 5 + 6$.',
      [S.lag(byCol.map(function (c) { return S.fadeIn(c, { scale: 0.2, dur: 0.4 }); }), 0.35), S.write(sum1, { delay: 2.2 })]);
    S.step('Đếm tất cả các ô: $S_6 = ' + S6 + '$. Nhưng với $100$ cột thì đếm sao nổi?',
      [S.retex(sum1, 'S_6 = 1 + 2 + 3 + 4 + 5 + 6 = ' + S6)]);
    S.step('Mẹo của Gauss: lấy &lt;b&gt;một bản sao&lt;/b&gt; của bậc thang này (màu cam).',
      [S.lag(S.fadeIn(orange, { scale: 0.2, dur: 0.4 }), 0.04)]);
    S.step('Lật ngược bản sao (quay $180^\\circ$) rồi ghép vào chỗ trống phía trên…',
      [S.rotate(orange, 180, c0, { dur: 1.6 }), S.shift(orange, [-8, 0], { dur: 1.6, delay: 1.8 })], { wait: 0.4 });
    S.step('…hai bậc thang khít nhau thành &lt;b&gt;hình chữ nhật&lt;/b&gt; $6 \\times 7$: mỗi cột cao $1 + 6 = 7$.',
      [S.create(rect), S.write(side, { delay: 0.5 }), S.write(nlab, { delay: 0.8 })]);
    S.step('Hình chữ nhật có $6 \\cdot 7 = ' + 2 * S6 + '$ ô, gồm &lt;b&gt;hai&lt;/b&gt; bậc thang bằng nhau, nên $2S_6 = 42$.',
      [S.write(t1)]);
    S.step('Suy ra $S_6 = ' + S6 + '$. Tổng quát: $S_n = \\dfrac{n(u_1 + u_n)}{2}$ — số số hạng nhân trung bình cộng của số đầu và số cuối.',
      [S.write(t2), S.write(t3, { delay: 1.2 }), S.indicate(t3, { delay: 2.4 })]);
    S.step('Cậu bé Gauss tính $1 + 2 + \\dots + 100 = \\dfrac{100 \\cdot 101}{2} = ' + S100 + '$ chỉ trong vài giây.',
      [S.write(t4), S.indicate(t4, { delay: 1 })], { wait: 1.5 });
  }
});
