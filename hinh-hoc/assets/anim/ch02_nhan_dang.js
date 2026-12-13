/* Hoạt hình ch02 b4: nhận dạng phép biến hình bằng ba câu hỏi */
GeoAnim.register('ch02_nhan_dang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function d(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    function cross(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    function rot(p, deg, O) { var a = deg * Math.PI / 180, x = p[0] - O[0], y = p[1] - O[1]; return [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)]; }
    function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    function bis(p, q) { var m = mid(p, q), nx = -(q[1] - p[1]), ny = q[0] - p[0], L = Math.hypot(nx, ny); return [m, [m[0] + nx / L, m[1] + ny / L]]; }
    function inter(l1, l2) { var a = l1[0], b = l1[1], c = l2[0], e = l2[1];
      var d1 = [b[0] - a[0], b[1] - a[1]], d2 = [e[0] - c[0], e[1] - c[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
      var t = ((c[0] - a[0]) * d2[1] - (c[1] - a[1]) * d2[0]) / den; return [a[0] + t * d1[0], a[1] + t * d1[1]]; }
    var T = [[-5.5, 1], [-2.5, 0.4], [-4.2, 3.7]], O = [0, 2.7], ang = 70;
    var T2 = T.map(function (p) { return rot(p, ang, O); });
    var names = ['A', 'B', 'C'], dirs = [[-0.5, -0.3], [0.3, -0.5], [-0.4, 0.3]];
    var tri = S.polygon(T, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var tri2 = S.polygon(T2, { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var P1 = names.map(function (n, i) { return S.point(T[i], { color: K.blue, label: n, labelDir: dirs[i] }); });
    var P2 = names.map(function (n, i) { return S.point(T2[i], { color: K.orange, label: n + "'", labelDir: [0.4, 0.3] }); });
    var q1 = S.tex([0, -3.9], "AB = " + S.fmt(d(T[0], T[1]), 2) + ",\\quad A'B' = " + S.fmt(d(T2[0], T2[1]), 2) + "\\;\\Rightarrow\\; \\text{giữ độ dài}", { color: K.white, size: 1.05 });
    var o1 = cross(T[0], T[1], T[2]), o2 = cross(T2[0], T2[1], T2[2]);
    var q2 = S.tex([0, -4.6], "\\text{dấu tích chéo: } " + S.fmt(o1, 1) + ",\\ " + S.fmt(o2, 1) + "\\;\\Rightarrow\\; \\text{cùng dấu: giữ hướng}", { color: K.green, size: 1.05 });
    var b1 = bis(T[0], T2[0]), b2 = bis(T[1], T2[1]), Oc = inter(b1, b2);
    var L1 = S.line(b1[0], b1[1], { color: K.purple, dash: 8, width: 2 }), L2 = S.line(b2[0], b2[1], { color: K.teal, dash: 8, width: 2 });
    var seg1 = S.segment(T[0], T2[0], { color: K.purple, width: 2 }), seg2 = S.segment(T[1], T2[1], { color: K.teal, width: 2 });
    var Opt = S.point(Oc, { color: K.yellow, r: 6, label: 'O', labelDir: [0.3, -0.5] });
    var qa = S.tex([2.6, 4.4], 'O = \\text{trung trực } AA\' \\cap \\text{trung trực } BB\'', { color: K.yellow, size: 0.85, anchor: 'center' });
    var angm = Math.atan2(T2[0][1] - T[0][1], T2[0][0] - T[0][0]);
    var rot1 = S.angle(T[0], Oc, T2[0], { r: 1.2, color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.2 });
    var ghost = S.polygon(T, { color: K.pink, dash: 6, width: 2.5 });
    var qb = S.tex([5, 3.1], function () { return '\\text{Góc quay} = ' + S.fmt(rot1.measure(), 0) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    // phản xạ
    var Q = [-1, 1], th = 60 * Math.PI / 180, u = [Math.cos(th), Math.sin(th)];
    function refl(p) { var vx = p[0] - Q[0], vy = p[1] - Q[1], t = vx * u[0] + vy * u[1]; return [Q[0] + 2 * t * u[0] - vx, Q[1] + 2 * t * u[1] - vy]; }
    var T3 = T.map(refl);
    var tri3 = S.polygon(T3, { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var P3 = names.map(function (n, i) { return S.point(T3[i], { color: K.green, label: n + "'", labelDir: [0.4, 0.3] }); });
    var o3 = cross(T3[0], T3[1], T3[2]);
    var q3 = S.tex([0, -4.4], "\\text{dấu tích chéo: } " + S.fmt(o1, 1) + " \\text{ và } " + S.fmt(o3, 1) + "\\;\\Rightarrow\\; \\text{đổi hướng (bị lật)}", { color: K.green, size: 1.05 });
    var c1 = bis(T[0], T3[0]), c2 = bis(T[1], T3[1]);
    var axis = S.line(c1[0], c1[1], { color: K.yellow, width: 3 });
    var s3a = S.segment(T[0], T3[0], { color: K.yellow, dash: 6, width: 2 }), s3b = S.segment(T[1], T3[1], { color: K.yellow, dash: 6, width: 2 });
    var sumT = [S.tex([0, 3.2], '\\text{1. Độ dài đổi } |k| \\ne 1 \\to \\text{vị tự}', { color: K.pink, size: 1.1 }),
      S.tex([0, 1.9], '\\text{2. Hướng đổi} \\to \\text{đối xứng trục (trục = trung trực } AA\')', { color: K.green, size: 1.1 }),
      S.tex([0, 0.6], '\\text{3. Giữ hướng} \\to \\text{tịnh tiến / đối xứng tâm / quay}', { color: K.blue, size: 1.1 }),
      S.tex([0, -0.7], '\\text{Tâm quay} = \\text{giao hai trung trực } AA\',\\ BB\'', { color: K.yellow, size: 1.1 })];

    S.step('Cho tam giác $ABC$ và ảnh $A\'B\'C\'$ của nó qua một phép biến hình chưa biết. Ta tìm ra phép đó bằng <b>ba câu hỏi</b>.',
      [S.create(tri, { dur: 1 }), S.fadeIn(P1, { delay: 0.6 }), S.create(tri2, { delay: 1.2, dur: 1.2 }), S.fadeIn(P2, { delay: 2 })]);
    S.step('<b>Câu 1 — độ dài có giữ không?</b> So sánh $A\'B\'$ với $AB$: bằng nhau, nên đây là phép dời hình (không phải vị tự).',
      [S.write(q1)], { wait: 1 });
    S.step('<b>Câu 2 — hướng có giữ không?</b> Đi $A \\to B \\to C$ và $A\' \\to B\' \\to C\'$ cùng chiều (hai tích chéo cùng dấu): hình không bị lật.',
      [S.write(q2)], { wait: 1 });
    S.step('<b>Câu 3 — tham số.</b> Tâm quay cách đều mỗi điểm và ảnh của nó, nên nằm trên trung trực của $AA\'$ và của $BB\'$.',
      [S.fadeOut([q1, q2], { dur: 0.4 }), S.create([seg1, seg2], { delay: 0.4 }), S.create([L1, L2], { delay: 1, dur: 1.2 }), S.fadeIn(Opt, { delay: 2.4 }), S.write(qa, { delay: 2.6 })], { wait: 1 });
    S.step('Hai trung trực cắt nhau tại $O$. Quay tam giác ban đầu quanh $O$ một góc bằng $\\widehat{AOA\'}$ thì nó trùng ảnh: đó là <b>phép quay</b>.',
      [S.create(rot1, { dur: 1 }), S.write(qb, { delay: 0.6 }), S.fadeIn(ghost, { delay: 1 }), S.rotate(ghost, ang, Oc, { delay: 1.2, dur: 2.5 })], { wait: 1 });
    S.step('Trường hợp khác: ảnh $A\'B\'C\'$ (màu xanh lá) bị <b>lật</b> — hai tích chéo trái dấu.',
      [S.fadeOut([tri2, P2, L1, L2, seg1, seg2, Opt, qa, rot1, qb, ghost], { dur: 0.6 }), S.create(tri3, { delay: 0.6, dur: 1.2 }), S.fadeIn(P3, { delay: 1.4 }), S.write(q3, { delay: 1.8 })], { wait: 1 });
    S.step('Phép đối xứng trục: trục chính là <b>đường trung trực</b> của $AA\'$ — và cũng của $BB\'$, $CC\'$.',
      [S.fadeOut(q3, { dur: 0.4 }), S.create([s3a, s3b], { delay: 0.4 }), S.create(axis, { delay: 0.8, dur: 1.2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> độ dài → hướng → tham số. Nhớ: tâm quay và trục đối xứng đều đến từ các đường trung trực.',
      [S.fadeOut([tri, tri3, P1, P3, s3a, s3b, axis], { dur: 0.6 }), S.lag(sumT.map(function (s) { return S.write(s); }), 0.6, 0.6)], { wait: 1.5 });
  }
});
