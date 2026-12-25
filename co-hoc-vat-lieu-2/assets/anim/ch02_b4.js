/* Hoạt hình ch02 bài 4: chiều dày đổi, phân bố σv và sai số. */
GeoAnim.register('ch02_b4', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var ri = 50, p = 10, t = S.value(2.5);
    var lm = function (r) { return XO.lame(p, ri, ri + t.s.v, r).st; };
    var thin = function () { return p * 2 * ri / (2 * t.s.v); };
    var x0 = -1.2, y0 = -2.6, W = 7.6, Hh = 5.4;
    var k = function () { return Hh / (lm(ri) * 1.15); };
    var c = [-4.9, 0.6];
    var ngoai = S.circle(c, function () { return 1.6 * (ri + t.s.v) / ri; }, { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 3 });
    var trong = S.circle(c, 1.6, { color: K.white, fill: '#111218', fillOpacity: 1, width: 3 });
    var tp = S.tex(c, 'p', { color: K.purple, size: 1.4 });
    var tr = S.tex([-4.9, -3.0], function () { return 'D_i/t = ' + S.fmt(2 * ri / t.s.v, 0); }, { color: K.white, size: 1.2 });
    var ox = S.arrow([x0, y0], [x0 + W + 0.3, y0], { color: K.grey, width: 2 }), oy = S.arrow([x0, y0], [x0, y0 + Hh + 0.4], { color: K.grey, width: 2 });
    var l1 = S.tex([x0 + 0.1, y0 - 0.45], '\\text{mặt trong}', { color: K.grey, size: 0.85, anchor: 'left' });
    var l2 = S.tex([x0 + W, y0 - 0.45], '\\text{mặt ngoài}', { color: K.grey, size: 0.85, anchor: 'right' });
    var cong = S.path(function () { var a = []; for (var i = 0; i <= 40; i++) a.push([x0 + W * i / 40, y0 + k() * lm(ri + t.s.v * i / 40)]); return a; }, { color: K.green, width: 5 });
    var ngang = S.segment(function () { return [x0, y0 + k() * thin()]; }, function () { return [x0 + W, y0 + k() * thin()]; }, { color: K.blue, width: 3, dash: 10 });
    var s1 = S.tex([2.6, 3.9], function () { return '\\sigma_{v,max} = ' + S.fmt(lm(ri), 1) + '\\ \\text{MPa}'; }, { color: K.green, size: 1.15 });
    var s2 = S.tex([2.6, -3.9], function () { return 'pD_i/2t = ' + S.fmt(thin(), 1) + '\\ \\text{MPa}'; }, { color: K.blue, size: 1.15 });
    var s3 = S.tex([-4.2, 3.9], function () { return '\\text{thiếu } ' + S.fmt((1 - thin() / lm(ri)) * 100, 1) + '\\%'; }, { color: K.yellow, size: 1.25 });
    S.step('Ống chịu áp suất trong $p = 10$ MPa, bán kính trong 50 mm, thành mỏng 2,5 mm: $D_i/t = 40$.', [S.create(ngoai), S.create(trong), S.write(tp), S.write(tr, { delay: 0.6 })]);
    S.step('Vẽ $\\sigma_v$ từ mặt trong tới mặt ngoài theo lời giải Lamé: gần như nằm ngang.', [S.create(ox), S.create(oy), S.write(l1), S.write(l2), S.create(cong, { delay: 0.6 }), S.write(s1, { delay: 1 })]);
    S.step('Công thức thành mỏng $pD_i/2t$ (nét đứt) gần sát đường cong.', [S.create(ngang), S.write(s2, { delay: 0.5 }), S.write(s3, { delay: 1 })]);
    S.step('Dày thêm: $D_i/t = 20$. Đường cong đã hơi dốc.', [S.set(t, { v: 5 }, { dur: 2.5 })], { wait: 1 });
    S.step('Dày nữa: $D_i/t = 4$. Mặt trong chịu nặng hơn hẳn mặt ngoài.', [S.set(t, { v: 25 }, { dur: 3.5 })], { wait: 1 });
    S.step('Công thức thành mỏng giờ thấp hơn đáng kể: tin vào nó sẽ thiết kế thiếu.', [S.indicate(ngang), S.indicate(s3, { delay: 0.8 })], { wait: 1 });
    S.step('Quy tắc: chỉ dùng $pD/2t$ khi $D/t \\ge 20$.', [S.set(t, { v: 5 }, { dur: 2.5 })], { wait: 1.5 });
  }
});
