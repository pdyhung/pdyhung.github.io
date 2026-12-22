/* ch03_ba_nguyen_tac.js — Ba nguyên tắc: vẽ xong gộp, gộp tổng từ nhỏ đến lớn, không quá 3 lớp. */
GeoAnim.register('ch03_ba_nguyen_tac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function card(x, y, w, label, col) {
      var p = S.polygon([[x - w / 2, y - 0.5], [x + w / 2, y - 0.5], [x + w / 2, y + 0.5], [x - w / 2, y + 0.5]], { color: col, fill: col, fillOpacity: 0.22, width: 3 });
      var t = S.text([x, y], label, { color: K.white, size: 0.85 }); return [p, t];
    }
    var tuong = card(-5.6, -3.2, 3.2, 'Tường', K.grey), khuon = card(-3.9, -0.8, 3, 'Khuôn cửa', K.orange);
    var kt = card(1.3, -3.2, 2.6, 'Khung trái', K.blue), gt = card(4, -3.2, 2.2, 'Kính trái', K.teal);
    var cT = card(-0.2, -0.8, 3, 'Cánh trái', K.blue), cP = card(4.2, -0.8, 3, 'Cánh phải', K.blue);
    var bo = card(1.2, 1.8, 3.6, 'Bộ cửa', K.yellow);
    var l = [S.segment([-0.2, -1.3], [1.3, -2.7], { color: K.muted }), S.segment([-0.2, -1.3], [4, -2.7], { color: K.muted }),
      S.segment([1.2, 1.3], [-3.9, -0.3], { color: K.muted }), S.segment([1.2, 1.3], [-0.2, -0.3], { color: K.muted }), S.segment([1.2, 1.3], [4.2, -0.3], { color: K.muted })];
    var tl = S.text([0, 4.2], 'Gộp từ nhỏ đến lớn', { color: K.yellow });
    var d = S.text([-5.5, 1.8], '≤ 3 lớp', { color: K.green, size: 1 });
    S.step('<b>Nguyên tắc 1</b>: vẽ xong phần nào gộp ngay phần đó. Tường đục lỗ xong, gộp.', [S.create(tuong[0]), S.write(tuong[1])]);
    S.step('Thoát ra ngoài rồi mới vẽ khuôn cửa. Khác chất, khác thuộc tính thì là component khác.', [S.create(khuon[0]), S.write(khuon[1])]);
    S.step('Khung cánh và tấm kính cũng tách riêng, dù cùng nằm trên một cánh.', [S.create([kt[0], gt[0]]), S.write(kt[1]), S.write(gt[1])]);
    S.step('<b>Nguyên tắc 2</b>: tạo component tổng. Khung + kính thành một <b>cánh</b>; cánh bên phải là bản đối xứng.', [S.create([cT[0], cP[0], l[0], l[1]]), S.write(cT[1]), S.write(cP[1])]);
    S.step('Khuôn cùng hai cánh gộp thành <b>bộ cửa</b>. Tường đứng riêng.', [S.create([bo[0], l[2], l[3], l[4]]), S.write(bo[1]), S.write(tl, { delay: 0.5 })]);
    S.step('<b>Nguyên tắc 3</b>: không quá 3 lớp. Ở đây: bộ cửa, cánh, kính là đúng 3.', [S.write(d), S.indicate(bo[0]), S.indicate(cT[0], { delay: 0.6 }), S.indicate(gt[0], { delay: 1.2 })]);
  }
});
