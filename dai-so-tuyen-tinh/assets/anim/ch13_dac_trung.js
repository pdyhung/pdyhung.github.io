/* Hoạt hình ch13 bài 2: det(λI − A) là diện tích có dấu; nó bằng 0 đúng tại các trị riêng. A = [[2,1],[1,2]]. */
GeoAnim.register('ch13_dac_trung', {
  bbox: [-4, 5.2, 12, -3.6], axes: false, grid: false,
  build: function (S, K) {
    var l = S.value(5);
    function c1() { return [l.s.v - 2, -1]; }
    function c2() { return [-1, l.s.v - 2]; }
    function p(x) { return (x - 1) * (x - 3); }
    var ax = S.segment([-3.6, 0], [3.6, 0], { color: K.grey, width: 1.5 }), ay = S.segment([0, -2.9], [0, 3.4], { color: K.grey, width: 1.5 });
    var par = S.polygon(function () { var a = c1(), b = c2(); return [[0, 0], a, [a[0] + b[0], a[1] + b[1]], b]; }, { color: K.purple, width: 2, fill: K.purple, fillOpacity: 0.3 });
    var u = S.arrow([0, 0], c1, { color: K.blue, width: 5 }), w = S.arrow([0, 0], c2, { color: K.orange, width: 5 });
    var title = S.tex([0, 4.5], function () { return '\\lambda I - A \\ \\text{ với }\\ \\lambda = ' + S.fmt(l.s.v, 1); }, { color: K.white });
    /* đồ thị bên phải: gốc (6; 0), trục λ từ 0 đến 5, p co còn 0,45 */
    var O = [6.4, 0], sx = 1, sy = 0.45;
    var gx = S.segment([5.6, 0], [11.7, 0], { color: K.grey, width: 2 }), gy = S.segment([6.4, -1.6], [6.4, 4], { color: K.grey, width: 2 });
    var lx = S.tex([11.7, -0.4], '\\lambda', { color: K.muted }), ly = S.tex([7.5, 4.4], 'p(\\lambda)', { color: K.green });
    var tk = [1, 2, 3, 4, 5].map(function (i) { return S.tex([O[0] + i * sx, i === 2 ? 0.4 : -0.4], String(i), { color: K.muted, size: 0.75 }); });
    var curve = S.path(function () { var a = [], x; for (x = l.s.v; x <= 5.001; x += 0.08) a.push([O[0] + x * sx, p(x) * sy]); if (a.length < 2) a.push(a[0]); return a; }, { color: K.green, width: 4 });
    var dot = S.point(function () { return [O[0] + l.s.v * sx, p(l.s.v) * sy]; }, { color: K.yellow, r: 6 });
    var val = S.tex([0, -3.3], function () { return '\\det(\\lambda I - A) = ' + S.fmt(Math.abs(p(l.s.v)) < 0.005 ? 0 : p(l.s.v), 2); }, { color: K.yellow });
    var z3 = S.tex([9.4, 1.0], '\\lambda = 3', { color: K.yellow, size: 0.85 }), z1 = S.tex([7.4, -0.95], '\\lambda = 1', { color: K.yellow, size: 0.85 });
    var fml = S.tex([9, -2.6], 'p(\\lambda) = \\lambda^2 - 4\\lambda + 3', { color: K.green });
    S.step('Hai cột của $\\lambda I - A$ (xanh dương và cam) căng ra một hình bình hành. Diện tích có dấu của nó là $\\det(\\lambda I - A)$.', [S.create([ax, ay]), S.write(title), S.create([u, w], { delay: 0.6 }), S.create(par, { delay: 1.2 }), S.write(val, { delay: 1.6 })]);
    S.step('Ghi lại diện tích ấy trên đồ thị theo $\\lambda$.', [S.create([gx, gy]), S.write([lx, ly].concat(tk), { delay: 0.5 }), S.show([curve, dot], { delay: 1 })]);
    S.step('Giảm dần $\\lambda$: hình bình hành xẹp lại…', [S.set(l, { v: 3.5 }, { dur: 2.5 })]);
    S.step('Tại $\\lambda = 3$, hai cột nằm trên một đường thẳng: diện tích bằng $0$. Đó là một trị riêng.', [S.set(l, { v: 3 }, { dur: 1.5 }), S.write(z3, { delay: 1.5 }), S.indicate([u, w], { delay: 1.8 })]);
    S.step('Đi tiếp, hai cột đổi thứ tự quay nên định thức <b>âm</b>.', [S.set(l, { v: 2 }, { dur: 2 })]);
    S.step('Tại $\\lambda = 1$ định thức lại bằng $0$: trị riêng thứ hai.', [S.set(l, { v: 1 }, { dur: 2 }), S.write(z1, { delay: 2 })]);
    S.step('Đường cong chính là đa thức đặc trưng. Trị riêng là <b>nghiệm</b> của phương trình $p(\\lambda) = 0$.', [S.set(l, { v: 0.3 }, { dur: 2 }), S.write(fml, { delay: 1 })]);
  }
});
