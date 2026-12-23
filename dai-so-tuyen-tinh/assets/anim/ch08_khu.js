/* Hoạt hình ch08 bài 1: khử [A | I] thành [I | A⁻¹]; mỗi phép là một ma trận sơ cấp. */
GeoAnim.register('ch08_khu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = window.CH08A, P = [-2.6, 1.2], o = { dx: 1.3, dy: 1.3, size: 1.25 };
    function state(M) {
      var m = W.mat(S, K, P, M, o);
      m.bar = S.segment([P[0], P[1] + 1.35], [P[0], P[1] - 1.35], { color: K.grey, width: 2, dash: 6 });
      m.all.push(m.bar); return m;
    }
    var a = state([[1, 2, 1, 0], [3, 7, 0, 1]]), b = state([[1, 2, 1, 0], [0, 1, -3, 1]]), c = state([[1, 0, 7, -2], [0, 1, -3, 1]]);
    var tA = S.tex([P[0] - 1.3, 3.3], 'A', { color: K.blue, size: 1.4 }), tI = S.tex([P[0] + 1.3, 3.3], 'I', { color: K.green, size: 1.4 });
    var op1 = S.tex([3.9, 1.9], 'd_2 \\to d_2 - 3d_1', { color: K.yellow, size: 1.1 });
    var op2 = S.tex([3.9, 1.9], 'd_1 \\to d_1 - 2d_2', { color: K.yellow, size: 1.1 });
    var e1 = S.tex([3.9, 0.3], 'E_1=\\begin{bmatrix}1&0\\\\-3&1\\end{bmatrix}', { color: K.orange, size: 1.05 });
    var e2 = S.tex([3.9, 0.3], 'E_2=\\begin{bmatrix}1&-2\\\\0&1\\end{bmatrix}', { color: K.orange, size: 1.05 });
    var h1 = a.box(1, 0, 1, 3), h2 = b.box(0, 0, 0, 3);
    var tAi = S.tex([P[0] + 1.3, -1], 'A^{-1}', { color: K.yellow, size: 1.4 }), tIl = S.tex([P[0] - 1.3, -1], 'I', { color: K.green, size: 1.4 });
    var hr = c.box(0, 2, 1, 3, { color: K.green, fill: K.green });
    var fin = S.tex([0, -2.7], 'E_2E_1A = I \\quad\\Longrightarrow\\quad A^{-1} = E_2E_1 = E_2E_1 I', { color: K.white, size: 1.1 });

    S.step('Ghép ma trận đơn vị $I$ vào bên phải $A$. Ta được bảng $[A\\,|\\,I]$.', [S.create(a.all), S.write(tA, { delay: 0.6 }), S.write(tI, { delay: 0.9 })]);
    S.step('Mục tiêu: biến nửa trái thành $I$. Trước hết khử số $3$: $d_2 \\to d_2 - 3d_1$, làm trên <b>cả dòng</b>.', [S.create(h1), S.write(op1, { delay: 0.4 })]);
    S.step('Phép biến đổi dòng ấy chính là nhân bên trái với ma trận sơ cấp $E_1$.', [S.fadeOut(a.all.concat([h1])), S.fadeIn(b.all, { delay: 0.6 }), S.write(e1, { delay: 0.9 })]);
    S.step('Tiếp theo khử số $2$ phía trên: $d_1 \\to d_1 - 2d_2$.', [S.fadeOut([op1, e1]), S.create(h2, { delay: 0.4 }), S.write(op2, { delay: 0.6 })]);
    S.step('Nửa trái đã là $I$. Đó là nhân thêm với $E_2$.', [S.fadeOut(b.all.concat([h2, tA, tI])), S.fadeIn(c.all, { delay: 0.6 }), S.write(e2, { delay: 0.9 })]);
    S.step('Nửa phải lúc này chính là $A^{-1}$.', [S.write(tIl), S.write(tAi, { delay: 0.3 }), S.create(hr, { delay: 0.6 })]);
    S.step('Vì sao? Tích $E_2E_1$ đưa $A$ về $I$, nên nó là nghịch đảo; áp nó lên $I$ thì nửa phải ghi lại đúng $E_2E_1$.', [S.write(fin), S.indicate(fin, { delay: 1.6 })], { wait: 1 });
  }
});
