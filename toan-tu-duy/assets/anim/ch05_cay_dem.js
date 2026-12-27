// Cây đếm: chọn có thứ tự 2 trong 3 người, rồi bỏ thứ tự.
GeoAnim.register('ch05_cay_dem', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    var T = ['A', 'B', 'C'], Y = [2.8, 0, -2.8], mau = { AB: K.yellow, AC: K.green, BC: K.blue }, g = S.text([-6.3, 0], '<b>Bắt đầu</b>', { color: K.white }), m1 = [], n1 = [], m2 = [], n2 = [], kq = [];
    T.forEach(function (a, i) {
      m1.push(S.arrow([-5.2, 0], [-2.7, Y[i]], { color: K.grey, width: 2.5 })); n1.push(S.text([-2.2, Y[i]], '<b>' + a + '</b>', { color: K.white, size: 1.3 }));
      T.filter(function (x) { return x !== a; }).forEach(function (b, j) { var y = Y[i] + (j ? -0.75 : 0.75), c = mau[[a, b].sort().join('')]; m2.push(S.arrow([-1.7, Y[i]], [0.7, y], { color: K.grey, width: 2.5 })); n2.push(S.text([1.2, y], '<b>' + b + '</b>', { color: K.white, size: 1.3 })); kq.push(S.text([2.8, y], a + b, { color: c, size: 1.2 })); });
    });
    var t1 = S.text([5.6, 2.2], '3 × 2 = <b>6</b><br>có thứ tự', { color: K.white }), t2 = S.text([5.6, -1.6], '6 : 2! = <b>3</b><br>không thứ tự', { color: K.green });
    S.step('Chọn người thứ nhất: <b>3</b> cách.', [S.write(g)].concat(m1.map(function (x, i) { return S.create(x, { delay: 0.3 + i * 0.2 }); }), n1.map(function (x, i) { return S.write(x, { delay: 0.6 + i * 0.2 }); })));
    S.step('Với <b>mỗi</b> cách đó, còn <b>2</b> người để chọn tiếp.', m2.map(function (x, i) { return S.create(x, { delay: i * 0.12 }); }).concat(n2.map(function (x, i) { return S.write(x, { delay: 0.3 + i * 0.12 }); })));
    S.step('Đi hết cây được 3 × 2 = <b>6</b> kết quả có thứ tự.', kq.map(function (x, i) { return S.write(x, { delay: i * 0.12 }); }).concat([S.write(t1, { delay: 0.9 })]));
    S.step('Bỏ thứ tự thì AB và BA là một. Mỗi màu xuất hiện <b>2! = 2</b> lần, nên chia 2, còn <b>3</b> nhóm.', [S.write(t2)].concat(kq.map(function (x, i) { return S.indicate(x, { delay: i * 0.1 }); })), { wait: 1.5 });
  }
});
