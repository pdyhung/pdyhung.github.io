/* Hoạt hình ch05 bài 4: cầu treo nhịp 60 m, w = 2,5 kN/m. 1 đơn vị ngang = 5 m, đứng = 2 m. */
GeoAnim.register('ch05_cau_treo', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = S.value(3), x = S.value(4), y0 = 1.6, yd = -2.6;
    var Y = function (u) { return y0 - f.s.v * (1 - u * u / 36); };
    var H = function () { return 1125 / (2 * f.s.v); };
    var day = S.polyline(function () { var a = [], i; for (i = 0; i <= 48; i++) { var u = -6 + i / 4; a.push([u, Y(u)]); } return a; }, { color: K.white, width: 5 });
    var tru = [S.segment([-6, -3.2], [-6, y0], { color: K.grey, width: 8 }), S.segment([6, -3.2], [6, y0], { color: K.grey, width: 8 })];
    var mat = S.segment([-6, yd], [6, yd], { color: K.white, width: 9 });
    var treo = []; for (var i = -5; i <= 5; i++) (function (u) { treo.push(S.segment(function () { return [u, Y(u)]; }, [u, yd], { color: K.grey, width: 2 })); })(i);
    var tai = []; for (var j = -6; j <= 6; j++) tai.push(S.arrow([j, yd - 0.15], [j, yd - 1], { color: K.blue, width: 3 }));
    var lw = S.tex([0, -4.4], 'w = 2{,}5\\text{ kN/m}', { color: K.blue });
    var O = function () { return [0, Y(0)]; }, M = function () { return [x.s.v, Y(x.s.v)]; };
    var doan = S.polyline(function () { var a = [], i; for (i = 0; i <= 30; i++) { var u = x.s.v * i / 30; a.push([u, Y(u)]); } return a; }, { color: K.yellow, width: 8 });
    var p0 = S.point(O, { color: K.yellow, r: 7 }), p1 = S.point(M, { color: K.yellow, r: 7 });
    var fH = S.arrow(O, function () { return [-1.8, Y(0)]; }, { color: K.orange, width: 6 });
    var goc = function () { return Math.atan(2 * f.s.v * x.s.v / 36); };
    var fT = S.arrow(M, function () { var m = M(), a = goc(); return [m[0] + 1.6 * Math.cos(a), m[1] + 1.6 * Math.sin(a)]; }, { color: K.green, width: 6 });
    var lH = S.tex(function () { return [-2.2, Y(0)]; }, 'H', { color: K.orange }), lT = S.tex(function () { var m = M(), a = goc(); return [m[0] + 1.2 * Math.cos(a) - 0.45, m[1] + 1.2 * Math.sin(a) + 0.35]; }, 'T', { color: K.green });
    /* tam giác lực phía trên */
    var G = [-2.4, 2.5], a1 = [0.4, 2.5], a2 = function () { return [0.4, 2.5 + 2.2 * Math.tan(goc())]; };
    var c1 = S.arrow(G, a1, { color: K.orange, width: 4 }), c2 = S.arrow(a1, a2, { color: K.blue, width: 4 }), c3 = S.arrow(G, a2, { color: K.green, width: 4 });
    var k1 = S.tex([-1, 2.05], 'H', { color: K.orange }), k2 = S.tex([0.95, 2.85], 'wx', { color: K.blue });
    var ct = S.tex([4.1, 3.6], 'y = \\dfrac{w x^2}{2H}', { color: K.yellow, size: 1.1 });
    var so = S.tex([-4.6, 4.3], function () { return 'f = ' + S.fmt(2 * f.s.v, 1) + '\\text{ m},\\ H = ' + S.fmt(H(), 1) + '\\text{ kN}'; }, { color: K.yellow, size: 0.9 });
    S.step('Cầu treo: hai trụ, cáp chủ, các thanh treo đều nhau và mặt cầu.', [S.create(tru), S.create(mat, { delay: 0.5 }), S.create(day, { delay: 0.8 }), S.create(treo, { delay: 1.3 })]);
    S.step('Mặt cầu nặng hơn cáp nhiều, tải chia đều theo <b>phương ngang</b>: $w$ kN trên mỗi mét.', [S.create(tai), S.write(lw, { delay: 0.8 })]);
    S.step('Cắt đoạn cáp từ điểm thấp nhất tới hoành độ $x$. Hai đầu có $H$ (nằm ngang) và $T$ (tiếp tuyến).', [S.create(doan), S.show([p0, p1]), S.create([fH, fT], { delay: 0.6 }), S.write([lH, lT], { delay: 1 })]);
    S.step('Ba lực $H$, $wx$, $T$ khép thành tam giác: độ dốc $\\tan\\theta = \\dfrac{wx}{H}$.', [S.create(c1), S.create(c2, { delay: 0.5 }), S.create(c3, { delay: 1 }), S.write([k1, k2], { delay: 1 })]);
    S.step('Đi ra xa hơn, $wx$ lớn dần nên dây dốc và căng thêm. $H$ vẫn thế.', [S.set(x, { v: 1 }, { dur: 1.2 }), S.set(x, { v: 6 }, { dur: 2.5, delay: 1.4 })]);
    S.step('Độ dốc tăng đều theo $x$, tích phân lên được <b>parabol</b>.', [S.write(ct), S.indicate(day, { delay: 0.8 })]);
    S.step('Với nhịp $60$ m, võng $6$ m thì $H = \\dfrac{wL^2}{8f} = 187{,}5$ kN.', [S.write(so)], { wait: 1.5 });
    S.step('Võng chỉ còn một nửa: $H$ tăng gấp đôi.', [S.set(f, { v: 1.5 }, { dur: 2.5 })], { wait: 1.5 });
  }
});
