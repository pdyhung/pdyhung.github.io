/* Mô hình xi lanh – lò xo – nước: tải chuyển từ nước sang lò xo (hạt đất) khi nước thoát */
GeoAnim.register('ch02_co_ket_lo_xo', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var U = S.value(0), yb = -3.8, yt = 3.2, xl = -4, xr = 0.6, ks = 0.045;
    function yp() { return 1.7 - 1.7 * U.s.v; }
    var cyl = S.polyline([[xl, yt], [xl, yb], [xr, yb], [xr, yt]], { color: K.grey, width: 4 });
    var water = S.polygon(function () { return [[xl + 0.05, yb + 0.05], [xr - 0.05, yb + 0.05], [xr - 0.05, yp()], [xl + 0.05, yp()]]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.3 });
    var spring = S.polyline(function () { var a = [[(xl + xr) / 2, yb + 0.05]], n = 8, i, y1 = yp() - 0.05; for (i = 1; i <= n; i++) a.push([(xl + xr) / 2 + (i % 2 ? 0.9 : -0.9), yb + 0.05 + (y1 - yb - 0.05) * i / (n + 1)]); a.push([(xl + xr) / 2, y1]); return a; }, { color: K.green, width: 4 });
    var piston = S.polygon(function () { var y = yp(); return [[xl + 0.05, y], [xr - 0.05, y], [xr - 0.05, y + 0.35], [xl + 0.05, y + 0.35]]; }, { color: K.grey, fill: K.grey, fillOpacity: 0.8, width: 2 });
    var load = S.arrow(function () { return [(xl + xr) / 2, yp() + 1.9]; }, function () { return [(xl + xr) / 2, yp() + 0.45]; }, { color: K.red, width: 5 }), tl = S.tex(function () { return [(xl + xr) / 2 + 1.3, yp() + 1.2]; }, '\\sigma', { color: K.red, size: 1.2 });
    var hole = S.arrow(function () { return [xl + 0.5, yp() + 0.2]; }, function () { return [xl + 0.5, yp() + 1.3]; }, { color: K.blue, width: 3 }), th = S.text([-6.2, yp() + 0.9], 'nước thoát', { color: K.blue });
    var base = S.segment([2.8, yb], [7.6, yb], { color: K.grey, width: 2 });
    function bar(xa, xb, hf, c) { return S.polygon(function () { var h = hf(); return [[xa, yb], [xb, yb], [xb, yb + h], [xa, yb + h]]; }, { color: c, fill: c, fillOpacity: 0.45, width: 2 }); }
    var bu = bar(3.2, 4.8, function () { return 4.2 * (1 - U.s.v) + 0.01; }, K.blue), bs = bar(5.6, 7.2, function () { return 4.2 * U.s.v + 0.01; }, K.green);
    var lu = S.tex([4, -4.5], 'u', { color: K.blue, size: 1.1 }), ls = S.tex([6.4, -4.5], "\\sigma'", { color: K.green, size: 1.1 });
    var eq = S.tex([5.4, 3.0], "\\sigma = u + \\sigma'", { color: K.yellow, size: 1.3 });
    var tt = S.tex([5.4, 4.2], function () { return 'U = ' + S.fmt(U.s.v * 100, 0) + '\\%'; }, { color: K.yellow, size: 1.1 });
    var an = S.tex([5.4, 1.7], 'c_v = \\dfrac{k\\,E_{oed}}{\\gamma_w}', { color: K.yellow, size: 1.1 });
    S.step('Xi lanh đầy nước, bên trong có lò xo: lò xo là hạt đất, nước là nước lỗ rỗng. Piston có một lỗ rất nhỏ.', [S.create(cyl), S.fadeIn(water, { delay: 0.4 }), S.create(spring, { delay: 0.6 }), S.fadeIn(piston, { delay: 0.8 })]);
    S.step('Đặt tải $\\sigma$ đột ngột. Nước không nén được và chưa kịp chảy, nên piston đứng yên.', [S.create(load), S.write(tl, { delay: 0.4 }), S.create(base), S.fadeIn(bu, { delay: 0.5 }), S.write(lu, { delay: 0.6 })]);
    S.step('Ngay lúc đầu, <b>nước gánh toàn bộ tải</b>: $u = \\sigma$ (cột xanh dương đầy), lò xo chưa chịu gì.', [S.indicate(bu)]);
    S.step('Nước chảy qua lỗ nhỏ. Piston hạ dần, lò xo bị nén và bắt đầu gánh tải.', [S.fadeIn(hole), S.fadeIn(th), S.fadeIn(bs), S.write(ls, { delay: 0.3 }), S.write(tt, { delay: 0.3 }), S.set(U, { v: 0.6 }, { dur: 3.5 })]);
    S.step('Tải chuyển dần từ nước sang lò xo; tổng $u + \\sigma\'$ luôn bằng $\\sigma$.', [S.write(eq), S.set(U, { v: 1 }, { dur: 3 }), S.fadeOut(hole, { delay: 2.4 }), S.fadeOut(th, { delay: 2.4 })]);
    S.step('Cuối cùng $u = 0$, lò xo gánh hết: cố kết xong. Lỗ càng nhỏ (k nhỏ) hoặc lò xo càng mềm thì xong càng chậm.', [S.write(an), S.indicate(bs)], { wait: 1.5 });
  }
});
