/* Hoạt hình ch09 bài 4: khoảng cách giữa hai điểm trên mặt phẳng tọa độ */
GeoAnim.register('ch09_khoang_cach', {
  bbox: [-5, 8.5, 14, -3.5],
  grid: true, axes: 'numbers', gridStep: 1,
  build: function (S, K) {
    var ax = 1, ay = 2;
    var bx = S.value(5), by = S.value(5);
    var A = S.point([ax, ay], { color: K.blue, label: 'A(1;2)', labelDir: [-0.5, 0.5] });
    var B = S.point(function () { return [bx.s.v, by.s.v]; }, { color: K.red, label: 'B', labelDir: [0.3, 0.4] });
    var H = S.point(function () { return [bx.s.v, ay]; }, { color: K.white, r: 3, label: 'H', labelDir: [0.35, -0.4] });
    var AB = S.segment(A, B, { color: K.yellow, width: 4 });
    var AH = S.segment(A, H, { color: K.green, width: 3, dash: 8 }), HB = S.segment(H, B, { color: K.orange, width: 3, dash: 8 });
    var tri = S.polygon([A, H, B], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 1 });
    var rt = S.angle(A, H, B, { right: true, r: 0.4, color: K.white, width: 2 });
    var dx = function () { return Math.abs(bx.s.v - ax); }, dy = function () { return Math.abs(by.s.v - ay); };
    var lx = S.tex(function () { return [(ax + bx.s.v) / 2, ay + (by.s.v >= ay ? -0.55 : 0.55)]; }, function () { return S.fmt(dx(), 0) ; }, { color: K.green, size: 0.9 });
    var ly = S.tex(function () { return [bx.s.v + (bx.s.v >= ax ? 0.55 : -0.55), (ay + by.s.v) / 2]; }, function () { return S.fmt(dy(), 0); }, { color: K.orange, size: 0.9 });
    var lab = S.tex(function () { return [(ax + bx.s.v) / 2 - 0.5, (ay + by.s.v) / 2 + 0.6]; }, 'AB', { color: K.yellow, size: 0.9 });
    var q = S.polyline([[ax, ay], [5, ay], [5, 5]], { color: K.muted, width: 3 });
    var qt = S.tex([3, 1.1], '4 + 3 = 7 \\text{ ô}', { color: K.muted, size: 0.95 });
    var tx = 7.2;
    var f1 = S.tex([tx, 6.9], function () { return '\\Delta x = |x_B - x_A| = ' + S.fmt(dx(), 0); }, { color: K.green, size: 0.85, anchor: 'left' });
    var f2 = S.tex([tx, 5.7], function () { return '\\Delta y = |y_B - y_A| = ' + S.fmt(dy(), 0); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var f3 = S.tex([tx, 4.3], function () { return 'AB^2 = ' + S.fmt(dx(), 0) + '^2 + ' + S.fmt(dy(), 0) + '^2 = ' + S.fmt(dx() * dx() + dy() * dy(), 0); }, { color: K.white, size: 0.85, anchor: 'left' });
    var f4 = S.tex([tx, 3.0], function () { return 'AB = ' + S.fmt(Math.sqrt(dx() * dx() + dy() * dy()), 2); }, { color: K.yellow, size: 1.1, anchor: 'left' });
    var circ = S.circle([ax, ay], 5, { color: K.purple, width: 2.5 });
    var gen = S.tex([4.5, -2.4], 'AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}', { color: K.yellow, size: 1.1 });
    var ph = Math.atan2(3, 4);

    S.step('Nhà bạn ở $A(1; 2)$, trường ở $B(5; 5)$ trên lưới ô vuông, mỗi ô dài 1 km. Đường chim bay là đoạn thẳng $AB$.',
      [S.create(A), S.create(B, { delay: 0.5 }), S.create(AB, { delay: 1 })]);
    S.step('Đi theo đường ô bàn cờ: sang phải 4 ô rồi lên 3 ô, hết $7$ km. Đường chim bay chắc ngắn hơn. Bao nhiêu?',
      [S.create(q, { dur: 1.5 }), S.write(qt, { delay: 1.2 })]);
    S.step('Hai đoạn ngang và đứng gặp nhau ở $H$ tạo <b>tam giác vuông</b> $AHB$, cạnh huyền chính là $AB$.',
      [S.fadeOut([q, qt], { dur: 0.4 }), S.fadeIn(H, { delay: 0.4 }), S.create([AH, HB], { delay: 0.5 }), S.create(tri, { delay: 0.5 }), S.create(rt, { delay: 1.2 }),
       S.write(lx, { delay: 1.3 }), S.write(ly, { delay: 1.5 })]);
    S.step('Áp dụng Pythagore: $AB^2 = 4^2 + 3^2 = 25$, vậy $AB = 5$ km, ngắn hơn $7$ km.',
      [S.write(f1), S.write(f2, { delay: 0.6 }), S.write(f3, { delay: 1.4 }), S.write(f4, { delay: 2.2 }), S.write(lab, { delay: 2.2 })]);
    S.step('Kéo $B$ sang vị trí khác: các độ dài hai cạnh góc vuông và $AB$ tự cập nhật theo cùng một cách tính.',
      [S.set(bx, { v: 7 }, { dur: 2 }), S.set(by, { v: 6 }, { dur: 2 }), S.set(bx, { v: 4 }, { dur: 2, delay: 2.4 }), S.set(by, { v: 0 }, { dur: 2, delay: 2.4 })], { wait: 0.5 });
    S.step('Nếu $B$ ở bên trái, hiệu tọa độ có thể âm, nhưng ta lấy giá trị tuyệt đối (hoặc bình phương) nên độ dài luôn dương.',
      [S.set(bx, { v: -2 }, { dur: 2.5 }), S.set(by, { v: -1 }, { dur: 2.5 })], { wait: 0.8 });
    S.step('Tập hợp các điểm $B$ cách $A$ đúng $5$ đơn vị là <b>đường tròn</b> tâm $A$ bán kính $5$.',
      [S.set(bx, { v: 5 }, { dur: 1.5 }), S.set(by, { v: 5 }, { dur: 1.5 }), S.create(circ, { delay: 1, dur: 1.6 })]);
    S.step('Cho $B$ chạy quanh đường tròn: $\\Delta x$ và $\\Delta y$ thay đổi liên tục, nhưng $\\Delta x^2 + \\Delta y^2$ luôn bằng $25$.',
      [S.tween(function (t) { var p = ph + t * 2 * Math.PI; bx.s.v = ax + 5 * Math.cos(p); by.s.v = ay + 5 * Math.sin(p); }, { dur: 7, ease: 'linear' })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> khoảng cách giữa $A(x_A; y_A)$ và $B(x_B; y_B)$ là công thức dưới đây, chính là định lý Pythagore trong tam giác $AHB$.',
      [S.fadeOut(circ, { dur: 0.5 }), S.write(gen, { delay: 0.5 }), S.indicate(gen, { delay: 1.8, dur: 1.2 })], { wait: 1.5 });
  }
});
