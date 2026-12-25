/* Hoạt hình ch02 bài 1: thanh hai lực, kéo/nén, tam giác cứng so với tứ giác. */
GeoAnim.register('ch02_gia_thiet', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var bar = S.segment([-3, 3], [3, 3], { color: K.white, width: 10 }), d1 = S.point([-3, 3], { color: K.yellow, r: 8 }), d2 = S.point([3, 3], { color: K.yellow, r: 8 });
    var k1 = S.arrow([-3, 3], [-5, 3], { color: K.green, width: 6 }), k2 = S.arrow([3, 3], [5, 3], { color: K.green, width: 6 }), tk = S.tex([0, 3.8], '\\text{Kéo: } N>0', { color: K.green });
    var n1 = S.arrow([-5, 3], [-3, 3], { color: K.red, width: 6 }), n2 = S.arrow([5, 3], [3, 3], { color: K.red, width: 6 }), tn = S.tex([0, 3.8], '\\text{Nén: } N<0', { color: K.red });
    /* tứ giác xô lệch */
    var s = S.value(0), q = function (x, y) { return function () { return y > 0 ? [-6 + x + s.s.v, -3.5 + Math.sqrt(y * y - s.s.v * s.s.v)] : [-6 + x, -3.5]; }; };
    var tg = S.polyline([q(0, 0), q(0, 3), q(3.5, 3), q(3.5, 0), q(0, 0)].map(function (f) { return f; }), { color: K.white, width: 7 });
    tg = S.polyline(function () { return [q(0, 0)(), q(0, 3)(), q(3.5, 3)(), q(3.5, 0)(), q(0, 0)()]; }, { color: K.white, width: 7 });
    var pts = [q(0, 0), q(0, 3), q(3.5, 3), q(3.5, 0)].map(function (f) { return S.point(f, { color: K.yellow, r: 7 }); });
    var cheo = S.segment(q(0, 0), q(3.5, 3), { color: K.blue, width: 7 });
    var tri = S.polygon([[2, -3.5], [6.5, -3.5], [4.25, -0.5]], { color: K.white, width: 7 }), tp = [[2, -3.5], [6.5, -3.5], [4.25, -0.5]].map(function (p) { return S.point(p, { color: K.yellow, r: 7 }); });
    var push = S.arrow([-7.6, -0.5], [-6.2, -0.5], { color: K.blue, width: 6 }), push2 = S.arrow([4.25, 1], [4.25, -0.35], { color: K.blue, width: 6 });
    var t4 = S.tex([-4.2, -4.3], '\\text{4 thanh: xô lệch}', { color: K.red }), t3 = S.tex([4.25, -4.3], '\\text{3 thanh: cứng}', { color: K.green }), tc = S.tex([-4.2, -4.3], '\\text{thêm thanh chéo: cứng}', { color: K.green });
    S.step('Một thanh giàn chỉ nhận lực ở hai đầu khớp.', [S.create(bar), S.show([d1, d2], { delay: 0.8 })]);
    S.step('Hai lực kéo hai đầu ra xa nhau: thanh bị <b>kéo</b>.', [S.create([k1, k2]), S.write(tk, { delay: 0.6 })]);
    S.step('Hai lực ép hai đầu lại: thanh bị <b>nén</b>. Cả hai trường hợp lực đều nằm dọc thanh.', [S.fadeOut([k1, k2, tk]), S.create([n1, n2], { delay: 0.6 }), S.write(tn, { delay: 1.1 })]);
    S.step('Bốn thanh nối khớp thành một tứ giác.', [S.fadeOut([n1, n2, tn, bar, d1, d2]), S.create(tg, { delay: 0.6 }), S.show(pts, { delay: 1.2 })]);
    S.step('Đẩy nhẹ: tứ giác xô thành hình bình hành dù không thanh nào dài ra.', [S.create(push), S.set(s, { v: 1.6 }, { dur: 2, delay: 0.6 }), S.write(t4, { delay: 2 })]);
    S.step('Tam giác thì khác: ba cạnh cố định chỉ tạo được <b>một</b> hình.', [S.create(tri), S.show(tp, { delay: 0.8 }), S.create(push2, { delay: 1 }), S.write(t3, { delay: 1.4 })]);
    S.step('Muốn tứ giác cứng, thêm một thanh chéo: nó thành hai tam giác.', [S.fadeOut([push, t4]), S.set(s, { v: 0 }, { dur: 1.2 }), S.create(cheo, { delay: 1.2 }), S.write(tc, { delay: 1.8 })], { wait: 1.5 });
  }
});
