/* ch04_an_lop.js — Ẩn ở lớp nào thì hiện ở đúng lớp đó (sơ đồ khung lồng nhau). */
GeoAnim.register('ch04_an_lop', {
  bbox: [-8, 5.2, 8, -4.8],
  build: function (S, K) {
    function box(x0, y0, x1, y1, col) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: col, fill: col, fillOpacity: 0.06, width: 3 }); }
    var A = box(-7, -4, 7, 3.8, K.blue), B = box(-4.8, -3, 4.8, 2.4, K.green), C = box(-2.6, -2, 2.6, 1, K.purple);
    var la = S.text([-6.7, 4.4], 'Ngoài cùng (mô hình)', { color: K.blue, anchor: 'left' });
    var lb = S.text([-4.5, 1.8], 'Component Tầng 2', { color: K.green, anchor: 'left' });
    var lc = S.text([-2.3, 0.4], 'Component Lan can', { color: K.purple, anchor: 'left' });
    var obj = S.polygon([[-0.7, -1.4], [0.7, -1.4], [0.7, -0.5], [-0.7, -0.5]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.8 });
    var ghost = S.polygon([[-0.7, -1.4], [0.7, -1.4], [0.7, -0.5], [-0.7, -0.5]], { color: K.yellow, dash: 7 });
    var k = S.text([1.1, -0.95], 'K', { color: K.yellow, size: 1.3, anchor: 'left' });
    var z1 = S.text([5.2, 3.2], 'Z ✗', { color: K.red, size: 1.2 });
    var z2 = S.text([3.6, 1.7], 'Z ✗', { color: K.red, size: 1.2 });
    var z3 = S.text([1.8, -0.95], 'Z ✓', { color: K.green, size: 1.2 });
    var rule = S.text([0, -4.55], 'Ẩn ở lớp nào thì hiện ở đúng lớp đó', { color: K.yellow });
    S.step('Component lồng nhau giống các túi lồng nhau: mô hình chứa Tầng 2, Tầng 2 chứa Lan can.', [S.create(A), S.create(B, { delay: 0.4 }), S.create(C, { delay: 0.8 }), S.fadeIn([la, lb, lc], { delay: 1.2 })]);
    S.step('Đang ở trong Lan can, chọn thanh tay vịn (màu vàng) rồi nhấn K: nó bị ẩn ở lớp này.', [S.create(obj), S.write(k, { delay: 0.8 }), S.hide(obj), S.create(ghost, { delay: 1.4 })]);
    S.step('Thoát hết ra ngoài cùng và nhấn Z. Không có gì hiện lại: Z chỉ xét lớp đang đứng.', [S.fadeOut(k), S.fadeIn(z1, { scale: 0.4 }), S.indicate(A, { color: K.red })]);
    S.step('Vào Tầng 2 rồi nhấn Z: vẫn chưa thấy. Vật bị ẩn còn nằm sâu hơn một lớp.', [S.fadeIn(z2, { scale: 0.4 }), S.indicate(B, { color: K.red })]);
    S.step('Vào đúng Lan can, nơi đã ẩn, rồi nhấn Z: thanh tay vịn hiện lại.', [S.fadeIn(z3, { scale: 0.4 }), S.indicate(C, { color: K.green }), S.fadeOut(ghost, { delay: 0.4 }), S.fadeIn(obj, { delay: 0.6 })]);
    S.step('Không nhớ đã ẩn ở đâu? Bật Shift+H, thấy khung nét đứt nằm trong component nào thì vào đó rồi Z.', [S.write(rule), S.indicate(obj)]);
  }
});
