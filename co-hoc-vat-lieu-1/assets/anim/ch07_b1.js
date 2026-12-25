/* Hoạt hình ch07 bài 1: thanh bị kéo, dây điện trở dài ra, xoay cảm biến đổi số đọc. */
GeoAnim.register('ch07_b1', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, nu = 0.3, e0 = 400, k = S.value(0), th = S.value(0);
    var a = function () { return 4.6 + 0.6 * k.s.v; }, h = function () { return 1.7 - 0.2 * k.s.v; };
    var doc = function () { var c = Math.cos(th.s.v * D), s = Math.sin(th.s.v * D); return e0 * k.s.v * (c * c - nu * s * s); };
    var thanh = S.polygon(function () { return [[-a(), -h() + 0.4], [a(), -h() + 0.4], [a(), h() + 0.4], [-a(), h() + 0.4]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.18 });
    var g = function () { return CH07.cam([0, 0.4], th.s.v, 2.2 * (1 + 0.12 * k.s.v * Math.cos(2 * th.s.v * D)), 1.2); };
    var de = S.polygon(function () { return g().de[0].slice(0, 4); }, { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 2 });
    var luoi = [0, 1, 2].map(function (i) { return S.path(function () { return g().luoi[i]; }, { color: K.orange, width: 3 }); });
    var F = [1, -1].map(function (d) { return S.arrow(function () { return [d * a(), 0.4]; }, function () { return [d * (a() + 1.8), 0.4]; }, { color: K.blue, width: 6 }); });
    var tF = [1, -1].map(function (d) { return S.tex([d * 6.7, 1.1], 'P', { color: K.blue, size: 1.2 }); });
    var t1 = S.tex([0, 4.2], 'R = \\rho\\,\\dfrac{l}{A_{d}}', { color: K.white, size: 1.2 });
    var t2 = S.tex([0, -2.5], function () { return '\\varepsilon_{đo} = ' + S.fmt(doc(), 0) + '\\,\\mu\\varepsilon'; }, { color: K.yellow, size: 1.3 });
    var t3 = S.tex([0, 3.1], '\\dfrac{\\Delta R}{R} = S\\,\\varepsilon', { color: K.green, size: 1.3 });
    var goc = S.arc([0, 0.4], 2.0, 0, function () { return th.s.v + 0.01; }, { color: K.red, width: 3 });
    var tg = S.tex([0, -3.9], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.red, size: 1.2 });
    S.step('Dán một <b>cảm biến điện trở</b> lên mặt thanh: một sợi kim loại rất mảnh uốn khúc trên lớp đế mỏng.', [S.create(thanh), S.create(de, { delay: 0.6 }), S.create(luoi, { delay: 1 })]);
    S.step('Kéo thanh. Thanh dài ra, sợi dây dính chặt nên <b>dài ra theo</b>.', [S.create(F), S.write(tF), S.set(k, { v: 1 }, { dur: 2.5, delay: 0.6 })]);
    S.step('Dây dài hơn và mảnh hơn nên điện trở $R$ <b>tăng</b>.', [S.write(t1)]);
    S.step('Mức thay đổi tỉ lệ với biến dạng. Hệ số $S\\approx 2$ do nhà sản xuất cho.', [S.write(t3)]);
    S.step('Đo $\\Delta R$ ta suy ra biến dạng <b>dọc theo sợi dây</b>: ở đây $400\\,\\mu\\varepsilon$.', [S.write(t2), S.indicate(luoi)]);
    S.step('Xoay cảm biến $45^\\circ$. Số đọc giảm: nó chỉ cảm nhận phương của mình.', [S.create(goc), S.write(tg), S.set(th, { v: 45 }, { dur: 2.5 })]);
    S.step('Đặt ngang ($90^\\circ$): số đọc <b>âm</b>, bằng $-\\nu\\varepsilon$ vì thanh co ngang.', [S.set(th, { v: 90 }, { dur: 2.5 })], { wait: 1 });
    S.step('Kết luận: cảm biến đo <b>biến dạng</b> theo một phương. Ứng suất phải tính qua định luật Hooke.', [S.set(th, { v: 0 }, { dur: 2 }), S.indicate(t3)], { wait: 1.5 });
  }
});
