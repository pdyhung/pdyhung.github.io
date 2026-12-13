/* Hoạt hình ch22 bài 1: ký hiệu tổng sigma — cộng các cột 2k+3 khi k chạy từ 1 đến 8 */
GeoAnim.register('ch22_ky_hieu_tong_sigma', {
  bbox: [0, 10, 16, 0],
  build: function (S, K) {
    var N = 8, base = 1.6, sc = 0.29, x0 = 1.0, dx = 1.8, bw = 1.2;
    function a(k) { return 2 * k + 3; }
    function psum(k) { var s = 0; for (var i = 1; i <= k; i++) s += a(i); return s; }
    var total = psum(N), sumK = N * (N + 1) / 2;
    var bars = [], vals = [], idx = [], k;
    for (k = 1; k <= N; k++) {
      var xl = x0 + (k - 1) * dx, cx = xl + bw / 2, h = a(k) * sc;
      bars.push(S.polygon([[xl, base], [xl + bw, base], [xl + bw, base + h], [xl, base + h]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 }));
      vals.push(S.tex([cx, base + h + 0.45], String(a(k)), { color: K.white, size: 0.85 }));
      idx.push(S.tex([cx, base - 0.45], 'k=' + k, { color: K.orange, size: 0.8 }));
    }
    S.segment([0.5, base], [15.5, base], { color: K.grey, width: 2, show: true });
    var sigma = S.tex([8, 9.3], '\\sum_{k=1}^{8}(2k+3)', { color: K.yellow, size: 1.5 });
    var line2 = S.tex([8, 8.3], '=\\;5+7+9+\\dots+19', { size: 1.1 });
    var cnt = S.tex([8, 0.4], '8 - 1 + 1 = 8 \\text{ số hạng}', { color: K.orange, size: 0.9 });
    var run = S.value(0);
    var tot = S.tex([8, 8.3], function () {
      var j = Math.min(N, Math.ceil(run.s.v - 1e-9)); if (j < 0) j = 0;
      return 'S_{' + j + '} = ' + psum(j);
    }, { color: K.yellow, size: 1.15 });
    var prop = S.tex([8, 8.3], '=2\\sum k + \\sum 3 = 2\\cdot ' + sumK + ' + 8\\cdot 3 = ' + total, { color: K.green, size: 1.05 });

    S.step('Tổng $5 + 7 + 9 + \\dots + 19$ dài quá! Ta viết gọn: <b>cộng các số $2k+3$ khi $k$ chạy từ $1$ đến $8$</b>.',
      [S.write(sigma, { dur: 1.4 })]);
    S.step('Chỉ số $k$ chạy từ <b>cận dưới</b> $1$ đến <b>cận trên</b> $8$. Mỗi cột là một số hạng $a_k = 2k+3$.',
      [S.lag(S.create(bars, { dur: 0.6 }), 0.2), S.lag(S.fadeIn(idx, { shift: [0, -0.2] }), 0.2)]);
    S.step('Thay lần lượt $k = 1, 2, \\dots, 8$ vào $2k+3$ ta được các số hạng $5, 7, 9, \\dots, 19$.',
      [S.lag(S.fadeIn(vals, { shift: [0, 0.3] }), 0.2), S.write(line2, { delay: 1.8 })]);
    S.step('Số số hạng của tổng là $n - m + 1 = 8 - 1 + 1 = 8$ (đếm cả hai đầu).',
      [S.write(cnt), S.indicate(idx, { dur: 1 })]);
    S.step('Cộng dồn từng cột, ta được tổng $' + total + '$.',
      [S.retex(line2, '\\phantom{x}', { dur: 0.4 }), S.fadeIn(tot, { delay: 0.5 }), S.lag(bars.map(function (b) { return S.set(b, { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, dur: 0.4 }); }), 0.45),
       S.set(run, { v: N, dur: 0.45 * N, ease: 'linear' })]);
    S.step('Tính chất: đưa hằng số ra ngoài và tách tổng. $\\sum (2k+3) = 2\\sum k + \\sum 3 = 2\\cdot ' + sumK + ' + 8 \\cdot 3 = ' + total + '$, cùng kết quả.',
      [S.fadeOut(tot, { dur: 0.4 }), S.fadeIn(prop, { delay: 0.5 })]);
    S.step('<b>Tóm lại:</b> $\\sum_{k=m}^{n} a_k$ là tổng $a_m + \\dots + a_n$, có $n - m + 1$ số hạng. Ở đây tổng bằng $' + total + '$.',
      [S.indicate(sigma, { dur: 1.2 }), S.indicate(prop, { delay: 0.6 })], { wait: 1.5 });
  }
});
