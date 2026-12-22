/* ch10_quy_trinh.js — Đồ án 1: từ nét CAD đến khối nhà phố hai mặt tiền. */
GeoAnim.register('ch10_quy_trinh', {
  bbox: [-8, 5.6, 8, -4.8],
  build: function (S, K) {
    var W = 3, D = 5, H = 1.3;
    function P(x, y, z) { return [-2.6 + x * 0.95 + y * 0.62, -3.4 - x * 0.18 + y * 0.42 + z * 0.92]; }
    function poly(pts, fill, op, col) { return S.polygon(pts.map(function (p) { return P(p[0], p[1], p[2]); }), { color: col || K.white, fill: fill, fillOpacity: op, width: 2 }); }
    function front(x0, x1, z0, z1, fill, op, col) { return poly([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], fill, op, col); }
    function side(y0, y1, z0, z1, fill, op, col) { return poly([[W, y0, z0], [W, y1, z0], [W, y1, z1], [W, y0, z1]], fill, op, col); }
    var cad = [S.polyline([P(0.45, 0, 0), P(3, 0, 0), P(3, 5, 0), P(0, 5, 0), P(0, 0, 0)], { color: K.yellow, width: 2.5 }),
      S.polyline([P(0.25, 0.25, 0), P(2.75, 0.25, 0), P(2.75, 4.75, 0), P(0.25, 4.75, 0), P(0.25, 0.25, 0)], { color: K.yellow, width: 2 })];
    var gap = S.circle(P(0.22, 0, 0), 0.38, { color: K.red, width: 3 });
    var fix = S.segment(P(0, 0, 0), P(0.45, 0, 0), { color: K.green, width: 5 });
    var floor = poly([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]], K.grey, 0.35, K.muted);
    var elevF = S.polyline([P(0, -1.6, 0), P(W, -1.6, 0), P(W, -1.6, 4 * H), P(0, -1.6, 4 * H), P(0, -1.6, 0)], { color: K.orange, width: 2, dash: 8 });
    var levels = [1, 2, 3].map(function (i) { return S.segment(P(0, -1.6, i * H), P(W, -1.6, i * H), { color: K.orange, width: 2, dash: 8 }); });
    var elevS = S.polyline([P(W + 1.6, 0, 0), P(W + 1.6, D, 0), P(W + 1.6, D, 4 * H), P(W + 1.6, 0, 4 * H), P(W + 1.6, 0, 0)], { color: K.orange, width: 2, dash: 8 });
    var posts = [0, 1, 2, 3].map(function (j) { return S.segment(P(j * W / 3, 0, 4 * H), P(j * W / 3, 0, 4 * H + 0.4), { color: K.green, width: 2 }); })
      .concat([1, 2, 3, 4, 5].map(function (j) { return S.segment(P(W, j * D / 5, 4 * H), P(W, j * D / 5, 4 * H + 0.4), { color: K.green, width: 2 }); }));
    function storey(i, col) {
      var z = i * H, a = [front(0, W, z, z + H, col, 0.55), side(0, D, z, z + H, col, 0.3)];
      [0.35, 1.75].forEach(function (x) { a.push(front(x, x + 0.9, z + 0.35, z + 1.0, K.teal, 0.85)); });
      [0.5, 2.0, 3.5].forEach(function (y) { a.push(side(y, y + 0.9, z + 0.35, z + 1.0, K.teal, 0.85)); });
      return a;
    }
    var s0 = storey(0, K.blue), s1 = storey(1, K.purple), s2 = storey(2, K.purple), s3 = storey(3, K.purple);
    var roof = [poly([[0, 0, 4 * H], [W, 0, 4 * H], [W, D, 4 * H], [0, D, 4 * H]], K.green, 0.6)];
    var rail = [S.polyline([P(0, 0, 4 * H + 0.4), P(W, 0, 4 * H + 0.4), P(W, D, 4 * H + 0.4)], { color: K.green, width: 3 })];
    var l1 = S.text([5.6, 3.6], 'mặt tiền chính', { color: K.muted, size: 0.8 });
    var l2 = S.text([5.6, 2.9], '+ mặt tiền bên', { color: K.muted, size: 0.8 });
    var txt = S.tex([5.7, 1.4], 'h = 3{,}9 + 3\\times 3{,}3 = ' + S.fmt(3.9 + 3 * 3.3, 1) + '\\ m', { color: K.green, size: 0.75 });
    S.step('Mở bản CAD đã lọc: chỉ giữ mặt bằng, mặt đứng, mặt cắt; phá block, xóa ghi chú và kích thước.', [S.create(cad, { dur: 1.4 })]);
    S.step('Import vào SketchUp (đơn vị mm). Chạy dò hở: một góc <b>chưa nối</b> nên không phủ được mặt.', [S.create(gap)]);
    S.step('Vá điểm hở rồi phủ mặt. Mặt sàn hiện ra, chỉ khi đó mới Push/Pull được.', [S.create(fix), S.fadeOut(gap, { delay: 0.6 }), S.fadeIn(floor, { delay: 0.9 })]);
    S.step('Xoay mặt đứng cho đứng lên, đặt quanh mặt bằng và đưa về <b>cùng cốt</b> sàn.', [S.create(elevF, { dur: 1.2 }), S.create(elevS, { dur: 1.2, delay: 0.4 }), S.create(levels, { delay: 0.8 })]);
    S.step('Push/Pull tường tầng 1 đến đáy dầm, đục cửa theo cao độ trên mặt đứng. Hai mặt tiền đều có cửa.', [S.fadeOut(elevF), S.fadeOut(elevS), S.fadeOut(levels), S.fadeIn(s0, { delay: 0.6, shift: [0, -0.6] }), S.write(l1, { delay: 1 }), S.write(l2, { delay: 1.5 })]);
    S.step('Tầng điển hình: làm một <b>component</b>, rồi Move + Ctrl copy lên đúng bước bằng chiều cao tầng.', [S.fadeIn(s1, { shift: [0, -1] }), S.fadeIn(s2, { delay: 0.7, shift: [0, -1] }), S.fadeIn(s3, { delay: 1.4, shift: [0, -1] })]);
    S.step('Thêm sân thượng, lan can. Ví dụ tầng 1 cao 3,9 m, ba tầng trên cao 3,3 m.', [S.fadeIn(roof), S.create(rail, { delay: 0.6 }), S.create(posts, { delay: 0.8 }), S.write(txt, { delay: 1.2 })]);
    S.step('Cuối cùng kiểm tra mặt trái, nét thừa, chia Layer, lưu bản. Đó là bài cuối chương.', [S.indicate(s0)]);
  }
});
