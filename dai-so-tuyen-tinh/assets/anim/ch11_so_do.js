/* Hoạt hình ch11 bài 3: sơ đồ giao hoán A, C, C⁻¹, D có số. */
GeoAnim.register('ch11_so_do', {
  bbox: [-8, 5.4, 8, -5.4], axes: false, grid: false,
  build: function (S, K) {
    function vec(a, b) { return '\\begin{bmatrix} ' + a + ' \\\\ ' + b + ' \\end{bmatrix}'; }
    var A = [[2, 1], [1, 2]], C = [[1, 1], [1, -1]], c = [2, 1];
    function mul(M, v) { return [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]]; }
    var det = C[0][0] * C[1][1] - C[0][1] * C[1][0], Ci = [[C[1][1] / det, -C[0][1] / det], [-C[1][0] / det, C[0][0] / det]];
    var x = mul(C, c), Tx = mul(A, x), back = mul(Ci, Tx);
    var D = [mul(Ci, mul(A, [C[0][0], C[1][0]])), mul(Ci, mul(A, [C[0][1], C[1][1]]))];    // theo cột
    var bl = S.tex([-4.6, -1.8], '[\\vec x]_{\\mathcal B} = ' + vec(c[0], c[1]), { color: K.yellow, size: 1.15 });
    var tl = S.tex([-4.6, 2.6], '\\vec x = ' + vec(x[0], x[1]), { color: K.blue, size: 1.15 });
    var tr = S.tex([4.6, 2.6], 'T(\\vec x) = ' + vec(Tx[0], Tx[1]), { color: K.green, size: 1.15 });
    var br = S.tex([4.6, -1.8], '[T(\\vec x)]_{\\mathcal B} = ' + vec(back[0], back[1]), { color: K.pink, size: 1.15 });
    var up = S.arrow([-4.6, -0.5], [-4.6, 1.3], { color: K.teal, width: 4 }), top = S.arrow([-2.4, 2.6], [2.2, 2.6], { color: K.orange, width: 4 }),
      down = S.arrow([4.6, 1.3], [4.6, -0.5], { color: K.teal, width: 4 }), bot = S.arrow([-2.0, -1.8], [1.6, -1.8], { color: K.purple, width: 4 });
    var lu = S.tex([-6.4, 0.4], 'C = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}', { color: K.teal });
    var lt = S.tex([0, 3.8], 'A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}', { color: K.orange });
    var ld = S.tex([5.6, 0.4], 'C^{-1}', { color: K.teal, size: 1.2 });
    var lb = S.tex([0, -0.6], 'D = \\begin{bmatrix} ' + D[0][0] + ' & ' + D[1][0] + ' \\\\ ' + D[0][1] + ' & ' + D[1][1] + ' \\end{bmatrix}', { color: K.purple, size: 1.1 });
    var f = S.tex([0, -4.2], 'D = C^{-1}AC', { color: K.yellow, size: 1.5 });

    S.step('Ta có $\\vec x$ ghi theo cơ sở $\\mathcal B$, và muốn biết $[T(\\vec x)]_{\\mathcal B}$: ảnh cũng ghi theo $\\mathcal B$.', [S.write(bl)]);
    S.step('<b>Đường vòng, bước 1:</b> đổi về tọa độ chuẩn bằng $C$.', [S.create(up), S.write(lu, { delay: 0.3 }), S.write(tl, { delay: 1 })]);
    S.step('<b>Bước 2:</b> trong tọa độ chuẩn, áp dụng ma trận $A$ đã biết.', [S.create(top), S.write(lt, { delay: 0.3 }), S.write(tr, { delay: 1 })]);
    S.step('<b>Bước 3:</b> đổi kết quả về tọa độ theo $\\mathcal B$ bằng $C^{-1}$.', [S.create(down), S.write(ld, { delay: 0.3 }), S.write(br, { delay: 1 })]);
    S.step('<b>Đường thẳng:</b> có một ma trận $D$ làm cả ba việc trong một lần, đi ngay từ góc trái sang góc phải.', [S.create(bot), S.write(lb, { delay: 0.6 })]);
    S.step('Thử: $D$ nhân $(2;\\ 1)$ cho $(6;\\ 1)$, khớp với đường vòng.', [S.indicate(bl), S.indicate(lb, { delay: 0.6 }), S.indicate(br, { delay: 1.2 })]);
    S.step('Hai đường cho cùng kết quả nên $D = C^{-1}AC$. Đọc từ phải sang trái: $C$, rồi $A$, rồi $C^{-1}$.', [S.write(f), S.indicate(f, { delay: 1.4 })], { wait: 1 });
  }
});
