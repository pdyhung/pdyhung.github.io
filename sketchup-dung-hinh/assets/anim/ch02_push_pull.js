/* ch02_push_pull.js — Push/Pull: kéo, nhấp đúp, Ctrl cộng khối, đục thủng. */
GeoAnim.register('ch02_push_pull', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function P(x, y, z) { return [x + y * 0.5, z + y * 0.35]; }
    function poly(f, col, op, o) { return S.polygon(f, Object.assign({ color: K.white, fill: col, fillOpacity: op, width: 2 }, o || {})); }
    function prism(x0, w, d, base, hv, col) {
      var h = function () { return hv.s.v; };
      return [
        poly(function () { return [P(x0 + w, 0, base), P(x0 + w, d, base), P(x0 + w, d, base + h()), P(x0 + w, 0, base + h())]; }, col, 0.3),
        poly(function () { return [P(x0, 0, base), P(x0 + w, 0, base), P(x0 + w, 0, base + h()), P(x0, 0, base + h())]; }, col, 0.5),
        poly(function () { return [P(x0, 0, base + h()), P(x0 + w, 0, base + h()), P(x0 + w, d, base + h()), P(x0, d, base + h())]; }, col, 0.75)
      ];
    }
    var h1 = S.value(0), h2 = S.value(0), h3 = S.value(0);
    var a = prism(-6.5, 2.4, 1.8, -3.5, h1, K.blue), b = prism(-2.4, 2.4, 1.8, -3.5, h2, K.teal);
    var c = prism(-6.5, 2.4, 1.8, -0.9, h3, K.purple);
    var title = S.text([-7.5, 4.3], 'Push/Pull (P)', { color: K.yellow, size: 1.05, anchor: 'left' });
    var dist = S.text([-7.5, 3.6], function () { return 'Distance: ' + Math.round(h1.s.v * 1000); }, { color: K.orange, size: 0.9, anchor: 'left' });
    var wall = poly([[2.4, -3.5], [7, -3.5], [7, 0.3], [2.4, 0.3]], K.grey, 0.5);
    var hole = poly([[3.6, -2.4], [5.8, -2.4], [5.8, -0.7], [3.6, -0.7]], K.blue, 0.45);
    var thru = poly([[3.6, -2.4], [5.8, -2.4], [5.8, -0.7], [3.6, -0.7]], '#000000', 0.85);
    var wt = S.text([4.7, 0.9], 'đẩy tới mặt sau', { color: K.green, size: 0.85 });
    var onf = S.text([4.7, -3.95], 'On Face: thủng', { color: K.green, size: 0.9 });
    S.step('Push/Pull biến một mặt phẳng thành khối: bấm mặt, kéo, gõ khoảng cách rồi Enter.', [S.fadeIn(title), S.create(a), S.fadeIn(dist, { delay: 0.6 }), S.set(h1, { v: 2.6 }, { dur: 1.8, delay: 1 })]);
    S.step('<b>Nhấp đúp</b> vào mặt khác: SketchUp đẩy lại đúng khoảng cách vừa dùng.', [S.create(b), S.set(h2, { v: 2.6 }, { dur: 0.5, delay: 0.9 })]);
    S.step('<b>Bấm Ctrl</b> (con trỏ có dấu +): kéo tiếp sẽ sinh một khối mới chồng lên, có đường phân chia.', [S.create(c), S.set(h3, { v: 2 }, { dur: 1.6, delay: 0.8 })]);
    S.step('Đục lỗ: vẽ hình trên mặt tường rồi đẩy mặt đó vào trong.', [S.create(wall), S.create(hole, { delay: 0.6 }), S.fadeIn(wt, { delay: 1 })]);
    S.step('Đẩy vừa chạm mặt sau (hiện <b>On Face</b>): tường thủng. Đẩy quá sẽ thành khối lồi ngược ra phía sau.', [S.fadeOut(hole, { dur: 0.6 }), S.fadeIn(thru, { delay: 0.3 }), S.write(onf, { delay: 0.9 })]);
    S.step('Ghi nhớ: <b>kéo</b> (gõ số), <b>nhấp đúp</b> (lặp lại), <b>Ctrl</b> (cộng khối), <b>đẩy thủng</b>.', [S.indicate(a), S.indicate(thru, { delay: 0.5 })]);
  }
});
