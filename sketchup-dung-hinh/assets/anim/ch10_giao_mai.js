/* ch10_giao_mai.js — Đồ án 2: mái đua, độ dốc, rồi giao mái phụ vào mái chính (mặt cắt và mặt bằng mái). */
GeoAnim.register('ch10_giao_mai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    // Mặt cắt: nhà sâu 8 m (nửa nhịp 4 m), dốc 60 %, đua 0,6 m. Tỉ lệ 1 đv = 1 m.
    var y0 = -3.4, x0 = -5.6, i = 0.6, a = 0.6, D = 8, Hw = 1.8;
    var cx = x0 + D / 2;
    function X(y) { return x0 + y; }
    var wall = S.polygon([[X(0), y0], [X(D), y0], [X(D), y0 + Hw], [X(0), y0 + Hw]], { color: K.white, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var tri = S.polyline([[X(0), y0 + Hw], [cx, y0 + Hw + D / 2 * i], [X(D), y0 + Hw]], { color: K.blue, width: 4 });
    var ov = [S.segment([X(0), y0 + Hw], [X(-a), y0 + Hw - a * i], { color: K.yellow, width: 5 }), S.segment([X(D), y0 + Hw], [X(D + a), y0 + Hw - a * i], { color: K.yellow, width: 5 })];
    var run = S.segment([X(0), y0 + Hw], [cx, y0 + Hw], { color: K.green, width: 2, dash: 8 });
    var rise = S.segment([cx, y0 + Hw], [cx, y0 + Hw + D / 2 * i], { color: K.orange, width: 3 });
    var tRun = S.tex([(X(0) + cx) / 2, y0 + Hw - 0.4], '4\\ m', { color: K.green, size: 0.85 });
    var tRise = S.tex([cx + 0.9, y0 + Hw + 0.9], '4 \\times 0{,}6 = 2{,}4\\ m', { color: K.orange, size: 0.85 });
    var tOv = S.tex([X(-a) - 0.2, y0 + Hw - a * i - 0.45], '\\text{đua }0{,}6', { color: K.yellow, size: 0.85 });
    // Mặt bằng mái phụ (bên phải)
    var ox = 0, oy = -0.6, s = 1.05;
    function P(x, y) { return [ox + x * s, oy + y * s]; }
    var main = S.polygon([P(-4.6, -0.6), P(4.6, -0.6), P(4.6, 4), P(-4.6, 4)], { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 2 });
    var sub = S.polygon([P(-2.6, -2.1), P(2.6, -2.1), P(2.6, -0.6), P(0, 2), P(-2.6, -0.6)], { color: K.purple, fill: K.purple, fillOpacity: 0.45, width: 2 });
    var subR = S.segment(P(0, -2.1), P(0, 2), { color: K.white, width: 2 });
    var val = [S.segment(P(-2.6, -0.6), P(0, 2), { color: K.red, width: 5 }), S.segment(P(2.6, -0.6), P(0, 2), { color: K.red, width: 5 })];
    var tMain = S.text(P(0, 4.6), 'Mặt bằng mái', { color: K.muted, size: 0.8 });
    var tVal = S.text(P(0, -2.8), 'giao mái (xối) màu đỏ', { color: K.red, size: 0.8 });
    S.step('Mặt cắt ngang nhà: tường cao, nhịp 8 m. Mái chính đặt trên đỉnh tường.', [S.create(wall), S.create(tri, { delay: 0.6, dur: 1.2 })]);
    S.step('Độ dốc 60 % nghĩa là đi ngang 1 m thì lên 0,6 m. Nửa nhịp 4 m cho đỉnh mái cao thêm 2,4 m.', [S.create(run), S.create(rise, { delay: 0.6 }), S.write(tRun, { delay: 0.4 }), S.write(tRise, { delay: 1.2 })]);
    S.step('Mái <b>đua</b> khỏi tường, ví dụ 600 mm. Mép mái tụt xuống 0,6 × 0,6 = 0,36 m so với đỉnh tường.', [S.create(ov), S.write(tOv, { delay: 0.8 })]);
    S.step('Nhìn từ trên: mái chính là hai mặt dốc. Đây là một nửa mái, phía trước nhà.', [S.fadeOut([wall, tri, run, rise, tRun, tRise, tOv].concat(ov)), S.create(main, { delay: 0.8 }), S.write(tMain, { delay: 1.2 })]);
    S.step('Mái phụ nhô ra phía trước, cùng độ dốc. Phải <b>kéo dài vào trong</b> cho đến khi xuyên qua mái chính.', [S.create(sub, { dur: 1.2 }), S.create(subR, { delay: 0.8 })]);
    S.step('Lấy giao khối (Intersect Faces), xóa phần thừa. Cùng độ dốc nên đường xối chạy chéo 45° trên mặt bằng.', [S.create(val), S.write(tVal, { delay: 0.8 }), S.indicate(sub, { delay: 0.8 })]);
    S.step('Kiểm tra: xoay mọi phía, không còn khe hở, không còn mặt xuyên vào trong.', [S.indicate(val)]);
  }
});
