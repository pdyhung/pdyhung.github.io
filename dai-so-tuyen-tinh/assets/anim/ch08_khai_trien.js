/* Hoạt hình ch08 bài 4: khai triển theo dòng 1 rồi theo dòng nhiều số 0. */
GeoAnim.register('ch08_khai_trien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var W = window.CH08A, P = [-4.4, 1.4];
    var A = W.mat(S, K, P, [[2, 1, 3], [0, 4, 0], [1, 2, 5]], { dx: 1.25, dy: 1.25, size: 1.3 });
    function cross(i, j) {
      var r = S.segment([A.at(i, 0)[0] - 0.45, A.at(i, 0)[1]], [A.at(i, 2)[0] + 0.45, A.at(i, 2)[1]], { color: K.red, width: 4 });
      var c = S.segment([A.at(0, j)[0], A.at(0, j)[1] + 0.45], [A.at(2, j)[0], A.at(2, j)[1] - 0.45], { color: K.red, width: 4 });
      return [r, c, A.box(i, j, i, j)];
    }
    var x = [cross(0, 0), cross(0, 1), cross(0, 2), cross(1, 1)];
    var sg = W.mat(S, K, [4.6, 2.6], [['+', '-', '+'], ['-', '+', '-'], ['+', '-', '+']], { dx: 0.9, dy: 0.8, size: 1.1, color: K.teal });
    var st = S.text([4.6, 4.4], 'bảng dấu', { color: K.teal });
    var t = [
      S.tex([2.6, 0.1], '+2\\det\\begin{bmatrix}4&0\\\\2&5\\end{bmatrix} = 40', { color: K.blue }),
      S.tex([2.6, -1.3], '-1\\det\\begin{bmatrix}0&0\\\\1&5\\end{bmatrix} = 0', { color: K.orange }),
      S.tex([2.6, -2.7], '+3\\det\\begin{bmatrix}0&4\\\\1&2\\end{bmatrix} = -12', { color: K.green })];
    var sum = S.tex([0, -4.1], '\\det A = 40 + 0 - 12 = 28', { color: K.yellow, size: 1.3 });
    var sh = S.tex([2.6, -0.6], '+4\\det\\begin{bmatrix}2&3\\\\1&5\\end{bmatrix} = 4\\cdot 7 = 28', { color: K.yellow, size: 1.15 });
    var note = S.tex([2.6, -2.2], '\\text{hai số hạng kia nhân với } 0', { color: K.muted, size: 1 });

    S.step('Khai triển theo <b>dòng 1</b>: mỗi số $a_{1j}$ đi với một định thức con và một dấu lấy từ bảng ô cờ.', [S.create(A.all), S.create(sg.all, { delay: 0.6 }), S.write(st, { delay: 1 })]);
    S.step('Số $2$: xóa dòng và cột chứa nó, còn lại ma trận $2 \\times 2$. Dấu $+$.', [S.create(x[0]), S.write(t[0], { delay: 0.8 })]);
    S.step('Số $1$: xóa dòng 1, cột 2. Vị trí này mang dấu $-$.', [S.fadeOut(x[0]), S.create(x[1], { delay: 0.4 }), S.write(t[1], { delay: 1 })]);
    S.step('Số $3$: xóa dòng 1, cột 3. Dấu $+$.', [S.fadeOut(x[1]), S.create(x[2], { delay: 0.4 }), S.write(t[2], { delay: 1 })]);
    S.step('Cộng ba số hạng lại.', [S.write(sum)]);
    S.step('Nhưng ta được chọn dòng nào cũng được. <b>Dòng 2</b> có hai số $0$, chỉ còn một số hạng.', [S.fadeOut(x[2].concat(t, [sum])), S.create(x[3], { delay: 0.6 }), S.write(sh, { delay: 1.2 }), S.write(note, { delay: 2 })]);
    S.step('Cùng kết quả $28$, ít tính hơn hẳn. Hãy chọn dòng hoặc cột <b>nhiều số 0</b>.', [S.indicate(sh, { delay: 0.3 })], { wait: 1.2 });
  }
});
