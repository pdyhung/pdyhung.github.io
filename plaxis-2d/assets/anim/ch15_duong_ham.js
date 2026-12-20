/* Đường hầm: khe hở quanh vỏ hầm → mất thể tích → máng lún Gauss (cùng số Ví dụ 1 bài 4: D = 6, z0 = 15, K = 0,5, VL = 1,5 %) */
GeoAnim.register('ch15_duong_ham', {
  bbox: [-19, 9, 19, -16],
  build: function (S, K) {
    var s = 0.72, i = 7.5 * s, yt = -15 * s, R = 3 * s, A = Math.PI * 9, Sm = 0.015 * A / (7.5 * Math.sqrt(2 * Math.PI)) * 1000;
    var d = S.value(0), rr = S.value(R * 1.22);
    function ys(x) { return -3 * d.s.v * Math.exp(-x * x / (2 * i * i)); }
    function top() { var P = [], k; for (k = 0; k <= 60; k++) { var x = -18 + 36 * k / 60; P.push([x, ys(x)]); } return P; }
    var soil = S.polygon(function () { return top().concat([[18, -15], [-18, -15]]); }, { color: K.orange, fill: K.orange, fillOpacity: 0.14, width: 0 });
    var surf = S.polyline(top, { color: K.yellow, width: 4 }), base = S.segment([-18, 0], [18, 0], { color: K.grey, dash: 7, width: 2 });
    var gap = S.circle([0, yt], function () { return rr.s.v; }, { color: K.red, width: 3, dash: 6, fill: K.red, fillOpacity: 0.25 });
    var ring = S.circle([0, yt], R, { color: K.white, width: 5, fill: '#000000', fillOpacity: 0.85 }), tD = S.text([0, yt], 'D = 6 m', { color: K.white, size: 1.43 });
    var z = S.arrow([-12, 0], [-12, yt], { color: K.teal, width: 3 }), tz = S.text([-12.5, yt / 2 - 1], 'z0 = 15 m', { color: K.teal, size: 1.43, anchor: 'right' }), zl = S.segment([-12.6, yt], [-R - 0.8, yt], { color: K.teal, dash: 5, width: 1.5 });
    var tg = S.text([R + 1.6, yt - 1.2], 'khe hở ΔV', { color: K.red, size: 1.49, anchor: 'left' });
    var ar = [-4.5, -1.6, 1.6, 4.5].map(function (x) { return S.arrow([x, -4.4], [x * 0.72, -6.9], { color: K.green, width: 4 }); });
    var fV = S.tex([0, 7.4], '\\Delta V = V_L\\,A = 0{,}015\\cdot' + S.fmt(A, 1) + ' = ' + S.fmt(0.015 * A, 2) + '\\ \\text{m}^3/\\text{m}', { color: K.red, size: 1.49 });
    var fS = S.tex([0, 4.6], 'S(x) = S_{max}\\,e^{-x^2/(2i^2)}', { color: K.yellow, size: 1.56 });
    var mS = S.arrow([0, 0], [0, -2.95], { color: K.yellow, width: 3 }), tS = S.tex([0, 1.5], 'S_{max} = ' + S.fmt(Sm, 1) + '\\ \\text{mm}', { color: K.yellow, size: 1.49 });
    var il = S.segment([i, 2.2], [i, -3.4], { color: K.purple, dash: 6, width: 3 }), ti = S.tex([i + 0.5, 1.5], 'i = K z_0 = 7{,}5\\ \\text{m}', { color: K.purple, size: 1.43, anchor: 'left' });
    S.step('Hầm đường kính 6 m, tâm sâu 15 m. Mặt đất ban đầu phẳng.', [S.fadeIn(soil), S.create([surf, base]), S.create(ring, { delay: 0.5 }), S.fadeIn(tD, { delay: 0.9 }), S.create([z, zl], { delay: 0.9 }), S.fadeIn(tz, { delay: 1.2 })]);
    S.step('Máy đào lấy đi nhiều đất hơn vỏ hầm một chút, để lại <b>khe hở</b> (hình vẽ phóng đại).', [S.fadeIn(gap), S.fadeIn(tg, { delay: 0.5 })]);
    S.step('Thể tích khe hở trên mỗi mét hầm là $\\Delta V = V_L A$. Với $V_L = 1{,}5\\,\\%$, chỉ chưa đến nửa mét khối.', [S.write(fV)]);
    S.step('Đất xung quanh dịch vào lấp khe hở.', [S.create(ar), S.set(rr, { v: R }, { dur: 1.6, delay: 0.6 })]);
    S.step('Chuyển động truyền lên trên, mặt đất võng xuống thành <b>máng lún</b> (phóng đại nhiều lần).', [S.fadeOut([ar, tg].flat()), S.set(d, { v: 1 }, { dur: 2, delay: 0.3 })]);
    S.step('Máng có dạng hình chuông Gauss. Diện tích máng bằng đúng $\\Delta V$ khi đất không đổi thể tích.', [S.write(fS), S.indicate(fV, { delay: 0.8 })]);
    S.step('Lún lớn nhất nằm trên tim hầm, chỉ khoảng 2 cm.', [S.create(mS), S.write(tS, { delay: 0.4 })]);
    S.step('Tại điểm uốn $x = i$, máng dốc nhất. Nhà nằm ở đây dễ nứt nhất.', [S.create(il), S.write(ti, { delay: 0.4 })]);
    S.step('Trong PLAXIS, ta nhập $V_L$ vào ô <b>contraction</b> của vỏ hầm rồi so máng lún với đường cong này.', [S.indicate(ring), S.indicate(fS, { delay: 0.5 })], { wait: 1 });
  }
});
