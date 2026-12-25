/* Hoạt hình ch01 bài 1: dầm ghép A(0) – B(4) – C(5) – D(8), tải 12 kN tại 2 m, hợp lực 18 kN tại 6,5 m; tách tại khớp C. */
GeoAnim.register('ch01_tach', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = 12, Q = 18, Dy = Q * 1.5 / 3, Cy = Q - Dy, By = (P * 2 + Cy * 5) / 4, Ay = P + Cy - By, s = 1.4, y0 = 0.4, f = function (x) { return S.fmt(x, 2); };
    var d = S.value(0), L = function (x, y) { return function () { return [-5.9 + x * s - d.s.v * 0.5, y0 + (y || 0)]; }; }, R = function (x, y) { return function () { return [-5.9 + x * s + d.s.v, y0 + (y || 0)]; }; };
    var t1 = S.segment(L(0), L(5), { color: K.white, width: 10 }), t2 = S.segment(R(5), R(8), { color: K.white, width: 10 });
    var kc = [S.point(L(5), { color: K.yellow, r: 8 }), S.point(R(5), { color: K.yellow, r: 8 })];
    var goi = function (F, x, di) { var p = function (dx, dy) { return function () { var q = F(x, -0.12)(); return [q[0] + dx, q[1] + dy]; }; }; return [S.polyline(function () { return [p(0, 0)(), p(-0.35, -0.6)(), p(0.35, -0.6)(), p(0, 0)()]; }, { color: K.muted, width: 2.5 }), S.segment(p(-0.55, di ? -0.8 : -0.62), p(0.55, di ? -0.8 : -0.62), { color: K.muted, width: 2.5 })]; };
    var G = goi(L, 0).concat(goi(L, 4, 1), goi(R, 8, 1));
    var nh = [S.tex(L(0, 0.55), 'A', { color: K.white }), S.tex(L(4, 0.55), 'B', { color: K.white }), S.tex(R(8, 0.55), 'D', { color: K.white })], nC = S.tex(function () { return [-5.9 + 5 * s, y0 + 0.6]; }, 'C', { color: K.yellow });
    var p1 = S.arrow(L(2, 1.7), L(2, 0.12), { color: K.blue, width: 6 }), p2 = S.arrow(R(6.5, 1.7), R(6.5, 0.12), { color: K.blue, width: 6 }), np = [S.tex(L(2, 2.1), '12\\text{ kN}', { color: K.blue }), S.tex(R(6.5, 2.1), '18\\text{ kN}', { color: K.blue })];
    var len = function (F, x, k) { return S.arrow(F(x, -1.5), F(x, -0.15), { color: K.orange, width: 6 }); };
    var ay = len(L, 0), by = len(L, 4), dy = len(R, 8), ax = S.arrow(function () { var q = L(0)(); return [q[0] - 1.3, q[1]]; }, L(0), { color: K.orange, width: 6 });
    var nax = S.tex(function () { var q = L(0)(); return [q[0] - 1.1, q[1] + 0.45]; }, 'A_x', { color: K.orange }), na = S.tex(L(0, -1.95), 'A_y', { color: K.orange }), nb = S.tex(L(4, -1.95), 'B_y', { color: K.orange }), nd = S.tex(R(8, -1.95), 'D_y', { color: K.orange });
    var c1 = S.arrow(L(5, 1.5), L(5, 0.15), { color: K.yellow, width: 6 }), c2 = S.arrow(R(5, -1.5), R(5, -0.15), { color: K.yellow, width: 6 }), nc = [S.tex(L(5, 1.9), 'C_y', { color: K.yellow }), S.tex(R(5, -1.95), 'C_y', { color: K.yellow })];
    var dem = S.tex([0, 4.2], '4\\text{ ẩn} \\;>\\; 3\\text{ phương trình}', { color: K.red });
    var m1 = S.tex([0, -3.1], '\\text{Đoạn }CD:\\ \\sum M_C = 0:\\ 3D_y = 18 \\cdot 1{,}5 \\Rightarrow D_y = ' + f(Dy) + ',\\ C_y = ' + f(Cy), { color: K.yellow, size: 0.9 });
    var m2 = S.tex([0, -4.1], '\\text{Đoạn }AC:\\ 4B_y = 12 \\cdot 2 + ' + f(Cy) + ' \\cdot 5 \\Rightarrow B_y = ' + f(By) + ',\\ A_y = ' + f(Ay), { color: K.green, size: 0.9 });
    S.step('Dầm sàn gồm hai đoạn $AC$ và $CD$, nối nhau bằng một cái khớp ở $C$.', [S.create(t1), S.create(t2, { delay: 0.6 }), S.show(kc, { delay: 1.2 }), S.write(nh.concat([nC]), { delay: 1 }), S.create(G, { delay: 0.8 })]);
    S.step('Mỗi đoạn mang một tải. Hỏi các gối phải đỡ bao nhiêu?', [S.create([p1, p2]), S.write(np, { delay: 0.6 })]);
    S.step('Bỏ gối, vẽ phản lực: $A_x, A_y, B_y, D_y$. <b>Bốn</b> ẩn mà cả dầm chỉ cho <b>ba</b> phương trình.', [S.fadeOut(G), S.create([ax, ay, by, dy], { delay: 0.5 }), S.write([nax, na, nb, nd], { delay: 1 }), S.write(dem, { delay: 1.6 })]);
    S.step('Cả dầm cân bằng thì <b>từng đoạn</b> cũng cân bằng. Vậy ta tách dầm tại $C$.', [S.fadeOut([dem, nC]), S.set(d, { v: 1.3 }, { dur: 1.8, delay: 0.3 })]);
    S.step('Tách ở đâu thì lực lộ ra ở đó. Hai mũi tên $C_y$ <b>bằng nhau, ngược chiều</b>.', [S.create([c1, c2]), S.write(nc, { delay: 0.7 })]);
    S.step('Đoạn $CD$ chỉ có hai ẩn đứng. Lấy mômen tại $C$, tìm được ngay $D_y$.', [S.indicate(t2), S.write(m1, { delay: 0.5 })]);
    S.step('Mang $C_y$ sang đoạn $AC$ như một tải đã biết, giải nốt $B_y$ và $A_y$.', [S.indicate(t1), S.write(m2, { delay: 0.5 })]);
    S.step('Ghép lại: hai lực $C_y$ triệt tiêu nhau. Vì thế chúng <b>không</b> có mặt trên hình của cả dầm.', [S.set(d, { v: 0 }, { dur: 1.6 }), S.fadeOut([c1, c2].concat(nc), { delay: 1.4 }), S.fadeIn(nC, { delay: 1.8 })], { wait: 1.5 });
  }
});
