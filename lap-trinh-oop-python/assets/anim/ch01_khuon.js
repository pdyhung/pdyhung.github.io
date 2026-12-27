// Hoạt hình ch01: một lớp (khuôn) đúc ra nhiều đối tượng.
GeoAnim.register('ch01_khuon', {
  bbox: [-7.6, 4.5, 7.6, -4.5],
  build: function (S, K) {
    function box(x, y, w, h, c, o) { return S.polygon([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], { color: c, width: 3, fill: c, fillOpacity: o == null ? 0.15 : o }); }
    var c = box(0, 2.6, 5, 2.4, K.yellow), ct = S.text([0, 3.3], '<b>lớp Cho</b>', { color: K.yellow }), c1 = S.text([0, 2.6], 'có: ten, tuoi', { color: K.white }), c2 = S.text([0, 1.9], 'biết: sua()', { color: K.green });
    var data = [[-5, 'Vàng', 3, K.blue], [0, 'Đốm', 5, K.orange], [5, 'Mực', 2, K.pink]], ob = data.map(function (d) {
      return { a: S.arrow([d[0] * 0.3, 1.3], [d[0], -0.7], { color: K.grey, width: 2.5 }), b: box(d[0], -2, 4, 2.4, d[3]), t: [S.text([d[0], -1.3], '<b>đối tượng</b>', { color: d[3] }), S.text([d[0], -2], 'ten = "' + d[1] + '"', { color: K.white }), S.text([d[0], -2.7], 'tuoi = ' + d[2], { color: K.white })] };
    });
    var g = S.text([-5, -3.8], '“Vàng: Gâu gâu!”', { color: K.green });
    S.step('<b>Lớp</b> giống một cái khuôn: nó mô tả một chú chó <b>có</b> gì và <b>biết làm</b> gì, nhưng chưa phải chú chó nào cả.', [S.create(c), S.write(ct, { delay: 0.4 }), S.write(c1, { delay: 0.8 }), S.write(c2, { delay: 1.2 })]);
    S.step('Gọi Cho("Vàng", 3): khuôn đúc ra một <b>đối tượng</b> với dữ liệu riêng.', [S.create(ob[0].a), S.create(ob[0].b, { delay: 0.6 }), S.write(ob[0].t, { delay: 1 })]);
    S.step('Cùng khuôn đó, gọi thêm hai lần nữa, được hai đối tượng khác. Dữ liệu của mỗi chú chó nằm riêng.', [S.create([ob[1].a, ob[2].a]), S.create([ob[1].b, ob[2].b], { delay: 0.6 }), S.write([ob[1].t, ob[2].t], { delay: 1 })]);
    S.step('Bảo đối tượng nào sủa thì chỉ đối tượng đó sủa, và dùng tên của chính nó.', [S.indicate(ob[0].b), S.indicate(c2), S.write(g, { delay: 0.8 })], { wait: 1.5 });
  }
});
