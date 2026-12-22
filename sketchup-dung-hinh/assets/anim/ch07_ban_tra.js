/* ch07_ban_tra.js — Nhìn từ trên: ống bàn, khối dao, lấy đối xứng, khoét thành hình xương. */
GeoAnim.register('ch07_ban_tra', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function knife(sign) {
      var p = [[-2.8, sign * 3.6]], i, r = 0.8, y = sign * 1.3;
      for (i = 0; i <= 6; i++) { var a = i / 6 * Math.PI / 2; p.push([-2.8 + r - r * Math.cos(a), y + sign * r - sign * r * Math.sin(a)]); }
      for (i = 6; i >= 0; i--) { var b = i / 6 * Math.PI / 2; p.push([2.8 - r + r * Math.cos(b), y + sign * r - sign * r * Math.sin(b)]); }
      p.push([2.8, sign * 3.6]); return p;
    }
    var table = S.polygon([[-6, -2.6], [6, -2.6], [6, 2.6], [-6, 2.6]], { color: K.white, fill: K.orange, fillOpacity: 0.45, width: 3 });
    var k1 = S.polygon(knife(1), { color: K.blue, fill: K.blue, fillOpacity: 0.35 }), k2 = S.polygon(knife(-1), { color: K.teal, fill: K.teal, fillOpacity: 0.35 });
    var axis = S.segment([-7, 0], [7, 0], { color: K.yellow, width: 2, dash: 9 });
    var bone = [[-6, -2.6], [-2.8, -2.6]];
    knife(-1).slice(1, -1).forEach(function (q) { bone.push(q); });
    bone.push([2.8, -2.6], [6, -2.6], [6, 2.6], [2.8, 2.6]);
    knife(1).slice(1, -1).reverse().forEach(function (q) { bone.push(q); });
    bone.push([-2.8, 2.6], [-6, 2.6]);
    var B = S.polygon(bone, { color: K.white, fill: K.orange, fillOpacity: 0.6, width: 4 });
    var t = S.value(0), N = ['Ống bàn nhìn từ trên (Top)', 'Khối dao đặt tại điểm giữa cạnh', 'Mirror qua mặt phẳng giữa bàn', 'Lấy giao hoặc Split, xóa phần thừa', 'Bàn hình xương'];
    var tx = S.text([0, -4.4], function () { return N[Math.round(t.s.v)]; });
    S.step('Ống bàn đã dựng xong, nhìn từ trên là một hình chữ nhật.', [S.create(table), S.write(tx)]);
    S.step('Đưa <b>khối dao</b> (khối đặc bo góc) vào một cạnh dài, bắt đúng điểm giữa.', [S.set(t, { v: 1 }, { dur: 0.01 }), S.fadeIn(k1, { shift: [0, 1.5] })]);
    S.step('<b>Mirror</b> khối dao qua mặt phẳng đứng ở giữa bàn để hai bên giống hệt nhau.', [S.set(t, { v: 2 }, { dur: 0.01 }), S.create(axis), S.fadeIn(k2, { shift: [0, 1.5], delay: 0.8 })]);
    S.step('Cắt bằng Split (hoặc Intersect With Model trên cả ba khối), rồi xóa dao và mảnh thừa.', [S.set(t, { v: 3 }, { dur: 0.01 }), S.indicate([k1, k2], { color: K.red })]);
    S.step('Còn lại mặt bàn hình xương, ống bên trong lộ ra ở hai chỗ thắt.', [S.set(t, { v: 4 }, { dur: 0.01 }), S.fadeOut([table, k1, k2, axis]), S.fadeIn(B, { delay: 0.5 })]);
    S.step('Kiểm tra mặt bằng Monochrome, dọn nét thừa rồi gom tất cả thành một component.', [S.indicate(B, { color: K.green })]);
  }
});
