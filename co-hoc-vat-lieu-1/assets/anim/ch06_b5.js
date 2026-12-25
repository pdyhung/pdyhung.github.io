/* Hoạt hình ch06 bài 5: dựng vòng tròn Mohr biến dạng và đọc kết quả. */
GeoAnim.register('ch06_b5', {
  bbox: [-7.2, 4.4, 7.2, -4.4],
  build: function (S, K) {
    var D = Math.PI / 180, e = { x: 700, y: 100, g: 800 }, p = VL.chinhE(e), k = 0.006;
    var X = function (v) { return -5.4 + v * k; }, Y = function (h) { return -h * k; };
    var truc = [S.arrow([-7, 0], [1.3, 0], { color: K.grey, width: 3 }), S.arrow([X(0), 3.7], [X(0), -3.7], { color: K.grey, width: 3 })];
    var tt = [S.tex([1.6, 0.35], '\\varepsilon', { color: K.grey }), S.tex([X(0) + 0.55, -3.7], '\\gamma/2', { color: K.grey })];
    var A = [X(e.x), Y(e.g / 2)], B = [X(e.y), Y(-e.g / 2)], C = [X(p.C), 0];
    var pA = S.point(A, { color: K.orange, r: 8 }), pB = S.point(B, { color: K.orange, r: 8 });
    var tA = S.tex([A[0] + 1.25, A[1] - 0.15], 'X(700;\\ 400)', { color: K.orange, size: 0.95 }), tB = S.tex([B[0] - 0.3, B[1] + 0.45], 'Y(100;\\ -400)', { color: K.orange, size: 0.95 });
    var dk = S.segment(A, B, { color: K.orange, width: 3 });
    var pC = S.point(C, { color: K.white, r: 7 }), tC = S.tex([C[0] + 0.35, 0.4], 'C', { color: K.white });
    var tron = S.circle(C, p.R * k, { color: K.blue, width: 4 });
    var f1 = S.tex([4.2, 3.4], 'C = \\dfrac{\\varepsilon_x+\\varepsilon_y}{2} = 400', { color: K.white, size: 0.95 });
    var f2 = S.tex([4.2, 2.2], 'R = \\sqrt{300^2 + 400^2} = 500', { color: K.purple, size: 0.95 });
    S.step('Vẽ hai trục: ngang là $\\varepsilon$, đứng là $\\gamma/2$, chiều dương hướng <b>xuống</b>.', [S.create(truc), S.fadeIn(tt, { delay: 0.8 })]);
    S.step('Mặt $x$ cho điểm $X(\\varepsilon_x;\\ \\gamma_{xy}/2)$. Mặt $y$ cho điểm $Y(\\varepsilon_y;\\ -\\gamma_{xy}/2)$.', [S.create(pA), S.write(tA, { delay: 0.4 }), S.create(pB, { delay: 1 }), S.write(tB, { delay: 1.4 })]);
    S.step('Nối $X$, $Y$. Giao với trục ngang là tâm $C$.', [S.create(dk), S.create(pC, { delay: 0.8 }), S.write(tC, { delay: 1 }), S.write(f1, { delay: 1 })]);
    S.step('Vẽ vòng tròn tâm $C$ đi qua $X$ và $Y$.', [S.create(tron, { dur: 1.8 }), S.write(f2, { delay: 1 })]);
    var p1 = S.point([X(p.e1), 0], { color: K.green, r: 9 }), p2 = S.point([X(p.e2), 0], { color: K.green, r: 9 });
    var f3 = S.tex([4.2, 0.9], '\\varepsilon_1 = 900,\\quad \\varepsilon_2 = -100', { color: K.green, size: 1 });
    S.step('Hai giao điểm với trục ngang là biến dạng chính $\\varepsilon_1$, $\\varepsilon_2$.', [S.create([p1, p2]), S.write(f3, { delay: 0.6 })]);
    var day = S.point([X(p.C), Y(p.R)], { color: K.purple, r: 9 });
    var f4 = S.tex([4.2, -0.2], '\\gamma_{max} = 2R = 1000', { color: K.purple, size: 1 });
    S.step('Điểm thấp nhất có $\\gamma/2 = R$, nên $\\gamma_{max} = 2R$. Đừng quên nhân đôi.', [S.create(day), S.write(f4, { delay: 0.6 })]);
    var th = S.value(0), a0 = Math.atan2(e.g / 2, e.x - p.C);
    var diem = function () { var a = a0 - 2 * th.s.v * D; return [X(p.C) + p.R * k * Math.cos(a), -p.R * k * Math.sin(a)]; };
    var ban = S.segment(C, diem, { color: K.red, width: 4 }), pT = S.point(diem, { color: K.red, r: 9 });
    var Pt = function (i, j, d) {
      var r = VL.rotE(e, th.s.v), kk = d ? 0.0003 : 0, a = 1, x = i * a * (1 + kk * r.x) + kk * r.g / 2 * j * a, y = j * a * (1 + kk * r.y) + kk * r.g / 2 * i * a, t = th.s.v * D;
      return [4.2 + x * Math.cos(t) - y * Math.sin(t), -2.5 + x * Math.sin(t) + y * Math.cos(t)];
    };
    var vg = S.polygon(function () { return [Pt(-1, -1), Pt(1, -1), Pt(1, 1), Pt(-1, 1)]; }, { color: K.grey, dash: 8 });
    var vm = S.polygon(function () { return [Pt(-1, -1, 1), Pt(1, -1, 1), Pt(1, 1, 1), Pt(-1, 1, 1)]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 4 });
    var so = S.tex([3.6, -4.1], function () { return '\\theta = ' + S.fmt(th.s.v, 1) + '^\\circ \\to 2\\theta = ' + S.fmt(2 * th.s.v, 1) + '^\\circ'; }, { color: K.red, size: 0.85 });
    S.step('Xoay phân tố góc $\\theta$ thì điểm trên vòng tròn đi góc $2\\theta$, cùng chiều.', [S.create([ban, pT]), S.create([vg, vm], { delay: 0.5 }), S.write(so, { delay: 0.8 })]);
    S.step('Khi điểm đỏ tới $\\varepsilon_1$, phân tố hết méo góc: đó là phương chính.', [S.set(th, { v: p.t1 }, { dur: 3 })], { wait: 1.5 });
  }
});
