/* ch06_be_nha.js — Lấy đáy tầng 1 (ngang đường chân trời, quét khung hẹp), dán tại chỗ, đẩy xuống làm bệ. */
GeoAnim.register('ch06_be_nha', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var tilt = S.value(0.5), depth = S.value(0), dy = S.value(0);
    function P(x, y, z) { return function () { return [-5 + x + 0.5 * y * tilt.s.v * 2, -0.6 + y * tilt.s.v + z * 0.9]; }; }
    function poly(pts, o) { return S.polygon(function () { return pts.map(function (f) { return f(); }); }, o); }
    var O = [[0, 0], [6, 0], [6, 1], [9, 1], [9, 4], [0, 4]];
    function at(z) { return O.map(function (p) { return P(p[0], p[1], z); }); }
    var front = [[0, 0, 6, 0], [6, 1, 9, 1]].map(function (q) { return poly([P(q[0], q[1], 0), P(q[2], q[3], 0), P(q[2], q[3], 2.4), P(q[0], q[1], 2.4)], { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 2 }); });
    var top = poly(at(2.4), { color: K.white, width: 2 });
    var bot = poly(at(0), { color: K.white, width: 2 });
    var box = S.polygon([[-5.5, -0.85], [4.8, -0.85], [4.8, -0.35], [-5.5, -0.35]], { color: K.green, fill: K.green, fillOpacity: 0.2, width: 2, dash: 7 });
    function at2(z) { return O.map(function (p) { return function () { var q = P(p[0], p[1], 0)(); return [q[0], q[1] + z() + dy.s.v]; }; }); }
    var copy = poly(at2(function () { return 0; }), { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 3 });
    var skirt = [0, 1, 2, 3].map(function (i) { var a = O[i], b = O[i + 1]; return S.polygon(function () { var p = P(a[0], a[1], 0)(), q = P(b[0], b[1], 0)(), d = depth.s.v * 0.9; return [p, q, [q[0], q[1] - d], [p[0], p[1] - d]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2, visible: function () { return depth.s.v > 0.01; } }); });
    var h = S.segment([-7.5, -0.6], [7.5, -0.6], { color: K.blue, width: 1, dash: 10 });
    var t1 = S.text([4.6, -1.3], 'đường chân trời', { color: K.blue, size: 0.75 });
    var t2 = S.text([0, 4.3], 'Ctrl+C → thoát group → Paste In Place', { color: K.yellow, size: 0.9 });
    var t3 = S.text([0, -4.3], 'P xuống: bệ nhà, rồi xóa mặt trên', { color: K.orange, size: 0.9 });
    S.step('Vào group tầng 1, ẩn phần xung quanh (Hide Rest of Model).', [S.create(front), S.create(top, { delay: 0.6 }), S.create(bot, { delay: 0.9 })]);
    S.step('Xoay sao cho đáy nhà nằm ngang đường chân trời.', [S.create(h), S.write(t1, { delay: 0.3 }), S.set(tilt, { v: 0.04 }, { dur: 2 })]);
    S.step('Quét một khung hẹp qua đáy: chọn trọn mặt đáy, không ăn cửa sổ.', [S.create(box)]);
    S.step('Ctrl+C, thoát group, Shift+V: có ngay hình đáy nhà ngay tại chỗ.', [S.fadeOut(box), S.set(tilt, { v: 0.5 }, { dur: 1.6 }), S.fadeOut([h, t1], { delay: 0.2 }), S.fadeIn(copy, { delay: 1.6 }), S.write(t2, { delay: 1 })]);
    S.step('Ẩn khối nhà cho dễ nhìn, dọn nét trong, phủ mặt.', [S.fadeOut(front.concat([top, bot])), S.indicate(copy, { delay: 0.8 })]);
    S.step('P đẩy xuống thành bệ; mặt trên trùng mặt sàn tầng 1 nên xóa đi.', [S.show(skirt), S.set(depth, { v: 2 }, { dur: 2 }), S.write(t3, { delay: 1 }), S.set(copy, { fillOpacity: 0 }, { delay: 2 })]);
  }
});
