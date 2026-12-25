/* Hoạt hình ch03 bài 7: biến dạng góc, τ = Gγ, gối cao su. */
GeoAnim.register('ch03_goicaosu', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var g = S.value(0), h = S.value(3), x0 = -5.2, y0 = -2.2, W = 4.4;
    var top = function () { return g.s.v * h.s.v; };
    var Pt = function (x, y) { return [x0 + x + g.s.v * y, y0 + y]; };
    var goc = S.polygon(function () { return [[x0, y0], [x0 + W, y0], [x0 + W, y0 + h.s.v], [x0, y0 + h.s.v]]; }, { color: K.grey, width: 2, fillOpacity: 0 });
    var vat = S.polygon(function () { return [Pt(0, 0), Pt(W, 0), Pt(W, h.s.v), Pt(0, h.s.v)]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.22 });
    var de = S.segment([x0 - 0.6, y0 - 0.12], [x0 + W + 0.6, y0 - 0.12], { color: K.grey, width: 9 });
    var luc = S.arrow(function () { return Pt(W + 0.1, h.s.v); }, function () { var p = Pt(W + 0.1, h.s.v); return [p[0] + 1.5, p[1]]; }, { color: K.blue, width: 6 });
    var tV = S.tex(function () { var p = Pt(W + 0.9, h.s.v); return [p[0], p[1] + 0.5]; }, 'V', { color: K.blue });
    var cung = S.arc([x0, y0], 1.5, function () { return 90 - Math.atan(g.s.v) * 180 / Math.PI; }, 90, { color: K.green, width: 4 });
    var tg = S.tex(function () { return [x0 - 0.45, y0 + 1.3]; }, '\\gamma', { color: K.green });
    var dl = S.segment(function () { return [x0, y0 + h.s.v + 0.35]; }, function () { return [x0 + top(), y0 + h.s.v + 0.35]; }, { color: K.red, width: 6 });
    var td = S.tex(function () { return [x0 + top() / 2, y0 + h.s.v + 0.85]; }, '\\delta', { color: K.red });
    var th = S.tex([x0 + W / 2, y0 - 0.75], 'A = a \\times b', { color: K.grey });
    var f1 = S.tex([4.6, 3.6], '\\tau = V / A', { color: K.orange, size: 1.15 });
    var f2 = S.tex([4.6, 2.1], '\\gamma = \\tau / G', { color: K.green, size: 1.15 });
    var f3 = S.tex([4.6, 0.6], '\\delta \\approx \\gamma\\, h', { color: K.red, size: 1.15 });
    var f4 = S.tex([4.6, -1.3], '\\delta = \\dfrac{V h}{G A}', { color: K.yellow, size: 1.3 });
    var so = S.tex([-2.4, 4.3], function () { return '\\gamma = ' + S.fmt(g.s.v, 2) + ',\\quad h = ' + S.fmt(h.s.v, 1); }, { color: K.white });
    var note = S.text([3.6, -4.4], 'Biến dạng được phóng đại', { color: K.grey, size: 0.75 });
    S.step('Gối cầu là một khối cao su dày $h$, đáy gắn chặt vào trụ.', [S.create(de), S.create([goc, vat]), S.write(th, { delay: 0.8 }), S.write(note, { delay: 1 })]);
    S.step('Dầm đẩy mặt trên bằng lực ngang $V$. Trên mỗi mặt nằm ngang có $\\tau = V/A$.', [S.create(luc), S.write(tV, { delay: 0.5 }), S.write(f1, { delay: 1 })]);
    S.step('Khối bị xô thành hình bình hành. Góc vuông đổi đi một lượng $\\gamma$: <b>biến dạng góc</b>.', [S.set(g, { v: 0.45 }, { dur: 2.5 }), S.create(cung, { delay: 1.5 }), S.write(tg, { delay: 1.8 }), S.write(so, { delay: 1 })]);
    S.step('Trong miền đàn hồi, $\\gamma$ tỉ lệ với $\\tau$: $\\tau = G\\gamma$.', [S.write(f2)]);
    S.step('Mặt trên dời ngang một đoạn $\\delta \\approx \\gamma h$.', [S.create(dl), S.write([td, f3], { delay: 0.5 })]);
    S.step('Gộp lại: chuyển vị ngang của gối.', [S.write(f4)]);
    S.step('Cùng $\\tau$, cùng $G$: gối dày hơn thì dịch nhiều hơn, dù $\\gamma$ không đổi.', [S.set(h, { v: 4.4 }, { dur: 2 }), S.set(h, { v: 2 }, { dur: 2, delay: 2.2 }), S.set(h, { v: 3 }, { dur: 1.2, delay: 4.4 })]);
    S.step('Cao su cứng hơn ($G$ lớn) thì $\\gamma$ nhỏ lại và gối dịch ít đi.', [S.set(g, { v: 0.2 }, { dur: 2 }), S.indicate(f4, { delay: 1.8 })], { wait: 1.5 });
  }
});
