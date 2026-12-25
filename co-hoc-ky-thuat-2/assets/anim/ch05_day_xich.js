/* Hoạt hình ch05 bài 5: dây xích và parabol cùng nhịp, cùng độ võng; tăng f/L. */
GeoAnim.register('ch05_day_xich', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var n = S.value(0.3), W = 12, y0 = 3.2;
    function catC(f) { var a = 0.2, b = 20000, i, m; for (i = 0; i < 80; i++) { m = (a + b) / 2; if (m * (Math.cosh(6 / m) - 1) > f) a = m; else b = m; } return (a + b) / 2; }
    var yc = function (u) { var f = n.s.v * W, c = catC(f); return y0 - f + c * (Math.cosh(u / c) - 1); };
    var yp = function (u) { var f = n.s.v * W; return y0 - f + f * u * u / 36; };
    var mau = function (fn) { return function () { var a = [], i; for (i = 0; i <= 60; i++) { var u = -6 + i / 5; a.push([u, fn(u)]); } return a; }; };
    var xich = S.polyline(mau(yc), { color: K.green, width: 6 }), para = S.polyline(mau(yp), { color: K.orange, width: 4, dash: 9 });
    var g = [S.point([-6, y0], { color: K.white, r: 6 }), S.point([6, y0], { color: K.white, r: 6 })];
    /* các hạt cách đều theo chiều dài dây */
    var hat = []; for (var i = 1; i <= 11; i++) (function (k) {
      hat.push(S.point(function () { var c = catC(n.s.v * W), s = c * Math.sinh(6 / c) * (k / 6 - 1), u = c * Math.asinh(s / c); return [u, yc(u)]; }, { color: K.blue, r: 7 }));
    })(i);
    /* các hạt cách đều theo phương ngang */
    var deu = []; for (var j = 1; j <= 11; j++) (function (u) { deu.push(S.point(function () { return [u, yp(u)]; }, { color: K.yellow, r: 6 })); })(j - 6);
    var giong = []; for (var m = -5; m <= 5; m++) (function (u) { giong.push(S.segment(function () { return [u, yp(u)]; }, [u, y0], { color: K.grey, width: 1.5, dash: 6 })); })(m);
    var l1 = S.tex([-4.3, 4.4], '\\text{dây xích}', { color: K.green }), l2 = S.tex([4.3, 4.4], '\\text{parabol}', { color: K.orange });
    var so = S.tex([0, 4.4], function () { return 'f/L = ' + S.fmt(n.s.v, 2); }, { color: K.white });
    var lech = S.segment(function () { return [3, yc(3)]; }, function () { return [3, yp(3)]; }, { color: K.red, width: 6 });
    var ct = S.tex([0, -4.3], 'y = c\\left(\\cosh\\dfrac{x}{c} - 1\\right),\\quad c = \\dfrac{H}{w_0}', { color: K.green });
    var ct2 = S.tex([0, -4.3], 'x/c \\text{ nhỏ}:\\ \\ y \\approx \\dfrac{x^2}{2c} = \\dfrac{w_0 x^2}{2H}', { color: K.yellow });
    S.step('Sợi xích tự treo: các hạt nặng như nhau, cách đều nhau <b>dọc theo dây</b>.', [S.create(xich), S.show(g), S.show(hat, { delay: 1 }), S.write(l1, { delay: 1 })]);
    S.step('Cầu treo thì khác: tải cách đều theo <b>phương ngang</b>, cho đường parabol.', [S.fadeOut(hat), S.create(para), S.create(giong, { delay: 0.8 }), S.show(deu, { delay: 1.2 }), S.write(l2, { delay: 1 })]);
    S.step('Cho hai đường cùng nhịp, cùng độ võng $f/L = 0{,}3$: chúng đã lệch nhau một chút.', [S.fadeOut(deu.concat(giong)), S.write(so), S.create(lech, { delay: 0.6 })]);
    S.step('Võng sâu hơn, $f/L = 0{,}5$: chỗ dốc gần gối có nhiều dây hơn, nên xích lệch rõ.', [S.set(n, { v: 0.5 }, { dur: 2.5 })], { wait: 1.5 });
    S.step('Dây chỉ võng ít, $f/L = 0{,}05$: hai đường gần như <b>trùng khít</b>.', [S.set(n, { v: 0.05 }, { dur: 3 })], { wait: 1.5 });
    S.step('Đường thật của dây tự treo dùng hàm $\\cosh$ (cosin hyperbolic).', [S.set(n, { v: 0.3 }, { dur: 2 }), S.write(ct, { delay: 1 })]);
    S.step('Khi dây thoải, $\\cosh$ thu về parabol. Đó là lí do đường dây điện thường tính như parabol.', [S.fadeOut(ct), S.write(ct2, { delay: 0.6 }), S.set(n, { v: 0.1 }, { dur: 2, delay: 0.6 })], { wait: 1.5 });
  }
});
