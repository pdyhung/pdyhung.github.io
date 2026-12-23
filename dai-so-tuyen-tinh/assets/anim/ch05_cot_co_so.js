/* Hoạt hình ch05 bài 5: phép biến đổi dòng giữ nguyên quan hệ giữa các cột. */
GeoAnim.register('ch05_cot_co_so', {
  bbox: [-8, 5.5, 8, -4.5],
  build: function (S, K) {
    var L = [-5.8, -1.5], R = [1.2, -1.5];
    function at(o, v) { return [o[0] + 1.45 * v[0], o[1] + 1.45 * v[1]]; }
    function arr(o, v, color, w) { return S.arrow(o, at(o, v), { color: color, width: w || 5 }); }
    var tA = S.tex([-4.4, 4.6], 'A = \\begin{bmatrix}1&2&0&1\\\\1&2&1&3\\end{bmatrix}', { size: 0.95 });
    var tR = S.tex([4, 4.6], '\\operatorname{rref}(A) = \\begin{bmatrix}1&2&0&1\\\\0&0&1&2\\end{bmatrix}', { size: 0.95 });
    var A1 = arr(L, [1, 1], K.blue, 6), A2 = arr(L, [2, 2], K.grey, 3), A3 = arr(L, [0, 1], K.orange, 6), A4 = arr(L, [1, 3], K.purple);
    var R1 = arr(R, [1, 0], K.blue, 6), R2 = arr(R, [2, 0], K.grey, 3), R3 = arr(R, [0, 1], K.orange, 6), R4 = arr(R, [1, 2], K.purple);
    function lab(o, p, s, c) { return S.tex(at(o, p), s, { color: c, size: 0.9 }); }
    var la = [lab(L, [1.4, 0.7], '\\vec a_1', K.blue), lab(L, [2.5, 2], '\\vec a_2', K.grey), lab(L, [-0.45, 1], '\\vec a_3', K.orange), lab(L, [1, 3.45], '\\vec a_4', K.purple)];
    var lr = [lab(R, [0.9, -0.5], '\\vec r_1', K.blue), lab(R, [2.3, -0.5], '\\vec r_2', K.grey), lab(R, [-0.45, 1], '\\vec r_3', K.orange), lab(R, [1.4, 2.2], '\\vec r_4', K.purple)];
    var s1 = arr(at(L, [1, 1]), [0, 1], K.orange, 3), s2 = arr(at(L, [1, 2]), [0, 1], K.orange, 3);
    var q1 = arr(at(R, [1, 0]), [0, 1], K.orange, 3), q2 = arr(at(R, [1, 1]), [0, 1], K.orange, 3);
    var rel1 = S.tex([-4.4, -3.1], '\\vec a_2 = 2\\vec a_1,\\ \\ \\vec a_4 = \\vec a_1 + 2\\vec a_3', { color: K.yellow, size: 0.85 });
    var rel2 = S.tex([4, -3.1], '\\vec r_2 = 2\\vec r_1,\\ \\ \\vec r_4 = \\vec r_1 + 2\\vec r_3', { color: K.yellow, size: 0.85 });
    var fin = S.tex([0, -4.1], '\\text{Cơ sở của } C(A):\\ \\{\\vec a_1,\\ \\vec a_3\\}', { color: K.green, size: 1.1 });

    S.step('Bên trái là bốn cột của $A$, vẽ thành bốn mũi tên.', [S.write(tA), S.lag([A1, A2, A3, A4].map(function (a) { return S.create(a); }), 0.5), S.lag(la.map(function (t) { return S.write(t); }), 0.5, 0.3)]);
    S.step('Khử dòng được $\\operatorname{rref}(A)$. Các cột của nó là bốn mũi tên <b>khác</b>.', [S.write(tR), S.lag([R1, R2, R3, R4].map(function (a) { return S.create(a); }), 0.5), S.lag(lr.map(function (t) { return S.write(t); }), 0.5, 0.3)]);
    S.step('Trong $\\operatorname{rref}$, quan hệ giữa các cột lộ rõ: cột 4 bằng cột 1 cộng hai lần cột 3.', [S.write(rel2), S.create(q1, { delay: 0.6 }), S.create(q2, { delay: 1.3 })]);
    S.step('Phép biến đổi dòng không đổi nghiệm của $A\\vec x = \\vec 0$, nên <b>đúng những quan hệ ấy</b> cũng xảy ra giữa các cột của $A$.', [S.write(rel1), S.create(s1, { delay: 0.6 }), S.create(s2, { delay: 1.3 })]);
    S.step('Cột 2 và cột 4 được tạo từ cột 1 và cột 3, nên bỏ đi mà span không đổi.', [S.fadeOut([A2, A4, la[1], la[3], R2, R4, lr[1], lr[3], s1, s2, q1, q2], { dur: 1 })]);
    S.step('Cột trụ là cột 1 và cột 3. Cơ sở của $C(A)$ phải lấy <b>cột của chính $A$</b>, không lấy cột của $\\operatorname{rref}$.', [S.write(fin), S.indicate([A1, A3], { delay: 0.8 })], { wait: 1 });
  }
});
