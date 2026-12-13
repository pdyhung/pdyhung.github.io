/* Hoạt hình ch01 bài 1: quy trình thiết kế kết cấu nhà phố và cách tính phí theo diện tích sàn */
GeoAnim.register('ch01_quy_trinh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var names = ['Hồ sơ KT, địa chất', 'Tiêu chí, vật liệu', 'Phương án kết cấu', 'Tải trọng, tổ hợp',
      'Mô hình ETABS 3D', 'Thiết kế cấu kiện', 'Móng: SAFE, cọc', 'Hồ sơ, thẩm tra'];
    var cols = [K.blue, K.blue, K.teal, K.orange, K.purple, K.green, K.green, K.yellow];
    var xs = [-5.4, -1.8, 1.8, 5.4];
    var box = [], lab = [], i;
    function rect(cx, cy, w, h) { return [[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h], [cx - w, cy + h]]; }
    for (i = 0; i < 8; i++) {
      var cx = xs[i % 4], cy = i < 4 ? 2.6 : -0.2;
      box.push(S.polygon(rect(cx, cy, 1.4, 0.7), { color: cols[i], fill: cols[i], fillOpacity: 0.16, width: 2.5 }));
      lab.push(S.text([cx, cy], (i + 1) + '. ' + names[i], { color: K.text, size: 0.72 }));
    }
    var arr = [];
    for (i = 0; i < 3; i++) arr.push(S.arrow([xs[i] + 1.45, 2.6], [xs[i + 1] - 1.45, 2.6], { color: K.muted, width: 2.5 }));
    for (i = 0; i < 3; i++) arr.push(S.arrow([xs[i] + 1.45, -0.2], [xs[i + 1] - 1.45, -0.2], { color: K.muted, width: 2.5 }));
    var elbow = S.polyline([[5.4, 1.9], [5.4, 1.2], [-5.4, 1.2]], { color: K.muted, width: 2.5 });
    var elbowA = S.arrow([-5.4, 1.2], [-5.4, 0.52], { color: K.muted, width: 2.5 });
    function grp(a, b) { var r = []; for (var k = a; k < b; k++) r.push(box[k], lab[k]); return r; }
    // sản phẩm đầu ra
    var dn = ['Bản vẽ kết cấu', 'Thuyết minh', 'Bản tính'], dx = [-4.4, 0, 4.4], dcol = [K.blue, K.green, K.orange];
    var docs = [], bus = S.polyline([[5.4, -0.9], [5.4, -1.5], [-4.4, -1.5]], { color: K.muted, width: 2.5 }), dar = [];
    for (i = 0; i < 3; i++) {
      docs.push(S.polygon(rect(dx[i], -2.8, 1.7, 0.7), { color: dcol[i], fill: dcol[i], fillOpacity: 0.16, width: 2.5 }));
      docs.push(S.text([dx[i], -2.8], dn[i], { color: K.text, size: 0.85 }));
      dar.push(S.arrow([dx[i], -1.5], [dx[i], -2.1], { color: K.muted, width: 2.5 }));
    }
    var intro = S.text([0, 4.35], 'Nhà phố 1 hầm + 3 tầng + hồ bơi: kỹ sư làm những việc gì?', { color: K.yellow, size: 0.95 });
    // phí thiết kế
    var A = 5 * 168 + 60, c20 = 20000, c15 = 15000;
    function dot(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    var m20 = A * c20, m15 = A * c15;
    var L20 = 12, L15 = L20 * m15 / m20;
    var tArea = S.tex([-7, 3.7], 'S = 5 \\times 168 + 60 = ' + A + '\\ \\text{m}^2', { color: K.blue, size: 1.1, anchor: 'left' });
    var t20 = S.text([-7, 1.7], 'Phí 20.000 đ/m²: $20\\,000 \\times ' + A + '$ = ' + dot(m20) + ' đ', { color: K.green, size: 0.9, anchor: 'left' });
    var b20 = S.polygon(rect(-7 + L20 / 2, 0.6, L20 / 2, 0.45), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var t15 = S.text([-7, -1.0], 'Phí 15.000 đ/m²: ' + dot(m15) + ' đ (ít hơn ' + dot(m20 - m15) + ' đ)', { color: K.red, size: 0.9, anchor: 'left' });
    var b15 = S.polygon(rect(-7 + L15 / 2, -2.1, L15 / 2, 0.45), { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 });
    var warn = S.text([0, -3.8], 'Rẻ quá thì không đủ để tính, vẽ và giải trình cho đúng', { color: K.yellow, size: 0.9 });
    var fin = S.text([0, -4.5], 'Hồ sơ đủ + đúng quy trình + giá hợp lý', { color: K.yellow, size: 1 });

    S.step('Anh Nhân muốn xây nhà phố. Kỹ sư kết cấu bắt đầu từ <b>hồ sơ đầu vào</b>: bản vẽ kiến trúc và khảo sát địa chất, rồi chọn <b>tiêu chí</b> (tiêu chuẩn, vật liệu).',
      [S.write(intro), S.lag(S.create(grp(0, 2)), 0.5, 1.2), S.create(arr[0], { delay: 1.8 })]);
    S.step('Tiếp theo chọn <b>phương án kết cấu</b> (dầm – sàn, khung, móng cọc) và tính <b>tải trọng, tổ hợp</b> ULS/SLS.',
      [S.fadeOut(intro, { dur: 0.4 }), S.create(arr[1]), S.lag(S.create(grp(2, 4)), 0.5, 0.4), S.create(arr[2], { delay: 1.2 })]);
    S.step('Dựng <b>mô hình ETABS 3D</b> cả hầm và hồ bơi mái, rồi thiết kế <b>cấu kiện</b>: sàn, dầm, cột, vách.',
      [S.create(elbow), S.create(elbowA, { delay: 0.5 }), S.lag(S.create(grp(4, 6)), 0.5, 0.6), S.create(arr[3], { delay: 1.4 }), S.create(arr[4], { delay: 1.6 })]);
    S.step('Cuối cùng là <b>móng</b> (SAFE, cọc là gối lò xo) rồi <b>lập hồ sơ</b> và đi qua thẩm tra.',
      [S.create(arr[5], { delay: 0.2 }), S.lag(S.create(grp(6, 8)), 0.5, 0.4)]);
    S.step('Sản phẩm giao cho chủ nhà gồm ba phần: <b>bản vẽ</b>, <b>thuyết minh</b> tính toán và <b>bản tính</b>.',
      [S.create(bus), S.lag(S.create(dar), 0.2, 0.4), S.lag(S.fadeIn(docs, { shift: [0, -0.3] }), 0.3, 0.6)]);
    S.step('Còn phí thiết kế? Tính theo <b>diện tích sàn</b>: 5 sàn $168\\ \\text{m}^2$ cộng $60\\ \\text{m}^2$ tầng hầm/mái, được $' + A + '\\ \\text{m}^2$.',
      [S.fadeOut([].concat(box, lab, arr, [elbow, elbowA, bus], dar, docs), { dur: 0.6 }), S.write(tArea, { delay: 0.8 })]);
    S.step('Với đơn giá $20\\,000$ đ/m², phí là ' + dot(m20) + ' đ: đủ thời gian cho mô hình, bản tính và bản vẽ.',
      [S.fadeIn(t20), S.create(b20, { delay: 0.5, dur: 1.4 })]);
    S.step('Nhận $15\\,000$ đ/m² thì chỉ còn ' + dot(m15) + ' đ: rẻ hơn ' + dot(m20 - m15) + ' đ nhưng không đủ để làm đúng, nhất là khi chủ nhà đòi thuyết minh, thẩm tra.',
      [S.fadeIn(t15), S.create(b15, { delay: 0.5, dur: 1.4 }), S.fadeIn(warn, { delay: 1.8 })]);
    S.step('<b>Tóm lại:</b> thu thập hồ sơ → tiêu chí → phương án → tải trọng → ETABS → cấu kiện → móng → hồ sơ. Giá phải tương xứng với khối lượng việc.',
      [S.fadeOut([tArea, warn], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
