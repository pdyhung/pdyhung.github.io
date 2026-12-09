/* Hoạt hình ch12 bài 1: phép đồng dạng = vị tự rồi dời hình; góc giữ nguyên, cạnh x k, diện tích x k^2 */
GeoAnim.register('ch12_dong_dang_dinh_nghia', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-7.5, -4.6], A0 = [-6.5, -3.6], B0 = [-3.5, -3.6], C0 = [-6, -0.6];
    function im(P, k) { return [O[0] + k * (P[0] - O[0]), O[1] + k * (P[1] - O[1])]; }
    var k = S.value(1), mv = S.value(0);
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.1, -0.45] });
    var A = S.point(A0, { color: K.blue, label: 'A', labelDir: [-0.4, -0.1] });
    var Bp = S.point(B0, { color: K.blue, label: 'B', labelDir: [0.3, -0.35] });
    var C = S.point(C0, { color: K.blue, label: 'C', labelDir: [-0.4, 0.2] });
    var tri = S.polygon([A, Bp, C], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var A1 = S.point(function () { return im(A0, k.s.v); }, { color: K.green, label: "A'", labelDir: [-0.45, -0.1] });
    var B1 = S.point(function () { return im(B0, k.s.v); }, { color: K.green, label: "B'", labelDir: [0.35, -0.35] });
    var C1 = S.point(function () { return im(C0, k.s.v); }, { color: K.green, label: "C'", labelDir: [-0.45, 0.2] });
    var tri1 = S.polygon([A1, B1, C1], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var rays = [A1, B1, C1].map(function (P) { return S.segment(Op, P, { color: K.muted, dash: 6, width: 1.5 }); });
    // ảnh sau phép dời hình
    var G1 = im([(A0[0] + B0[0] + C0[0]) / 3, (A0[1] + B0[1] + C0[1]) / 3], 2), T = [4.6, 0.2];
    function mov(P) {
      var u = mv.s.v, th = u * 100 * Math.PI / 180;
      var g = [G1[0] + (T[0] - G1[0]) * u, G1[1] + (T[1] - G1[1]) * u];
      var q = im(P, 2), dx = q[0] - G1[0], dy = q[1] - G1[1];
      return [g[0] + dx * Math.cos(th) - dy * Math.sin(th), g[1] + dx * Math.sin(th) + dy * Math.cos(th)];
    }
    var A2 = S.point(function () { return mov(A0); }, { color: K.yellow, label: "A''", labelDir: [-0.5, -0.2] });
    var B2 = S.point(function () { return mov(B0); }, { color: K.yellow, label: "B''", labelDir: [0.5, -0.2] });
    var C2 = S.point(function () { return mov(C0); }, { color: K.yellow, label: "C''", labelDir: [0.1, 0.5] });
    var tri2 = S.polygon([A2, B2, C2], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var aA = S.angle(Bp, A, C, { r: 0.45, color: K.red, fill: K.red, fillOpacity: 0.3 });
    var aA1 = S.angle(B1, A1, C1, { r: 0.8, color: K.red, fill: K.red, fillOpacity: 0.3 });
    var px = 5.6;
    var tK = S.tex([px, 3.9], function () { return 'k = ' + S.fmt(k.s.v, 1); }, { color: K.orange, size: 1.2 });
    var tAB = S.tex([px, 2.5], function () { return "A'B' = " + S.fmt(3 * k.s.v, 1) + '\\ ;\\ AB = 3'; }, { color: K.green });
    var tAng = S.tex([px, 1.3], function () { return '\\hat A\' = \\hat A = ' + S.fmt(aA.measure(), 1) + '^\\circ'; }, { color: K.red });
    var tP = S.tex([px, 0.1], function () { return "P' = " + S.fmt(k.s.v, 1) + ' \\cdot P'; }, { color: K.teal });
    var tS = S.tex([px, -1.3], function () { return "S' = " + S.fmt(4.5 * k.s.v * k.s.v, 2) + '\\ ;\\ S = 4{,}5'; }, { color: K.purple });
    var tS2 = S.tex([px, -2.5], function () { return "\\dfrac{S'}{S} = k^2 = " + S.fmt(k.s.v * k.s.v, 2); }, { color: K.purple });
    var sum = S.tex([3.2, -4.2], "\\text{Đồng dạng} = \\text{vị tự} + \\text{dời hình}", { color: K.white, size: 1.05 });

    S.step('Cho tam giác $ABC$ và một điểm $O$. Ta sẽ phóng to tam giác này mà không làm méo nó.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.create(A), S.create(Bp), S.create(C)], 0.2), S.create(Op, { delay: 0.6 })]);
    S.step('<b>Vị tự tâm $O$</b>: mỗi điểm bị đẩy ra xa $O$ theo tia $OA$, $OB$, $OC$ cho tới khi cách $O$ gấp $k = 2$ lần.',
      [S.create(rays, { dur: 0.6 }), S.show([A1, B1, C1, tri1]), S.set(k, { v: 2 }, { dur: 2.4, delay: 0.4 }), S.write(tK, { delay: 0.5 })]);
    S.step('Mọi cạnh dài gấp đôi: $A\'B\' = 2 \\cdot AB$. Còn các <b>góc</b> thì giữ nguyên: $\\hat A\' = \\hat A$.',
      [S.write(tAB), S.create(aA), S.create(aA1, { delay: 0.4 }), S.write(tAng, { delay: 0.6 })]);
    S.step('Thử đổi tỉ số $k$: cạnh và chu vi luôn nhân với $k$, góc không hề đổi.',
      [S.write(tP), S.set(k, { v: 1.4 }, { dur: 1.6 }), S.set(k, { v: 2.2 }, { dur: 1.6, delay: 1.8 }), S.set(k, { v: 2 }, { dur: 1.2, delay: 3.6 })], { wait: 0.4 });
    S.step('Còn <b>diện tích</b> thì nhân với $k^2$ (không phải $k$): phóng gấp đôi thì diện tích gấp $4$ lần.',
      [S.write(tS), S.write(tS2, { delay: 0.5 }), S.set(k, { v: 1.5 }, { dur: 1.6, delay: 1.2 }), S.set(k, { v: 2 }, { dur: 1.4, delay: 3 })], { wait: 0.4 });
    S.step('Bây giờ chỉ <b>dời</b> tam giác $A\'B\'C\'$ đi (quay và tịnh tiến): hình dạng và kích thước không đổi.',
      [S.fadeOut([tK, tAB, tAng, tP, tS, tS2, aA, aA1], { dur: 0.6 }), S.fadeOut(rays, { dur: 0.6 }), S.show([A2, B2, C2, tri2]), S.set(mv, { v: 1 }, { dur: 3, delay: 0.7 })]);
    S.step('<b>Phép đồng dạng tỉ số $k$</b> = phép vị tự tỉ số $k$ rồi một phép dời hình. Hai hình bằng nhau là trường hợp $k = 1$.',
      [S.write(sum), S.indicate(tri2, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
