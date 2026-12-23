/* Hoạt hình ch05 bài 6: n cột = số cột trụ + số biến tự do. */
GeoAnim.register('ch05_hang_khuyet', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = 2.2, G = 0.4, x0 = -(5 * W + 4 * G) / 2, cells = [], names = [], tags = [], frees = [2, 4];
    function cx(j) { return x0 + j * (W + G) + W / 2; }
    for (var j = 0; j < 5; j++) {
      cells.push(S.polygon([[cx(j) - W / 2, 1], [cx(j) + W / 2, 1], [cx(j) + W / 2, -1], [cx(j) - W / 2, -1]], { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 3 }));
      names.push(S.tex([cx(j), 0], 'x_{' + (j + 1) + '}', { size: 1.1 }));
      tags.push(S.tex([cx(j), -1.6], frees.indexOf(j) >= 0 ? '\\text{tự do}' : '\\text{trụ}', { color: frees.indexOf(j) >= 0 ? K.blue : K.orange, size: 0.9 }));
    }
    var m = S.tex([0, 3.3], '\\operatorname{rref}(A) = \\begin{bmatrix}{\\color{#ff9b4a}1}&0&2&0&1\\\\0&{\\color{#ff9b4a}1}&1&0&3\\\\0&0&0&{\\color{#ff9b4a}1}&2\\end{bmatrix}', { size: 1 });
    var r1 = S.tex([-3.6, -2.8], '\\operatorname{rank}(A) = \\dim C(A) = 3', { color: K.orange, size: 0.95 });
    var r2 = S.tex([3.8, -2.8], '\\operatorname{nullity}(A) = \\dim N(A) = 2', { color: K.blue, size: 0.95 });
    var sum = S.tex([0, -4.2], '{\\color{#ff9b4a}3} + {\\color{#6aa8ff}2} = 5 = n', { color: K.yellow, size: 1.3 });
    var piv = [0, 1, 3];

    S.step('Ma trận $A$ có $n = 5$ cột, ứng với năm ẩn $x_1, \\dots, x_5$.', [S.lag(cells.map(function (c) { return S.create(c); }), 0.2), S.lag(names.map(function (t) { return S.write(t); }), 0.2, 0.4)]);
    S.step('Đưa $A$ về dạng bậc thang rút gọn và đánh dấu các <b>trụ</b>.', [S.write(m, { dur: 1.6 })]);
    S.step('Cột có trụ cho một biến trụ. Mỗi cột trụ đóng góp một vectơ vào cơ sở của $C(A)$.', [S.set(piv.map(function (j) { return cells[j]; }), { color: K.orange, fill: K.orange, fillOpacity: 0.3 }), S.write(piv.map(function (j) { return tags[j]; })), S.write(r1, { delay: 1 })]);
    S.step('Mỗi cột còn lại cho một biến tự do, tức một vectơ trong cơ sở của $N(A)$.', [S.set(frees.map(function (j) { return cells[j]; }), { color: K.blue, fill: K.blue, fillOpacity: 0.3 }), S.write(frees.map(function (j) { return tags[j]; })), S.write(r2, { delay: 1 })]);
    S.step('Cột nào cũng thuộc <b>đúng một</b> trong hai loại. Đếm lại là đủ năm.', [S.write(sum), S.indicate(cells, { delay: 1 })]);
    S.step('Đó là định lý hạng – số khuyết: $\\operatorname{rank}(A) + \\operatorname{nullity}(A) = n$. Hạng tăng thì số khuyết giảm.', [S.indicate(sum), S.indicate([r1, r2], { delay: 0.8 })], { wait: 1 });
  }
});
