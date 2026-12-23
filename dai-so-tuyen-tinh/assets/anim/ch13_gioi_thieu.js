/* Hoạt hình ch13 bài 1: quay v, xem khi nào Av cùng phương v. A = [[2,1],[1,2]]. */
GeoAnim.register('ch13_gioi_thieu', {
  bbox: [-5, 5, 11, -5], axes: false, grid: false,
  build: function (S, K) {
    var th = S.value(15), R = 1.5;
    function v() { var t = th.s.v * Math.PI / 180; return [R * Math.cos(t), R * Math.sin(t)]; }
    function Av() { var p = v(); return [2 * p[0] + p[1], p[0] + 2 * p[1]]; }
    var ax = S.segment([-4.8, 0], [4.8, 0], { color: K.grey, width: 1.5 }), ay = S.segment([0, -4.8], [0, 4.8], { color: K.grey, width: 1.5 });
    var circ = S.circle([0, 0], R, { color: K.grey, width: 2, dash: 6 });
    var trail = S.path(function () { var a = [], i; for (i = 15; i <= th.s.v; i += 3) { var t = i * Math.PI / 180, x = R * Math.cos(t), y = R * Math.sin(t); a.push([2 * x + y, x + 2 * y]); } a.push(Av()); return a; }, { color: K.green, width: 2, dash: 4 });
    var V = S.arrow([0, 0], v, { color: K.blue, width: 6 }), W = S.arrow([0, 0], Av, { color: K.green, width: 5 });
    var lv = S.tex(function () { var p = v(); return [p[0] * 0.6 + p[1] * 0.3, p[1] * 0.6 - p[0] * 0.3]; }, '\\vec v', { color: K.blue });
    var lw = S.tex(function () { var p = Av(), n = Math.hypot(p[0], p[1]); return [p[0] + 0.6 * p[1] / n + 0.15 * p[0] / n, p[1] - 0.6 * p[0] / n + 0.15 * p[1] / n]; }, 'A\\vec v', { color: K.green });
    var mat = S.tex([7.8, 3.6], 'A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}', { color: K.white });
    var l45 = S.line([0, 0], [1, 1], { color: K.yellow, width: 2, dash: 8 }), l135 = S.line([0, 0], [-1, 1], { color: K.orange, width: 2, dash: 8 });
    var r1 = S.tex([7.8, 1.5], 'A\\vec v = 3\\,\\vec v', { color: K.yellow, size: 1.2 });
    var r2 = S.tex([7.8, 0], 'A\\vec v = 1\\,\\vec v', { color: K.orange, size: 1.2 });
    var def = S.tex([7.8, -2.6], 'A\\vec v = \\lambda\\vec v,\\ \\ \\vec v \\neq \\vec 0', { color: K.white, size: 1.1 });
    S.step('Ma trận $A$ biến mỗi vectơ $\\vec v$ (xanh dương) thành một vectơ mới $A\\vec v$ (xanh lá).', [S.create([ax, ay, circ]), S.write(mat), S.create([V, W], { delay: 0.8 }), S.write([lv, lw], { delay: 1.4 })]);
    S.step('Thường thì $A\\vec v$ vừa dài ra vừa <b>đổi hướng</b> so với $\\vec v$.', [S.show(trail), S.set(th, { v: 33 }, { dur: 2 })]);
    S.step('Cho $\\vec v$ quay tiếp. Ở góc $45^\\circ$, hai mũi tên <b>nằm trên cùng một đường thẳng</b>.', [S.set(th, { v: 45 }, { dur: 1.5 }), S.create(l45, { delay: 1.2 })]);
    S.step('Ở đây $A\\vec v$ dài gấp đúng $3$ lần $\\vec v$. Ta gọi $\\vec v$ là vectơ riêng, số $3$ là trị riêng.', [S.write(r1), S.indicate([V, W], { delay: 0.5 })]);
    S.step('Quay tiếp: hai mũi tên lại tách nhau ra.', [S.set(th, { v: 100 }, { dur: 2.5 })]);
    S.step('Đến $135^\\circ$, $A\\vec v$ <b>trùng</b> với $\\vec v$: một vectơ riêng khác, trị riêng $1$.', [S.set(th, { v: 135 }, { dur: 2 }), S.create(l135, { delay: 1.6 }), S.write(r2, { delay: 2 })]);
    S.step('Góc $225^\\circ$ cho vectơ $-\\vec v$ ở góc $45^\\circ$: vẫn trên đường vàng, vẫn trị riêng $3$.', [S.set(th, { v: 225 }, { dur: 3 })]);
    S.step('Tổng kết: $\\vec v \\neq \\vec 0$ là vectơ riêng khi $A$ chỉ kéo giãn, co hoặc lật nó trên chính đường thẳng của nó.', [S.write(def), S.indicate([l45, l135], { delay: 1 })]);
  }
});
