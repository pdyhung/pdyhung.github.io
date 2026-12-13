/* Hoạt hình ch22 bài 5: tổng riêng S_n = n^2 + 2n và số hạng a_n = S_n - S_(n-1) */
GeoAnim.register('ch22_tong_rieng', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var N = 8, base = 1.7, sc = 0.07, x0 = 1.2, dx = 1.75, bw = 1.15;
    function Sn(n) { return n * n + 2 * n; }
    function an(n) { return Sn(n) - Sn(n - 1); }
    var bars = [], vals = [], incs = [], idx = [], arow = [], n;
    for (n = 1; n <= N; n++) {
      var xl = x0 + (n - 1) * dx, cx = xl + bw / 2, h = Sn(n) * sc, h0 = Sn(n - 1) * sc;
      bars.push(S.polygon([[xl, base], [xl + bw, base], [xl + bw, base + h], [xl, base + h]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 }));
      incs.push(S.polygon([[xl, base + h0], [xl + bw, base + h0], [xl + bw, base + h], [xl, base + h]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.7, width: 2 }));
      vals.push(S.tex([cx, base + h + 0.4], String(Sn(n)), { color: K.white, size: 0.8 }));
      idx.push(S.tex([cx, base - 0.45], 'n=' + n, { color: K.orange, size: 0.75 }));
      arow.push(S.tex([cx, 0.55], 'a_{' + n + '}=' + an(n), { color: K.yellow, size: 0.75 }));
    }
    S.segment([0.6, base], [15.2, base], { color: K.grey, width: 2, show: true });
    var title = S.tex([8, 9.3], 'S_n = n^2 + 2n', { color: K.blue, size: 1.4 });
    var note = S.tex([8, 8.4], 'S_5 - S_4 = ' + Sn(5) + ' - ' + Sn(4) + ' = ' + an(5), { color: K.yellow, size: 1.1 });
    var lvl = S.segment([x0 + 3 * dx - 0.2, base + Sn(4) * sc], [x0 + 4 * dx + bw + 0.2, base + Sn(4) * sc], { color: K.orange, dash: 6, width: 2 });
    var derive = '(n^2+2n) - \\big((n-1)^2 + 2(n-1)\\big) = 2n+1';
    var der = S.tex([8, 8.4], derive, { color: K.green, size: 1.05 });
    var rule = S.tex([8, 8.4], 'a_1 = S_1,\\qquad a_n = S_n - S_{n-1}\\ (n \\ge 2)', { color: K.yellow, size: 1.15 });

    S.step('Doanh thu cộng dồn của cửa hàng sau $n$ ngày là $S_n = n^2 + 2n$ (triệu đồng). Mỗi cột là một tổng riêng.',
      [S.write(title), S.lag(S.create(bars, { dur: 0.5 }), 0.25), S.lag(S.fadeIn(vals), 0.25), S.lag(S.fadeIn(idx), 0.25)]);
    S.step('Riêng ngày thứ 5 thu bao nhiêu? Chiều cao cột 5 trừ chiều cao cột 4 — phần màu vàng.',
      [S.create(lvl), S.create(incs[4], { delay: 0.4 }), S.indicate(bars[3], { delay: 0.2, color: K.orange })]);
    S.step('Lấy $S_5 - S_4 = ' + Sn(5) + ' - ' + Sn(4) + ' = ' + an(5) + '$ triệu đồng.',
      [S.write(note)]);
    var others = incs.filter(function (_, i) { return i !== 4; }), othersA = arow;
    S.step('Làm tương tự cho mọi ngày: số hạng $a_n$ chính là phần cột <b>tăng thêm</b> so với cột trước: $' + [1, 2, 3, 4, 5].map(an).join(', ') + ', \\dots$',
      [S.fadeOut(lvl, { dur: 0.4 }), S.lag(S.create(others, { dur: 0.5 }), 0.25), S.lag(S.fadeIn(arow), 0.25, 0.5)]);
    S.step('Dùng đại số: $a_n = S_n - S_{n-1}$ cho $a_n = 2n + 1$ — dãy cộng thêm 2 mỗi ngày.',
      [S.retex(note, '\\phantom{x}', { dur: 0.4 }), S.write(der, { delay: 0.5 })]);
    S.step('Kiểm tra: $a_5 = 2 \\cdot 5 + 1 = ' + (2 * 5 + 1) + '$ đúng như phần màu vàng. Còn $a_1 = S_1 = ' + Sn(1) + '$ và $2\\cdot 1+1 = 3$ cũng khớp.',
      [S.indicate(incs[4], { dur: 1.2 }), S.indicate(arow[4], { delay: 0.4 })]);
    S.step('<b>Tóm lại:</b> biết tổng riêng thì tìm số hạng bằng hiệu hai tổng riêng liên tiếp; số hạng đầu $a_1 = S_1$.',
      [S.fadeOut(der, { dur: 0.5 }), S.write(rule, { delay: 0.6 }), S.indicate(rule, { delay: 1.8 })], { wait: 1.5 });
  }
});
