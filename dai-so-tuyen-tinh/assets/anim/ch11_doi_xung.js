/* Hoạt hình ch11 bài 4: đối xứng qua đường thẳng nhờ cơ sở {u, n}. */
GeoAnim.register('ch11_doi_xung', {
  bbox: [-6, 6, 12, -5], axes: true, grid: true,
  build: function (S, K) {
    var u = [2, 1], n = [-1, 2], x = [1, 3];
    var uu = u[0] * u[0] + u[1] * u[1], c1 = (x[0] * u[0] + x[1] * u[1]) / uu, c2 = (x[0] * n[0] + x[1] * n[1]) / uu;
    var h = [c1 * u[0], c1 * u[1]], tx = [h[0] - c2 * n[0], h[1] - c2 * n[1]];
    var L = S.line([0, 0], u, { color: K.purple, width: 2 }), tL = S.tex([5.2, 3.3], 'L', { color: K.purple, size: 1.2 });
    var X = S.point(x, { color: K.yellow, r: 7, label: '\\vec x', labelDir: [0.1, 0.55] });
    var q = S.tex([7.8, 3.8], 'T(\\vec x) = \\,?', { color: K.yellow, size: 1.3 });
    var au = S.arrow([0, 0], u, { color: K.blue, width: 6 }), an = S.arrow([0, 0], n, { color: K.orange, width: 6 });
    var tu = S.tex([1.25, 0.12], '\\vec u', { color: K.blue }), tn = S.tex([-1.5, 2.1], '\\vec n', { color: K.orange });
    var su = S.segment([0, 0], h, { color: K.teal, width: 7 }), sn = S.segment(h, x, { color: K.pink, width: 4 });
    var P = S.point(x, { color: K.green, r: 6 });
    var mir = S.segment(h, tx, { color: K.green, width: 4, dash: 8 });
    var at = S.arrow([0, 0], tx, { color: K.green, width: 4 });
    var tt = S.tex([tx[0] + 0.3, tx[1] - 0.6], 'T(\\vec x)', { color: K.green });
    var dec = S.tex([8.4, 2.2], '\\vec x = {\\color{#58a6ff}' + c1 + '\\,\\vec u} + {\\color{#ff9b4a}' + c2 + '\\,\\vec n}', { size: 1.15 });
    var img = S.tex([8.4, 0.6], 'T(\\vec x) = {\\color{#58a6ff}' + c1 + '\\,\\vec u} - {\\color{#ff9b4a}' + c2 + '\\,\\vec n}', { size: 1.15 });
    var D = S.tex([8.4, -1.4], 'D = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}', { size: 1.1, color: K.teal });
    var A = S.tex([8.4, -3.7], 'A = CDC^{-1} = \\tfrac15\\begin{bmatrix} 3 & 4 \\\\ 4 & -3 \\end{bmatrix}', { size: 1.05, color: K.yellow });

    S.step('Cần đối xứng điểm $\\vec x$ qua đường gương $L$ chạy xiên. Công thức theo trục $x, y$ không dễ đoán.', [S.create(L), S.write(tL, { delay: 0.6 }), S.create(X, { delay: 0.8 }), S.write(q, { delay: 1.2 })]);
    S.step('Ta chọn “thước đo” ăn khớp với gương: $\\vec u$ nằm dọc $L$, $\\vec n$ vuông góc với $L$.', [S.fadeOut(q), S.create(au), S.create(an, { delay: 0.6 }), S.write(tu, { delay: 0.6 }), S.write(tn, { delay: 1 })]);
    S.step('Tách $\\vec x$ thành phần dọc gương và phần vuông góc: $\\vec x = 1\\vec u + 1\\vec n$.', [S.create(su), S.create(sn, { delay: 0.9 }), S.write(dec, { delay: 1.4 })]);
    S.step('Qua gương, phần dọc giữ nguyên còn phần vuông góc <b>đổi dấu</b>.', [S.create(P), S.create(mir, { delay: 0.3 }), S.move(P, tx, { delay: 0.6, dur: 1.6 })], { wait: 0.4 });
    S.step('Đó là ảnh $T(\\vec x) = \\vec u - \\vec n$.', [S.create(at), S.write(tt, { delay: 0.6 }), S.write(img, { delay: 0.8 })]);
    S.step('Trong cơ sở $\\{\\vec u, \\vec n\\}$, phép đối xứng chỉ là ma trận đường chéo $D$.', [S.write(D), S.indicate([au, an], { delay: 0.8 })]);
    S.step('Đổi về tọa độ chuẩn: $A = CDC^{-1}$ với $C = [\\vec u\\ \\vec n]$. Ma trận này dùng cho <b>mọi</b> điểm.', [S.write(A), S.indicate(A, { delay: 1.4 })], { wait: 1 });
  }
});
