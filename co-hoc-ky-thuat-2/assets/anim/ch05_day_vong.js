/* Hoạt hình ch05 bài 1: cáp nhịp 10 m, tải 5 kN giữa nhịp; giảm độ võng thì H tăng. */
GeoAnim.register('ch05_day_vong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = 5, L = 10, s = 1.2, f = S.value(0), y0 = 2.6;
    var H = function () { return P * L / (4 * Math.max(f.s.v, 0.05)); }, T = function () { return Math.hypot(H(), P / 2); };
    var A = [-6, y0], B = [6, y0], C = function () { return [0, y0 - s * f.s.v]; };
    var day = S.polyline(function () { return [A, C(), B]; }, { color: K.white, width: 5 });
    var g = [S.point(A, { color: K.white, r: 7 }), S.point(B, { color: K.white, r: 7 })];
    var nA = S.tex([-6, y0 + 0.55], 'A', { color: K.white }), nB = S.tex([6, y0 + 0.55], 'B', { color: K.white });
    var tai = S.arrow(C, function () { return [0, y0 - s * f.s.v - 1.2]; }, { color: K.blue, width: 6 });
    var tP = S.tex(function () { return [1.15, y0 - s * f.s.v - 0.9]; }, '5\\text{ kN}', { color: K.blue });
    var mui = function (sx) { return function () { var c = C(), u = [sx * 6, y0 - c[1]], l = Math.hypot(u[0], u[1]), d = Math.min(1.8, 0.14 * T()); return [sx * 6 + u[0] / l * d, y0 + u[1] / l * d]; }; };
    var tA = S.arrow(A, mui(-1), { color: K.orange, width: 6 }), tB = S.arrow(B, mui(1), { color: K.orange, width: 6 });
    var nT = [S.tex([-6.6, y0 + 1.2], 'T', { color: K.orange }), S.tex([6.6, y0 + 1.2], 'T', { color: K.orange })];
    var vong = S.segment([0, y0], C, { color: K.purple, width: 3, dash: 8 }), ngang = S.segment(A, B, { color: K.grey, width: 2, dash: 8 });
    var tf = S.tex(function () { return [-0.75, f.s.v < 0.8 ? y0 + 0.45 : y0 - s * f.s.v / 2]; }, function () { return 'f = ' + S.fmt(f.s.v, 1); }, { color: K.purple });
    /* tam giác lực */
    var O = [-6.5, -3.6], kk = 0.22, Ha = function () { return [O[0] + kk * H(), O[1]]; }, Va = function () { return [O[0] + kk * H(), O[1] + kk * P / 2 * 1.6]; };
    var c1 = S.arrow(O, Ha, { color: K.green, width: 5 }), c2 = S.arrow(Ha, Va, { color: K.blue, width: 5 }), c3 = S.arrow(O, Va, { color: K.orange, width: 5 });
    var l1 = S.tex(function () { return [O[0] + kk * H() / 2, O[1] - 0.45]; }, 'H', { color: K.green }), l2 = S.tex(function () { return [O[0] + kk * H() + 0.7, O[1] + 0.35]; }, 'P/2', { color: K.blue });
    var so = S.tex([4.6, -3.5], function () { return 'H = \\dfrac{PL}{4f} = ' + S.fmt(H(), 1) + '\\text{ kN}'; }, { color: K.yellow });
    S.step('Sợi cáp căng ngang giữa hai gối $A$, $B$ cách nhau $10$ m. Chưa treo gì.', [S.create(day), S.show(g), S.write([nA, nB], { delay: 0.6 })]);
    S.step('Treo vật $5$ kN giữa nhịp: dây <b>đổi hình</b>, võng xuống một đoạn $f = 3$ m.', [S.create(ngang), S.set(f, { v: 3 }, { dur: 1.6 }), S.create(tai, { delay: 0.3 }), S.write(tP, { delay: 1 }), S.create(vong, { delay: 1.4 }), S.write(tf, { delay: 1.6 })]);
    S.step('Dây mềm chỉ chịu kéo, nên lực ở hai gối nằm <b>dọc theo dây</b>.', [S.create([tA, tB]), S.write(nT, { delay: 0.6 })]);
    S.step('Tách lực căng thành thành phần ngang $H$ và đứng. Đối xứng nên mỗi bên đỡ $P/2$.', [S.create(c1), S.create(c2, { delay: 0.6 }), S.create(c3, { delay: 1.1 }), S.write([l1, l2], { delay: 1.2 })]);
    S.step('Tam giác lực đồng dạng với tam giác của dây: $\\dfrac{P/2}{H} = \\dfrac{f}{L/2}$.', [S.write(so), S.indicate([c3, day], { delay: 0.8 })]);
    S.step('Kéo dây bớt võng còn $f = 1$ m: $H$ tăng <b>gấp ba</b>, dù vật treo không đổi.', [S.set(f, { v: 1 }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Võng còn $0{,}4$ m: lực căng đã hơn sáu lần trọng lượng vật.', [S.set(f, { v: 0.4 }, { dur: 2 })], { wait: 1.5 });
    S.step('Muốn $f = 0$ thì $H$ phải <b>vô hạn</b>. Không sợi dây nào đỡ được tải mà vẫn thẳng.', [S.set(f, { v: 2 }, { dur: 2 }), S.indicate(so, { delay: 1 })]);
  }
});
