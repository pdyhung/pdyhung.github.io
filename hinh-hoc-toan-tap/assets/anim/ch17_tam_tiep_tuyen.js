/* Hoạt hình ch17 bài 5: đường tròn ngoại tiếp, nội tiếp tam giác và tiếp tuyến từ điểm ngoài */
GeoAnim.register('ch17_tam_tiep_tuyen', {
  bbox: [-8.5, 5.6, 8.5, -5.6],
  build: function (S, K) {
    var D = Math.PI / 180;
    var Ac = [-4, -2], Bc = [3, -3], tC = S.value(4);
    function Cf() { return [0, tC.s.v]; }
    function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    function circ3(A, B, C) {
      var d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
      var a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = C[0] * C[0] + C[1] * C[1];
      return [(a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / d, (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / d];
    }
    function Of() { return circ3(Ac, Bc, Cf()); }
    function Rf() { var o = Of(); return Math.hypot(o[0] - Ac[0], o[1] - Ac[1]); }
    function perpLine(pf, qf, o) {
      return S.line(function () { return mid(pf(), qf()); },
        function () { var p = pf(), q = qf(), m = mid(p, q); return [m[0] - (q[1] - p[1]), m[1] + (q[0] - p[0])]; }, o);
    }
    var A = S.point(Ac, { color: K.blue, label: 'A', labelDir: [-0.45, -0.3] });
    var Bp = S.point(Bc, { color: K.blue, label: 'B', labelDir: [0.45, -0.3] });
    var C = S.point(Cf, { color: K.blue, label: 'C', labelDir: [0.1, 0.5] });
    var tri = S.polygon([A, Bp, C], { color: K.blue, fill: K.blue, fillOpacity: 0.1, width: 3.5 });
    /* ---- ngoại tiếp ---- */
    var fa = function () { return Ac; }, fb = function () { return Bc; };
    var p1 = perpLine(fa, fb, { color: K.orange, width: 2.2 }), p2 = perpLine(fb, Cf, { color: K.teal, width: 2.2 });
    var Mab = S.point(function () { return mid(Ac, Bc); }, { color: K.orange, r: 3.5 }), Mbc = S.point(function () { return mid(Bc, Cf()); }, { color: K.teal, r: 3.5 });
    var O = S.point(Of, { color: K.yellow, label: 'O', labelDir: [0.1, -0.55] });
    var cir = S.circle(Of, Rf, { color: K.yellow, width: 3 });
    var OA = S.segment(O, A, { color: K.yellow, width: 2, dash: 6 }), OB = S.segment(O, Bp, { color: K.yellow, width: 2, dash: 6 }), OC = S.segment(O, C, { color: K.yellow, width: 2, dash: 6 });
    var tOA = S.tex([4.7, 4.6], function () { return 'OA = ' + S.fmt(Math.hypot(Of()[0] - Ac[0], Of()[1] - Ac[1]), 2); }, { color: K.yellow, anchor: 'left', size: 0.95 });
    var tOB = S.tex([4.7, 3.7], function () { return 'OB = ' + S.fmt(Math.hypot(Of()[0] - Bc[0], Of()[1] - Bc[1]), 2); }, { color: K.yellow, anchor: 'left', size: 0.95 });
    var tOC = S.tex([4.7, 2.8], function () { return 'OC = ' + S.fmt(Math.hypot(Of()[0] - Cf()[0], Of()[1] - Cf()[1]), 2); }, { color: K.yellow, anchor: 'left', size: 0.95 });
    /* số liệu tam giác gốc A(-4;-2) B(3;-3) C(0;4) */
    var C0 = [0, 4];
    var a = Math.hypot(Bc[0] - C0[0], Bc[1] - C0[1]), b = Math.hypot(Ac[0] - C0[0], Ac[1] - C0[1]), c = Math.hypot(Ac[0] - Bc[0], Ac[1] - Bc[1]);
    var Sa = Math.abs((Bc[0] - Ac[0]) * (C0[1] - Ac[1]) - (C0[0] - Ac[0]) * (Bc[1] - Ac[1])) / 2, pp = (a + b + c) / 2;
    var Rv = a * b * c / (4 * Sa), rv = Sa / pp;
    var fR = S.tex([4.7, 1.4], 'R = \\dfrac{abc}{4S} \\approx ' + S.fmt(Rv, 2), { color: K.yellow, anchor: 'left', size: 0.95 });
    var rtC = S.tex([4.7, 0], '\\widehat{C} = 90^\\circ \\Rightarrow O \\in AB', { color: K.green, anchor: 'left', size: 0.9 });
    /* ---- nội tiếp ---- */
    var I = [(a * Ac[0] + b * Bc[0] + c * C0[0]) / (a + b + c), (a * Ac[1] + b * Bc[1] + c * C0[1]) / (a + b + c)];
    function foot(P, Q) { var dx = Q[0] - P[0], dy = Q[1] - P[1], t = ((I[0] - P[0]) * dx + (I[1] - P[1]) * dy) / (dx * dx + dy * dy); return [P[0] + t * dx, P[1] + t * dy]; }
    var Ip = S.point(I, { color: K.green, label: 'I', labelDir: [0.1, -0.55] });
    var bA = S.segment(Ac, I, { color: K.pink, width: 2.5 }), bB = S.segment(Bc, I, { color: K.pink, width: 2.5 }), bC = S.segment(C0, I, { color: K.pink, width: 2.5 });
    var inc = S.circle(I, rv, { color: K.green, width: 3, fill: K.green, fillOpacity: 0.12 });
    var feet = [foot(Ac, Bc), foot(Bc, C0), foot(C0, Ac)];
    var radii = feet.map(function (f) { return S.segment(I, f, { color: K.green, width: 2, dash: 5 }); });
    var fp = feet.map(function (f) { return S.point(f, { color: K.green, r: 3.5 }); });
    var rts = [S.angle(Bp, fp[0], Ip, { right: true, r: 0.3, color: K.green, width: 1.5 })];
    var fr = S.tex([4.7, 4.3], 'r = \\dfrac{S}{p}', { color: K.green, anchor: 'left', size: 1.1 });
    var fr2 = S.tex([4.7, 3.1], 'S = ' + S.fmt(Sa, 1) + ',\\; p = ' + S.fmt(pp, 2), { color: K.white, anchor: 'left', size: 0.9 });
    var fr3 = S.tex([4.7, 2.0], 'r \\approx ' + S.fmt(rv, 2), { color: K.green, anchor: 'left', size: 1.0 });
    var fr4 = S.tex([4.7, 0.9], 'r < R', { color: K.yellow, anchor: 'left', size: 0.9 });
    var tri1 = [A, Bp, C, tri];
    var part1 = [p1, p2, Mab, Mbc, O, cir, OA, OB, OC, tOA, tOB, tOC, fR, rtC];
    var part2 = [Ip, bA, bB, bC, inc, fr, fr2, fr3, fr4].concat(radii, fp, rts);
    /* ---- tiếp tuyến ---- */
    var Oc = [-3, -1.6], Rt = 2.2, tpx = S.value(5);
    function Pf() { return [tpx.s.v, 0.9]; }
    function dOP() { var p = Pf(); return Math.hypot(p[0] - Oc[0], p[1] - Oc[1]); }
    function Tf(sg) { return function () { var p = Pf(), th = Math.atan2(p[1] - Oc[1], p[0] - Oc[0]), ph = Math.acos(Rt / dOP()); return [Oc[0] + Rt * Math.cos(th + sg * ph), Oc[1] + Rt * Math.sin(th + sg * ph)]; }; }
    var Mf = function () { return mid(Oc, Pf()); };
    var Oq = S.point(Oc, { color: K.white, label: 'O', labelDir: [-0.1, -0.5] });
    var circ2 = S.circle(Oc, Rt, { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.1 });
    var Pp = S.point(Pf, { color: K.yellow, label: 'P', labelDir: [0.45, 0.3] });
    var OP = S.segment(Oq, Pp, { color: K.grey, width: 2.2 });
    var Mp = S.point(Mf, { color: K.orange, label: 'M', labelDir: [0, 0.5] });
    var cirM = S.circle(Mf, function () { return dOP() / 2; }, { color: K.orange, width: 2.5, dash: 8 });
    var T1 = S.point(Tf(1), { color: K.green, label: 'T_1', labelDir: [0, 0.55] }), T2 = S.point(Tf(-1), { color: K.green, label: 'T_2', labelDir: [0, -0.6] });
    var tg1 = S.segment(Pp, T1, { color: K.green, width: 3.2 }), tg2 = S.segment(Pp, T2, { color: K.green, width: 3.2 });
    var rr1 = S.segment(Oq, T1, { color: K.blue, width: 2, dash: 5 }), rr2 = S.segment(Oq, T2, { color: K.blue, width: 2, dash: 5 });
    var ra1 = S.angle(Oq, T1, Pp, { right: true, r: 0.35, color: K.green }), ra2 = S.angle(Pp, T2, Oq, { right: true, r: 0.35, color: K.green });
    var tM = S.tex([-8, 4.8], 'M \\text{ là trung điểm } OP', { color: K.orange, anchor: 'left', size: 0.9 });
    var tAng = S.tex([-8, 3.8], '\\widehat{OT_1P} = 90^\\circ', { color: K.green, anchor: 'left', size: 0.95 });
    var tPT = S.tex([-8, 2.7], function () { return 'PT = \\sqrt{OP^2 - R^2} = ' + S.fmt(Math.sqrt(dOP() * dOP() - Rt * Rt), 2); }, { color: K.yellow, anchor: 'left', size: 0.95 });
    var tEq = S.tex([-8, 1.6], function () { var q = Math.sqrt(dOP() * dOP() - Rt * Rt); return 'PT_1 = PT_2 = ' + S.fmt(q, 2); }, { color: K.green, anchor: 'left', size: 0.95 });

    S.step('Cho tam giác $ABC$. Tìm điểm $O$ cách đều ba đỉnh: nó nằm trên trung trực của $AB$ <b>và</b> trên trung trực của $BC$.',
      [S.create(tri, { dur: 1.4 }), S.create([A, Bp, C], { delay: 1 }), S.create([p1, Mab], { delay: 1.8 }), S.create([p2, Mbc], { delay: 2.4 })]);
    S.step('Hai trung trực cắt nhau tại $O$. Đường tròn tâm $O$ qua $A$ cũng đi qua $B$ và $C$: đó là <b>đường tròn ngoại tiếp</b>.',
      [S.create(O), S.create(cir, { delay: 0.6, dur: 1.6 }), S.create([OA, OB, OC], { delay: 1.8 }), S.write([tOA, tOB, tOC], { delay: 2 }), S.write(fR, { delay: 2.6 })]);
    S.step('Hạ đỉnh $C$ xuống: $O$ trượt theo. Khi $\\widehat{C} = 90^\\circ$, $O$ nằm đúng trung điểm cạnh huyền $AB$.',
      [S.set(tC, { v: 1 }, { dur: 3 }), S.write(rtC, { delay: 3.1 }), S.set(tC, { v: 4 }, { dur: 2.4, delay: 4.6 }), S.fadeOut(rtC, { delay: 4.6 })], { wait: 0.5 });
    S.step('Bài toán khác: đường tròn nằm gọn trong tam giác, chạm cả ba cạnh. Tâm $I$ cách đều ba cạnh nên là giao điểm các <b>đường phân giác</b>.',
      [S.fadeOut(part1, { dur: 0.9 }), S.create([bA, bB, bC], { delay: 1, dur: 1.4 }), S.create(Ip, { delay: 2 })]);
    S.step('Đường tròn tâm $I$ bán kính $r$ (khoảng cách đến mỗi cạnh) tiếp xúc ba cạnh: <b>đường tròn nội tiếp</b>.',
      [S.create(inc, { dur: 1.6 }), S.create(radii, { delay: 1.4 }), S.create(fp, { delay: 1.6 }), S.create(rts, { delay: 1.8 })]);
    S.step('Bán kính tính bằng diện tích chia nửa chu vi: $r = \\dfrac{S}{p}$. Với tam giác này $r$ luôn nhỏ hơn $R$.',
      [S.write(fr), S.write(fr2, { delay: 0.9 }), S.write(fr3, { delay: 1.8 }), S.write(fr4, { delay: 2.6 })], { wait: 0.5 });
    S.step('Cuối cùng: từ điểm $P$ ngoài đường tròn $(O; R)$, kẻ tiếp tuyến. Nối $OP$ và lấy trung điểm $M$.',
      [S.fadeOut(tri1.concat(part2), { dur: 0.9 }), S.create(circ2, { delay: 1, dur: 1.2 }), S.create([Oq, Pp], { delay: 1.8 }), S.create(OP, { delay: 2 }), S.create(Mp, { delay: 2.5 }), S.write(tM, { delay: 2.7 })]);
    S.step('Vẽ đường tròn tâm $M$ đường kính $OP$: nó cắt $(O)$ tại $T_1$, $T_2$. Góc nội tiếp chắn nửa đường tròn nên $\\widehat{OT_1P} = 90^\\circ$.',
      [S.create(cirM, { dur: 1.6 }), S.create([T1, T2], { delay: 1.4 }), S.create([rr1, rr2], { delay: 1.8 }), S.create([ra1, ra2], { delay: 2 }), S.write(tAng, { delay: 2.2 })]);
    S.step('$PT_1$ và $PT_2$ vuông góc với bán kính nên là hai tiếp tuyến, và $PT = \\sqrt{OP^2 - R^2}$. Kéo $P$ lại gần: độ dài giảm dần.',
      [S.create([tg1, tg2], { dur: 1.2 }), S.write([tPT, tEq], { delay: 1 }), S.set(tpx, { v: 3.4 }, { dur: 2.2, delay: 2.2 }), S.set(tpx, { v: 6.3 }, { dur: 2.4, delay: 4.6 }), S.set(tpx, { v: 5 }, { dur: 1.2, delay: 7.2 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> giao các trung trực là tâm ngoại tiếp ($R = \\frac{abc}{4S}$); giao các phân giác là tâm nội tiếp ($r = \\frac{S}{p}$); tiếp tuyến dựng nhờ đường tròn đường kính $OP$.',
      [S.indicate(tPT, { dur: 1.2 }), S.indicate([tg1, tg2], { delay: 0.5, dur: 1.2 })], { wait: 1.5 });
  }
});
