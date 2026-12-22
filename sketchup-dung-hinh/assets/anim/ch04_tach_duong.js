/* ch04_tach_duong.js — Tách con đường dính liền địa hình: chia đoạn, group, ẩn dần, gom thành một component. */
GeoAnim.register('ch04_tach_duong', {
  bbox: [-8, 5, 8, -4.6],
  build: function (S, K) {
    function yr(x) { return 1.2 * Math.sin(x * 0.65) - 0.2; }
    function band(a, b, o) { var up = [], dn = [], n = Math.round((b - a) / 0.1); for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n; up.push([x, yr(x) + 0.6]); dn.unshift([x, yr(x) - 0.6]); } return S.polygon(up.concat(dn), o); }
    var land = S.polygon([[-7.4, -3.4], [7.4, -3.4], [7.4, 3.2], [-7.4, 3.2]], { color: K.green, fill: K.green, fillOpacity: 0.18 });
    var all = band(-7.4, 7.4, { color: K.white, fill: K.grey, fillOpacity: 0.55 });
    var cols = [K.blue, K.orange, K.purple], edges = [-7.4, -2.5, 2.4, 7.4];
    var seg = cols.map(function (c, i) { return band(edges[i], edges[i + 1], { color: c, fill: c, fillOpacity: 0.7 }); });
    var cuts = [edges[1], edges[2]].map(function (x) { return S.segment([x, yr(x) + 1.1], [x, yr(x) - 1.1], { color: K.yellow, width: 4 }); });
    var t1 = S.text([0, 4.3], 'Nhấp 3 lần: chọn cả địa hình lẫn đường, vì chúng dính nhau', { color: K.red, size: 0.85 });
    var t2 = S.text([0, 4.3], 'Thứ còn chắn tầm nhìn: group trước rồi K', { color: K.yellow, size: 0.85 });
    var t3 = S.text([0, 4.3], 'Gom các đoạn thành MỘT component “Đường”', { color: K.green, size: 0.85 });
    var done = band(-7.4, 7.4, { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 4 });
    S.step('Địa hình dựng không group: con đường nằm lẫn trong nó.', [S.create(land), S.create(all, { delay: 0.6 })]);
    S.step('Bấm ba lần là chọn cả khối: chưa tách được gì.', [S.write(t1), S.indicate(all), S.indicate(land)]);
    S.step('Chia con đường thành từng đoạn tại chỗ chuyển tiếp dễ nhận.', [S.fadeOut(t1), S.create(cuts)]);
    S.step('Chọn đủ cả mặt lẫn cạnh của đoạn đầu rồi tạo group.', [S.fadeIn(seg[0]), S.write(t2, { delay: 0.5 })]);
    S.step('Ẩn đoạn vừa group (K) để lộ đoạn sau, rồi lặp lại. Sau mỗi đoạn, bấm ba lần kiểm tra còn dính không.', [S.fadeOut(seg[0], { delay: 0.3 }), S.fadeIn(seg[1], { delay: 1 }), S.fadeOut(seg[1], { delay: 2.2 }), S.fadeIn(seg[2], { delay: 2.8 })]);
    S.step('Hiện lại (Z) và gom ba đoạn thành một component: con đường đã là đối tượng riêng.', [S.fadeOut([t2].concat(cuts)), S.fadeOut(all), S.fadeIn(seg[0]), S.fadeIn(seg[1]), S.fadeOut(seg, { delay: 1.4 }), S.fadeIn(done, { delay: 1.5 }), S.write(t3, { delay: 1.5 })]);
    S.step('Kiểm tra bằng cách cô lập: chỉ còn đường, không kéo theo địa hình.', [S.fadeOut(land), S.indicate(done, { color: K.green })]);
  }
});
