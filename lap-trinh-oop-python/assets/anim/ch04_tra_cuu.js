// Hoạt hình ch04: tìm phương thức từ lớp con lên lớp cha.
GeoAnim.register('ch04_tra_cuu', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function box(x, y, w, h, c, o) { return S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: o == null ? 0.15 : o }); }
    var p = box(1.5, 2.7, 6, 2, K.blue), pt = S.text([1.5, 3.2], '<b>DongVat</b>', { color: K.blue }), pm = S.text([1.5, 2.3], 'an()   keu()', { color: K.white });
    var c = box(1.5, -0.6, 6, 2, K.orange), ct = S.text([1.5, -0.1], '<b>Cho(DongVat)</b>', { color: K.orange }), cm = S.text([1.5, -1], 'keu()', { color: K.white }), up = S.arrow([1.5, 0.45], [1.5, 1.65], { color: K.grey });
    var o = box(1.5, -3.5, 6, 1.1, K.green), ot = S.text([1.5, -3.5], 'vang = Cho()', { color: K.green }), oc = S.arrow([1.5, -2.9], [1.5, -1.65], { color: K.grey });
    var q1 = S.text([-5, -3.5], 'vang.keu()', { color: K.yellow }), q2 = S.text([-5, -3.5], 'vang.an()', { color: K.yellow }), y1 = S.text([-4.3, -0.6], '✔ có keu() → chạy', { color: K.green }), n2 = S.text([-4.3, -0.6], '✘ không có an()', { color: K.red }), y2 = S.text([-4.3, 2.7], '✔ có an() → chạy', { color: K.green });
    S.step('Lớp Cho <b>kế thừa</b> DongVat: nó dùng được mọi thứ của cha, và viết lại keu() theo cách riêng.', [S.create([p, c]), S.write([pt, pm, ct, cm], { delay: 0.4 }), S.create(up, { delay: 1 })]);
    S.step('Tạo một đối tượng thuộc lớp Cho.', [S.create(o), S.write(ot), S.create(oc, { delay: 0.6 })]);
    S.step('Gọi vang.keu(): Python tìm ở lớp Cho trước. Thấy ngay thì dùng luôn, <b>không</b> nhìn lên cha nữa.', [S.write(q1), S.indicate(c, { delay: 0.8 }), S.write(y1, { delay: 1.3 })]);
    S.step('Gọi vang.an(): lớp Cho không có, nên Python đi lên lớp cha và tìm thấy ở đó.', [S.fadeOut([q1, y1]), S.write(q2, { delay: 0.4 }), S.indicate(c, { delay: 1 }), S.write(n2, { delay: 1.2 }), S.indicate(up, { delay: 2 }), S.indicate(p, { delay: 2.5 }), S.write(y2, { delay: 2.8 })], { wait: 1.5 });
  }
});
