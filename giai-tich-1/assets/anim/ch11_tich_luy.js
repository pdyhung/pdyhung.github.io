/* Hoạt hình ch11 bài 3: lượng tích lũy = lượng ban đầu + tích phân của tốc độ */
GeoAnim.register('ch11_tich_luy', {
  bbox: [-0.8, 4.9, 10.2, -2.6], axes: 'numbers',
  build: function (S, K) {
    var r = function (t) { return 4 - t; };
    var Q = function (t) { return 5 + 4 * t - t * t / 2; };
    var T = S.value(0);
    var tx0 = 8.0, tx1 = 9.6, ty0 = -2.2, sc = 0.45;   // bể: mực nước = ty0 + sc·Q/2
    var lev = function () { return ty0 + sc * Q(T.s.v) / 2; };
    var pos = S.polygon(function () { var p = [[0, 0]]; for (var i = 0; i <= 60; i++) { var t = T.s.v * i / 60; p.push([t, Math.max(0, r(t))]); } p.push([T.s.v, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var neg = S.polygon(function () { var p = [[0, 0]]; for (var i = 0; i <= 60; i++) { var t = T.s.v * i / 60; p.push([t, Math.min(0, r(t))]); } p.push([T.s.v, 0]); return p; }, { color: K.red, width: 0, fill: K.red, fillOpacity: 0.4 });
    var gr = S.graph(r, 0, 6.3, { color: K.blue, width: 3 });
    var lab = S.tex([1.2, 3.6], 'r(t) = 4 - t', { color: K.blue, size: 0.8, anchor: 'left' });
    var tank = S.polyline([[tx0, 4.4], [tx0, ty0], [tx1, ty0], [tx1, 4.4]], { color: K.white, width: 2.5 });
    var water = S.polygon(function () { return [[tx0, ty0], [tx1, ty0], [tx1, lev()], [tx0, lev()]]; }, { color: K.teal, width: 0, fill: K.teal, fillOpacity: 0.55 });
    var ql = S.tex(function () { return [tx0 - 0.15, lev()]; }, function () { return 'Q = ' + S.fmt(Q(T.s.v), 1); }, { color: K.teal, size: 0.75, anchor: 'right' });
    var e1 = S.tex([5.1, 3.9], 'Q(4) = 5 + 8 = 13', { color: K.green, size: 0.8 });
    var e2 = S.tex([5.1, 3.0], 'Q(6) = 13 - 2 = 11', { color: K.red, size: 0.8 });
    var e3 = S.tex([5.3, 2.0], 'Q(T) = Q(0) + \\int_0^T r(t)\\,dt', { color: K.yellow, size: 0.85 });
    var cur = S.segment(function () { return [T.s.v, 0]; }, function () { return [T.s.v, r(T.s.v)]; }, { color: K.yellow, width: 2 });
    S.step('Nước chảy vào một bình với tốc độ $r(t) = 4 - t$ (lít/phút). Khi $r < 0$ nghĩa là nước đang chảy ra.',
      [S.create(gr, { dur: 1.4 }), S.fadeIn(lab, { delay: 0.8 })]);
    S.step('Lúc đầu trong bình có sẵn $Q(0) = 5$ lít.',
      [S.create(tank), S.fadeIn([water, ql], { delay: 0.6 })]);
    S.step('Mỗi khoảng nhỏ $\\Delta t$, lượng nước thêm vào $\\approx r(t)\\,\\Delta t$, đúng bằng một dải diện tích dưới đồ thị.',
      [S.create(cur), S.show([pos, neg]), S.set(T, { v: 1 }, { dur: 1.5 })]);
    S.step('Đến $t = 4$, diện tích xanh là $\\int_0^4 (4 - t)\\,dt = 8$: bình có $5 + 8 = 13$ lít, nhiều nhất.',
      [S.set(T, { v: 4 }, { dur: 2.5 }), S.write(e1, { delay: 2.2 })]);
    S.step('Sau $t = 4$, $r < 0$: nước chảy ra. Phần đỏ $\\int_4^6 (4 - t)\\,dt = -2$ làm mực nước hạ xuống còn $11$ lít.',
      [S.set(T, { v: 6 }, { dur: 2 }), S.write(e2, { delay: 1.8 })]);
    S.step('<b>Định lý biến thiên toàn phần:</b> lượng lúc sau = lượng lúc đầu + tích phân của tốc độ biến thiên.',
      [S.write(e3), S.indicate(water, { delay: 1 })]);
    S.step('Áp dụng cho mọi đại lượng: nước, dân số, chi phí, điện năng… chỉ cần biết tốc độ và giá trị ban đầu.',
      [S.indicate(e3, { dur: 1.2 })], { wait: 1.5 });
  }
});
