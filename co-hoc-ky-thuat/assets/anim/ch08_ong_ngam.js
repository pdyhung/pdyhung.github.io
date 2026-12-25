/* Hoạt hình ch08 bài 2: ống 0,8 (z) – 0,6 (y) – 0,5 (x) m, F = 60j − 120k (N) tại D. Phản lực ngàm; rồi kéo dài đoạn c. */
GeoAnim.register('ch08_ong_ngam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var U = [-4.3, -1.9], m = 4.6, w = function (p) { return [U[0] + m * (0.94 * p[1] - 0.62 * p[0]), U[1] + m * (p[2] - 0.42 * p[0] - 0.12 * p[1])]; }, a = 0.8, b = 0.6, c = S.value(0.5), F = [0, 60, -120], o = [0, 0, 0], kF = 0.0032, kM = 0.0042;
    var D = function () { return [c.s.v, b, a]; }, X = function () { return CO.cross(D(), F); }, bd = function (p, dx, dy) { return [p[0] + dx, p[1] + dy]; };
    var dv = [[0.75, 0, 0], [0, 0.95, 0], [0, 0, 1.25]], truc = dv.map(function (v) { return S.arrow(w(o), w(v), { color: K.muted, width: 1.6 }); }), tt = dv.map(function (v, i) { return S.tex(w(CO.mul(1.09, v)), 'xyz'[i], { color: K.muted, size: 0.75 }); });
    var s = 0.11, san = S.polygon([[-s, -s, 0], [s, -s, 0], [s, s, 0], [-s, s, 0]].map(w), { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2 });
    var ong = S.path(function () { return [w(o), w([0, 0, a]), w([0, b, a]), w(D())]; }, { color: K.grey, width: 13 });
    var dA = S.point(w(o), { color: K.orange, r: 6, label: 'A', labelDir: [-0.45, 0.25] }), dD = S.point(function () { return w(D()); }, { color: K.white, r: 6, label: 'D', labelDir: [-0.45, 0.2] });
    var mF = S.arrow(function () { return w(D()); }, function () { return w(CO.add(D(), CO.mul(kF, F))); }, { color: K.blue, width: 7 }), tF = S.tex(function () { return bd(w(CO.add(D(), CO.mul(kF, F))), 0.05, -0.4); }, '\\vec F', { color: K.blue });
    var vr = S.arrow(w(o), function () { return w(D()); }, { color: K.green, width: 4 }), tr = S.tex(function () { return bd(w(CO.mul(0.5, D())), 0.35, -0.15); }, '\\vec r', { color: K.green });
    var mA = S.arrow(w(o), w(CO.mul(-kF, F)), { color: K.orange, width: 7 }), tA = S.tex(bd(w(CO.mul(-kF, F)), -0.4, 0.15), '\\vec A', { color: K.orange });
    var MA = function (t) { return w(CO.mul(-kM * (t || 1), X())); }, mM = S.arrow(w(o), function () { return MA(1); }, { color: K.purple, width: 7 }), mM2 = S.arrow(w(o), function () { return MA(0.86); }, { color: K.purple, width: 7 }), tM = S.tex(function () { return bd(MA(1), -0.25, -0.4); }, '\\vec M_A', { color: K.purple });
    var TX = 3.7, T = function (y, t, cl, z) { return S.tex([TX, y], t, { color: cl, size: z || 0.85 }); };
    var t0 = T(4.2, '\\vec F = 60\\,\\vec j - 120\\,\\vec k\\;(\\text{N})', K.blue), t1 = T(3.1, '\\vec A = -\\vec F = -60\\,\\vec j + 120\\,\\vec k', K.orange);
    var t2 = T(1.95, function () { return '\\vec r = ' + S.fmt(c.s.v, 2) + '\\,\\vec i + 0{,}6\\,\\vec j + 0{,}8\\,\\vec k'; }, K.green), t3 = T(0.85, function () { return '\\vec r\\times\\vec F = ' + CO.vec(X(), 0); }, K.white);
    var t4 = T(-0.35, function () { return '\\vec M_A = ' + CO.vec(CO.mul(-1, X()), 0) + '\\;(\\text{N}\\cdot\\text{m})'; }, K.purple, 0.9);
    var t5 = T(-1.6, function () { var x = X(); return '\\text{uốn: }' + S.fmt(Math.hypot(x[0], x[1]), 1) + '\\text{ N}\\cdot\\text{m}'; }, K.white), t6 = T(-2.5, function () { return '\\text{xoắn: }' + S.fmt(Math.abs(X()[2]), 1) + '\\text{ N}\\cdot\\text{m}'; }, K.yellow), t7 = T(-3.6, function () { return 'c = ' + S.fmt(c.s.v, 2) + '\\text{ m}'; }, K.white);
    S.step('Một ống nước ngàm ở sàn: đi lên, rẽ ngang, rồi đâm ra phía ta.', [S.create(truc), S.fadeIn(tt), S.create(san, { delay: 0.3 }), S.create(ong, { delay: 0.7, dur: 2 }), S.create([dA, dD], { delay: 2.4 })]);
    S.step('Đầu ống $D$ bị kéo bởi lực $\\vec F$. Mối nối $A$ sát sàn phải chịu những gì?', [S.create(mF), S.fadeIn(tF, { delay: 0.5 }), S.write(t0, { delay: 0.6 })]);
    S.step('Không cho $A$ trượt: ngàm sinh ra lực $\\vec A$ bằng và ngược chiều với $\\vec F$.', [S.create(mA), S.fadeIn(tA, { delay: 0.5 }), S.write(t1, { delay: 0.6 })]);
    S.step('Nhưng hai lực này lệch nhau, ống còn muốn quay. Kẻ $\\vec r$ thẳng từ $A$ tới $D$, không cần đi dọc ống.', [S.create(vr), S.fadeIn(tr, { delay: 0.5 }), S.write(t2, { delay: 0.6 })]);
    S.step('Lực $\\vec F$ gây mômen $\\vec r\\times\\vec F$ tại $A$.', [S.write(t3)]);
    S.step('Ngàm chống lại bằng mômen phản lực $\\vec M_A$, đúng bằng vectơ ấy đổi dấu.', [S.create([mM, mM2]), S.fadeIn(tM, { delay: 0.6 }), S.write(t4, { delay: 0.4 })], { wait: 0.8 });
    S.step('Phần nằm ngang của $\\vec M_A$ <b>uốn</b> đoạn ống đứng. Phần dọc theo $z$ <b>vặn</b> nó.', [S.write(t5), S.write(t6, { delay: 0.8 })], { wait: 0.8 });
    S.step('Kéo dài đoạn cuối $c$: lực không đổi, nhưng mômen uốn và xoắn đều tăng.', [S.fadeIn(t7), S.set(c, { v: 0.8 }, { dur: 2.5, delay: 0.5, ease: 'inOut' })], { wait: 0.6 });
    S.step('Rút $c$ về $0$: vectơ $\\vec r$ và lực cùng nằm trong mặt phẳng $yz$, ống thôi bị vặn.', [S.set(c, { v: 0 }, { dur: 3, ease: 'inOut' }), S.indicate(t6, { delay: 3.1 })], { wait: 1.5 });
  }
});
