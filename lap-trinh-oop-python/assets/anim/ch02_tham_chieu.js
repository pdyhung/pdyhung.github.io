// Hoạt hình ch02: biến là nhãn dán, không phải cái hộp.
GeoAnim.register('ch02_tham_chieu', {
  bbox: [-7.6, 4.2, 7.6, -4.2],
  build: function (S, K) {
    function box(x, y, w, h, c, o) { return S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: o == null ? 0.15 : o }); }
    var a = box(-5, 2, 2, 1.1, K.blue), at = S.text([-5, 2], 'a', { color: K.blue }), b = box(-5, -1.6, 2, 1.1, K.orange), bt = S.text([-5, -1.6], 'b', { color: K.orange });
    var o = box(3, 1.6, 4.6, 2, K.green), ot = S.text([3, 2.1], '<b>đối tượng Hop</b>', { color: K.green }), ov = S.text([3, 1.2], 'so_keo = 5', { color: K.white }), ov2 = S.text([3, 1.2], 'so_keo = 99', { color: K.yellow });
    var ra = S.arrow([-3.9, 2], [0.6, 1.8], { color: K.blue }), rb = S.arrow([-3.9, -1.5], [0.6, 1.1], { color: K.orange });
    var o2 = box(3, -2, 4.6, 2, K.purple), o2t = S.text([3, -1.5], '<b>đối tượng Hop khác</b>', { color: K.purple }), o2v = S.text([3, -2.4], 'so_keo = 99', { color: K.white }), rc = S.arrow([-3.9, -1.7], [0.6, -2], { color: K.orange });
    S.step('a = Hop(5): Python tạo một đối tượng, rồi dán <b>nhãn a</b> vào nó.', [S.create(o), S.write([ot, ov], { delay: 0.4 }), S.create(a, { delay: 1 }), S.write(at, { delay: 1 }), S.create(ra, { delay: 1.4 })]);
    S.step('b = a: <b>không</b> có đối tượng mới. Chỉ thêm nhãn b dán vào cùng đối tượng.', [S.create(b), S.write(bt), S.create(rb, { delay: 0.6 })]);
    S.step('b.so_keo = 99: sửa qua nhãn b, nhưng nhìn qua nhãn a cũng thấy 99, vì chỉ có một đối tượng.', [S.indicate(rb), S.fadeOut(ov, { delay: 0.6 }), S.fadeIn(ov2, { delay: 1 }), S.indicate(ra, { delay: 1.6 })]);
    S.step('Muốn có hai hộp riêng thì phải <b>sao chép</b>: b = copy.copy(a). Lúc này nhãn b chuyển sang đối tượng mới.', [S.fadeOut(rb), S.create(o2, { delay: 0.4 }), S.write([o2t, o2v], { delay: 0.8 }), S.create(rc, { delay: 1.2 })], { wait: 1.5 });
  }
});
