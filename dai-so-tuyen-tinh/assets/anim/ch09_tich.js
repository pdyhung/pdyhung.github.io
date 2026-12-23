/* Hoạt hình ch09 bài 2: kích thước khi chuyển vị một tích — vì sao phải đảo thứ tự. */
GeoAnim.register('ch09_tich', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var u = 0.65;
    function block(cx, cy, m, n, color, name) {
      var w = n * u, h = m * u, x = cx - w / 2, y = cy + h / 2, out = [], i;
      out.push(S.polygon([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], { color: color, fill: color, fillOpacity: 0.3 }));
      for (i = 1; i < n; i++) out.push(S.segment([x + i * u, y], [x + i * u, y - h], { color: color, width: 1 }));
      for (i = 1; i < m; i++) out.push(S.segment([x, y - i * u], [x + w, y - i * u], { color: color, width: 1 }));
      out.push(S.tex([cx, y - h - 0.45], name + '\\;(' + m + '\\times ' + n + ')', { color: color }));
      return out;
    }
    var A = block(-4.6, 2.6, 2, 3, K.blue, 'A'), B = block(-0.8, 2.6, 3, 4, K.orange, 'B'), AB = block(4, 2.6, 2, 4, K.green, 'AB');
    var dot = S.tex([-2.9, 2.6], '\\cdot', { size: 2 }), eq = S.tex([1.5, 2.6], '=', { size: 1.6 });
    var Bt = block(-4.6, -1.5, 4, 3, K.orange, 'B^T'), At = block(-1.4, -1.5, 3, 2, K.blue, 'A^T'), R = block(4, -1.5, 4, 2, K.green, 'B^TA^T');
    var dot2 = S.tex([-2.9, -1.5], '\\cdot', { size: 2 }), eq2 = S.tex([1.5, -1.5], '=', { size: 1.6 });
    var At2 = block(-4.6, -1.5, 3, 2, K.blue, 'A^T'), Bt2 = block(-1.4, -1.5, 4, 3, K.orange, 'B^T');
    var bad = S.tex([3.4, -1.5], '2 \\ne 4 \\;\\Rightarrow\\; \\text{không nhân được}', { color: K.red, size: 1.1 });
    var rule = S.tex([0, -4.4], '(AB)^T = B^TA^T', { color: K.yellow, size: 1.4 });
    S.step('Cho $A$ cỡ $2\\times 3$ và $B$ cỡ $3\\times 4$. Hai số ở giữa khớp nhau nên $AB$ tồn tại, cỡ $2\\times 4$.',
      [S.create(A), S.create(dot, { delay: 0.6 }), S.create(B, { delay: 0.6 }), S.create(eq, { delay: 1.4 }), S.create(AB, { delay: 1.6 })]);
    S.step('Chuyển vị tích, $(AB)^T$ phải có cỡ $4\\times 2$.', [S.indicate(AB[AB.length - 1])], { wait: 1 });
    S.step('Thử giữ nguyên thứ tự: $A^T$ cỡ $3\\times 2$ đứng trước $B^T$ cỡ $4\\times 3$. Hai số ở giữa lệch nhau.',
      [S.create(At2), S.create(dot2, { delay: 0.4 }), S.create(Bt2, { delay: 0.4 }), S.write(bad, { delay: 1.4 })], { wait: 1 });
    S.step('Đảo thứ tự: $B^T$ cỡ $4\\times 3$ đứng trước $A^T$ cỡ $3\\times 2$. Lần này khớp.',
      [S.fadeOut(At2.concat(Bt2, [bad]), { dur: 0.5 }), S.fadeIn(Bt, { delay: 0.6 }), S.fadeIn(At, { delay: 0.6 })]);
    S.step('Kết quả $B^TA^T$ có cỡ $4\\times 2$, đúng bằng cỡ của $(AB)^T$.', [S.create(eq2), S.create(R, { delay: 0.3 })]);
    S.step('Từng phần tử cũng khớp. Quy tắc: <b>chuyển vị của tích bằng tích các chuyển vị theo thứ tự ngược lại</b>.', [S.write(rule), S.indicate(rule, { delay: 1.3 })], { wait: 1 });
  }
});
