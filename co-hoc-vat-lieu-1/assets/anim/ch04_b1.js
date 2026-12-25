/* Hoạt hình ch04 bài 1: xoay mặt cắt qua phân tố, đọc θ, chiều dương n, t. */
GeoAnim.register('ch04_b1', {
  bbox: [-7.5, 4.8, 7.5, -4.8],
  build: function (S, K) {
    var D = Math.PI / 180, th = S.value(30), O = [-2.6, 0], a = 2.3, s = { x: 80, y: 20, xy: 30 };
    var P = function (u, v) { var t = th.s.v * D; return [O[0] + u * Math.cos(t) - v * Math.sin(t), O[1] + u * Math.sin(t) + v * Math.cos(t)]; };
    var f = function (u, v) { return function () { return P(u, v); }; };
    var box = S.polygon([[O[0] - a, -a], [O[0] + a, -a], [O[0] + a, a], [O[0] - a, a]], { color: K.white, fill: K.grey, fillOpacity: 0.16 });
    var cat = S.segment(f(0, -3.1), f(0, 3.1), { color: K.red, width: 5 });
    var truc = S.segment(O, [O[0] + 4.3, 0], { color: K.grey, dash: 8, width: 2 });
    var tx = S.tex([O[0] + 4.6, 0], 'x', { color: K.grey });
    var mn = S.arrow(f(0, 0), f(3.6, 0), { color: K.green, width: 5 });
    var tn = S.tex(f(4, 0), 'n', { color: K.green, size: 1.2 });
    var mt = S.arrow(f(0, 0), f(0, 2), { color: K.white, width: 5 });
    var tt = S.tex(f(-0.4, 2.1), 't', { color: K.white, size: 1.2 });
    var arc = S.arc(O, 1, 0, function () { return th.s.v; }, { color: K.yellow, width: 4 });
    var tth = S.tex([3.9, 3.3], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.3 });
    var tbe = S.tex([3.9, 2.3], function () { var b = th.s.v > 90 ? th.s.v - 90 : th.s.v + 90; return '\\beta_{\\text{mặt}} = ' + S.fmt(b, 0) + '^\\circ'; }, { color: K.red, size: 1.1 });
    var r = function () { return VL.rot(s, th.s.v); };
    var dai = function (x) { return Math.abs(x) < 0.5 ? 0 : (x > 0 ? 1 : -1) * Math.max(0.6, Math.abs(x) * 2 / 110); };
    var msn = S.arrow(f(0.08, -0.7), function () { return P(0.08 + dai(r().x), -0.7); }, { color: K.blue, width: 7 });
    var mtn = S.arrow(f(0.22, 0.4), function () { return P(0.22, 0.4 + dai(r().xy)); }, { color: K.orange, width: 7 });
    var tsn = S.tex([3.9, 0.6], function () { return '\\sigma_n = ' + S.fmt(r().x, 1) + '\\ \\text{MPa}'; }, { color: K.blue, size: 1.1 });
    var ttn = S.tex([3.9, -0.5], function () { return '\\tau_{nt} = ' + S.fmt(r().xy, 1) + '\\ \\text{MPa}'; }, { color: K.orange, size: 1.1 });
    var ket = S.tex([3.9, -2.4], '\\theta \\text{ và } \\theta+180^\\circ:\\ \\text{cùng } \\sigma_n,\\ \\tau_{nt}', { color: K.yellow, size: 0.95 });
    S.step('Đây là một phân tố nhỏ quanh một điểm của vật.', [S.create(box), S.create(truc, { delay: 0.5 }), S.write(tx, { delay: 0.8 })]);
    S.step('Cắt phân tố bằng một <b>mặt nghiêng</b> (nét đỏ).', [S.create(cat)]);
    S.step('Hướng của mặt được cho bằng <b>pháp tuyến</b> $n$: đường vuông góc với mặt.', [S.create(mn), S.write(tn, { delay: 0.6 })]);
    S.step('Góc $\\theta$ đo từ trục $x$ tới $n$, ngược chiều kim đồng hồ là dương.', [S.create(arc), S.write(tth, { delay: 0.6 })]);
    S.step('Phương tiếp tuyến $t$ là $n$ quay thêm $90^\\circ$ ngược chiều kim đồng hồ.', [S.create(mt), S.write(tt, { delay: 0.6 }), S.write(tbe, { delay: 1 })]);
    S.step('Xoay mặt cắt: $\\theta$ đi theo <b>pháp tuyến</b>. Góc của mặt luôn lệch $90^\\circ$.', [S.set(th, { v: 70 }, { dur: 2.2 }), S.set(th, { v: 20 }, { dur: 2.2, delay: 2.6 })]);
    S.step('Trên mặt này có ứng suất pháp $\\sigma_n$ (theo $n$) và ứng suất tiếp $\\tau_{nt}$ (theo $t$).', [S.create([msn, mtn]), S.write([tsn, ttn], { delay: 0.5 })]);
    S.step('Đổi hướng mặt cắt thì hai giá trị đổi theo, dù trạng thái tại điểm không đổi.', [S.set(th, { v: 80 }, { dur: 2.5 }), S.set(th, { v: 30 }, { dur: 2.5, delay: 2.8 })]);
    S.step('Quay thêm $180^\\circ$ là sang mặt đối diện: $\\sigma_n$, $\\tau_{nt}$ giữ nguyên.', [S.set(th, { v: 210 }, { dur: 3 }), S.write(ket, { delay: 2 })], { wait: 1.5 });
  }
});
