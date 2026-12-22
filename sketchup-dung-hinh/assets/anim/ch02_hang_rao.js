/* ch02_hang_rao.js — Hàng rào đủ cột bốn góc nhìn từ trên. */
GeoAnim.register('ch02_hang_rao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    var s = 7, x0 = -6.2, y0 = -3.6, w = 0.34, k = 14;
    var land = S.polygon([[x0, y0], [x0 + s, y0], [x0 + s, y0 + s], [x0, y0 + s]], { color: K.white, fill: K.green, fillOpacity: 0.15, width: 3 });
    function sq(x, y, col) { return S.polygon([[x, y], [x + w, y], [x + w, y + w], [x, y + w]], { color: col, fill: col, fillOpacity: 0.8, width: 1 }); }
    var step = (s - w) / k;
    var first = sq(x0, y0, K.yellow), last = sq(x0 + s - w, y0, K.orange);
    var bottom = [], top = [], left = [], right = [];
    for (var i = 1; i < k; i++) bottom.push(sq(x0 + i * step, y0, K.blue));
    for (i = 0; i <= k; i++) top.push(sq(x0 + i * step, y0 + s - w, K.blue));
    for (i = 1; i < k; i++) { left.push(sq(x0, y0 + i * step, K.blue)); right.push(sq(x0 + s - w, y0 + i * step, K.blue)); }
    var t0 = S.text([2, 3.9], 'Đất 10 000 × 10 000', { size: 0.95, anchor: 'left' });
    var t1 = S.text([2, 2.7], 'Cột 200 × 200', { color: K.yellow, size: 0.95, anchor: 'left' });
    var t2 = S.text([2, 1.5], 'Đích: góc đối diện', { color: K.orange, size: 0.95, anchor: 'left' });
    var t3 = S.text([2, 0.3], 'Gõ /14', { color: K.blue, size: 1.1, anchor: 'left' });
    var t4 = S.tex([2, -0.9], '\\tfrac{10000-200}{14} = 700', { size: 1, anchor: 'left', color: K.yellow });
    var t5 = S.tex([2, -2.4], '4 \\times 15 - 4 = 56', { size: 1, anchor: 'left', color: K.yellow });
    var t5b = S.text([2, -3.2], 'cột cho cả bốn cạnh', { size: 0.85, anchor: 'left' });
    S.step('Đề: bốn góc đất đều có cột, mỗi cạnh tổng cộng 15 cột.', [S.create(land), S.fadeIn(t0, { delay: 0.5 })]);
    S.step('Dựng cột 200 × 200 ở góc thứ nhất, nằm trọn trong đất.', [S.fadeIn(first), S.fadeIn(t1)]);
    S.step('M + Ctrl, bắt <b>góc ngoài</b> của cột, đích là góc đất đối diện: cột cuối nằm gọn trong đất.', [S.fadeIn(last, { delay: 0.3 }), S.fadeIn(t2)]);
    S.step('Gõ <b>/14</b>: 14 khoảng, 15 cột, bước tim–tim 700.', [S.fadeIn(t3), S.lag(bottom.map(function (c) { return S.fadeIn(c); }), 0.1, 0.4), S.write(t4, { delay: 1.5 })]);
    S.step('Làm tương tự ba cạnh còn lại. Cột góc dùng chung, đừng đặt hai cột chồng lên nhau.', [S.lag(left.concat(right).map(function (c) { return S.fadeIn(c); }), 0.04), S.lag(top.map(function (c) { return S.fadeIn(c); }), 0.05, 0.8)]);
    S.step('Cả hàng rào có 4 × 15 − 4 = 56 cột: trừ 4 vì mỗi góc được tính hai lần.', [S.write(t5), S.fadeIn(t5b, { delay: 0.5 }), S.indicate(first, { delay: 0.8 })]);
  }
});
