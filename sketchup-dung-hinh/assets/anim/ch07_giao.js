/* ch07_giao.js — With Model một chiều: phải làm trong cả hai khối. */
GeoAnim.register('ch07_giao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sg = function (a, b, c) { return S.segment(a, b, { color: c, width: 5 }); };
    var a1 = [sg([-5, 2], [1, 2], K.blue), sg([-5, 2], [-5, -2], K.blue), sg([-5, -2], [1, -2], K.blue), sg([1, 2], [1, 0.8], K.blue), sg([1, -0.8], [1, -2], K.blue)];
    var aMid = sg([1, 0.8], [1, -0.8], K.blue);
    var bOut = [sg([1, 0.8], [5.5, 0.8], K.orange), sg([5.5, 0.8], [5.5, -0.8], K.orange), sg([1, -0.8], [5.5, -0.8], K.orange)];
    var bIn = [sg([-1.5, 0.8], [1, 0.8], K.orange), sg([-1.5, -0.8], [1, -0.8], K.orange), sg([-1.5, 0.8], [-1.5, -0.8], K.orange)];
    var dots = [S.point([1, 0.8], { color: K.yellow, r: 8 }), S.point([1, -0.8], { color: K.yellow, r: 8 })];
    var la = S.text([-3.8, 2.7], 'Hộp', { color: K.blue }), lb = S.text([4.2, 1.5], 'Thanh', { color: K.orange });
    var t = S.value(0), N = ['Nhìn theo mặt cắt', 'Trong Hộp: Ctrl+A, With Model', 'Xóa phần thừa: còn ruột thanh trong hộp', 'Trong Thanh: Ctrl+A, With Model', 'Xóa phần thừa: nối khít'];
    var tx = S.text([0, -3.8], function () { return N[Math.round(t.s.v)]; });
    S.step('Thanh đâm xuyên vào hộp. Hai component chưa biết gì về nhau.', [S.create(a1.concat(aMid)), S.create(bOut.concat(bIn), { delay: 0.6 }), S.write(la), S.write(lb), S.write(tx)]);
    S.step('Vào <b>trong Hộp</b>, chọn hết, Intersect Faces ▸ <b>With Model</b>: hộp được chia mặt tại chỗ thanh đi qua.', [S.set(t, { v: 1 }, { dur: 0.01 }), S.create(dots), S.indicate(dots)]);
    S.step('Xóa mảnh mặt hộp nằm trong đường giao. Nhưng thanh vẫn thò nguyên vào trong: mới giao một chiều.', [S.set(t, { v: 2 }, { dur: 0.01 }), S.fadeOut(aMid), S.indicate(bIn, { color: K.red, delay: 1 })]);
    S.step('Vào <b>trong Thanh</b> và chạy With Model lần nữa.', [S.set(t, { v: 3 }, { dur: 0.01 }), S.indicate(dots)]);
    S.step('Giờ xóa đoạn thanh nằm trong hộp.', [S.set(t, { v: 4 }, { dur: 0.01 }), S.fadeOut(bIn, { dur: 1.2 })]);
    S.step('Hai vỏ gặp nhau đúng đường giao, không thừa không thủng.', [S.indicate(dots), S.indicate(a1.concat(bOut), { color: K.green })]);
  }
});
