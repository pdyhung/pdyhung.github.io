/* Hoạt hình ch05 bài 1: Ax nhìn theo cột (tổ hợp) và theo dòng (tích vô hướng). */
GeoAnim.register('ch05_tich_cot', {
  bbox: [-5, 6, 11, -3], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], a1 = [2, 1], a2 = [-1, 2], x = [2, 1], p = [x[0] * a1[0], x[0] * a1[1]], y = [p[0] + a2[0] * x[1], p[1] + a2[1] * x[1]];
    var A = '\\begin{bmatrix}{\\color{#6aa8ff}' + a1[0] + '}&{\\color{#ff9b4a}' + a2[0] + '}\\\\{\\color{#6aa8ff}' + a1[1] + '}&{\\color{#ff9b4a}' + a2[1] + '}\\end{bmatrix}';
    var prod = S.tex([7.6, 4.7], 'A\\vec x = ' + A + '\\begin{bmatrix}' + x[0] + '\\\\' + x[1] + '\\end{bmatrix}', { size: 1 });
    var v1 = S.arrow(O, a1, { color: K.blue, width: 5 }), v2 = S.arrow(O, a2, { color: K.orange, width: 5 });
    var l1 = S.tex([2.4, 0.6], '\\vec a_1', { color: K.blue }), l2 = S.tex([-1.6, 1.9], '\\vec a_2', { color: K.orange });
    var w1 = S.arrow(O, p, { color: K.blue, width: 5 }), lw1 = S.tex([3.2, 0.9], '2\\vec a_1', { color: K.blue });
    var w2 = S.arrow(p, y, { color: K.orange, width: 5 }), lw2 = S.tex([4.3, 3.1], '1\\vec a_2', { color: K.orange });
    var vy = S.arrow(O, y, { color: K.green, width: 6 }), ly = S.tex([1.6, 3.7], 'A\\vec x', { color: K.green });
    var col = S.tex([7.6, 2.3], '= 2{\\color{#6aa8ff}' + LA.texV(a1) + '} + 1{\\color{#ff9b4a}' + LA.texV(a2) + '}', { size: 1 });
    var res = S.tex([7.6, 0.4], '= {\\color{#5ad17a}' + LA.texV(y) + '}', { size: 1.1 });
    var row = S.tex([7.3, -1.7], '\\begin{bmatrix}2\\cdot 2 + (-1)\\cdot 1\\\\1\\cdot 2 + 2\\cdot 1\\end{bmatrix} = {\\color{#5ad17a}' + LA.texV(y) + '}', { size: 0.95 });

    S.step('Cho ma trận $A$ và vectơ $\\vec x$. Hãy nhìn $A$ như hai vectơ cột $\\vec a_1$ và $\\vec a_2$.', [S.write(prod), S.create(v1, { delay: 0.8 }), S.write(l1, { delay: 1.2 }), S.create(v2, { delay: 1.4 }), S.write(l2, { delay: 1.8 })]);
    S.step('Số $x_1 = 2$ bảo: đi theo cột thứ nhất <b>hai lần</b>.', [S.create(w1, { dur: 1.2 }), S.write(lw1, { delay: 0.8 }), S.fadeOut(l1)]);
    S.step('Số $x_2 = 1$ bảo: đi tiếp theo cột thứ hai <b>một lần</b>.', [S.create(w2, { dur: 1.2 }), S.write(lw2, { delay: 0.8 })]);
    S.step('Điểm tới chính là $A\\vec x$: một <b>tổ hợp tuyến tính của các cột</b>, hệ số là thành phần của $\\vec x$.', [S.create(vy), S.write(ly, { delay: 0.6 }), S.write(col, { delay: 0.6 }), S.write(res, { delay: 1.6 })]);
    S.step('Cách tính theo dòng: mỗi thành phần là tích vô hướng của một dòng với $\\vec x$. Kết quả y hệt.', [S.write(row), S.indicate(res, { delay: 1.4 })]);
    S.step('Ghi nhớ: $A\\vec x = x_1\\vec a_1 + x_2\\vec a_2$. Cách nhìn này là chìa khóa của cả chương.', [S.indicate(vy), S.indicate(col, { delay: 0.6 })], { wait: 1 });
  }
});
