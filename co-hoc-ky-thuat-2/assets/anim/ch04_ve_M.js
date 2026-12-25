/* Chương 4 bài 5: từ V đến M cho dầm đầu thừa (q = 5 kN/m, P = 12 kN ở mút); lật quy ước. */
GeoAnim.register('ch04_ve_M', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var B = KC.beam({ L: 8, A: 0, B: 6, q: [[0, 6, 5, 5]], P: [[8, 12]] });
    var X = function (x) { return -6.5 + x * 1.55; }, yb = 3.4, yv = 0.6, ym = -2.3, kv = 0.085, km = 0.07, lat = S.value(1);
    var dam = CH04.aBeam(S, K, [X(0), yb], [X(8), yb]);
    var goi = CH04.aShape(S, CO.shape.pin([X(0), yb - 0.12], 0.5).concat(CO.shape.roller([X(6), yb - 0.12], 0.5)), { color: K.grey });
    var q = CH04.aDist(S, K, X(0), X(6), yb, 0.6, 14), tq = S.tex([X(3), yb + 1.1], '5\\text{ kN/m}', { color: K.blue });
    var fP = S.arrow([X(8), yb + 1.2], [X(8), yb + 0.14], { color: K.blue, width: 5 }), tP = S.tex([X(8) + 0.9, yb + 0.9], '12\\text{ kN}', { color: K.blue });
    var truc = [S.segment([X(0), yv], [X(8), yv], { color: K.grey, width: 2 }), S.segment([X(0), ym], [X(8), ym], { color: K.grey, width: 2 }), S.tex([X(8) + 0.45, yv], 'V', { color: K.green }), S.tex([X(8) + 0.45, ym], 'M', { color: K.purple })];
    var pv = function (a, b) { return CH04.points(B, 'V', a, b).map(function (p) { return [X(p[0]), yv + kv * p[1]]; }); };
    var dv = S.polyline([[X(0), yv]].concat(pv(0, 8), [[X(8), yv]]), { color: K.green, width: 3 });
    var vung = function (a, b, col) { return S.polygon([[X(a), yv]].concat(pv(a, b), [[X(b), yv]]), { color: col, width: 0, fill: col, fillOpacity: 0.35 }); };
    var v1 = vung(0, 2.2, K.green), v2 = vung(2.2, 6, K.red), v3 = vung(6, 8, K.green);
    var t1 = S.tex([X(0.6), yv + 0.27], '+12{,}1', { color: K.white }), t2 = S.tex([X(4.9), yv - 0.4], '-36{,}1', { color: K.white }), t3 = S.tex([X(7), yv + 0.4], '+24', { color: K.white });
    var dm = function (a, b) { return S.polyline(function () { return CH04.points(B, 'M', a, b).map(function (p) { return [X(p[0]), ym - lat.s.v * km * p[1]]; }); }, { color: K.purple, width: 5 }); };
    var m1 = dm(0, 2.2), m2 = dm(2.2, 6), m3 = dm(6, 8);
    var diem = function (x, v, s, dy) { return S.tex(function () { var y = ym - lat.s.v * km * v; return [X(x), y + (lat.s.v * v > 0 ? -dy : dy)]; }, s, { color: K.yellow }); };
    var n1 = diem(2.2, 12.1, '12{,}1', 0.45), n2 = diem(6.4, -24, '-24', 0.2);
    var trai = S.tex([-2.5, -4.6], function () { return lat.s.v > 0 ? '\\text{vẽ về phía thớ căng}' : '\\text{quy ước Anh–Mỹ: M dương lên trên}'; }, { color: K.white });
    var cuc = S.segment([X(2.2), yv], [X(2.2), ym - 1.2], { color: K.yellow, width: 2, dash: 7 });

    S.step('Dầm đầu thừa: tải đều trên nhịp, $12$ kN ở mút. Biểu đồ $V$ đã vẽ ở bài trước.', [S.create(dam), S.create(goi), S.create(q), S.write(tq), S.create(fP), S.write(tP), S.create(truc, { delay: 0.8 }), S.create(dv, { delay: 1.2, dur: 1.5 })]);
    S.step('Đầu gối $A$ có $M = 0$. Cộng diện tích $+12{,}1$: $M$ tăng theo parabol đến $12{,}1$ kN·m.', [S.fadeIn(v1), S.write(t1), S.create(m1, { delay: 0.6, dur: 1.8 }), S.fadeIn(n1, { delay: 2.2 })]);
    S.step('Đỉnh nằm đúng nơi $V$ đổi dấu, tiếp tuyến của $M$ nằm ngang.', [S.create(cuc), S.indicate(n1)]);
    S.step('Diện tích âm $-36{,}1$ kéo $M$ xuống $12{,}1 - 36{,}1 = -24$ kN·m tại gối $B$.', [S.fadeIn(v2), S.write(t2), S.create(m2, { delay: 0.6, dur: 2 }), S.fadeIn(n2, { delay: 2.4 })]);
    S.step('Đoạn thừa: $V = 12$ hằng số, nên $M$ là đường thẳng, $-24 + 24 = 0$ ở mút.', [S.fadeIn(v3), S.write(t3), S.create(m3, { delay: 0.6 })]);
    S.step('Ta vẽ $M$ dương <b>dưới</b> trục: biểu đồ nằm phía nào, thớ phía đó bị kéo.', [S.write(trai), S.indicate([m1, m2])]);
    S.step('Nhiều sách Anh–Mỹ lật lại, $M$ dương lên trên. Hình dạng và con số không đổi.', [S.set(lat, { v: -1 }, { dur: 2 })]);
    S.step('Sách này giữ quy ước thớ căng.', [S.set(lat, { v: 1 }, { dur: 1.5 })]);
  }
});
