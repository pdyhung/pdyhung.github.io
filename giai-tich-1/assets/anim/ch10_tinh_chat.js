/* Hoạt hình ch10 bài 3: tính chất của tích phân xác định, f(x) = x²/8 + 0,5 */
GeoAnim.register('ch10_tinh_chat', {
  bbox: [-5, 6.5, 7, -3.5], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return x * x / 8 + 0.5; };
    var P = function (x) { return x * x * x / 24 + 0.5 * x; };           // nguyên hàm của f
    var I = function (a, b) { return P(b) - P(a); };
    var band = function (g1, g0, a, b, n) { var p = [], i, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; p.push([x, g1(x)]); } for (i = n; i >= 0; i--) { x = a + (b - a) * i / n; p.push([x, g0(x)]); } return p; };
    var zero = function () { return 0; };
    var gr = S.graph(f, 0, 4.6, { color: K.blue, width: 3 });
    var lf = S.tex([4.8, 3.0], 'f', { color: K.blue, size: 1 });
    var all = S.polygon(band(f, zero, 0, 4, 40), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.35 });
    var p1 = S.polygon(band(f, zero, 0, 1.5, 20), { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.45 });
    var p2 = S.polygon(band(f, zero, 1.5, 4, 30), { color: K.teal, width: 0, fill: K.teal, fillOpacity: 0.45 });
    var cl = S.segment([1.5, 0], [1.5, f(1.5)], { color: K.white, width: 2, dash: 6 });
    var t1 = S.tex([-4.8, -1.5], '\\int_0^4 f = ' + S.fmt(I(0, 4), 3), { color: K.green, size: 0.9, anchor: 'left' });
    var t2 = S.tex([-4.8, -2.7], '\\int_0^{1{,}5} f + \\int_{1{,}5}^4 f = ' + S.fmt(I(0, 1.5), 3) + ' + ' + S.fmt(I(1.5, 4), 3) + ' = ' + S.fmt(I(0, 4), 3), { color: K.teal, size: 0.85, anchor: 'left' });
    var arr = S.arrow([4, -0.9], [0, -0.9], { color: K.red, width: 3 });
    var t3 = S.tex([-4.8, -1.5], '\\int_4^0 f = -\\int_0^4 f = ' + S.fmt(-I(0, 4), 3), { color: K.red, size: 0.9, anchor: 'left' });
    var f2 = S.graph(function (x) { return 2 * f(x); }, 0, 4, { color: K.orange, width: 3, dash: 8 });
    var a2 = S.polygon(band(function (x) { return 2 * f(x); }, zero, 0, 4, 40), { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.3 });
    var t4 = S.tex([-4.8, -1.5], '\\int_0^4 2f = 2\\int_0^4 f = ' + S.fmt(2 * I(0, 4), 3), { color: K.orange, size: 0.9, anchor: 'left' });
    var fg = S.graph(function (x) { return f(x) + 1; }, 0, 4, { color: K.purple, width: 3 });
    var a3 = S.polygon(band(function (x) { return f(x) + 1; }, f, 0, 4, 40), { color: K.purple, width: 0, fill: K.purple, fillOpacity: 0.4 });
    var t5 = S.tex([-4.8, -1.5], '\\int_0^4 (f+1) = \\int_0^4 f + \\int_0^4 1 = ' + S.fmt(I(0, 4), 3) + ' + 4 = ' + S.fmt(I(0, 4) + 4, 3), { color: K.purple, size: 0.85, anchor: 'left' });
    var h = function (x) { return x * x * x / 8; };
    var hg = S.graph(h, -3.3, 3.3, { color: K.yellow, width: 3 });
    var hp = S.polygon(band(h, zero, 0, 3, 30), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.45 });
    var hn = S.polygon(band(h, zero, -3, 0, 30), { color: K.red, width: 0, fill: K.red, fillOpacity: 0.45 });
    var t6 = S.tex([-4.8, 5.6], 'h(x) = \\tfrac{x^3}{8}\\ \\text{(hàm lẻ)}:\\ \\int_{-3}^{3} h = ' + S.fmt(Math.pow(3, 4) / 32 - Math.pow(-3, 4) / 32, 0), { color: K.yellow, size: 0.9, anchor: 'left' });
    var t7 = S.tex([-4.8, -1.5], '\\int_a^b f \\text{ có thể cộng, nhân hằng, đổi cận, chia đoạn}', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Xét $f(x) = \\dfrac{x^2}{8} + 0{,}5$. Tích phân $\\int_0^4 f(x)\\,dx$ là diện tích dưới đồ thị trên $[0;4]$.',
      [S.create(gr, { dur: 1.2 }), S.fadeIn(lf, { delay: 0.8 }), S.fadeIn(all, { delay: 1 }), S.write(t1, { delay: 1.4 })]);
    S.step('<b>Chia đoạn:</b> chọn $c = 1{,}5$ nằm giữa. Diện tích cả miền bằng tổng hai phần: $\\int_a^b f = \\int_a^c f + \\int_c^b f$.',
      [S.fadeOut(all, { dur: 0.4 }), S.fadeIn([p1, p2], { delay: 0.3 }), S.create(cl, { delay: 0.4 }), S.fadeOut(t1, { dur: 0.3 }), S.write(t2, { delay: 0.6 })]);
    S.step('<b>Đổi cận:</b> đi từ $4$ về $0$ thì mọi bề rộng thành âm, nên $\\int_4^0 f = -\\int_0^4 f$.',
      [S.fadeOut([p1, p2, cl, t2], { dur: 0.4 }), S.fadeIn(all, { delay: 0.3 }), S.create(arr, { delay: 0.5 }), S.write(t3, { delay: 0.7 })]);
    S.step('<b>Nhân hằng số:</b> kéo đồ thị cao gấp $2$ thì diện tích cũng gấp $2$: $\\int kf = k\\int f$.',
      [S.fadeOut([arr, t3], { dur: 0.3 }), S.create(f2, { delay: 0.3 }), S.fadeIn(a2, { delay: 0.5 }), S.write(t4, { delay: 0.8 })]);
    S.step('<b>Cộng hàm:</b> đồ thị $f + 1$ nằm cao hơn $f$ đúng $1$ đơn vị: diện tích tăng thêm dải cao $1$, rộng $4$.',
      [S.fadeOut([f2, a2, all, t4], { dur: 0.4 }), S.create(fg, { delay: 0.3 }), S.fadeIn(a3, { delay: 0.6 }), S.write(t5, { delay: 0.9 })]);
    S.step('<b>Đối xứng:</b> với hàm lẻ như $h(x) = \\dfrac{x^3}{8}$, phần diện tích dương (xanh) và âm (đỏ) trên $[-3;3]$ triệt tiêu nhau: $\\int_{-3}^{3} h = 0$.',
      [S.fadeOut([gr, lf, fg, a3, t5], { dur: 0.4 }), S.create(hg, { delay: 0.4 }), S.fadeIn([hp, hn], { delay: 0.8 }), S.write(t6, { delay: 1.2 })]);
    S.step('Các tính chất này cho phép tách một tích phân phức tạp thành những tích phân đơn giản hơn.',
      [S.fadeOut(t6, { dur: 0.3 }), S.write(t7, { delay: 0.3 }), S.indicate(t7, { delay: 1.2 })], { wait: 1.5 });
  }
});
