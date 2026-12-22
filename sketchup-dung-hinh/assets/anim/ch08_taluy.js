/* ch08_taluy.js — Mặt cắt ngang đường trên sườn đồi: đào phía núi, đắp phía hở, khép taluy. */
GeoAnim.register('ch08_taluy', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var k = 0.35;
    function g(x) { return k * x - 0.2; }
    var ground = S.segment([-7.6, g(-7.6)], [7.6, g(7.6)], { color: K.green, width: 4 });
    var y = S.value(2.8);
    var road = S.segment(function () { return [-2.5, y.s.v]; }, function () { return [2.5, y.s.v]; }, { color: K.white, width: 8 });
    var yr = -0.2, m = 1;
    var tc = (g(2.5) - yr) / (1 / m - k), xc = 2.5 + tc;
    var tf = (yr - g(-2.5)) / (1 / m - k), xf = -2.5 - tf;
    var cut = S.polygon([[0, yr], [2.5, yr], [xc, g(xc)]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 3 });
    var fill = S.polygon([[0, yr], [-2.5, yr], [xf, g(xf)]], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 3 });
    var t1 = S.segment([2.5, yr], [xc, g(xc)], { color: K.yellow, width: 6 });
    var t2 = S.segment([-2.5, yr], [xf, g(xf)], { color: K.yellow, width: 6 });
    var lc = S.text([4, -0.9], 'đào (taluy dương)', { color: K.orange, size: 0.9 });
    var lf = S.text([-4.2, 0.9], 'đắp (taluy âm)', { color: K.blue, size: 0.9 });
    var gap = S.segment([-2.5, yr], [-2.5, g(-2.5)], { color: K.red, width: 4, dash: 8 });
    var hf = S.tex([0, -4.4], '\\text{taluy } 1:m \\;=\\; 1 \\text{ đứng} : m \\text{ ngang}', { color: K.yellow, size: 0.9 });
    S.step('Cắt ngang sườn đồi: mặt đất dốc lên về bên phải.', [S.create(ground)]);
    S.step('Đặt mặt đường nằm ngang, đúng vị trí trên mặt bằng.', [S.create(road), S.set(y, { v: yr }, { dur: 1.8, delay: 0.6 })]);
    S.step('Phía phải, đường cắm vào núi: phải <b>đào</b> đi phần đất này.', [S.fadeIn(cut), S.write(lc, { delay: 0.6 })]);
    S.step('Phía trái, mép đường treo lơ lửng so với đất: phải <b>đắp</b>. Nếu chỉ Drape, chỗ này bị hở.', [S.create(gap), S.fadeIn(fill, { delay: 0.8 }), S.write(lf, { delay: 1 })]);
    S.step('Mặt taluy nối <b>mép đường</b> với <b>giao tuyến trên đất</b>. Trong SketchUp: lấy hai đường cong đó, nối đầu thành khung kín.', [S.create(t1), S.create(t2, { delay: 0.4 }), S.write(hf, { delay: 1 })]);
    S.step('Phủ khung kín bằng <b>Curviloft Skinning</b>, làm từng đoạn ngắn: đường khép với đồi, không còn khe.', [S.fadeOut(gap), S.indicate(t1), S.indicate(t2, { delay: 0.5 })]);
  }
});
