/* ch10_ban_giao.js — Dọn mô hình trước khi bàn giao: mặt trái, nét thừa, component, purge, lưu bản. */
GeoAnim.register('ch10_ban_giao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var house = S.polygon([[-6, -3], [-1, -3], [-1, 0.5], [-6, 0.5]], { color: K.white, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var roofBad = S.polygon([[-6.4, 0.5], [-3.5, 2.6], [-0.6, 0.5]], { color: K.white, fill: K.blue, fillOpacity: 0.75, width: 2 });
    var roofOk = S.polygon([[-6.4, 0.5], [-3.5, 2.6], [-0.6, 0.5]], { color: K.white, fill: K.white, fillOpacity: 0.7, width: 2 });
    var wins = [-5.4, -3.9, -2.4].map(function (x) { return S.polygon([[x, -1.6], [x + 0.9, -1.6], [x + 0.9, -0.4], [x, -0.4]], { color: K.white, fill: K.teal, fillOpacity: 0.8, width: 2 }); });
    var junk = [S.segment([-5.8, -2.8], [-1.5, 0.2], { color: K.red, width: 3 }), S.segment([-3, -3], [-4.2, -1.9], { color: K.red, width: 3 }), S.segment([-6.8, -0.5], [-6, -1.8], { color: K.red, width: 3 })];
    var box = wins.map(function (w, j) { var x = [-5.4, -3.9, -2.4][j]; return S.polygon([[x - 0.12, -1.72], [x + 1.02, -1.72], [x + 1.02, -0.28], [x - 0.12, -0.28]], { color: K.yellow, width: 3, fillOpacity: 0 }); });
    var list = ['1. Mặt phải (trắng)', '2. Nét thừa', '3. Component', '4. Purge Unused', '5. Layer và cảnh', '6. Save As'];
    var items = list.map(function (t, j) { return S.text([3.4, 3 - j * 1.15], t, { color: K.text, size: 0.95, anchor: 'left' }); });
    var ticks = list.map(function (t, j) { return S.text([2.6, 3 - j * 1.15], '✓', { color: K.green, size: 1.2 }); });
    var name = S.text([-3.5, -4], 'nha_pho_v3_ban_giao.skp', { color: K.green, size: 0.9 });
    var junkFile = S.text([-3.5, 3.6], 'còn định nghĩa và vật liệu không dùng', { color: K.orange, size: 0.8 });
    S.step('Mô hình nhìn đã xong, nhưng chưa thể gửi đi: mái màu xanh, nét đỏ thừa, tệp mang đồ rác.', [S.create([house, roofBad]), S.create(wins, { delay: 0.6 }), S.create(junk, { delay: 1 }), S.write(items, { delay: 0.6 })]);
    S.step('Bật đơn sắc để thấy màu mặt. Mái xanh là mặt trái (mặt sau): chọn rồi <b>Reverse Faces</b>.', [S.fadeOut(roofBad), S.fadeIn(roofOk), S.fadeIn(ticks[0], { delay: 0.8 })]);
    S.step('Chuyển khung dây để tìm nét thừa, kể cả nét phía sau, rồi dùng Eraser.', [S.fadeOut(junk, { delay: 0.3 }), S.fadeIn(ticks[1], { delay: 1 })]);
    S.step('Ba cửa giống nhau phải là <b>cùng một component</b>: khung bao vàng cho thấy sửa một là đổi cả ba.', [S.create(box), S.fadeIn(ticks[2], { delay: 0.9 })]);
    S.step('Purge Unused xóa định nghĩa, vật liệu, layer không còn dùng.', [S.write(junkFile), S.fadeOut(junkFile, { delay: 2 }), S.fadeIn(ticks[3], { delay: 2.4 })]);
    S.step('Chia Layer (Tag) cho công trình và cây; lưu các cảnh để người nhận mở đúng góc.', [S.fadeIn(ticks[4])]);
    S.step('Save As thành bản bàn giao có tên rõ ràng, chọn phiên bản người nhận mở được.', [S.write(name), S.fadeIn(ticks[5], { delay: 0.8 })]);
  }
});
