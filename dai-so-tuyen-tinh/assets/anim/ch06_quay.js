/* Hoạt hình ch06 bài 6: ma trận quay từ đường tròn đơn vị. */
GeoAnim.register('ch06_quay', {
  bbox: [-1.8, 2.3, 7.4, -2.3], axes: true, grid: false,
  build: function (S, K) {
    var th = S.value(0);
    function rad() { return th.s.v * Math.PI / 180; }
    function e1() { return [Math.cos(rad()), Math.sin(rad())]; }
    function e2() { return [-Math.sin(rad()), Math.cos(rad())]; }
    var circ = S.circle([0, 0], 1, { color: K.grey, width: 2, dash: 6 });
    var E1 = S.arrow([0, 0], e1, { color: K.blue, width: 6 }), E2 = S.arrow([0, 0], e2, { color: K.orange, width: 6 });
    var l1 = S.tex(function () { var p = e1(); return [p[0] * 1.35, p[1] * 1.35 - 0.02]; }, function () { return th.s.v < 1 ? '\\vec e_1' : 'R\\vec e_1'; }, { color: K.blue });
    var l2 = S.tex(function () { var p = e2(); return [p[0] * 1.35, p[1] * 1.35]; }, function () { return th.s.v < 1 ? '\\vec e_2' : 'R\\vec e_2'; }, { color: K.orange });
    var arc = S.arc([0, 0], 0.4, 0, function () { return th.s.v; }, { color: K.yellow, width: 4 });
    var lt = S.tex(function () { return [0.6 * Math.cos(rad() / 2), 0.6 * Math.sin(rad() / 2)]; }, '\\theta', { color: K.yellow });
    var hx = S.segment(function () { return [e1()[0], 0]; }, e1, { color: K.blue, width: 2, dash: 5 });
    var c1 = S.tex([4.5, 1.45], 'R\\vec e_1 = (\\cos\\theta;\\ \\sin\\theta)', { color: K.blue, size: 0.85 });
    var c2 = S.tex([4.5, 0.75], 'R\\vec e_2 = (-\\sin\\theta;\\ \\cos\\theta)', { color: K.orange, size: 0.85 });
    var m = S.tex([4.5, -0.3], '\\begin{bmatrix} {\\color{#6aa8ff}\\cos\\theta} & {\\color{#ff9b4a}-\\sin\\theta} \\\\ {\\color{#6aa8ff}\\sin\\theta} & {\\color{#ff9b4a}\\cos\\theta} \\end{bmatrix}', { color: K.white, size: 0.9 });
    var num = S.tex([4.5, -1.45], function () { var c = Math.cos(rad()), s = Math.sin(rad()); function f(v) { return S.fmt(Math.abs(v) < 0.005 ? 0 : v, 2); } return '\\theta = ' + Math.round(th.s.v) + '^\\circ:\\ \\begin{bmatrix} ' + f(c) + ' & ' + f(-s) + ' \\\\ ' + f(s) + ' & ' + f(c) + ' \\end{bmatrix}'; }, { color: K.green, size: 0.8 });
    S.step('Đường tròn đơn vị và hai vectơ cơ sở $\\vec e_1$, $\\vec e_2$.', [S.create(circ), S.create([E1, E2], { delay: 0.8 }), S.write([l1, l2], { delay: 1.2 })]);
    S.step('Quay mọi thứ một góc $\\theta$ ngược chiều kim đồng hồ. Đầu hai mũi tên chạy trên đường tròn.', [S.show([arc, lt]), S.set(th, { v: 35 }, { dur: 2.5 })]);
    S.step('Theo định nghĩa lượng giác, $\\vec e_1$ tới điểm $(\\cos\\theta;\\ \\sin\\theta)$.', [S.create(hx), S.write(c1, { delay: 0.6 })]);
    S.step('$\\vec e_2$ luôn đi trước $\\vec e_1$ một góc $90^\\circ$ nên tới $(-\\sin\\theta;\\ \\cos\\theta)$.', [S.write(c2), S.indicate(E2, { delay: 0.6 })]);
    S.step('Xếp hai ảnh thành hai cột, ta được <b>ma trận quay</b>.', [S.write(m, { dur: 1.5 })]);
    S.step('Đổi góc: các số trong ma trận đổi theo, độ dài hai mũi tên luôn bằng $1$.', [S.hide(hx), S.write(num), S.set(th, { v: 90 }, { delay: 1, dur: 2.5 }), S.set(th, { v: 145 }, { delay: 4, dur: 2 })], { wait: 0.8 });
  }
});
