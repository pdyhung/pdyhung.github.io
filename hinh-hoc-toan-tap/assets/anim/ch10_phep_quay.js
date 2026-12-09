/* Hoạt hình ch10 bài 3: phép quay tâm O */
GeoAnim.register('ch10_phep_quay', {
  bbox: [-9.6, 6.2, 9.6, -5.8],
  axes: true,
  build: function (S, K) {
    var O = [0, 0], P0 = [[2, 1], [5, 1], [3, 3]];
    function rot(p, deg) { var a = deg * Math.PI / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }
    function ang(p) { return Math.atan2(p[1], p[0]) * 180 / Math.PI; }
    var th = S.value(0);
    var tri = S.polygon(P0, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.4, -0.4] });
    var A = S.point(P0[0], { color: K.blue, label: 'A', labelDir: [0.1, -0.5] });
    var B = S.point(P0[1], { color: K.blue, label: 'B', labelDir: [0.35, -0.2] });
    var C = S.point(P0[2], { color: K.blue, label: 'C', labelDir: [0.2, 0.4] });
    var img = S.polygon(function () { return P0.map(function (p) { return rot(p, th.s.v); }); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var Ap = S.point(function () { return rot(P0[0], th.s.v); }, { color: K.orange, label: "A'", labelDir: [-0.55, 0.1] });
    var Bp = S.point(function () { return rot(P0[1], th.s.v); }, { color: K.orange, label: "B'", labelDir: [-0.5, 0.25] });
    var Cp = S.point(function () { return rot(P0[2], th.s.v); }, { color: K.orange, label: "C'", labelDir: [-0.5, 0.3] });
    var OA = S.segment(Op, A, { color: K.purple, width: 2.5 });
    var OAp = S.segment(Op, Ap, { color: K.purple, width: 2.5 });
    var arcs = P0.map(function (p) { var r = Math.hypot(p[0], p[1]), a0 = ang(p); return S.arc(O, r, a0, function () { return a0 + th.s.v; }, { color: K.grey, width: 2, dash: 6 }); });
    var aAng = S.angle(A, Op, Ap, { r: 0.9, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var al = S.tex([-6.8, 4.6], function () { return '\\alpha = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.4 });
    var oa = S.tex([-6.8, 3.4], function () { return 'OA = OA\' = ' + S.fmt(Math.hypot(P0[0][0], P0[0][1]), 2); }, { color: K.purple, size: 1.0 });
    var f90 = S.tex([6.0, 4.6], '(x;y)\\to(-y;\\,x)', { color: K.yellow, size: 1.2 });
    var e90 = S.tex([6.0, 3.6], 'A(2;1)\\to A\'(-1;2)', { color: K.orange, size: 1.0 });
    var f180 = S.tex([6.0, 4.6], '(x;y)\\to(-x;\\,-y)', { color: K.yellow, size: 1.2 });
    var e180 = S.tex([6.0, 3.6], 'A(2;1)\\to A\'(-2;-1)', { color: K.orange, size: 1.0 });
    var f270 = S.tex([6.0, 4.6], '(x;y)\\to(y;\\,-x)', { color: K.yellow, size: 1.2 });
    var e270 = S.tex([6.0, -4.6], 'A\'(1;-2)', { color: K.orange, size: 1.0 });
    var fin = S.tex([-6.4, -4.6], 'Q_{(O,\\alpha)}:\\; OM\' = OM', { color: K.white, size: 1.1 });

    S.step('Cho tam giác $ABC$ và tâm $O$. Phép quay tâm $O$ góc $\\alpha$ xoay mọi điểm quanh $O$. Góc <b>dương</b> là quay <b>ngược</b> chiều kim đồng hồ.',
      [S.create(tri, { dur: 1.2 }), S.lag([S.create(Op), S.create(A), S.create(B), S.create(C)], 0.25)]);
    S.step('Xem điểm $A$: nó chạy trên đường tròn tâm $O$, nên $OA\' = OA$. Góc $\\alpha$ là góc $\\widehat{AOA\'}$.',
      [S.fadeIn([OA, OAp, Ap, aAng]), S.create(arcs[0], { delay: 0.3 }), S.write([al, oa], { delay: 0.5 }), S.set(th, { v: 60 }, { dur: 2.4, delay: 0.8 })], { wait: 0.5 });
    S.step('Cả tam giác quay theo: các đỉnh $B$, $C$ cũng vẽ cung tròn quanh $O$, mỗi cung cùng quét góc $\\alpha$.',
      [S.fadeIn([img, Bp, Cp]), S.fadeIn([arcs[1], arcs[2]], { delay: 0.3 }), S.set(th, { v: 90 }, { dur: 2.2, delay: 0.5 })], { wait: 0.5 });
    S.step('Với $\\alpha = 90^\\circ$: $(x;y) \\to (-y;x)$. Điểm $A(2;1)$ sang $A\'(-1;2)$. Hai tia $OA$, $OA\'$ vuông góc.',
      [S.write(f90), S.write(e90, { delay: 0.8 }), S.indicate(aAng, { delay: 0.8 })]);
    S.step('Quay tiếp tới $180^\\circ$: $(x;y) \\to (-x;-y)$. Hình ảnh đối xứng với hình gốc qua $O$ (phép đối xứng tâm).',
      [S.fadeOut([f90, e90], { dur: 0.5 }), S.set(th, { v: 180 }, { dur: 2.4 }), S.write([f180, e180], { delay: 2.5 })], { wait: 0.5 });
    S.step('Quay <b>ngược lại</b> $-90^\\circ$ (cùng chiều kim đồng hồ): $(x;y) \\to (y;-x)$. Góc $-90^\\circ$ và $270^\\circ$ cho cùng một ảnh.',
      [S.fadeOut([f180, e180], { dur: 0.5 }), S.set(th, { v: -90 }, { dur: 3.2 }), S.write([f270], { delay: 3.3 }), S.write(e270, { delay: 3.5 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> phép quay giữ nguyên khoảng cách tới tâm, là phép dời hình và giữ nguyên chiều của hình. Quay $\\alpha$ rồi $\\beta$ cùng tâm bằng quay $\\alpha + \\beta$.',
      [S.write(fin), S.indicate(img, { color: K.yellow, dur: 1.2, delay: 0.5 })], { wait: 1.5 });
  }
});
