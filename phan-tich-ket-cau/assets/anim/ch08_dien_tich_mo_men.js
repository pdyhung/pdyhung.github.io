/* Hoạt hình chương 8: hai định lý diện tích mômen trên công xôn chịu lực ở đầu (đường đàn hồi phóng đại). */
GeoAnim.register('ch08_dien_tich_mo_men', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var x0 = -6.5, L = 12, yb = 2.6, k = S.value(0), Kd = 2.4;
    var s_ = function (x) { return (x - x0) / L; };
    var Y = function (x) { var s = s_(x); return yb - k.s.v * Kd * (3 * s * s - s * s * s) / 2; };
    var dY = function (x) { var s = s_(x); return -k.s.v * Kd * (6 * s - 3 * s * s) / (2 * L); };
    var xA = x0 + 0.25 * L, xB = x0 + 0.92 * L, ym = -1.9, Hm = 2.2;
    var mE = function (x) { return ym - Hm * (1 - s_(x)); };          // biểu đồ M/EI (âm, vẽ phía dưới trục)
    var wall = S.segment([x0, yb - 1.1], [x0, yb + 1.1], { color: K.grey, width: 6 });
    var ref = S.segment([x0, yb], [x0 + L, yb], { color: K.grey, width: 1.2, dash: 5 });
    var beam = S.path(function () { var p = []; for (var i = 0; i <= 60; i++) { var x = x0 + L * i / 60; p.push([x, Y(x)]); } return p; }, { color: K.blue, width: 5 });
    var P = S.arrow(function () { return [x0 + L, Y(x0 + L) + 1.5]; }, function () { return [x0 + L, Y(x0 + L) + 0.15]; }, { color: K.red, width: 3 });
    var axM = S.segment([x0, ym], [x0 + L, ym], { color: K.grey, width: 1.5 });
    var Md = S.polygon([[x0, ym], [x0, ym - Hm], [x0 + L, ym]], { color: K.orange, fill: K.orange, fillOpacity: 0.18, width: 2 });
    var lM = S.tex([x0 - 0.9, ym - 0.9], '\\dfrac{M}{EI}', { color: K.orange, size: 0.85 });
    var area = S.polygon([[xA, ym], [xA, mE(xA)], [xB, mE(xB)], [xB, ym]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.35, width: 2 });
    var pA = S.dot(function () { return [xA, Y(xA)]; }, { color: K.yellow, r: 6, label: 'A', labelDir: [-0.3, 0.45] });
    var pB = S.dot(function () { return [xB, Y(xB)]; }, { color: K.green, r: 6, label: 'B', labelDir: [0.35, -0.45] });
    function tanLine(xa, x1, x2) { return function () { var ya = Y(xa), m = dY(xa); return [[x1, ya + m * (x1 - xa)], [x2, ya + m * (x2 - xa)]]; }; }
    var tA = S.path(tanLine(xA, xA - 1.5, xB + 1.2), { color: K.yellow, width: 2 });
    var tB = S.path(tanLine(xB, xA - 0.8, xB + 1.2), { color: K.green, width: 2 });
    var th = S.tex([xB + 0.7, 3.9], '\\theta_{B/A} = \\displaystyle\\int_A^B \\frac{M}{EI}\\,dx', { color: K.white, size: 0.85 });
    var vB = S.segment([xB, yb + 0.6], [xB, -0.9], { color: K.grey, width: 1, dash: 4 });
    var tBA = S.segment(function () { return [xB + 0.12, Y(xA) + dY(xA) * (xB - xA)]; }, function () { return [xB + 0.12, Y(xB)]; }, { color: K.red, width: 4 });
    var lt = S.tex([xB + 1.15, 0.2], 't_{B/A}', { color: K.red, size: 0.9 });
    // dải dx chạy từ A tới B
    var u = S.value(0), dx = 0.7;
    var xs = function () { return xA + u.s.v * (xB - xA - dx); };
    var strip = S.polygon(function () { var a = xs(), b = a + dx; return [[a, ym], [a, mE(a)], [b, mE(b)], [b, ym]]; }, { color: K.pink, fill: K.pink, fillOpacity: 0.6, width: 2 });
    var t1 = S.path(function () { var a = xs(); return tanLine(a, a, xB + 0.4)(); }, { color: K.pink, width: 1.5 });
    var t2 = S.path(function () { var b = xs() + dx; return tanLine(b, b, xB + 0.4)(); }, { color: K.pink, width: 1.5 });
    var seg = S.segment(function () { var a = xs(); return [xB + 0.3, Y(a) + dY(a) * (xB - a)]; }, function () { var b = xs() + dx; return [xB + 0.3, Y(b) + dY(b) * (xB - b)]; }, { color: K.pink, width: 5 });
    var arm = S.segment(function () { return [xs() + dx / 2, ym + 0.35]; }, function () { return [xB, ym + 0.35]; }, { color: K.pink, width: 1.5, arrow: true });
    var lar = S.tex(function () { return [(xs() + dx / 2 + xB) / 2, ym + 0.75]; }, 'x_B - x', { color: K.pink, size: 0.7 });
    var f2 = S.tex([0.6, -4.1], 't_{B/A} = \\displaystyle\\int_A^B \\frac{M}{EI}\\,(x_B - x)\\,dx = A_{AB}\\,\\bar x_B', { color: K.white, size: 0.9 });
    S.step('Công xôn chịu lực ở đầu. Dầm võng xuống; đường đàn hồi được phóng đại để dễ nhìn.', [S.create([wall, ref, beam]), S.create(P, { delay: 0.3 }), S.set(k, { v: 1 }, { dur: 1.8, delay: 0.6 })]);
    S.step('Bên dưới là biểu đồ $M/EI$: độ cong của dầm tại mỗi điểm. Gần ngàm dầm cong mạnh, ở đầu tự do gần như thẳng.', [S.create([axM, Md]), S.write(lM, { delay: 0.5 })]);
    S.step('Chọn hai điểm $A$ và $B$ trên dầm, vẽ tiếp tuyến tại mỗi điểm. Góc giữa hai tiếp tuyến cho biết dầm đã đổi hướng bao nhiêu từ $A$ tới $B$.', [S.create([pA, pB]), S.create([tA, tB], { delay: 0.4 })]);
    S.step('Định lý thứ nhất: góc đó bằng diện tích biểu đồ $M/EI$ giữa $A$ và $B$, vì góc xoay là tích phân của độ cong.', [S.create(area), S.write(th, { delay: 0.5 })], { wait: 0.6 });
    S.step('Định lý thứ hai đo khoảng cách đứng $t_{B/A}$ từ điểm $B$ tới tiếp tuyến tại $A$.', [S.fadeOut(tB), S.create(vB), S.create(tBA, { delay: 0.3 }), S.write(lt, { delay: 0.6 })]);
    S.step('Xét một dải hẹp $dx$. Hai tiếp tuyến ở hai mép dải lệch nhau góc $\\frac{M}{EI}dx$; kéo dài tới đường đứng qua $B$, chúng chắn một đoạn dài $(x_B - x)\\frac{M}{EI}dx$.', [S.create([strip, t1, t2, seg]), S.create(arm, { delay: 0.4 }), S.write(lar, { delay: 0.6 })], { wait: 0.4 });
    S.step('Cho dải chạy từ $A$ tới $B$ và cộng các đoạn lại: $t_{B/A}$ bằng mômen tĩnh của diện tích $M/EI$ lấy đối với đường đứng qua $B$.', [S.set(u, { v: 1 }, { dur: 3, ease: 'inOut' }), S.write(f2, { delay: 1 })], { wait: 1 });
  }
});
