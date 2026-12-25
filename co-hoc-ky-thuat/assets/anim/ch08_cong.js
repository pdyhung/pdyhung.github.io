/* Hoạt hình ch08 bài 3: cổng một bản lề, cáp BC. Máy quay xoay từ góc nhìn trục đo sang nhìn thẳng từ trên xuống (dọc trục bản lề) rồi quay lại. T = 300 N. */
GeoAnim.register('ch08_cong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var t = S.value(0), B = [0, 2, 1.5], C = [-1, 0, 3.5], Dd = [0, 1, 0.5], G = [0, 1, 0.75], o = [0, 0, 0], P = [200, 0, 0], W = [0, 0, -400], T = CO.along(300, B, C), kF = 0.0045;
    var A = CO.mul(-1, CO.add(P, W, T)), MA = CO.mul(-1, CO.add(CO.cross(Dd, P), CO.cross(G, W), CO.cross(B, T)));
    var w = function (p) { var s = t.s.v, m = 1.72 + 0.9 * s, x = (1 - s) * (0.94 * p[1] - 0.62 * p[0]) + s * p[1], y = (1 - s) * (p[2] - 0.42 * p[0] - 0.12 * p[1]) - s * p[0]; return [-5.4 + m * x, -2.75 + 2.6 * s + m * y]; };
    var W2 = function (p) { return function () { return w(p); }; }, lech = function (p, dx, dy) { return function () { var q = w(p); return [q[0] + dx, q[1] + dy]; }; }, tren = function () { return t.s.v < 0.97; };
    var truc = S.segment(W2([0, 0, -0.45]), W2([0, 0, 2.4]), { color: K.yellow, width: 2, dash: 8 }), cot = S.segment(W2([0, 0, -0.1]), W2([0, 0, 1.75]), { color: K.grey, width: 9 });
    var cong = S.polygon(function () { return [o, [0, 2, 0], B, [0, 0, 1.5]].map(w); }, { color: K.white, fill: K.yellow, fillOpacity: 0.2, width: 3 });
    var tuong = S.segment(W2([-1, 0, 0]), W2(C), { color: K.muted, width: 2, dash: 6 }), cap = S.segment(W2(B), W2(C), { color: K.white, width: 2 });
    var dA = S.point(W2(o), { color: K.orange, r: 7, label: 'A', labelDir: [0.12, -0.52] }), dB = S.point(W2(B), { color: K.white, r: 5, label: 'B', labelDir: [0.42, 0.1] }), dC = S.point(W2(C), { color: K.white, r: 5, label: 'C', labelDir: [-0.42, 0.1] });
    var mui = function (p, F, c, k) { return S.arrow(W2(p), W2(CO.add(p, CO.mul(k || kF, F))), { color: c, width: 5 }); }, nhan = function (p, F, s, c, dx, dy, k) { return S.tex(lech(CO.add(p, CO.mul(k || kF, F)), dx, dy), s, { color: c }); };
    var mP = mui(Dd, P, K.blue), nP = nhan(Dd, P, '\\vec P', K.blue, 0.3, -0.5), mW = S.arrow(W2(G), W2(CO.add(G, CO.mul(0.0017, W))), { color: K.blue, width: 5, visible: tren }), nW = S.tex(lech(CO.add(G, CO.mul(0.0017, W)), 0.4, 0.1), '\\vec W', { color: K.blue, visible: tren });
    var mT = mui(B, T, K.orange, 0.004), nT = nhan(B, T, '\\vec T', K.orange, 0.15, 0.4, 0.004);
    var L = 0.8, an = [[[L, 0, 0], 'A_x', 0.35, -0.32], [[0, -L, 0], 'A_y', 0.15, 0.42], [[0, 0, L], 'A_z', -0.45, 0]], fa = [], fn = [];
    an.forEach(function (d, i) { fa.push(S.arrow(W2(i === 1 ? d[0] : o), W2(i === 1 ? o : d[0]), { color: K.orange, width: 4, visible: i === 2 ? tren : undefined })); fn.push(S.tex(lech(d[0], d[2], d[3]), d[1], { color: K.orange, size: 0.75, visible: i === 2 ? tren : undefined })); });
    var ma = [[[1.05, 0, 0], [1.6, 0, 0], 'M_x', 0.45, -0.25], [[0, -1.5, 0], [0, -1, 0], 'M_y', -0.45, 0.42]].map(function (d) { var c2 = CO.add(CO.mul(0.2, d[0]), CO.mul(0.8, d[1])); return [S.arrow(W2(d[0]), W2(d[1]), { color: K.purple, width: 4 }), S.arrow(W2(d[0]), W2(c2), { color: K.purple, width: 4 }), S.tex(lech(d[1], d[3], d[4]), d[2], { color: K.purple, size: 0.75 })]; });
    var mo = ma[0].concat(ma[1]), an6 = fa.concat(fn, mo);
    var X = 4.2, Tt = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.88 }); };
    var a0 = Tt(4.1, '\\text{Ẩn: }A_x,\\,A_y,\\,A_z,\\,M_x,\\,M_y,\\,T', K.orange, 0.85), a1 = Tt(2.9, '\\sum M_z = 0', K.yellow, 1), a2 = Tt(1.9, '-1\\cdot 200 + 2\\cdot\\frac{T}{3} = 0', K.white), a3 = Tt(0.8, 'T = 300\\text{ N}', K.yellow, 1.05);
    var a4 = Tt(-0.4, '\\sum\\vec F = \\vec 0', K.white), a5 = Tt(-1.3, '\\vec A = ' + CO.vec(A) + '\\;(\\text{N})', K.orange, 0.85), a6 = Tt(-2.5, '\\sum\\vec M_A = \\vec 0', K.white), a7 = Tt(-3.4, '\\vec M_A = ' + CO.vec(MA) + '\\;(\\text{N}\\cdot\\text{m})', K.purple, 0.85);
    var t1 = S.segment(W2(B), W2([-0.62, 2, 1.5]), { color: K.orange, width: 4, dash: 7 }), n1 = S.tex(lech([-0.62, 2, 1.5], 0.45, 0.15), 'T/3', { color: K.orange, size: 0.8 });
    S.step('Cánh cổng rộng $2$ m chỉ còn một bản lề $A$, được giữ bằng cáp $BC$.', [S.create(tuong), S.create(cot), S.create(cong, { delay: 0.5 }), S.create(cap, { delay: 1.2 }), S.create([dA, dB, dC], { delay: 1.6 }), S.create(truc, { delay: 2 })]);
    S.step('Có người tì tay đẩy $200$ N ra phía ta. Cổng nặng $400$ N.', [S.create([mP, mW]), S.fadeIn([nP, nW], { delay: 0.5 })]);
    S.step('Vẽ FBD: bản lề cho ba lực, hai mômen. Thêm lực căng cáp, tất cả <b>sáu ẩn</b>.', [S.create(fa), S.fadeIn(fn, { delay: 0.4 }), S.create(mo, { delay: 0.8 }), S.create(mT, { delay: 1.4 }), S.fadeIn(nT, { delay: 1.8 }), S.write(a0, { delay: 1.6 })], { wait: 0.8 });
    S.step('Đừng vội giải cả hệ. Hãy bay lên và nhìn thẳng xuống <b>dọc trục bản lề</b>.', [S.set(an6, { opacity: 0.25 }), S.set(t, { v: 1 }, { dur: 3, delay: 0.5, ease: 'inOut' })], { wait: 1 });
    S.step('Trục thành một chấm. Phản lực bản lề đi qua chấm ấy hoặc không quay cổng: cả năm ẩn biến mất.', [S.fadeOut(an6), S.indicate(dA, { delay: 0.8 }), S.write(a1, { delay: 1 })], { wait: 0.8 });
    S.step('Chỉ còn đòn bẩy: $200$ N cách trục $1$ m, và phần $T/3$ của cáp cách trục $2$ m.', [S.create(t1), S.fadeIn(n1, { delay: 0.5 }), S.write(a2, { delay: 0.8 })], { wait: 0.8 });
    S.step('Một phương trình, một ẩn: $T = 300$ N. Trọng lượng cổng không hề có mặt.', [S.write(a3), S.indicate(a3, { delay: 1.2 })]);
    S.step('Quay về góc nhìn cũ. Biết $T$ rồi, tổng lực cho $\\vec A$, tổng mômen cho $\\vec M_A$.', [S.fadeOut([t1, n1]), S.set(t, { v: 0 }, { dur: 2.5, ease: 'inOut' }), S.set(an6, { opacity: 1 }, { delay: 2.5 }), S.write([a4, a5], { delay: 1.5 }), S.write([a6, a7], { delay: 3 })], { wait: 1.5 });
  }
});
