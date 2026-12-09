/* Hoạt hình ch07 bài 1: diện tích hình chữ nhật = số ô vuông đơn vị = dài × rộng */
GeoAnim.register('ch07_dien_tich_hcn', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = 6, B = 4, x0 = -5.5, y0 = -1;
    function cell(x, y) { return [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]; }
    var rect = S.polygon([[x0, y0], [x0 + A, y0], [x0 + A, y0 + B], [x0, y0 + B]], { color: K.white, width: 3 });
    var cells = [], cells2 = [], i, j;
    for (j = B - 1; j >= 0; j--) for (i = 0; i < A; i++)
      cells.push(S.polygon(cell(x0 + i, y0 + j), { color: K.teal, fill: K.teal, fillOpacity: 0.5, width: 1.5 }));
    for (j = B - 1; j >= 0; j--) for (i = 0; i < A; i++)
      cells2.push(S.polygon(cell(x0 + A + i, y0 + j), { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 1.5 }));
    var t1 = S.tex([x0 + A / 2, y0 + B + 0.7], String(A), { color: K.blue, size: 1.1 });
    var t2 = S.tex([x0 - 0.8, y0 + B / 2], String(B), { color: K.green, size: 1.1 });
    var eq1 = S.tex([0.5, -3.2], B + ' \\times ' + A + ' = ' + (A * B), { size: 1.4 });
    var eq2 = S.tex([0.5, -4.2], 'S = a \\cdot b = ' + A + ' \\cdot ' + B + ' = ' + (A * B), { size: 1.3, color: K.yellow });
    var sq = S.polygon([[x0, y0], [x0 + B, y0], [x0 + B, y0 + B], [x0, y0 + B]], { color: K.yellow, width: 4 });
    var m2 = S.tex([1.5, -3.2], '1\\,\\text{m}^2 = 100 \\cdot 100 = 10\\,000\\,\\text{cm}^2', { size: 1.0 });
    var rowIdx = [0, 1, 2, 3, 4, 5];

    S.step('Một hình chữ nhật. <b>Diện tích</b> là số ô vuông đơn vị (cạnh 1) phủ kín hình đó.',
      [S.create(rect, { dur: 1.5 })]);
    S.step('Ta xếp các ô vuông đơn vị vào hình, từng hàng một.',
      [S.lag(S.fadeIn(cells, { scale: 0.2, dur: 0.4 }), 0.07)]);
    S.step('Mỗi hàng có <b>' + A + ' ô</b>: không cần đếm từng ô, chỉ cần biết số ô trong một hàng.',
      [S.indicate(rowIdx.map(function (k) { return cells[k]; }), { dur: 1.2 }), S.write(t1, { delay: 0.3 })]);
    S.step('Có <b>' + B + ' hàng</b> như vậy. Số ô là $' + B + ' \\times ' + A + ' = ' + (A * B) + '$.',
      [S.write(t2), S.write(eq1, { delay: 0.6 })]);
    S.step('Gọi chiều dài là $a$, chiều rộng là $b$: diện tích $S = a \\cdot b$.',
      [S.retex(t1, 'a = ' + A), S.retex(t2, 'b = ' + B), S.write(eq2, { delay: 0.6 })]);
    S.step('Kéo dài gấp đôi chiều dài: thêm ' + (A * B) + ' ô nữa. Diện tích cũng <b>gấp đôi</b>.',
      [S.lag(S.fadeIn(cells2, { scale: 0.2, dur: 0.4 }), 0.05), S.move(t1, [x0 + A, y0 + B + 0.7], { delay: 1.2 }),
       S.retex(t1, 'a = ' + (2 * A), { delay: 1.2 }), S.retex(eq2, '12 \\cdot 4 = 48 = 2 \\cdot 24', { delay: 1.2 })], { wait: 0.8 });
    S.step('Khi $b = a$ ta được hình vuông cạnh $a$: $S = a^2$. Ví dụ $a = 4$ thì $S = 4^2 = 16$.',
      [S.fadeOut(cells2, { dur: 0.5 }), S.fadeOut(cells.filter(function (c, k) { return k % A >= B; }), { dur: 0.5 }),
       S.create(sq, { delay: 0.6 }), S.move(t1, [x0 + B / 2, y0 + B + 0.7], { delay: 0.6 }), S.retex(t1, 'a = 4', { delay: 0.6 }),
       S.retex(t2, 'a = 4', { delay: 0.6 }), S.retex(eq2, 'S = a^2 = 4^2 = 16', { delay: 0.6 }), S.fadeOut([eq1, rect], { dur: 0.5 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> hình chữ nhật $S = a \\cdot b$, hình vuông $S = a^2$. Nhớ đổi về cùng đơn vị dài: $1\\ \\text{m}^2 = 10\\,000\\ \\text{cm}^2$.',
      [S.indicate(eq2, { dur: 1.2 }), S.write(m2, { delay: 0.5 })], { wait: 1.5 });
  }
});
