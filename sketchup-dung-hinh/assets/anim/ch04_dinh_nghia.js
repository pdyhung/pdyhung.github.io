/* ch04_dinh_nghia.js — Một định nghĩa, nhiều instance: số mặt tăng, dữ liệu hình học không tăng. */
GeoAnim.register('ch04_dinh_nghia', {
  bbox: [-8, 5, 8, -4.8],
  build: function (S, K) {
    function chair(x, y, col, s) { s = s || 1; return S.polyline([[x, y], [x, y + 1.6 * s], [x, y + 0.8 * s], [x + 0.9 * s, y + 0.8 * s], [x + 0.9 * s, y]], { color: col, width: 4 }); }
    var def = chair(-6.6, 0.6, K.purple, 1.4);
    var dbox = S.polygon([[-7.4, 0.1], [-4.4, 0.1], [-4.4, 3.4], [-7.4, 3.4]], { color: K.purple, dash: 9 });
    var dl = S.text([-5.9, 3.95], 'Định nghĩa (lưu 1 lần)', { color: K.purple, size: 0.85 });
    var inst = [], links = [];
    for (var i = 0; i < 8; i++) {
      var x = -2.6 + (i % 4) * 2.6, y = i < 4 ? 1.4 : -1;
      inst.push(chair(x, y, K.blue));
      links.push(S.segment([-4.4, 1.7], [x - 0.15, y + 0.8], { color: K.muted, width: 1, dash: 6 }));
    }
    var copies = [];
    for (var j = 0; j < 8; j++) copies.push(chair(-2.6 + (j % 4) * 2.6, j < 4 ? 1.4 : -1, K.orange));
    var a = S.tex([0, -2.4], '\\text{Faces trong mô hình} = 8 \\times 100 = 800', { color: K.white, size: 0.95 });
    var b = S.tex([0, -3.4], '\\text{Component: hình học lưu} = 100', { color: K.green, size: 0.95 });
    var c = S.tex([0, -4.3], '\\text{8 hình riêng: hình học lưu} = 800', { color: K.orange, size: 0.95 });
    S.step('Tạo ghế một lần rồi Make Component: hình học nằm trong một định nghĩa (ví dụ ghế 100 mặt).', [S.create(def), S.create(dbox, { delay: 0.6 }), S.fadeIn(dl, { delay: 0.8 })]);
    S.step('Mỗi bản sao chỉ là một instance trỏ về định nghĩa, kèm vị trí và hướng.', [S.create(links), S.create(inst, { delay: 0.6, dur: 1.4 })]);
    S.step('Model Info ▸ Statistics đếm cả mặt trong mọi instance: tám ghế là 800 mặt.', [S.write(a)]);
    S.step('Nhưng tệp chỉ cần lưu hình học một lần cho cả tám.', [S.write(b), S.indicate(def, { color: K.green })]);
    S.step('Nếu là tám hình vẽ rời, mỗi ghế mang theo hình học riêng.', [S.fadeOut(links.concat(inst)), S.create(copies), S.write(c, { delay: 0.8 })]);
    S.step('Đó là lý do mô hình nhiều component nhẹ hơn: tệp nhỏ hơn, auto-save nhanh hơn, và sửa một lần đổi hết.', [S.indicate(b), S.fadeOut(copies), S.fadeIn(inst), S.fadeIn(links)]);
  }
});
