/* Hoạt hình ch12 bài 5: đường cao trong tam giác vuông -> ba tam giác đồng dạng -> hệ thức lượng */
GeoAnim.register('ch12_he_thuc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 0.55, B0 = [-7.4, -4], C0 = [B0[0] + 13 * s, B0[1]], r = 13 * s / 2, Ocen = [B0[0] + r, B0[1]];
    var th0 = Math.acos((4 * s - r) / r) * 180 / Math.PI, th = S.value(th0); // BH = 4, HC = 9
    var Af = function () { var a = th.s.v * Math.PI / 180; return [Ocen[0] + r * Math.cos(a), Ocen[1] + r * Math.sin(a)]; };
    var Hf = function () { return [Af()[0], B0[1]]; };
    var B = S.point(B0, { color: K.blue, label: 'B', labelDir: [-0.35, -0.35] });
    var C = S.point(C0, { color: K.green, label: 'C', labelDir: [0.35, -0.35] });
    var A = S.point(Af, { color: K.white, label: 'A', labelDir: [0, 0.45] });
    var H = S.point(Hf, { color: K.yellow, label: 'H', labelDir: [0, -0.5] });
    var tri = S.polygon([A, B, C], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.08 });
    var tB = S.polygon([H, B, A], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var tC = S.polygon([H, A, C], { color: K.green, fill: K.green, fillOpacity: 0.3, width: 3 });
    var ah = S.segment(A, H, { color: K.yellow, width: 4 });
    var semi = S.arc(Ocen, r, 0, 180, { color: K.muted, width: 1.5, dash: 6 });
    var rA = S.angle(B, A, C, { r: 0.4, right: true, color: K.white }), rH = S.angle(B, H, A, { r: 0.35, right: true, color: K.yellow });
    var al = S.angle(A, B, C, { r: 0.7, color: K.blue, fill: K.blue, fillOpacity: 0.4 });
    var be = S.angle(B, C, A, { r: 0.7, color: K.green, fill: K.green, fillOpacity: 0.4 });
    var al2 = S.angle(H, A, C, { r: 0.5, color: K.blue, fill: K.blue, fillOpacity: 0.4 });
    var be2 = S.angle(B, A, H, { r: 0.5, color: K.green, fill: K.green, fillOpacity: 0.4 });
    var d = function (P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]) / s; };
    var BH = function () { return d(Hf(), B0); }, HC = function () { return d(Hf(), C0); }, AH = function () { return d(Af(), Hf()); };
    var AB = function () { return d(Af(), B0); }, AC = function () { return d(Af(), C0); };
    var f = function (x) { return S.fmt(x, 2); }, px = 4.3;
    var m1 = S.tex([px, 3.6], '\\triangle HBA \\sim \\triangle ABC \\sim \\triangle HAC', { color: K.white, size: 1.05 });
    var h1 = S.tex([px, 2.1], '\\dfrac{BH}{BA} = \\dfrac{BA}{BC}', { color: K.blue });
    var h1b = S.tex([px, 0.7], '\\Rightarrow AB^2 = BC \\cdot BH', { color: K.blue });
    var h2 = S.tex([px, -0.9], '\\dfrac{HA}{HC} = \\dfrac{HB}{HA} \\Rightarrow AH^2 = BH \\cdot HC', { color: K.yellow, size: 0.95 });
    var n1 = S.tex([px, 3.4], function () { return 'AH^2 = ' + f(AH() * AH()); }, { color: K.yellow });
    var n2 = S.tex([px, 2.0], function () { return 'BH \\cdot HC = ' + f(BH()) + ' \\cdot ' + f(HC()) + ' = ' + f(BH() * HC()); }, { color: K.yellow });
    var n3 = S.tex([px, 0.2], function () { return 'AB^2 = ' + f(AB() * AB()) + ' = BC \\cdot BH'; }, { color: K.blue });
    var n4 = S.tex([px, -1.2], function () { return 'AC^2 = ' + f(AC() * AC()) + ' = BC \\cdot HC'; }, { color: K.green });
    var py = S.tex([px, -2.8], 'AB^2 + AC^2 = BC^2', { color: K.white, size: 1.3 });

    S.step('Cho tam giác $ABC$ vuông tại $A$, với $BC = 13$. Hạ đường cao $AH$ xuống cạnh huyền $BC$.',
      [S.create(tri), S.lag([S.create(A), S.create(B), S.create(C)], 0.2), S.create(rA, { delay: 0.8 }), S.create(ah, { delay: 1.2 }), S.create(H, { delay: 1.5 }), S.create(rH, { delay: 1.7 })]);
    S.step('Đường cao cắt tam giác thành <b>hai tam giác vuông nhỏ</b>: $HBA$ (xanh dương) và $HAC$ (xanh lá).',
      [S.create(tB, { dur: 1.1 }), S.create(tC, { dur: 1.1, delay: 1.2 })]);
    S.step('Chúng có cùng "dáng" với tam giác lớn: góc $B$ (xanh dương) chung với $HBA$; góc $C$ (xanh lá) chung với $HAC$.',
      [S.create(al), S.create(be, { delay: 0.7 }), S.indicate(tB, { delay: 0.2 }), S.indicate(tC, { delay: 1 })]);
    S.step('Phần góc còn lại tự khớp: $\\hat{BAH} = 90^\\circ - \\hat B = \\hat C$ và $\\hat{HAC} = \\hat B$. Vậy <b>ba tam giác đồng dạng</b> (g.g).',
      [S.create(be2), S.create(al2, { delay: 0.7 }), S.write(m1, { delay: 1.2 })]);
    S.step('Từ $\\triangle HBA \\sim \\triangle ABC$ suy ra $\\dfrac{BH}{BA} = \\dfrac{BA}{BC}$, tức $AB^2 = BC \\cdot BH$. Từ $\\triangle HBA \\sim \\triangle HAC$ suy ra $AH^2 = BH \\cdot HC$.',
      [S.fadeOut([al, be, al2, be2], { dur: 0.5 }), S.write(h1, { delay: 0.5 }), S.write(h1b, { delay: 1.2 }), S.write(h2, { delay: 2 })], { wait: 0.8 });
    S.step('Cho $A$ chạy trên nửa đường tròn đường kính $BC$ (góc $A$ luôn vuông): các hệ thức luôn đúng, số liệu tự cập nhật.',
      [S.fadeOut([m1, h1, h1b, h2], { dur: 0.5 }), S.create(semi, { delay: 0.3 }), S.write(n1, { delay: 0.8 }), S.write(n2, { delay: 1.1 }), S.write(n3, { delay: 1.4 }), S.write(n4, { delay: 1.7 }),
       S.set(th, { v: 125 }, { dur: 2.4, delay: 2 }), S.set(th, { v: 55 }, { dur: 3, delay: 4.5 }), S.set(th, { v: th0 }, { dur: 1.6, delay: 7.6 })], { wait: 0.4 });
    S.step('Cộng hai hệ thức: $AB^2 + AC^2 = BC \\cdot (BH + HC) = BC^2$. Đồng dạng cho ta một cách chứng minh định lý <b>Py-ta-go</b>!',
      [S.write(py), S.indicate(py, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
