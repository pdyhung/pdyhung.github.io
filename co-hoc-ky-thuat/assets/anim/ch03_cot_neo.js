/* Hoạt hình ch03 bài 4: A(0;0;6), B(2;3;0), T = 7 kN. M_O = r × F, r tới A rồi tới B. */
GeoAnim.register('ch03_cot_neo', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = [0, 0, 6], B = [2, 3, 0], F = CO.along(7, A, B), M = CO.cross(A, F), o = [0, 0, 0], k = 0.82, O = [-4.4, -2.2];
    var q = function (v) { return [O[0] + k * (0.94 * v[1] - 0.62 * v[0]), O[1] + k * (v[2] - 0.42 * v[0] - 0.12 * v[1])]; };
    var e = CO.unit(F), H = CO.add(A, CO.mul(-CO.dot(A, e), e));
    var truc = [[4.2, 0, 0], [0, 5, 0], [0, 0, 8]].map(function (v) { return S.arrow(q(o), q(v), { color: K.muted, width: 1.6 }); }), tt = [[4.8, 0, 0], [0, 5.5, 0], [0, 0, 8.5]].map(function (v, i) { return S.tex(q(v), 'xyz'[i], { color: K.muted, size: 0.75 }); });
    var cot = S.segment(q(o), q(A), { color: K.grey, width: 9 }), day = S.segment(q(A), q(B), { color: K.white, width: 2 });
    var dA = S.point(q(A), { color: K.orange, r: 6, label: 'A', labelDir: [-0.45, 0.1] }), dB = S.point(q(B), { color: K.orange, r: 6, label: 'B', labelDir: [0.45, -0.15] }), dO = S.point(q(o), { color: K.white, r: 5, label: 'O', labelDir: [-0.45, -0.25] });
    var lf = S.arrow(q(A), q(CO.add(A, CO.mul(0.5, F))), { color: K.blue, width: 7 }), nf = S.tex(CO.add(q(CO.add(A, CO.mul(0.5, F))), [0.55, 0.1]), '\\vec F', { color: K.blue });
    var len = S.value(0), rr = function () { return CO.add(A, CO.mul(len.s.v, CO.sub(B, A))); };
    var vr = S.arrow(q(o), function () { return q(rr()); }, { color: K.green, width: 6 }), nr = S.tex(function () { var p = q(CO.mul(0.55, rr())); return [p[0] - 0.4, p[1]]; }, '\\vec r', { color: K.green });
    var vm = S.arrow(q(o), q(CO.mul(0.17, M)), { color: K.purple, width: 7 }), nm = S.tex(CO.add(q(CO.mul(0.17, M)), [-0.6, 0.2]), '\\vec M_O', { color: K.purple });
    var arm = S.segment(q(o), q(H), { color: K.yellow, width: 4, dash: 8 }), nd = S.tex(CO.add(q(CO.mul(0.5, H)), [0.3, 0.2]), 'd', { color: K.yellow });
    var X = 4.4, T = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.85 }); };
    var t0 = T(4.3, 'A(0;0;6),\\; B(2;3;0),\\; T = 7\\text{ kN}', K.white, 0.8), t1 = T(3.1, '\\vec F = ' + CO.vec(F) + '\\;\\text{(kN)}', K.blue);
    var t2 = T(1.7, '\\vec M_O = \\vec r_{OA}\\times\\vec F', K.purple), t3 = T(0.7, '= ' + CO.vec(M) + '\\;\\text{(kN}\\cdot\\text{m)}', K.purple);
    var t4 = T(-0.7, '\\vec r_{OB}\\times\\vec F = ' + CO.vec(CO.cross(B, F)), K.green), t5 = T(-2.1, 'M_O = ' + S.fmt(CO.len(M), 2) + '\\text{ kN}\\cdot\\text{m}', K.white), t6 = T(-3.1, 'd = M_O/F = ' + S.fmt(CO.len(M) / 7, 2) + '\\text{ m}', K.yellow);
    S.step('Cột $OA$ cao $6$ m, dây $AB$ căng $7$ kN. Ta tìm mômen của lực dây đối với chân cột $O$.', [S.create(truc), S.fadeIn(tt), S.create(cot, { delay: 0.4 }), S.create(day, { delay: 0.8 }), S.create([dA, dB, dO], { delay: 0.8 }), S.write(t0, { delay: 1.2 })]);
    S.step('Lực dây hướng từ $A$ tới $B$, viết được theo ba thành phần.', [S.create(lf), S.write(nf, { delay: 0.5 }), S.write(t1, { delay: 0.6 })]);
    S.step('Chọn $\\vec r$ từ $O$ tới $A$ là một điểm trên đường tác dụng.', [S.create(vr), S.write(nr, { delay: 0.6 })]);
    S.step('Tính $\\vec r\\times\\vec F$: vectơ mômen nằm ngang, vuông góc với mặt phẳng chứa cột và dây.', [S.create(vm), S.write(nm, { delay: 0.5 }), S.write(t2), S.write(t3, { delay: 0.8 })]);
    S.step('Trượt ngọn của $\\vec r$ dọc dây xuống $B$: hình đổi, mômen giữ nguyên.', [S.set(len, { v: 1 }, { dur: 3, ease: 'inOut' }), S.write(t4, { delay: 2.4 })]);
    S.step('Độ lớn của mômen cho ta độ mạnh của tác dụng làm đổ cột.', [S.write(t5)]);
    S.step('Cánh tay đòn $d = M_O/F$: khoảng cách từ $O$ đến dây, không cần dựng hình để đo.', [S.fadeOut([vm, nm, vr, nr]), S.create(arm, { delay: 0.6 }), S.write(nd, { delay: 1 }), S.write(t6, { delay: 1 })], { wait: 1 });
  }
});
