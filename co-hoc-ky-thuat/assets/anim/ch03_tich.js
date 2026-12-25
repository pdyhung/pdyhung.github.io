/* Hoạt hình ch03 bài 2: tích có hướng trong không gian (phép chiếu trục đo giống hinh.js). */
GeoAnim.register('ch03_tich', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, k = 0.9, O = [-3.6, -0.9], a = 3, b = 3.2, th = S.value(40), sgn = S.value(1);
    var q = function (v) { return [O[0] + k * (0.94 * v[1] - 0.62 * v[0]), O[1] + k * (v[2] - 0.42 * v[0] - 0.12 * v[1])]; }, o = [0, 0, 0];
    var B = function () { return [b * Math.cos(th.s.v * D), b * Math.sin(th.s.v * D), 0]; }, A = [a, 0, 0], c = function () { return sgn.s.v * a * b * Math.sin(th.s.v * D); };
    var truc = [[4.6, 0, 0], [0, 4.6, 0], [0, 0, 4.4]].map(function (v) { return S.arrow(q(o), q(v), { color: K.muted, width: 1.6 }); }), tt = [[5.2, 0, 0], [0, 5.1, 0], [0, 0, 4.9]].map(function (v, i) { return S.tex(q(v), 'xyz'[i], { color: K.muted, size: 0.75 }); });
    var hbh = S.polygon(function () { var v = B(); return [q(o), q(A), q(CO.add(A, v)), q(v)]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.22, width: 1.5 });
    var va = S.arrow(q(o), q(A), { color: K.blue, width: 6 }), vb = S.arrow(q(o), function () { return q(B()); }, { color: K.green, width: 6 });
    var na = S.tex(q([a + 0.55, -0.3, 0]), '\\vec A', { color: K.blue }), nb = S.tex(function () { return q(CO.mul(1.18, B())); }, '\\vec B', { color: K.green });
    var vc = S.arrow(q(o), function () { return q([0, 0, 0.32 * c()]); }, { color: K.purple, width: 7, visible: function () { return Math.abs(c()) > 0.4; } });
    var nc = S.tex(function () { var p = q([0, 0, 0.32 * c()]); return [p[0] - 0.95, p[1]]; }, function () { return sgn.s.v > 0 ? '\\vec A\\times\\vec B' : '\\vec B\\times\\vec A'; }, { color: K.purple, size: 0.85, visible: function () { return Math.abs(c()) > 0.4; } });
    var X = 4.2, T = function (y, s, col, z) { return S.tex([X, y], s, { color: col, size: z || 0.9 }); };
    var t0 = T(3.8, function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, K.white), t1 = T(2.6, function () { return '|\\vec A\\times\\vec B| = AB\\sin\\theta = ' + S.fmt(Math.abs(c()), 2); }, K.purple);
    var t2 = T(0.9, '\\vec i\\times\\vec j = \\vec k, \\;\\; \\vec j\\times\\vec k = \\vec i, \\;\\; \\vec k\\times\\vec i = \\vec j', K.yellow, 0.75), t3 = T(-0.4, '\\vec B\\times\\vec A = -\\,\\vec A\\times\\vec B', K.white);
    var fin = T(-3.8, '\\vec M_O = \\vec r\\times\\vec F, \\qquad M_O = F\\,d', K.yellow, 1);
    S.step('Hai vectơ $\\vec A$ và $\\vec B$ cùng nằm trên mặt sàn $xy$, hợp nhau góc $\\theta$.', [S.create(truc), S.fadeIn(tt), S.create(va, { delay: 0.6 }), S.create(vb, { delay: 1 }), S.write(na, { delay: 1 }), S.write(nb, { delay: 1.3 }), S.write(t0, { delay: 1.5 })]);
    S.step('Hai vectơ dựng nên một hình bình hành. Diện tích của nó là $AB\\sin\\theta$.', [S.create(hbh), S.write(t1, { delay: 0.8 })]);
    S.step('Tích có hướng là vectơ <b>vuông góc</b> với mặt sàn, dài bằng diện tích ấy (vẽ thu nhỏ).', [S.create(vc), S.write(nc, { delay: 0.6 })]);
    S.step('Khum bàn tay phải từ $\\vec A$ sang $\\vec B$: ngón cái chỉ lên. Mở góc tới $90^\\circ$ thì tích lớn nhất.', [S.set(th, { v: 90 }, { dur: 2, ease: 'inOut' })]);
    S.step('Khép góc về $180^\\circ$: hai vectơ cùng nằm trên một đường, tích bằng $\\vec 0$.', [S.set(th, { v: 180 }, { dur: 2.2, ease: 'inOut' })]);
    S.step('Qua bên kia, khum tay phải quay ngược lại nên ngón cái chỉ <b>xuống</b>.', [S.set(th, { v: 270 }, { dur: 2.2, ease: 'inOut' })]);
    S.step('Đổi thứ tự thành $\\vec B\\times\\vec A$ cũng làm vectơ kết quả đảo chiều.', [S.set(th, { v: 60 }, { dur: 1.5 }), S.set(sgn, { v: -1 }, { dur: 1.5, delay: 1.7 }), S.write(t3, { delay: 1.8 })]);
    S.step('Lấy $\\vec A = \\vec r$ và $\\vec B = \\vec F$, ta được mômen: phương là trục quay, độ lớn là $F\\,d$.', [S.set(sgn, { v: 1 }, { dur: 1 }), S.write(t2, { delay: 0.5 }), S.write(fin, { delay: 1.2 }), S.indicate(fin, { delay: 2.8 })], { wait: 1 });
  }
});
