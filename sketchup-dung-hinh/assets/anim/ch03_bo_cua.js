/* ch03_bo_cua.js — Trình tự dựng bộ cửa trên tường. */
GeoAnim.register('ch03_bo_cua', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var wall = rect(-6, -3, 6, 3, { color: K.white, fill: K.grey, fillOpacity: 0.45, width: 2 });
    var hole = rect(-2, -3, 2, 1.8, { color: K.red, fill: '#14161c', fillOpacity: 1, width: 3 });
    var frame = S.polygon([[-2, -3], [-1.7, -3], [-1.7, 1.5], [1.7, 1.5], [1.7, -3], [2, -3], [2, 1.8], [-2, 1.8]], { color: K.white, fill: K.orange, fillOpacity: 0.9, width: 2 });
    var sh = S.value(0);
    function leaf(x0, x1, dx, col) { return S.polygon(function () { var d = dx(); return [[x0 + d, -3], [x1 + d, -3], [x1 + d, 1.5], [x0 + d, 1.5]]; }, { color: K.white, fill: col, fillOpacity: 0.55, width: 2 }); }
    var zero = function () { return 0; };
    var left = leaf(-1.7, 0, zero, K.blue);
    var glassL = rect(-1.35, -2.4, -0.35, 0.9, { color: K.white, fill: K.teal, fillOpacity: 0.85, width: 2 });
    var right = leaf(-1.7, 0, function () { return sh.s.v; }, K.blue);
    var glassR = S.polygon(function () { return [[-1.35 + sh.s.v, -2.4], [-0.35 + sh.s.v, -2.4], [-0.35 + sh.s.v, 0.9], [-1.35 + sh.s.v, 0.9]]; }, { color: K.white, fill: K.teal, fillOpacity: 0.85, width: 2 });
    var kL = S.point([-0.2, -0.8], { color: K.yellow, r: 6 }), kR = S.point([0.2, -0.8], { color: K.yellow, r: 6 });
    var box = rect(-2.25, -3.15, 2.25, 2.05, { color: K.yellow, width: 4, dash: 10 });
    var name = S.text([0, 2.6], 'Component “bộ cửa”', { color: K.yellow });
    var t = S.text([0, 4.3], 'Tường', { color: K.white });
    S.step('Dựng tường, vẽ lỗ cửa rồi đẩy xuyên tường, rồi gộp tường thành component.', [S.create(wall), S.create(hole, { delay: 0.9 }), S.write(t)]);
    S.step('Thoát ra ngoài. Vẽ khuôn chữ U ôm lỗ, gộp ngay.', [S.fadeOut(t, { dur: 0.3 }), S.create(frame)]);
    S.step('Vẽ <b>một</b> cánh trong lòng khuôn, gộp thành component “cánh”.', [S.create(left)]);
    S.step('Trong cánh: Offset tạo ô, đục rồi vẽ tấm kính thành component riêng.', [S.create(glassL)]);
    S.step('Copy cánh sang ô bên rồi lấy đối xứng. Hai cánh là hai bản của một component.', [S.fadeIn([right, glassR]), S.set(sh, { v: 1.7 }, { dur: 1.8, delay: 0.3 }), S.create([kL, kR], { delay: 2 })]);
    S.step('Gộp khuôn + hai cánh thành component <b>bộ cửa</b>. Muốn có thêm cửa: Move + Ctrl cả bộ.', [S.create(box), S.write(name, { delay: 0.8 })]);
  }
});
