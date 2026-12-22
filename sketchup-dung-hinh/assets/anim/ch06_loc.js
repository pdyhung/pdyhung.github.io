/* ch06_loc.js — Lọc mặt bằng: cô lập lớp tường và nét thấy, bít lỗ cửa, chép sang bản vẽ mới. */
GeoAnim.register('ch06_loc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var x0 = -6, x1 = 0, y0 = -2.5, y1 = 2;
    function seg(a, b, c, d, col, w) { return S.segment([a, b], [c, d], { color: col, width: w || 3 }); }
    var walls = [seg(x0, y1, x1, y1, K.yellow), seg(x0, y0, x0, y1, K.yellow), seg(x1, y0, x1, y1, K.yellow), seg(x0, y0, -4.6, y0, K.yellow), seg(-3.4, y0, -1.9, y0, K.yellow), seg(-0.9, y0, x1, y0, K.yellow), seg(-2.5, y0, -2.5, 0, K.yellow)];
    var seen = [seg(-1.4, 0.4, x1, 0.4, K.white, 2), seg(-1.4, 0.9, x1, 0.9, K.white, 2), seg(-1.4, 1.4, x1, 1.4, K.white, 2)];
    var furn = [S.polygon([[-5.4, 0.3], [-3.6, 0.3], [-3.6, 1.3], [-5.4, 1.3]], { color: K.blue, width: 2 }), S.circle([-4, -1.1], 0.6, { color: K.blue, width: 2 })];
    var dim = [seg(x0, -3.3, x1, -3.3, K.green, 2), S.tex([-3, -3.75], '8000', { color: K.green, size: 0.9 })];
    var txt = S.text([-2.9, 1.6], 'P. KHÁCH', { color: K.pink, size: 0.8 });
    var axis = [seg(-2.5, -4.2, -2.5, 3.2, K.orange, 1), seg(-7, -0.6, 1, -0.6, K.orange, 1)];
    var rest = furn.concat(dim, [txt], axis);
    var br = [seg(-4.6, y0, -3.4, y0, K.red, 5), seg(-1.9, y0, -0.9, y0, K.red, 5)];
    var mark = S.text([4.5, 2.6], 'LAYISO ▸ S ▸ Off', { color: K.yellow, size: 1 });
    var mark2 = S.text([4.5, 1.4], 'LINE bít lỗ cửa', { color: K.red, size: 0.95 });
    var file = S.polygon([[2, -3], [7, -3], [7, 0.4], [2, 0.4]], { color: K.teal, width: 2 });
    var fl = S.text([4.5, -3.6], 'bản vẽ mới → lưu DWG đời thấp', { color: K.teal, size: 0.75 });
    var copy = [[[2.4, 0], [6.6, 0]], [[2.4, -2.6], [2.4, 0]], [[6.6, -2.6], [6.6, 0]], [[2.4, -2.6], [6.6, -2.6]], [[4.6, -2.6], [4.6, -1.2]]].map(function (p) { return S.segment(p[0], p[1], { color: K.yellow, width: 3 }); });
    S.step('Bản CAD đầy đủ: tường, nét thấy, đồ nội thất, kích thước, chữ, trục.', [S.create(walls), S.create(seen, { delay: 0.5 }), S.create(rest, { delay: 1 })]);
    S.step('Gõ LAYISO, chọn Settings ▸ <b>Off</b>, rồi nhấp một nét tường và một nét thấy.', [S.write(mark), S.indicate(walls, { delay: 0.8 }), S.indicate(seen, { delay: 0.8 })]);
    S.step('Các lớp còn lại tắt hẳn. Chỉ còn tường và nét thấy.', [S.fadeOut(rest)]);
    S.step('Vẽ LINE ngang qua lỗ cửa để đường bao khép kín. Cửa sẽ đục lại sau.', [S.write(mark2), S.create(br, { delay: 0.5 })]);
    S.step('Ctrl+C, Ctrl+N, Ctrl+V sang bản vẽ mới. Bản gốc trả về nguyên trạng.', [S.create(file), S.create(copy, { delay: 0.5 })]);
    S.step('Lưu DWG đời thấp để SketchUp đọc được.', [S.write(fl), S.indicate(copy)]);
  }
});
