/* ch01_quy_trinh.js — Một mô hình, nhiều việc: concept → đục cửa → kích thước → bóng đổ → khối lượng → diễn họa. */
GeoAnim.register('ch01_quy_trinh', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var OX = -1.6, OY = -2.6;
    // nhìn từ phía y âm: mặt trước là y = 0, mặt bên là x = 0
    var C = Math.cos(Math.PI / 6), Sn = 0.5;
    function P(x, y, z) { return [(x + y) * C + OX - 2, (y - x) * Sn * 0.6 + z + OY + 1]; }
    function fc(pts, col, op) { return S.polygon(pts, { color: K.white, fill: col, fillOpacity: op, width: 2 }); }
    function box(a, b, h, x0, y0, col) {
      return [fc([P(x0, y0, 0), P(x0 + a, y0, 0), P(x0 + a, y0, h), P(x0, y0, h)], col, 0.55),
        fc([P(x0 + a, y0, 0), P(x0 + a, y0 + b, 0), P(x0 + a, y0 + b, h), P(x0 + a, y0, h)], col, 0.3),
        fc([P(x0, y0, h), P(x0 + a, y0, h), P(x0 + a, y0 + b, h), P(x0, y0 + b, h)], col, 0.8)];
    }
    var main = box(5, 2.4, 3, 0, 0, K.blue), ext = box(2, 1.6, 1.8, 5.02, 0, K.teal);
    var door = fc([P(1, 0, 0), P(2, 0, 0), P(2, 0, 1.9), P(1, 0, 1.9)], K.orange, 0.9);
    var win = fc([P(3, 0, 1.2), P(4.4, 0, 1.2), P(4.4, 0, 2.3), P(3, 0, 2.3)], K.teal, 0.9);
    function dim(p, q, label, off) {
      var a = [p[0] + off[0], p[1] + off[1]], b = [q[0] + off[0], q[1] + off[1]];
      return [S.segment(p, a, { color: K.muted, width: 1.5 }), S.segment(q, b, { color: K.muted, width: 1.5 }), S.segment(a, b, { color: K.yellow, width: 2 }),
        S.tex([(a[0] + b[0]) / 2 + off[0] * 0.6, (a[1] + b[1]) / 2 + off[1] * 0.6], label, { color: K.yellow, size: 0.9 })];
    }
    var d1 = dim(P(0, 0, 0), P(5, 0, 0), '5000', [-0.45, -0.95]);
    var d2 = dim(P(0, 0, 0), P(0, 0, 3), '3000', [-0.75, 0]);
    var shadow = fc([P(0, 0, 0), P(5, 0, 0), P(6.2, -0.8, 0), P(1.2, -0.8, 0)], K.grey, 0.6);
    var note = S.text([4.4, 3.6], 'Tường sơn màu cam, mã màu …', { color: K.orange, size: 0.8 });
    var lead = S.segment([3.4, 3.3], P(4.8, 0, 2.6), { color: K.orange, width: 2 });
    var paint = fc([P(0, 0, 0), P(5, 0, 0), P(5, 0, 3), P(0, 0, 3)], K.orange, 0.55);
    var area = S.tex([5.3, 1.6], 'S = 5 \\times 3 - 1{,}0 \\times 1{,}9', { color: K.orange, size: 0.8 });
    var area2 = S.tex([5.3, 0.7], '\\;\\; - 1{,}4 \\times 1{,}1 = ' + S.fmt(5 * 3 - 1.0 * 1.9 - 1.4 * 1.1, 2) + '\\ m^2', { color: K.orange, size: 0.8 });
    var area0 = S.tex([5.3, 2.5], '\\text{trừ cửa đi và cửa sổ}', { color: K.muted, size: 0.75 });
    var render = S.text([0, 4.8], 'Cần ảnh giống thật: đưa sang render engine (V-Ray, Lumion, Enscape…)', { color: K.green, size: 0.85 });
    S.step('Bắt đầu từ một ý tưởng: một khối hộp. SketchUp cho dựng concept nhanh như vẽ phác.', [S.create(main, { dur: 1.2 })]);
    S.step('Thêm khối phụ, vẽ chữ nhật trên mặt tường rồi đẩy lỗ: phương án có cửa đi và cửa sổ.', [S.create(ext), S.create([door, win], { delay: 0.8 })]);
    S.step('Ghi kích thước thẳng lên mô hình (đơn vị mm): thợ và chủ nhà đọc được, không cần đủ bộ mặt đứng CAD.', [S.create(d1), S.create(d2, { delay: 0.8 })]);
    S.step('Bật bóng đổ: phần lồi, lõm lộ rõ. Mặt đứng không có bóng rất khó đọc.', [S.fadeIn(shadow)]);
    S.step('Ghi chú vật liệu bằng chữ có đường dẫn: tường sơn gì, mã màu nào.', [S.create(lead), S.write(note, { delay: 0.5 })]);
    S.step('Bóc khối lượng: chọn mảng tường cần sơn, đọc Area. Trừ lỗ cửa đi và cửa sổ.', [S.fadeIn(paint), S.write(area0, { delay: 0.5 }), S.write(area, { delay: 1.1 }), S.write(area2, { delay: 2 })]);
    S.step('SketchUp dừng ở mức diễn họa vừa phải. Ảnh chân thực do render engine đảm nhiệm, hoặc dùng 3ds Max.', [S.write(render)]);
  }
});
