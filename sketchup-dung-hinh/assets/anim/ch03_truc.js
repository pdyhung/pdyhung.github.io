/* ch03_truc.js — Khung bao theo trục component; Always face camera. */
GeoAnim.register('ch03_truc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var ang = S.value(0), ax = S.value(0);
    var cx = -3, cy = 0, a = 3, b = 1.4;
    function rot(x, y, t) { return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)]; }
    function rad() { return ang.s.v * Math.PI / 180; }
    function axr() { return ax.s.v * Math.PI / 180; }
    var obj = S.polygon(function () { var t = rad(); return [[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]].map(function (p) { return rot(p[0], p[1], t); }); }, { color: K.white, fill: K.teal, fillOpacity: 0.55, width: 2 });
    var bb = S.polygon(function () {
      var t = rad(), u = axr(), rel = t - u, c = Math.abs(Math.cos(rel)), s = Math.abs(Math.sin(rel)), X = (a * c + b * s) / 2, Y = (a * s + b * c) / 2;
      return [[-X, -Y], [X, -Y], [X, Y], [-X, Y]].map(function (p) { return rot(p[0], p[1], u); });
    }, { color: K.blue, width: 3, dash: 8 });
    var red = S.arrow([cx, cy], function () { return rot(2.6, 0, axr()); }, { color: K.red, width: 3 });
    var green = S.arrow([cx, cy], function () { return rot(0, 2.2, axr()); }, { color: K.green, width: 3 });
    var size = S.tex([3.8, 2], function () { var rel = rad() - axr(), c = Math.abs(Math.cos(rel)), s = Math.abs(Math.sin(rel)); return S.fmt(a * c + b * s, 2) + ' \\times ' + S.fmt(a * s + b * c, 2); }, { color: K.yellow, size: 1.1 });
    var lab = S.text([3.8, 3.2], 'Khung bao (dài × rộng)', { color: K.muted, size: 0.85 });
    var person = S.polygon([[2.8, -3.5], [4.8, -3.5], [4.8, -0.5], [2.8, -0.5]], { color: K.white, fill: K.orange, fillOpacity: 0.55, width: 2 });
    var cam = S.text([3.8, -4.3], 'Always face camera: ảnh quay theo máy ảnh', { color: K.orange, size: 0.75 });
    S.step('Component mới có trục địa phương (đỏ, xanh lá). Khung bao chạy theo trục đó.', [S.create(obj), S.create(bb, { delay: 0.6 }), S.create([red, green], { delay: 0.8 }), S.write(lab), S.fadeIn(size)]);
    S.step('Xoay khối so với trục: khung bao vẫn theo trục nên <b>rộng ra</b>, không ôm khít.', [S.set(ang, { v: 35 }, { dur: 2 })]);
    S.step('Đặt lại trục song song cạnh khối (Change Axes): khung bao ôm khít trở lại.', [S.set(ax, { v: 35 }, { dur: 2 })]);
    S.step('Trục còn quyết định kết quả khi Reload hay Save As: tệp xuất ra lấy đúng gốc và hướng này.', [S.indicate(red), S.indicate(green)]);
    S.step('Vật và trục cùng thẳng theo trục chung thì khung bao trùng đúng khối. Sau Reload, vật nằm ngang hay lệch là do trục: vào trong một bản để xoay và dời.', [S.set(ang, { v: 0 }, { dur: 1.5 }), S.set(ax, { v: 0 }, { dur: 1.5 })]);
    S.step('Ảnh người 2D đã đứng thẳng: tích <b>Always face camera</b>, gốc trục đặt ở giữa hai bàn chân.', [S.create(person), S.write(cam)]);
  }
});
