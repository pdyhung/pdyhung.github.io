/* ch04_loai_tru.js — Gom cạnh, mặt rời bằng phương pháp loại trừ. */
GeoAnim.register('ch04_loai_tru', {
  bbox: [-8, 5, 8, -4.8],
  build: function (S, K) {
    var com = [], grp = [], edges = [], faces = [], i;
    for (i = 0; i < 6; i++) com.push(S.polygon(rect(-7 + i * 2.4, 1.2, 1.5, 1.2), { color: K.orange, fill: K.orange, fillOpacity: 0.7 }));
    for (i = 0; i < 4; i++) grp.push(S.polygon(rect(-6 + i * 3.4, -0.6, 1.8, 1.1), { color: K.teal, fill: K.teal, fillOpacity: 0.6 }));
    for (i = 0; i < 4; i++) edges.push(S.segment([-7 + i * 4, -2.2], [-5.6 + i * 4, -1.5], { color: K.white, width: 4 }));
    for (i = 0; i < 3; i++) faces.push(S.polygon([[-5 + i * 4.2, -3.6], [-3.4 + i * 4.2, -3.6], [-2.8 + i * 4.2, -2.7], [-4.4 + i * 4.2, -2.7]], { color: K.white, fill: K.grey, fillOpacity: 0.6 }));
    function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
    var lc = S.text([-7, 3.1], 'Component', { color: K.orange, anchor: 'left' }), lg = S.text([2.8, 0.85], 'Group', { color: K.teal, anchor: 'left' });
    var sel = S.polygon(rect(-7.6, -4, 15.2, 7.6), { color: K.blue, width: 4, dash: 10 });
    var cap = S.text([0, 4.4], 'Quét chọn cả vùng', { color: K.blue });
    var cap2 = S.text([0, 4.4], 'Deselect Edges, rồi Deselect Faces', { color: K.yellow });
    var cap3 = S.text([0, 4.4], 'Hide: còn lại đúng phần rời', { color: K.green });
    var box = S.polygon(rect(-7.4, -3.9, 14.8, 2.7), { color: K.green, width: 4 });
    S.step('Một tầng nhà lẫn component, group và cả cạnh, mặt rời. Nhấp ba lần chỉ gom được từng mảng dính nhau.', [S.fadeIn(com.concat(grp)), S.create(edges, { delay: 0.5 }), S.fadeIn(faces, { delay: 0.8 }), S.fadeIn([lc, lg])]);
    S.step('Bước 1: quét chọn cả vùng cần kiểm tra.', [S.create(sel), S.write(cap)]);
    S.step('Bước 2 và 3: bỏ chọn hết cạnh, rồi hết mặt. Chỉ còn group và component trong vùng chọn.', [S.fadeOut(cap), S.write(cap2), S.set(edges, { color: K.muted }), S.set(faces, { fillOpacity: 0.15, color: K.muted, delay: 0.8 }), S.indicate(com, { delay: 1.4 }), S.indicate(grp, { delay: 1.4 })]);
    S.step('Bước 4: Hide. Mọi group và component biến mất.', [S.fadeOut(com.concat(grp).concat([sel, lc, lg])), S.fadeOut(cap2), S.write(cap3, { delay: 0.6 })]);
    S.step('Bước 5: quét chọn thứ còn lại, tạo group (Ctrl+G, phím của khóa) để sửa riêng.', [S.set(edges, { color: K.yellow }), S.set(faces, { color: K.yellow, fillOpacity: 0.55 }), S.create(box, { delay: 0.6 })]);
    S.step('Nhấn Z hiện lại tất cả: mô hình sạch, mọi thứ rời đã nằm trong một group.', [S.fadeIn(com.concat(grp)), S.fadeOut(cap3)]);
  }
});
