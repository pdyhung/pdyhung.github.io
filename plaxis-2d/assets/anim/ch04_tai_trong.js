/* Tải dải trên mặt đất sát hố đào: áp lực ngang lên tường (lời giải đàn hồi), giảm nhanh khi tải xa tường */
GeoAnim.register('ch04_tai_trong', {
  bbox: [-3, 4.8, 13, -5.2],
  build: function (S, K) {
    var q = 20, b = 6, f = S.fmt, A = S.value(1), zs = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5, 8.5], sc = 0.55, y0 = 2.2;
    function sh(z, a) { var x1 = a, x2 = a + b; return q / Math.PI * (Math.atan(x2 / z) - Math.atan(x1 / z) - x2 * z / (x2 * x2 + z * z) + x1 * z / (x1 * x1 + z * z)); }
    var zp = 0, mp = 0; zs.forEach(function (z) { if (sh(z, 1) > mp) { mp = sh(z, 1); zp = z; } });
    var soil = S.polygon([[0, y0], [12.6, y0], [12.6, -4.6], [0, -4.6]], { color: K.orange, fill: K.orange, fillOpacity: 0.18, width: 1 });
    var wall = S.segment([0, y0 + 0.4], [0, -4.6], { color: K.white, width: 10 });
    var load = S.polygon(function () { var a = A.s.v * 0.6; return [[a, y0], [a + b * 0.6, y0], [a + b * 0.6, y0 + 0.5], [a, y0 + 0.5]]; }, { color: K.red, width: 2, fill: K.red, fillOpacity: 0.35 });
    var arr = [0, 1, 2, 3, 4].map(function (i) { return S.arrow(function () { var a = A.s.v * 0.6; return [a + b * 0.6 * (i + 0.5) / 5, y0 + 1.35]; }, function () { var a = A.s.v * 0.6; return [a + b * 0.6 * (i + 0.5) / 5, y0 + 0.55]; }, { color: K.red, width: 3 }); });
    var tq = S.tex(function () { return [A.s.v * 0.6 + b * 0.3, y0 + 1.75]; }, 'q=' + q + '\\ \\mathrm{kN/m^2}', { color: K.red, size: 0.9 });
    var ta = S.segment([0, y0 + 0.25], function () { return [A.s.v * 0.6, y0 + 0.25]; }, { color: K.green, width: 3 }), tat = S.tex(function () { return [-1.5, y0 + 0.3]; }, function () { return 'a=' + f(A.s.v, 0); }, { color: K.green, size: 0.9 });
    var spread = [S.segment(function () { return [A.s.v * 0.6, y0]; }, function () { return [A.s.v * 0.6 - 1.8, y0 - 3.6]; }, { color: K.white, dash: 6, width: 1.5 }), S.segment(function () { return [A.s.v * 0.6 + b * 0.6, y0]; }, function () { return [A.s.v * 0.6 + b * 0.6 + 1.8, y0 - 3.6]; }, { color: K.white, dash: 6, width: 1.5 })];
    var pr = zs.map(function (z) { return S.arrow(function () { return [Math.max(0.02, sh(z, A.s.v) * sc / 5 * 4), y0 - 0.5 - z * 0.62]; }, function () { return [0.05, y0 - 0.5 - z * 0.62]; }, { color: K.blue, width: 3 }); });
    var tp = S.tex([8.2, -2.7], '\\Delta\\sigma_h = \\dfrac{q}{\\pi}\\left[\\alpha_2-\\alpha_1-\\dfrac{x_2 z}{x_2^2+z^2}+\\dfrac{x_1 z}{x_1^2+z^2}\\right]', { color: K.blue, size: 0.78 });
    var tmx = S.text([8.2, -3.7], 'lớn nhất ≈ ' + f(mp, 1).replace('{,}', ',') + ' kN/m² ở z ≈ ' + String(zp).replace('.', ',') + ' m', { color: K.yellow });
    var trg = S.text([8.2, -4.4], 'tường cứng nhận ≈ gấp đôi', { color: K.purple });
    var tpl = S.text([8.2, -3.7], 'Distributed load, system A: −' + q + ' kN/m²', { color: K.teal });
    S.step('Phía sau tường vây là mặt đất. Trước khi đào ta đã xếp tải thi công lên đó.', [S.fadeIn(soil), S.create(wall)]);
    S.step('Tải dải q = 20 kN/m² (vật liệu, xe, máy), rộng 6 m, cách tường một khoảng a.', [S.fadeIn(load), S.create(arr, {}), S.write(tq, { delay: 0.5 }), S.create(ta, { delay: 0.5 }), S.write(tat, { delay: 0.8 })]);
    S.step('Tải lan xuống đất theo hình quạt. Phần quạt chạm tới tường mới gây áp lực ngang.', [S.create(spread, {})]);
    S.step('Áp lực ngang phụ lên tường theo độ sâu: nhỏ ở sát mặt, tăng rồi giảm dần ở sâu.', [S.create(pr, {}), S.write(tp, { delay: 0.5 })]);
    S.step('Mũi tên lớn nhất ở độ sâu cỡ vài mét, rồi giảm dần.', [S.fadeIn(tmx), S.indicate(pr[2], { delay: 0.5 })]);
    S.step('Đẩy tải ra xa tường (a tăng): áp lực lên tường giảm rất nhanh.', [S.fadeOut(tmx, {}), S.set(A, { v: 6 }, { dur: 3 })]);
    S.step('Trong PLAXIS: Distributed load đặt đúng vị trí, kích hoạt ở giai đoạn thi công đúng lúc xếp tải.', [S.fadeOut([tmx, tp], {}), S.fadeIn(tpl, { delay: 0.5 }), S.fadeIn(trg, { delay: 0.8 })], { wait: 1 });
  }
});
