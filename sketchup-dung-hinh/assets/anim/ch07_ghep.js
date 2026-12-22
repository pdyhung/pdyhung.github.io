/* ch07_ghep.js — Bốn việc khi ghép công trình vào ảnh: nền, đường chân trời, tỉ lệ, hướng bóng. */
GeoAnim.register('ch07_ghep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sky = S.polygon([[-7.5, 0], [7.5, 0], [7.5, 4], [-7.5, 4]], { width: 0, fill: K.blue, fillOpacity: 0.25 });
    var road = S.polygon([[-7.5, -3.4], [7.5, -3.4], [7.5, 0], [-7.5, 0]], { width: 0, fill: K.grey, fillOpacity: 0.35 });
    var blds = [S.polygon([[-7.5, 0], [-5.4, 0], [-5.4, 3.3], [-7.5, 3.3]], { color: K.grey, fill: K.grey, fillOpacity: 0.6, width: 1 }), S.polygon([[5.4, 0], [7.5, 0], [7.5, 2.6], [5.4, 2.6]], { color: K.grey, fill: K.grey, fillOpacity: 0.6, width: 1 })];
    var man = [S.segment([-3.6, -2.4], [-3.6, -0.8], { color: K.white, width: 9 }), S.point([-3.6, -0.5], { color: K.white, r: 9 })];
    var mt = S.text([-3.6, -2.9], 'người 1,7 m', { size: 0.75 });
    var msh = S.segment([-3.6, -2.4], [-2.4, -2.9], { color: K.yellow, width: 6 });
    var hor = S.segment([-7.5, 0], [7.5, 0], { color: K.yellow, width: 2.5, dash: 9 });
    var ht = S.text([-1.9, 0.35], 'đường chân trời', { color: K.yellow, size: 0.75 });
    var house = S.polygon([[0, -1.4], [4.4, -1.4], [4.4, 3], [2.2, 4], [0, 3]], { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 2.5 });
    var sh = S.polygon([[0, -1.4], [-1.6, -0.9], [2.8, -0.9], [4.4, -1.4]], { color: K.red, fill: K.red, fillOpacity: 0.5, width: 1 });
    var cap = S.text([0, -4.3], 'Watermark kiểu Background: ảnh nằm sau mô hình', { size: 0.85, color: K.teal });
    S.step('Thêm ảnh hiện trạng làm <b>watermark</b> kiểu Background: ảnh luôn nằm sau mô hình.', [S.fadeIn([sky, road].concat(blds)), S.create(man, { delay: 0.6 }), S.write(mt, { delay: 0.9 }), S.create(msh, { delay: 1 }), S.write(cap, { delay: 0.8 })]);
    S.step('Đặt công trình vào chỗ trống. Lúc đầu nó quá lớn và đứng lơ lửng.', [S.fadeIn(house, { shift: [0, 1] })]);
    S.step('Xoay, zoom máy ảnh cho đường chân trời của mô hình trùng với của ảnh.', [S.create(hor), S.write(ht), S.indicate(hor)]);
    S.step('So với người trong ảnh để chỉnh cỡ: công trình 3 m phải cao gần gấp đôi người 1,7 m.', [S.transform(house, [[0.6, -2.4], [4.2, -2.4], [4.2, 0.7], [2.4, 1.3], [0.6, 0.7]], { dur: 2 })]);
    S.step('Bật Shadows: lúc đầu bóng đổ ngược hướng với bóng người trong ảnh.', [S.transform(sh, [[0.6, -2.4], [-1, -2.9], [2.6, -2.9], [4.2, -2.4]], { dur: 0.01 }), S.fadeIn(sh, { delay: 0.1 }), S.indicate(msh, { delay: 0.8 })]);
    S.step('Chỉnh ngày, giờ và hướng Bắc cho bóng cùng hướng. Lúc này ảnh ghép mới thuyết phục.', [S.transform(sh, [[0.6, -2.4], [2.2, -3.0], [5.8, -3.0], [4.2, -2.4]], { dur: 2 })]);
  }
});
