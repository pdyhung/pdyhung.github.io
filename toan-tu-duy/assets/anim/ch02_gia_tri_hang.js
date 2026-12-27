// Giá trị hàng: 1101 = 8 + 4 + 1.
GeoAnim.register('ch02_gia_tri_hang', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    var bit = ['1', '1', '0', '1'], gt = [8, 4, 2, 1], X = [-4.5, -1.5, 1.5, 4.5], o = [], b = [], g = [], d = [];
    X.forEach(function (x, i) {
      var c = bit[i] === '1' ? K.yellow : K.grey;
      o.push(S.polygon([[x - 1, 0], [x + 1, 0], [x + 1, 2], [x - 1, 2]], { color: c, width: 3, fill: c, fillOpacity: 0.13 }));
      b.push(S.text([x, 1], '<b>' + bit[i] + '</b>', { color: c, size: 1.6 }));
      g.push(S.text([x, 2.9], 'hàng ' + gt[i], { color: K.blue }));
      d.push(S.text([x, -1.2], bit[i] + ' × ' + gt[i] + ' = <b>' + (bit[i] === '1' ? gt[i] : 0) + '</b>', { color: bit[i] === '1' ? K.green : K.grey, size: 0.95 }));
    });
    var kq = S.text([0, -3], '8 + 4 + 0 + 1 = <b>13</b>', { color: K.green, size: 1.4 });
    S.step('Số nhị phân <b>1101</b>: bốn chữ số, mỗi chữ số đứng ở một hàng.', o.map(function (x, i) { return S.create(x, { delay: i * 0.2 }); }).concat(b.map(function (x, i) { return S.write(x, { delay: 0.4 + i * 0.2 }); })));
    S.step('Hàng phải cùng có giá trị 1. Sang trái mỗi hàng <b>gấp đôi</b>: 2, 4, 8.', g.slice().reverse().map(function (x, i) { return S.write(x, { delay: i * 0.5 }); }));
    S.step('Nhân chữ số với giá trị hàng. Chữ số 0 không đóng góp gì.', d.map(function (x, i) { return S.write(x, { delay: i * 0.4 }); }));
    S.step('Cộng lại: 1101 trong hệ nhị phân là <b>13</b>.', [S.write(kq)], { wait: 1.5 });
  }
});
