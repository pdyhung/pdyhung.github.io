/* Hoạt hình ch07 bài 5: trượt thuần túy nhìn theo đường chéo → G = E / 2(1+ν). */
GeoAnim.register('ch07_b5', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = 1.9, O = [-4.3, 0], g = S.value(0);
    var q = function (x, y) { var h = g.s.v / 2; return [O[0] + x * A + h * y * A, O[1] + y * A + h * x * A]; };
    var goc = S.polygon([[O[0] - A, -A], [O[0] + A, -A], [O[0] + A, A], [O[0] - A, A]], { color: K.grey, width: 2, dash: 6, fillOpacity: 0 });
    var vuong = S.polygon(function () { return [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)]; }, { color: K.white, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var d = A + 0.55, mk = function (p, r) { return S.arrow([O[0] + p[0], p[1]], [O[0] + r[0], r[1]], { color: K.orange, width: 6 }); };
    var tau = [mk([-1.3, d], [1.3, d]), mk([1.3, -d], [-1.3, -d]), mk([d, -1.3], [d, 1.3]), mk([-d, 1.3], [-d, -1.3])];
    var tt = S.tex([O[0], d + 0.55], '\\tau', { color: K.orange, size: 1.3 });
    var c1 = S.segment(function () { return q(-1, -1); }, function () { return q(1, 1); }, { color: K.green, width: 4 });
    var c2 = S.segment(function () { return q(-1, 1); }, function () { return q(1, -1); }, { color: K.purple, width: 4 });
    var f = function (y, s, col, sz) { return S.tex([0.2, y], s, { color: col, size: sz || 1.15, anchor: 'left' }); };
    var a = f(3.9, '\\text{Hình học: } \\gamma = \\dfrac{\\tau}{G}', K.white);
    var b = f(2.4, '\\varepsilon_{45} = \\dfrac{\\gamma}{2} = \\dfrac{\\tau}{2G}', K.green);
    var c = f(0.8, '\\text{Hooke: }\\sigma_1 = \\tau,\\ \\sigma_2 = -\\tau', K.white);
    var e = f(-0.7, '\\varepsilon_{45} = \\dfrac{\\tau - \\nu(-\\tau)}{E} = \\dfrac{\\tau(1+\\nu)}{E}', K.green, 1.1);
    var h = f(-2.2, '\\dfrac{\\tau}{2G} = \\dfrac{\\tau(1+\\nu)}{E}', K.yellow, 1.2);
    var k = f(-4.15, 'G = \\dfrac{E}{2(1+\\nu)}', K.yellow, 1.2);
    S.step('Một phân tố vuông chỉ chịu ứng suất tiếp: <b>trượt thuần túy</b>.', [S.create(goc), S.create(vuong), S.create(tau), S.write(tt)]);
    S.step('Nó méo thành hình thoi với góc trượt $\\gamma = \\tau/G$.', [S.set(g, { v: 0.36 }, { dur: 2.5 }), S.write(a, { delay: 1 })]);
    S.step('Nhìn hai đường chéo: chéo xanh <b>dài ra</b>, chéo tím <b>ngắn lại</b>.', [S.create(c1), S.create(c2, { delay: 0.5 })]);
    S.step('Hình học cho biến dạng của đường chéo bằng một nửa góc trượt.', [S.write(b), S.indicate(c1)]);
    S.step('Cách nhìn thứ hai: trên mặt nghiêng $45^\\circ$ chỉ có ứng suất chính $\\pm\\tau$.', [S.write(c)]);
    S.step('Định luật Hooke hai phương cho biến dạng theo đường chéo.', [S.write(e)]);
    S.step('Cùng một đường chéo, hai cách tính phải <b>bằng nhau</b>.', [S.write(h), S.indicate([b, e])]);
    S.step('Rút ra: $E$, $G$, $\\nu$ không độc lập. Biết hai là có cái thứ ba.', [S.write(k)], { wait: 1.5 });
  }
});
