/* Đẩy trồi: đất hai bên hố đè xuống, sét dưới đáy bị ép chảy vào hố */
GeoAnim.register('ch02_day_troi_ho_dao', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var g = 2.5, b = 0.3;
    var soil = S.polygon([[-8, g], [8, g], [8, -5], [-8, -5]], { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 2 });
    var pit = S.polygon([[-8, g], [-3, g], [-3, b], [3, b], [3, g], [8, g], [8, -5], [-8, -5]], { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 3 });
    var wl = S.segment([-3, g + 0.3], [-3, -0.8], { color: K.grey, width: 6 }), wr = S.segment([3, g + 0.3], [3, -0.8], { color: K.grey, width: 6 });
    var wa = [-6.2, -4.8].map(function (x) { return S.arrow([x, g + 1.4], [x, g + 0.15], { color: K.orange, width: 4 }); }).concat([4.8, 6.2].map(function (x) { return S.arrow([x, g + 1.4], [x, g + 0.15], { color: K.orange, width: 4 }); }));
    var tw = S.tex([-5.5, 4.55], '\\gamma H + q', { color: K.orange, size: 1.0 });
    var arc = S.arc([0, b], 3, 180, 360, { color: K.red, width: 4, dash: 8 });
    var up = [-1.8, 0, 1.8].map(function (x) { return S.arrow([x, b - 0.1], [x, b + 0.9], { color: K.yellow, width: 4 }); });
    var tu = S.tex([0, 2.2], '\\text{đáy hố bị đẩy trồi}', { color: K.yellow, size: 1.0 });
    var su = S.tex([0, -3.35], 's_u:\\ \\text{sức chống cắt của sét yếu}', { color: K.teal, size: 1.0 });
    var fm = S.tex([0, -4.4], 'F = \\dfrac{5{,}7\\,s_u}{\\gamma H + q - s_u H/B\'}', { color: K.yellow, size: 1.05 });
    S.step('Nền là sét yếu bão hòa. Ta kiểm tra bằng ứng suất tổng với sức chống cắt không thoát nước $s_u$.', [S.create(soil)]);
    S.step('Đào hố. Đất dưới đáy hố không còn bị đè từ trên.', [S.fadeOut(soil), S.fadeIn(pit), S.create([wl, wr], { delay: 0.5 })]);
    S.step('Hai bên hố, cột đất cao $H$ và tải mặt $q$ đè xuống: $\\gamma H + q$.', [S.lag(wa.map(function (a) { return S.create(a); }), 0.15), S.write(tw, { delay: 0.6 })]);
    S.step('Nếu sét yếu, đất bị ép chảy theo mặt trượt cong vào hố.', [S.create(arc, { dur: 1.6 })]);
    S.step('Đáy hố bị đẩy trồi lên.', [S.lag(up.map(function (a) { return S.create(a); }), 0.2), S.write(tu, { delay: 0.6 })]);
    S.step('Chống lại bằng sức chống cắt $s_u$ dọc mặt trượt và dọc mặt thẳng đứng bên tường.', [S.write(su), S.indicate(arc, { delay: 0.5 })]);
    S.step('Hệ số an toàn Terzaghi so sánh hai bên. $F$ nhỏ hơn 1 thì đáy hố trồi.', [S.write(fm), S.indicate(fm, { delay: 0.8 })], { wait: 1.5 });
  }
});
