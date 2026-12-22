/* ch09_dung_thang.js — Quy trình dựng thang trên mặt bằng. */
GeoAnim.register('ch09_dung_thang', {
  bbox: [-8, 5.5, 8, -5.5],
  build: function (S, K) {
    function rect(x, y, w, h, c) { return S.polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { color: c, fill: c, fillOpacity: 0.3, width: 2 }); }
    var one = rect(-6, -3.5, 1, 2.6, K.blue);
    var a = [], b = [];
    for (var i = 1; i < 7; i++) a.push(rect(-6 + i, -3.5, 1, 2.6, K.blue));
    var land = rect(1, -3.5, 1, 2.6, K.orange);
    for (i = 0; i < 7; i++) b.push(rect(0 - i, 0.1, 1, 2.6, K.green));
    var land2 = rect(1, 0.1, 1, 2.6, K.orange);
    var top = rect(-7, 0.1, 1, 2.6, K.red);
    var dimL = S.tex([-1, -4.4], '2800', { color: K.yellow }), dimW = S.tex([5.6, -0.4], '2000', { color: K.yellow, anchor: 'left' });
    var l900 = S.tex([2.6, -4.4], '900', { color: K.orange }), gap = S.tex([-6.6, -0.4], '200', { color: K.white });
    var t = S.tex([0, 4.3], '\\text{1 khối} \\to \\text{8 khối} \\to \\text{16} + 1', { color: K.white, size: 1.1 });
    S.step('Bắt đầu chỉ bằng <b>một</b> khối hộp, tạo Component.', [S.create(one)]);
    S.step('Move + Ctrl copy chéo, gõ <b>x7</b>: đủ một vế 8 khối (nhìn từ trên).', a.concat([land]).map(function (o, i) { return S.fadeIn(o, { delay: i * 0.2 }); }).concat([S.write(t, { delay: 0.5 })]));
    S.step('Kéo khối thứ 8 dài ra đánh dấu <b>chiếu nghỉ</b>.', [S.set(land, { pts: [[1, -3.5], [3.4, -3.5], [3.4, -0.9], [1, -0.9]] }, { dur: 1.5 })]);
    S.step('Rotate + Ctrl xoay-copy $180^\\circ$ cả vế sang bên rồi đưa lên cao: thành 16 khối.', b.concat([land2]).map(function (o, i) { return S.fadeIn(o, { delay: (i % 7) * 0.15 }); }).concat([S.set(land2, { pts: [[1, 0.1], [3.4, 0.1], [3.4, 2.7], [1, 2.7]] }, { dur: 0.8, delay: 0.5 })]));
    S.step('Thêm bậc <b>chiếu tới</b> (đỏ) để Scale cao đúng $3100$, xong thì xóa.', [S.fadeIn(top)]);
    S.step('Scale dài $2800$, rộng $2000$, chiếu nghỉ sâu $900$, mỗi vế $900$: khe còn $200$.', [S.fadeOut(top), S.create(S.segment([-6, -3.9], [3.4, -3.9], { color: K.yellow, width: 2 })), S.create(S.segment([4.8, -3.5], [4.8, 2.7], { color: K.yellow, width: 2 })), S.write(dimL), S.write(dimW), S.write(l900), S.write(gap)]);
  }
});
