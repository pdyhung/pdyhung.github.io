/* Hoạt hình ch02 b1: phép dời hình bảo toàn khoảng cách, góc; phép vị tự thì không */
GeoAnim.register('ch02_doi_hinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = [-6.5, -3], B = [-3.5, -3], C = [-5.5, 0];
    function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    var u = S.value(0), w = S.value(0), k = S.value(1);
    function rig(p) {
      var t = u.s.v, a = t * 80 * Math.PI / 180, x = p[0] - G[0], y = p[1] - G[1];
      return [G[0] + x * Math.cos(a) - y * Math.sin(a) + 10.5 * t, G[1] + x * Math.sin(a) + y * Math.cos(a) + 3.5 * t];
    }
    function ref(p) { return [p[0] * Math.cos(Math.PI * w.s.v), p[1]]; }
    function dil(p) { return [A[0] + k.s.v * (p[0] - A[0]), A[1] + k.s.v * (p[1] - A[1])]; }
    var tri = S.polygon([A, B, C], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var pa = S.point(A, { color: K.blue, label: 'A', labelDir: [-0.5, -0.1] }), pb = S.point(B, { color: K.blue, label: 'B', labelDir: [0.35, -0.2] }), pc = S.point(C, { color: K.blue, label: 'C', labelDir: [-0.4, 0.3] });
    var lab0 = S.tex([-5, -4.1], function () { return 'AB = ' + S.fmt(d(A, B), 1) + ',\\; AC = ' + S.fmt(d(A, C), 2); }, { color: K.blue, size: 0.9 });
    var imgFn = function (f) { return function () { return [f(A), f(B), f(C)]; }; };
    var im1 = S.polygon(imgFn(rig), { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var ia = S.point(function () { return rig(A); }, { color: K.orange, label: "A'", labelDir: [-0.55, -0.1] }), ib = S.point(function () { return rig(B); }, { color: K.orange, label: "B'", labelDir: [0.4, -0.2] }), ic = S.point(function () { return rig(C); }, { color: K.orange, label: "C'", labelDir: [-0.4, 0.35] });
    var lab1 = S.tex([3.2, -2.2], function () { return "A'B' = " + S.fmt(d(rig(A), rig(B)), 1) + ",\\; A'C' = " + S.fmt(d(rig(A), rig(C)), 2); }, { color: K.orange, size: 0.9 });
    var ang0 = S.angle(B, A, C, { r: 0.8, color: K.yellow, fill: K.yellow, fillOpacity: 0.25, label: '' });
    var ang1 = S.angle(ib, ia, ic, { r: 0.8, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var angT = S.tex([0, 4.2], function () { return '\\widehat{A} = ' + S.fmt(ang0.measure(), 1) + '^\\circ \\quad \\widehat{A\'} = ' + S.fmt(ang1.measure(), 1) + '^\\circ'; }, { color: K.yellow, size: 1 });
    var axis = S.line([0, -5], [0, 5], { color: K.grey, dash: 8, width: 2 });
    var rf = S.polygon(function () { return [ref(A), ref(B), ref(C)]; }, { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var labR = S.tex([3.5, -3.6], function () { var q = [ref(A), ref(B), ref(C)]; return 'A^*B^* = ' + S.fmt(d(q[0], q[1]), 1) + ',\\; A^*C^* = ' + S.fmt(d(q[0], q[2]), 2); }, { color: K.green, size: 0.9 });
    var dl = S.polygon(function () { return [dil(A), dil(B), dil(C)]; }, { color: K.pink, fill: K.pink, fillOpacity: 0.2, width: 3 });
    var labD = S.tex([2.5, 2.6], function () { var q = [dil(A), dil(B), dil(C)]; return 'A_1B_1 = ' + S.fmt(d(q[0], q[1]), 2) + '\\; (k = ' + S.fmt(k.s.v, 1) + ')'; }, { color: K.pink, size: 1 });
    var angD = S.tex([2.5, 1.4], 'góc vẫn bằng \\;' , { color: K.yellow, size: 0.9 });
    var big = S.tex([0, 0], "M'N' = MN", { color: K.yellow, size: 1.9 });

    S.step('Một <b>tam giác</b> $ABC$ trên mặt phẳng. Ta đo độ dài các cạnh và góc của nó, rồi xem chúng thay đổi thế nào khi biến hình.',
      [S.create(tri, { dur: 1.4 }), S.lag([S.create(pa), S.create(pb), S.create(pc)], 0.2, 0.8), S.write(lab0, { delay: 1.6 })]);
    S.step('Trượt và xoay tam giác như một tấm bìa cứng sang vị trí mới: ảnh $A\'B\'C\'$.',
      [S.create(im1, { dur: 0.5 }), S.fadeIn([ia, ib, ic], { dur: 0.5 }), S.set(u, { v: 1, dur: 3.5, delay: 0.6 }), S.write(lab1, { delay: 2 })]);
    S.step('Các cạnh <b>không đổi độ dài</b>: $A\'B\' = AB$, $A\'C\' = AC$. Đó là phép <b>dời hình</b>.', [S.indicate([lab0, lab1], { dur: 1.2 })]);
    S.step('Góc cũng được giữ nguyên: $\\widehat{A\'} = \\widehat{A}$. Tam giác ảnh bằng tam giác ban đầu.',
      [S.create([ang0, ang1], { dur: 1 }), S.write(angT, { delay: 0.6 })]);
    S.step('Thử <b>lật</b> tam giác qua trục (nét đứt). Ảnh bị đảo hướng nhưng độ dài vẫn giữ nguyên.',
      [S.fadeOut([im1, ia, ib, ic, lab1, ang0, ang1, angT, lab0], { dur: 0.5 }), S.create(axis, { delay: 0.4 }), S.fadeIn(rf, { delay: 0.6 }), S.set(w, { v: 1, dur: 3, delay: 1.2 }), S.write(labR, { delay: 2.8 })], { wait: 1 });
    S.step('Bây giờ <b>phóng to</b> (phép vị tự tâm $A$, tỉ số $k = 1{,}5$): cạnh dài ra $1{,}5$ lần — đây <b>không</b> phải phép dời hình.',
      [S.fadeOut([rf, labR, axis], { dur: 0.5 }), S.fadeIn(dl, { delay: 0.5 }), S.set(k, { v: 1.5, dur: 3, delay: 1 }), S.write(labD, { delay: 1.5 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> phép dời hình giữ nguyên khoảng cách: $M\'N\' = MN$. Kéo theo: giữ độ dài, góc, song song, diện tích.',
      [S.fadeOut([dl, labD, tri, pa, pb, pc], { dur: 0.6 }), S.write(big, { delay: 0.6 }), S.indicate(big, { delay: 1.8 })], { wait: 1.5 });
  }
});
