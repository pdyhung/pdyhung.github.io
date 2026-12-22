/* ch01_chuot.js — Hệ trục, Orbit, Pan, Zoom, VCB, khay. Khối được chiếu tính lại theo góc xoay. */
GeoAnim.register('ch01_chuot', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var ang = S.value(35), ox = S.value(-1), oy = S.value(-1), zm = S.value(1);
    function P(x, y, z) {
      var a = ang.s.v * Math.PI / 180, k = zm.s.v;
      var u = x * Math.cos(a) - y * Math.sin(a), d = x * Math.sin(a) + y * Math.cos(a);
      return [ox.s.v + u * k, oy.s.v + (d * 0.42 + z * 0.9) * k];
    }
    function ax(v, col) { return S.segment(function () { return P(0, 0, 0); }, function () { return P(v[0], v[1], v[2]); }, { color: col, width: 3 }); }
    var axes = [ax([4.5, 0, 0], K.red), ax([0, 4.5, 0], K.green), ax([0, 0, 3.6], K.blue)];
    var o = S.point(function () { return P(0, 0, 0); }, { color: K.yellow, r: 6 });
    var ot = S.text(function () { var p = P(0, 0, 0); return [p[0] + 0.7, p[1] - 0.5]; }, 'gốc O', { color: K.yellow, size: 0.75 });
    function face(a, b, c, d, col, op) { return S.polygon(function () { return [P.apply(0, a), P.apply(0, b), P.apply(0, c), P.apply(0, d)]; }, { color: K.white, fill: col, fillOpacity: op, width: 2 }); }
    var box = [face([1, 3, 0], [3, 3, 0], [3, 3, 2], [1, 3, 2], K.teal, 0.18), face([1, 1, 0], [1, 3, 0], [1, 3, 2], [1, 1, 2], K.teal, 0.18), face([1, 1, 0], [3, 1, 0], [3, 1, 2], [1, 1, 2], K.teal, 0.5), face([3, 1, 0], [3, 3, 0], [3, 3, 2], [3, 1, 2], K.teal, 0.3), face([1, 1, 2], [3, 1, 2], [3, 3, 2], [1, 3, 2], K.teal, 0.75)];
    var key = S.text([-7.4, 4.2], '', { color: K.yellow, size: 1, anchor: 'left' });
    var t1 = S.text([-7.4, 4.2], 'Giữ nút lăn: Orbit', { color: K.yellow, size: 1, anchor: 'left' });
    var t2 = S.text([-7.4, 4.2], 'Shift + nút lăn: Pan', { color: K.orange, size: 1, anchor: 'left' });
    var t3 = S.text([-7.4, 4.2], 'Cuộn nút lăn: zoom', { color: K.green, size: 1, anchor: 'left' });
    var vcb = S.polygon([[2.6, -3.6], [7.4, -3.6], [7.4, -4.6], [2.6, -4.6]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2 });
    var vt = S.tex([5, -4.1], '\\text{Measurements: }3000', { size: 0.8 });
    var tray = S.polygon([[5.6, 4.6], [7.8, 4.6], [7.8, -2.8], [5.6, -2.8]], { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 2 });
    var rows = ['Entity Info', 'Materials', 'Components', 'Styles', 'Layers', 'Shadows', 'Scenes', 'Instructor'].map(function (n, i) { return S.text([6.7, 4.1 - i * 0.85], n, { size: 0.7 }); });
    S.step('Ba trục màu giao nhau tại gốc tọa độ: đỏ, xanh lá nằm trên mặt đất, xanh dương hướng lên.', [S.create(axes, { dur: 1.2 }), S.create(o, { delay: 0.6 }), S.write(ot, { delay: 1 }), S.create(box, { delay: 1.2 })]);
    S.step('Orbit: giữ nút lăn và kéo, góc nhìn xoay quanh mô hình. Vật không hề di chuyển, chỉ mắt ta đổi chỗ.', [S.fadeIn(t1), S.set(ang, { v: 125 }, { dur: 2.5, delay: 0.3 })]);
    S.step('Pan: giữ thêm Shift, khung nhìn trượt ngang dọc.', [S.fadeOut(t1, { dur: 0.3 }), S.fadeIn(t2, { delay: 0.3 }), S.set(ox, { v: -2 }, { dur: 1.6, delay: 0.5 }), S.set(oy, { v: -1.8 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Cuộn để zoom về phía con trỏ. Đặt trỏ lên đối tượng rồi mới cuộn.', [S.fadeOut(t2, { dur: 0.3 }), S.fadeIn(t3, { delay: 0.3 }), S.set(zm, { v: 1.2 }, { dur: 1.6, delay: 0.5 })]);
    S.step('Góc dưới phải là ô Measurements (VCB): đang dùng lệnh thì cứ gõ số rồi Enter.', [S.fadeOut(t3, { dur: 0.3 }), S.create(vcb), S.write(vt, { delay: 0.7 })]);
    S.step('Bên phải là Default Tray. Chỉ mở bảng đang cần, dùng xong đóng lại.', [S.fadeIn(tray), S.lag(rows.map(function (r) { return S.fadeIn(r); }), 0.15, 0.4)]);
  }
});
