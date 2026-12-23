/* Hoạt hình ch02 bài 4: kiểm tra độc lập bằng cách giải Ac = 0, khử từng bước. */
GeoAnim.register('ch02_kiem_tra', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = [[1, 2, 4], [2, 1, 5], [1, 1, 3]];
    var mat = function (M, piv) { return LA.texM(M.map(function (r) { return r.concat([0]); }), { bar: 3, pivots: piv || [] }); };
    var M1 = [[1, 2, 4], [0, -3, -3], [0, -1, -1]], M2 = [[1, 2, 4], [0, 1, 1], [0, 0, 0]], M3 = [[1, 0, 2], [0, 1, 1], [0, 0, 0]];
    var cols = S.tex([0, 3.6], '{\\color{#6aa8ff}\\vec v_1 = ' + LA.texV([1, 2, 1]) + '}\\quad {\\color{#ff9b4a}\\vec v_2 = ' + LA.texV([2, 1, 1]) + '}\\quad {\\color{#5ad17a}\\vec v_3 = ' + LA.texV([4, 5, 3]) + '}', { size: 1 });
    var eq = S.tex([0, 1.3], 'c_1\\vec v_1 + c_2\\vec v_2 + c_3\\vec v_3 = \\vec 0', { color: K.yellow, size: 1.15 });
    var m = S.tex([-3, -1.5], mat(A), { size: 1.2 });
    var op = S.tex([4, -1.5], 'd_2 - 2d_1,\\ \\ d_3 - d_1', { color: K.teal, size: 1 });
    var fr = S.tex([4, 0.4], 'c_3 \\text{ tự do}', { color: K.pink, size: 1.1 });
    var sol = S.tex([4, -1.5], 'c_1 = -2c_3,\\quad c_2 = -c_3', { size: 1 });
    var one = S.tex([4, -3], 'c_3 = -1:\\ (c_1, c_2, c_3) = (2;\\ 1;\\ -1)', { size: 0.85 });
    var fin = S.tex([0, -4.2], '2\\vec v_1 + \\vec v_2 - \\vec v_3 = \\vec 0', { color: K.yellow, size: 1.25 });

    S.step('Ba vectơ trong $\\mathbb{R}^3$. Chúng độc lập hay phụ thuộc? Nhìn bằng mắt rất khó.', [S.write(cols)]);
    S.step('Đặt câu hỏi thành phương trình: tổ hợp nào của chúng bằng $\\vec 0$?', [S.write(eq)]);
    S.step('Viết mỗi vectơ thành một <b>cột</b>, vế phải là cột số $0$.', [S.write(m, { dur: 1.4 })]);
    S.step('Khử cột thứ nhất: lấy dòng 2 trừ hai lần dòng 1, dòng 3 trừ dòng 1.', [S.write(op), S.retex(m, mat(M1, [[0, 0]]), { delay: 1 })], { wait: 1 });
    S.step('Chia dòng 2 cho $-3$, rồi cộng vào dòng 3: dòng 3 thành toàn $0$.', [S.retex(op, 'd_2 \\to -\\tfrac13 d_2,\\ \\ d_3 + d_2'), S.retex(m, mat(M2, [[0, 0], [1, 1]]), { delay: 1 })], { wait: 1 });
    S.step('Khử tiếp phía trên trụ. Cột 3 <b>không có trụ</b>, nên $c_3$ được chọn tùy ý.', [S.retex(op, 'd_1 - 2d_2'), S.retex(m, mat(M3, [[0, 0], [1, 1]]), { delay: 1 }), S.write(fr, { delay: 1.6 })], { wait: 1 });
    S.step('Đọc nghiệm rồi chọn một giá trị khác $0$ cho $c_3$.', [S.fadeOut(op), S.write(sol, { delay: 0.6 }), S.write(one, { delay: 1.6 })]);
    S.step('Tìm được một hệ thức với hệ số khác $0$: ba vectơ <b>phụ thuộc tuyến tính</b>.', [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1 });
  }
});
