/* ch06_va_ho.js — Đầu hở, chọn ngưỡng, vá góc rồi phủ mặt. */
GeoAnim.register('ch06_va_ho', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var face = S.polygon([[-6, -3], [2, -3], [2, 3], [-6, 3]], { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 0 });
    var L = [[[-6, 3], [2, 3]], [[-6, -3], [-6, 3]], [[2, 3], [2, -1.6]], [[0.6, -3], [-6, -3]]].map(function (p) { return S.segment(p[0], p[1], { color: K.white, width: 3 }); });
    var cA = S.circle([0.6, -3], 0.28, { color: K.blue, width: 3 }), cB = S.circle([2, -1.6], 0.28, { color: K.red, width: 3 });
    var close = S.segment([0.6, -3], [2, -1.6], { color: K.blue, width: 2, dash: 8 });
    var c1 = S.segment([0.6, -3], [2, -3], { color: K.red, width: 2, dash: 8 }), c2 = S.segment([2, -3], [2, -1.6], { color: K.red, width: 2, dash: 8 });
    var t1 = S.text([5, 2.6], 'Góc: ≈ 49 mm', { color: K.red, size: 0.95 });
    var t2 = S.text([5, 1.4], 'Đầu gần nhất: ≈ 34 mm', { color: K.blue, size: 0.85 });
    var thr = S.value(10);
    var t3 = S.tex([5, -0.4], function () { return '\\text{ngưỡng} = ' + Math.round(thr.s.v) + '\\,\\text{mm}'; }, { color: K.yellow, size: 1 });
    var s1 = S.segment([0.6, -3], [2, -3], { color: K.yellow, width: 4 }), s2 = S.segment([2, -3], [2, -1.6], { color: K.yellow, width: 4 });
    S.step('Nhập CAD vào chỉ có nét. Chạy dò đầu hở: hai đầu được khoanh tròn.', [S.create(L), S.create(cA, { delay: 1.2 }), S.create(cB, { delay: 1.5 })]);
    S.step('Công cụ đo từng phương án: kéo thành góc (đỏ) hoặc nối thẳng (xanh).', [S.create([c1, c2]), S.create(close, { delay: 0.6 }), S.write(t1, { delay: 1 }), S.write(t2, { delay: 1.4 })]);
    S.step('Ngưỡng đang 10 mm, nhỏ hơn mọi khoảng cách: <b>No solution within range</b>.', [S.write(t3)]);
    S.step('Gõ 40: chỉ đường nối thẳng nằm trong tầm, cạnh sẽ bị vát.', [S.set(thr, { v: 40 }), S.indicate(close, { delay: 1 })]);
    S.step('Gõ 50: phương án góc vuông vào tầm, nhấp để nối đúng góc.', [S.set(thr, { v: 50 }), S.fadeOut([close, c1, c2], { delay: 1 }), S.create([s1, s2], { delay: 1.3 }), S.fadeOut([cA, cB], { delay: 1.6 })]);
    S.step('Đường bao kín: chọn hết nét rồi phủ mặt, mặt hiện ra.', [S.fadeIn(face, { dur: 1.2 })]);
  }
});
