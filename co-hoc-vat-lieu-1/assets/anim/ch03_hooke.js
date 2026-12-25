/* Hoạt hình ch03 bài 2: E là độ dốc; cứng khác bền; diện tích dưới đường cong là năng lượng. */
GeoAnim.register('ch03_hooke', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var O = [-6, -3.6];
    var P = function (e, s) { return [O[0] + e, O[1] + s]; };
    var k = S.value(1.4), top = S.value(5.6);
    var ax = S.arrow(O, [3, O[1]], { color: K.grey, width: 3 }), ay = S.arrow(O, [O[0], 4.3], { color: K.grey, width: 3 });
    var te = S.tex([3.3, O[1]], '\\varepsilon', { color: K.white }), ts = S.tex([O[0] + 0.4, 4.3], '\\sigma', { color: K.blue });
    var end = function () { return P(top.s.v / k.s.v, top.s.v); };
    var line = S.segment(O, end, { color: K.blue, width: 5 });
    var A = function () { return P(1.2, 1.2 * k.s.v); }, Bp = function () { return P(3, 3 * k.s.v); }, Cn = function () { return P(3, 1.2 * k.s.v); };
    var pa = S.point(A, { color: K.yellow, r: 6 }), pb = S.point(Bp, { color: K.yellow, r: 6 });
    var ta = S.tex(function () { return [A()[0] - 0.4, A()[1] + 0.25]; }, 'A', { color: K.yellow }), tb = S.tex(function () { return [Bp()[0] - 0.4, Bp()[1] + 0.25]; }, 'B', { color: K.yellow });
    var d1 = S.segment(A, Cn, { color: K.orange, width: 3, dash: 8 }), d2 = S.segment(Cn, Bp, { color: K.orange, width: 3, dash: 8 });
    var tde = S.tex(function () { return [O[0] + 2.1, Cn()[1] - 0.45]; }, '\\Delta\\varepsilon', { color: K.orange }), tds = S.tex(function () { return [Cn()[0] + 0.55, (Cn()[1] + Bp()[1]) / 2]; }, '\\Delta\\sigma', { color: K.orange });
    var fE = S.tex([5.1, 3.6], 'E = \\dfrac{\\Delta\\sigma}{\\Delta\\varepsilon}', { color: K.yellow, size: 1.2 });
    var t1 = S.tex([5.1, 1.8], 'E\\ \\text{lớn: đường dốc, vật liệu cứng}', { color: K.blue, size: 0.85 });
    var t2 = S.tex([5.1, 0.6], '\\sigma_{tl}\\ \\text{cao: đường dài, vật liệu bền}', { color: K.green, size: 0.85 });
    var dot = S.point(end, { color: K.green, r: 7 });
    var tri = S.polygon(function () { return [O, P(top.s.v / k.s.v, 0), end()]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 1 });
    var fu = S.tex([5.1, -0.9], 'u_r = \\tfrac12\\,\\sigma_{tl}\\,\\varepsilon_{tl} = \\dfrac{\\sigma_{tl}^2}{2E}', { color: K.purple });
    var C = [O, P(0.5, 2.8), P(1.3, 2.8), P(2.6, 3.7), P(4.6, 4.3), P(6.4, 4.5), P(7.6, 4.2), P(8.4, 3.5)];
    var curve = S.polyline(C, { color: K.blue, width: 4 });
    var area = S.polygon(C.concat([P(8.4, 0)]), { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 1 });
    var fd = S.tex([5.1, -2.3], '\\text{độ dai}=\\int_0^{\\varepsilon_f}\\sigma\\,d\\varepsilon', { color: K.teal });
    S.step('Đoạn đầu của đường cong là một đường thẳng: $\\sigma$ tỉ lệ thuận với $\\varepsilon$.', [S.create([ax, ay]), S.write([te, ts], { delay: 0.5 }), S.create(line, { delay: 0.8 })]);
    S.step('Lấy hai điểm A, B trên đoạn thẳng. Đo $\\Delta\\sigma$ và $\\Delta\\varepsilon$.', [S.create([pa, pb]), S.write([ta, tb]), S.create([d1, d2], { delay: 0.6 }), S.write([tde, tds], { delay: 1.1 })]);
    S.step('Độ dốc chính là <b>môđun đàn hồi</b> $E$. Đây là định luật Hooke: $\\sigma = E\\varepsilon$.', [S.write(fE)]);
    S.step('Đổi độ dốc: đường càng dốc, vật liệu càng <b>cứng</b>, cùng ứng suất thì biến dạng ít.', [S.write(t1), S.set(k, { v: 2.4 }, { dur: 1.8 }), S.set(k, { v: 0.9 }, { dur: 1.8, delay: 2 }), S.set(k, { v: 1.4 }, { dur: 1.2, delay: 4 })]);
    S.step('Còn <b>bền</b> là chịu được ứng suất cao đến đâu. Đường dài hơn, độ dốc không đổi.', [S.show(dot), S.write(t2), S.set(top, { v: 7 }, { dur: 1.5 }), S.set(top, { v: 5.6 }, { dur: 1.2, delay: 1.8 })]);
    S.step('Diện tích tam giác dưới đoạn đàn hồi là năng lượng mỗi đơn vị thể tích mà vật liệu tích được rồi trả lại: $u_r$.', [S.fadeOut([pa, pb, ta, tb, d1, d2, tde, tds, fE]), S.create(tri), S.write(fu, { delay: 0.8 })]);
    S.step('Kéo tiếp đến đứt: toàn bộ diện tích dưới đường cong là <b>độ dai</b>.', [S.fadeOut([line, dot, tri, t1, t2]), S.create(curve), S.create(area, { delay: 1.2 }), S.write(fd, { delay: 1.8 })]);
    S.step('Nhớ ba thứ: độ dốc là <b>cứng</b>, độ cao là <b>bền</b>, diện tích là <b>năng lượng</b>.', [S.indicate(area), S.indicate(fd, { delay: 0.8 })], { wait: 1.5 });
  }
});
