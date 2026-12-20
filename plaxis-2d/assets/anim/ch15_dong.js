/* Bài toán động: sóng lan, dội ở biên cố định, biên hấp thụ, phần tử λ/8 (cùng số Ví dụ 1 bài 5) */
GeoAnim.register('ch15_dong', {
  bbox: [-13, 9, 13, -8],
  build: function (S, K) {
    var Vs = Math.sqrt(60000 / 2.6 / (18 / 9.81)), lam = Vs / 10, t = S.value(0);
    var soil = S.polygon([[-11, 0], [11, 0], [11, -7], [-11, -7]], { color: K.orange, fill: K.orange, fillOpacity: 0.14, width: 2 });
    var load = S.arrow([0, 2.6], [0, 0.15], { color: K.red, width: 6 }), tl = S.text([0.6, 2], 'tải rung F(t)', { color: K.red, size: 1.23, anchor: 'left' });
    function half(cx, r, v) { return S.path(function () { var P = [], k, R = Math.max(0.02, r()); for (k = 0; k <= 60; k++) { var a = Math.PI + Math.PI * k / 60, x = cx + R * Math.cos(a), y = R * Math.sin(a); if (x >= -11 && x <= 11 && y >= -7) P.push([x, y]); } return P.length > 1 ? P : [[cx, 0], [cx, 0]]; }, v); }
    var wv = [0, 1.7, 3.4].map(function (o) { return half(0, function () { return Math.max(0, t.s.v - o); }, { color: K.blue, width: 4 }); });
    var bl = S.segment([-11, 0], [-11, -7], { color: K.pink, width: 8 }), br = S.segment([11, 0], [11, -7], { color: K.pink, width: 8 }), tb = S.text([10.6, 1], 'biên cố định', { color: K.pink, size: 1.23, anchor: 'right' });
    var bk = [-1, 1].map(function (sg) { return [-1.8, -3.6, -5.4].map(function (y) { return S.arrow([sg * 10.6, y], [sg * 7.6, y], { color: K.red, width: 5 }); }); }).flat(), tk = S.text([0, -4], 'sóng dội ngược', { color: K.red, size: 1.34 });
    var ga = S.segment([-11, 0], [-11, -7], { color: K.green, width: 9 }), gb = S.segment([11, 0], [11, -7], { color: K.green, width: 9 }), tga = S.text([10.6, 1], 'biên hấp thụ', { color: K.green, size: 1.23, anchor: 'right' }), tn = S.text([0, -4], 'sóng ra khỏi mô hình', { color: K.green, size: 1.34 });
    var sin = [], k; for (k = 0; k <= 80; k++) sin.push([-10 + 20 * k / 80, 5 + 1.3 * Math.sin(2 * Math.PI * k / 80)]);
    var wave = S.polyline(sin, { color: K.blue, width: 4 }), ax = S.segment([-10, 5], [10, 5], { color: K.grey, width: 1.5 }), dots = [], bars = [];
    for (k = 0; k <= 8; k++) { var x = -10 + 2.5 * k; dots.push(S.point([x, 5 + 1.3 * Math.sin(2 * Math.PI * k / 8)], { color: K.yellow, r: 5 })); bars.push(S.segment([x, 3.4], [x, 6.6], { color: K.grey, dash: 5, width: 1.5 })); }
    var tla = S.tex([-10, 7.8], '\\lambda = V_s/f = ' + S.fmt(lam, 1) + '\\ \\text{m}', { color: K.blue, size: 1.29, anchor: 'left' }), tdx = S.tex([10, 7.8], '\\Delta x \\le \\lambda/8 = ' + S.fmt(lam / 8, 1) + '\\ \\text{m}', { color: K.yellow, size: 1.29, anchor: 'right' });
    S.step('Một máy rung đặt trên mặt đất. Tải đổi chiều nhiều lần mỗi giây.', [S.create(soil), S.create(load, { delay: 0.5 }), S.fadeIn(tl, { delay: 0.9 })]);
    S.step('Rung động lan ra thành <b>sóng</b>, đi mọi phía trong đất.', [S.show(wv), S.set(t, { v: 6.9 }, { dur: 2.6, ease: 'linear' })]);
    S.step('Mô hình trên máy tính có biên. Biên tĩnh giữ chuyển vị bằng 0.', [S.create([bl, br]), S.fadeIn(tb, { delay: 0.5 })]);
    S.step('Sóng gặp biên cố định thì <b>dội ngược</b> vào trong và làm sai kết quả.', [S.fadeOut(wv), S.create(bk, { delay: 0.5 }), S.fadeIn(tk, { delay: 0.9 })]);
    S.step('Thay bằng <b>biên hấp thụ</b>: các bộ giảm chấn trên biên tiêu thụ năng lượng sóng, gần giống đất kéo dài vô tận.', [S.fadeOut(bk.concat([tk, tb, bl, br])), S.create([ga, gb], { delay: 0.8 }), S.fadeIn([tga, tn], { delay: 1.2 })]);
    S.step('Tiếp theo là lưới. Với đất này, sóng cắt 10 Hz có bước sóng khoảng ' + S.fmt(lam, 0) + ' m.', [S.fadeOut([load, tl]), S.create(ax, { delay: 0.6 }), S.create(wave, { delay: 0.8, dur: 1.6 }), S.write(tla, { delay: 1.4 })]);
    S.step('Cần khoảng tám đoạn trên một bước sóng mới vẽ được hình sin. Vậy cạnh phần tử không quá $\\lambda/8$.', [S.create(bars), S.show(dots), S.write(tdx, { delay: 0.6 })]);
    S.step('Ba việc khai báo thêm của bài toán động: <b>lưới mịn theo λ</b>, <b>biên hấp thụ</b> và <b>cản</b> của đất.', [S.indicate(tdx), S.indicate(tga, { delay: 0.6 })], { wait: 1 });
  }
});
