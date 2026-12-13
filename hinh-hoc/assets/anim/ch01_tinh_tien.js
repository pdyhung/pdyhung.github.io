/* Hoạt hình ch01: phép tịnh tiến — mọi điểm dịch chuyển cùng một vectơ */
GeoAnim.register('ch01_tinh_tien', {
  bbox: [-8, 5, 8, -5],
  grid: true, axes: true,
  build: function (S, K) {
    var P = { A: [-6, 1], B: [-3, 1], C: [-5, 3] };
    var v = [5, -3], u = [2, 1];
    var t = S.value(0), t2 = S.value(0);
    var vl = Math.hypot(v[0], v[1]);
    function img(p) { return [p[0] + t.s.v * v[0] + t2.s.v * u[0], p[1] + t.s.v * v[1] + t2.s.v * u[1]]; }
    var base = S.polygon([P.A, P.B, P.C], { color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var pA = S.point(P.A, { color: K.blue, label: 'A', labelDir: [-0.4, -0.4] });
    var pB = S.point(P.B, { color: K.blue, label: 'B', labelDir: [0.1, -0.5] });
    var pC = S.point(P.C, { color: K.blue, label: 'C', labelDir: [-0.2, 0.45] });
    var qA = S.point(function () { return img(P.A); }, { color: K.green, label: "A'", labelDir: [-0.45, -0.4] });
    var qB = S.point(function () { return img(P.B); }, { color: K.green, label: "B'", labelDir: [0.3, -0.5] });
    var qC = S.point(function () { return img(P.C); }, { color: K.green, label: "C'", labelDir: [0.1, 0.5] });
    var tri2 = S.polygon(function () { return [img(P.A), img(P.B), img(P.C)]; }, { color: K.green, fill: K.green, fillOpacity: 0.25 });
    var legs = S.polyline([P.A, [P.A[0] + v[0], P.A[1]], [P.A[0] + v[0], P.A[1] + v[1]]], { color: K.muted, dash: 6, width: 2 });
    var vecV = S.arrow(P.A, [P.A[0] + v[0], P.A[1] + v[1]], { color: K.yellow, width: 4 });
    var lv = S.tex([-5, -1.2], '\\vec v = (5;\\,-3)', { color: K.yellow });
    var hint = S.text([-5, -2.1], 'sang phải 5 ô, xuống 3 ô', { color: K.muted, size: 0.9 });
    var aB = S.arrow(P.B, function () { return img(P.B); }, { color: K.yellow, width: 2.5 });
    var aC = S.arrow(P.C, function () { return img(P.C); }, { color: K.yellow, width: 2.5 });
    var aA = S.arrow(P.A, function () { return img(P.A); }, { color: K.yellow, width: 2.5 });
    var f1 = S.tex([5, 3.6], "x' = x + a,\\quad y' = y + b", { color: K.white });
    var f2 = S.tex([5, 2.7], "A(-6;1) \\to A'(" + (P.A[0] + v[0]) + ';\\ ' + (P.A[1] + v[1]) + ')', { color: K.green });
    var f3 = S.tex([4.7, 1.8], 'AA\' = BB\' = CC\' = |\\vec v|', { color: K.yellow, size: 0.9 });
    var f4 = S.tex([5, 0.9], '= \\sqrt{' + (v[0] * v[0]) + '+' + (v[1] * v[1]) + '} = ' + S.fmt(vl, 2), { color: K.yellow });
    var lu = S.tex([5.4, 3.4], '\\vec u = (2;\\,1)', { color: K.purple });
    var sumTx = S.tex([5.4, 2.4], '\\vec v + \\vec u = (' + (v[0] + u[0]) + ';\\ ' + (v[1] + u[1]) + ')', { color: K.yellow, size: 1.1 });
    var sumArr = S.arrow(P.A, [P.A[0] + v[0] + u[0], P.A[1] + v[1] + u[1]], { color: K.yellow, width: 3 });

    S.step('Một tam giác $ABC$ trên lưới ô vuông. Ta muốn dịch cả tam giác đi mà không xoay, không lật, không đổi kích thước.',
      [S.create(base, { dur: 1.4 }), S.create([pA, pB, pC], { delay: 0.8 })]);
    S.step('Cách di chuyển được mô tả bằng một <b>vectơ</b> $\\vec v = (5;\\,-3)$: đi 5 ô sang phải, 3 ô xuống dưới.',
      [S.create(legs, { dur: 1.2 }), S.create(vecV, { delay: 1.2 }), S.write(lv, { delay: 1.8 }), S.write(hint, { delay: 2.4 })]);
    S.step('Điểm $A$ đi theo $\\vec v$ đến $A\'$ sao cho $\\overrightarrow{AA\'} = \\vec v$. Hai đỉnh còn lại cũng làm đúng như thế.',
      [S.fadeOut([legs, hint]), S.create([qA, qB, qC], { delay: 0.2 }), S.create(aA, { delay: 0.5 }), S.set(t, { v: 1 }, { dur: 0.01 })], { wait: 0.5 });
    S.step('Thật vậy, cho cả tam giác trượt theo $\\vec v$: các mũi tên $AA\'$, $BB\'$, $CC\'$ luôn song song, cùng hướng và bằng nhau.',
      [S.set(t, { v: 0 }, { dur: 0.01 }), S.create(tri2, { delay: 0.1 }), S.set(t, { v: 1 }, { dur: 2.4, delay: 0.5 }), S.create([aB, aC], { delay: 0.4 })], { wait: 0.8 });
    S.step('Bằng tọa độ: mỗi điểm cộng thêm $(a;b)$. Đây là <b>phép dời hình</b>: tam giác ảnh bằng tam giác ban đầu và cùng chiều.',
      [S.write(f1), S.write(f2, { delay: 1 }), S.write(f3, { delay: 2 }), S.write(f4, { delay: 2.8 })], { wait: 1 });
    S.step('Tịnh tiến theo $\\vec v$ rồi theo $\\vec u = (2;1)$ chính là tịnh tiến theo <b>vectơ tổng</b> $\\vec v + \\vec u$.',
      [S.fadeOut([f1, f2, f3, f4, aA, aB, aC]), S.create(sumArr, { delay: 0.3 }), S.write(lu, { delay: 0.6 }), S.set(t2, { v: 1 }, { dur: 2, delay: 1 }), S.write(sumTx, { delay: 2.2 })], { wait: 0.8 });
    S.step('Tổng kết: $T_{\\vec v}(M) = M\'$ khi $\\overrightarrow{MM\'} = \\vec v$; mọi điểm dịch cùng một đoạn, hình không đổi dạng.',
      [S.indicate(vecV), S.indicate(sumTx, { delay: 0.5 }), S.indicate(tri2, { delay: 0.8 })], { wait: 1.5 });
  }
});
