/* Hoạt hình ch09 bài 3: ký hiệu tổng Sigma, tổng 1 + 2 + ... + n bằng cách ghép cặp */
GeoAnim.register('ch09_sigma', {
  bbox: [-1.2, 7.2, 12.8, -1.8], axes: false,
  build: function (S, K) {
    var n = 5, i, A = [], Bc = [], lab = [], lab2 = [];
    var total = 0; for (i = 1; i <= n; i++) total += i;
    var sq = 0; for (i = 1; i <= 4; i++) sq += i * i;
    for (i = 1; i <= n; i++) {
      A.push(S.polygon([[i - 1, 0], [i - 1, i], [i, i], [i, 0]], { color: K.blue, width: 1.5, fill: K.blue, fillOpacity: 0.45 }));
      Bc.push(S.polygon([[i - 1, i], [i - 1, n + 1], [i, n + 1], [i, i]], { color: K.orange, width: 1.5, fill: K.orange, fillOpacity: 0.45 }));
      lab.push(S.tex([i - 0.5, i / 2], String(i), { color: K.white, size: 0.8 }));
      lab2.push(S.tex([i - 0.5, i + (n + 1 - i) / 2], String(n + 1 - i), { color: K.white, size: 0.8 }));
    }
    var def = S.tex([6.1, 6.2], '\\sum_{i=1}^{5} i = 1 + 2 + 3 + 4 + 5', { color: K.white, size: 0.85, anchor: 'left' });
    var parts = S.tex([6.1, 5.0], '= ' + total, { color: K.yellow, size: 1, anchor: 'left' });
    var gau = S.tex([6.1, 4.2], '2S = 5 \\times 6 = 30', { color: K.orange, size: 0.9, anchor: 'left' });
    var gau2 = S.tex([6.1, 3.3], 'S = \\dfrac{5 \\cdot 6}{2} = ' + total, { color: K.yellow, size: 0.9, anchor: 'left' });
    var gen = S.tex([6.1, 2.2], '\\sum_{i=1}^{n} i = \\dfrac{n(n+1)}{2}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var s2 = S.tex([6.1, 1.0], '\\sum_{i=1}^{n} i^2 = \\dfrac{n(n+1)(2n+1)}{6}', { color: K.green, size: 0.85, anchor: 'left' });
    var s2v = S.tex([6.1, 0.1], 'n = 4:\\ 1 + 4 + 9 + 16 = ' + sq + ' = \\dfrac{4 \\cdot 5 \\cdot 9}{6}', { color: K.green, size: 0.75, anchor: 'left' });
    var lin = S.tex([0, -1.1], '\\sum (a\\,x_i + b\\,y_i) = a\\sum x_i + b\\sum y_i', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Ký hiệu $\\sum_{i=1}^{5} i$ nghĩa là: cho $i$ chạy từ $1$ đến $5$ rồi cộng các số hạng $i$ lại.',
      [S.write(def)]);
    S.step('Mỗi cột có $i$ ô vuông: cột 1 có 1 ô, cột 2 có 2 ô… Tổng cần tìm chính là tổng số ô của cả bậc thang.',
      [S.lag(A.map(function (a) { return S.fadeIn(a, { dur: 0.4 }); }, 0), 0.25), S.fadeIn(lab, { delay: 1.3 })]);
    S.step('Mẹo của Gauss: ghép thêm một bậc thang quay ngược (màu cam). Cột $i$ giờ cao $i + (6 - i) = 6$.',
      [S.lag(Bc.map(function (b) { return S.fadeIn(b, { dur: 0.4 }); }), 0.25), S.fadeIn(lab2, { delay: 1.3 })]);
    S.step('Hai bậc thang ghép thành hình chữ nhật $5 \\times 6 = 30$ ô, nên tổng gốc chỉ bằng một nửa: $15$.',
      [S.write(gau), S.write(gau2, { delay: 1.2 }), S.write(parts, { delay: 2.4 })]);
    S.step('Tổng quát: $1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}$. Tổng bình phương cũng có công thức riêng, rất cần cho tổng Riemann.',
      [S.fadeOut([gau, gau2, parts, def], { dur: 0.6 }), S.write(gen, { delay: 0.6 }), S.write(s2, { delay: 1.8 })]);
    S.step('Kiểm tra với $n = 4$: $1 + 4 + 9 + 16 = 30$ và $\\dfrac{4 \\cdot 5 \\cdot 9}{6} = 30$. Khớp.',
      [S.write(s2v)]);
    S.step('<b>Tính chất:</b> dấu $\\sum$ cho phép tách tổng và đưa hằng số ra ngoài.',
      [S.write(lin), S.indicate(lin, { delay: 1 })], { wait: 1.5 });
  }
});
