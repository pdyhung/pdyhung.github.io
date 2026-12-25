/* Hoạt hình ch03 bài 5: nắp hầm 0,9 × 1,2 m, xích 90 N từ A tới B(0,3; 0; 1,2). M_x = 72 N·m; trọng lượng -88,3 N·m. */
GeoAnim.register('ch03_nap_ham', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 3.4, O = [-3.4, -0.5], o = [0, 0, 0], A = [0.9, 1.2, 0], B = [0.3, 0, 1.2], F = CO.along(90, A, B), M = CO.cross(A, F), phi = S.value(0);
    var q = function (v) { return [O[0] + k * (0.94 * v[1] - 0.62 * v[0]), O[1] + k * (v[2] - 0.42 * v[0] - 0.12 * v[1])]; };
    var R = function (p) { var c = Math.cos(phi.s.v * Math.PI / 180), s = Math.sin(phi.s.v * Math.PI / 180); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
    var truc = [[1.6, 0, 0], [0, 1.8, 0], [0, 0, 1.8]].map(function (v) { return S.arrow(q(o), q(v), { color: K.muted, width: 1.6 }); }), tt = [[1.8, 0, 0], [0, 2, 0], [0, 0, 1.95]].map(function (v, i) { return S.tex(q(v), 'xyz'[i], { color: K.muted, size: 0.75 }); });
    var nap = S.polygon(function () { return [o, [0.9, 0, 0], A, [0, 1.2, 0]].map(function (p) { return q(R(p)); }); }, { color: K.white, fill: K.grey, fillOpacity: 0.35 });
    var ban = S.segment(q(o), q([0.9, 0, 0]), { color: K.orange, width: 8 });
    var xich = S.segment(function () { return q(R(A)); }, q(B), { color: K.white, width: 1.8 }), dA = S.point(function () { return q(R(A)); }, { color: K.yellow, r: 5, label: 'A', labelDir: [0.35, -0.35] }), dB = S.point(q(B), { color: K.yellow, r: 5, label: 'B', labelDir: [-0.45, 0.2] }), dO = S.point(q(o), { color: K.white, label: 'O', labelDir: [-0.4, 0.15] });
    var tip = function () { var a = R(A), e = CO.unit(CO.sub(B, a)); return CO.add(a, CO.mul(0.55, e)); };
    var lf = S.arrow(function () { return q(R(A)); }, function () { return q(tip()); }, { color: K.blue, width: 7 }), nf = S.tex(function () { var p = q(tip()); return [p[0] + 0.35, p[1] + 0.4]; }, '\\vec F', { color: K.blue });
    var G = [0.45, 0.6, 0], w = S.arrow(function () { return q(R(G)); }, function () { var g = R(G); return q([g[0], g[1], g[2] - 0.6]); }, { color: K.blue, width: 6 }), nw = S.tex(function () { var g = R(G), p = q([g[0], g[1], g[2] - 0.6]); return [p[0] + 0.4, p[1]]; }, '\\vec W', { color: K.blue });
    var vm = S.arrow(q(o), q(CO.mul(0.01, M)), { color: K.purple, width: 6 }), nm = S.tex(CO.add(q(CO.mul(0.01, M)), [0, -0.45]), '\\vec M_O', { color: K.purple, size: 0.85 });
    var vx = S.arrow(q(o), q([M[0] * 0.018, 0, 0]), { color: K.yellow, width: 8 }), nx = S.tex(CO.add(q([M[0] * 0.018, 0, 0]), [0.1, -0.55]), '\\vec M_x', { color: K.yellow });
    var X = 4.2, T = function (y, s, c, z) { return S.tex([X, y], s, { color: c, size: z || 0.85 }); };
    var t0 = T(4.3, '\\vec F = ' + CO.vec(F) + '\\;\\text{(N)}', K.blue), t1 = T(3.1, '\\vec M_O = ' + CO.vec(M), K.purple), t2 = T(1.7, 'M_x = \\vec i\\cdot\\vec M_O = 72\\ \\text{N}\\cdot\\text{m}', K.yellow);
    var t3 = T(0.3, 'M_{x,W} = -0{,}6\\cdot 147{,}2 = -88{,}3\\ \\text{N}\\cdot\\text{m}', K.blue, 0.8), t4 = T(-1, '72 < 88{,}3', K.red, 1), t5 = T(-2.3, 'T_{\\min} = 90\\cdot\\tfrac{88{,}3}{72} \\approx 110\\text{ N}', K.green);
    var fin = S.tex([1.6, -4.4], 'M_l = \\vec u\\cdot(\\vec r\\times\\vec F)', { color: K.yellow, size: 1.1 });
    S.step('Nắp hầm quay quanh bản lề màu cam (trục $x$). Xích căng $90$ N kéo góc $A$ về $B$.', [S.create(truc), S.fadeIn(tt), S.create(nap, { delay: 0.3 }), S.create(ban, { delay: 0.8 }), S.create(xich, { delay: 1 }), S.create([dA, dB, dO], { delay: 1 })]);
    S.step('Lực xích hướng dọc dây từ $A$ tới $B$.', [S.create(lf), S.write(nf, { delay: 0.6 }), S.write(t0, { delay: 0.8 })]);
    S.step('Mômen đối với $O$ là một vectơ xiên, không nằm dọc bản lề.', [S.create(vm), S.write(nm, { delay: 0.6 }), S.write(t1, { delay: 0.8 })]);
    S.step('Bản lề chỉ cho quay quanh $x$, nên chỉ hình chiếu $M_x$ làm nắp mở. Phần còn lại bị bản lề giữ.', [S.create(vx), S.write(nx, { delay: 0.6 }), S.write(t2, { delay: 0.8 })]);
    S.step('Trọng lượng nắp kéo quay ngược lại, lớn hơn mômen của xích.', [S.create(w), S.write(nw, { delay: 0.5 }), S.write(t3, { delay: 0.8 }), S.write(t4, { delay: 1.8 })]);
    S.step('Cần kéo mạnh hơn, khoảng $110$ N, thì hai mômen mới cân nhau.', [S.write(t5)]);
    S.step('Khi nắp mở ra, mép ngoài đi lên đúng theo bàn tay phải quanh $+x$.', [S.fadeOut([vm, nm, vx, nx]), S.set(phi, { v: 40 }, { dur: 3, ease: 'inOut', delay: 0.5 })]);
    S.step('Công thức chung cho một trục bất kì: nhân vô hướng với vectơ đơn vị $\\vec u$.', [S.set(phi, { v: 0 }, { dur: 1.6 }), S.write(fin, { delay: 0.6 }), S.indicate(fin, { delay: 2 })], { wait: 1 });
  }
});
