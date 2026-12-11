/* Hoạt hình ch02 bài 1: đổi biến u = x² + 1: ∫₀² 2x/(x²+1) dx = ∫₁⁵ du/u */
GeoAnim.register('ch02_doi_bien', {
  bbox: [-1.2, 4.3, 9.8, -2.6], axes: false,
  build: function (S, K) {
    var sc = 2.4, X0 = 4, b = 2, ub = b * b + 1, I = Math.log(ub);
    var g = function (x) { return 2 * x / (x * x + 1); }, h = function (u) { return 1 / u; };
    var gy = function (x) { return sc * g(x); }, hy = function (x) { return sc * h(x - X0); };
    var area = function (fn, a, c, n, dx) { var p = [], i, x; for (i = 0; i <= n; i++) { x = a + (c - a) * i / n; p.push([dx + x, sc * fn(x)]); } p.push([dx + c, 0], [dx + a, 0]); return p; };
    var ax1 = S.arrow([-0.4, 0], [2.7, 0], { color: K.muted, width: 1.5 }), ay1 = S.arrow([0, -0.4], [0, 3.3], { color: K.muted, width: 1.5 });
    var ax2 = S.arrow([X0 - 0.4, 0], [X0 + 5.7, 0], { color: K.muted, width: 1.5 }), ay2 = S.arrow([X0, -0.4], [X0, 3.3], { color: K.muted, width: 1.5 });
    var lx = S.tex([2.75, -0.35], 'x', { color: K.muted, size: 0.8 }), lu = S.tex([X0 + 5.75, -0.35], 'u', { color: K.muted, size: 0.8 });
    var t2 = S.tex([2, -0.45], '2', { color: K.green, size: 0.8 }), u1 = S.tex([X0 + 1, -0.45], '1', { color: K.green, size: 0.8 }), u5 = S.tex([X0 + 5, -0.45], '5', { color: K.orange, size: 0.8 });
    var gx = S.graph(gy, 0, 2.5, { color: K.blue, width: 3 });
    var tg = S.tex([0.3, 3.7], 'g(x) = \\dfrac{2x}{x^2+1}', { color: K.blue, size: 0.85, anchor: 'left' });
    var Ar = S.polygon(area(g, 0, b, 60, 0), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var q = S.tex([-1.1, -1.7], '\\int_0^{2} \\dfrac{2x}{x^2+1}\\,dx = \\;?', { color: K.green, size: 0.95, anchor: 'left' });
    var uu = S.tex([-1.1, -1.7], 'u = x^2 + 1,\\quad du = 2x\\,dx', { color: K.yellow, size: 1, anchor: 'left' });
    var lim = S.tex([-1.1, -2.3], 'x:\\,0 \\to 2 \\;\\Rightarrow\\; u:\\,1 \\to 5', { color: K.orange, size: 0.9, anchor: 'left' });
    var hu = S.graph(function (x) { return hy(x); }, X0 + 0.8, X0 + 5.3, { color: K.orange, width: 3 });
    var th = S.tex([X0 + 2.6, 3.7], 'h(u) = \\dfrac{1}{u}', { color: K.orange, size: 0.85, anchor: 'left' });
    var Br = S.polygon(area(h, 1, ub, 80, X0), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var eq = S.tex([-1.1, -1.7], '\\int_0^{2} \\dfrac{2x}{x^2+1}\\,dx = \\int_1^{5} \\dfrac{du}{u}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var res = S.tex([-1.1, -1.7], '= \\ln|u|\\Big|_1^{5} = \\ln 5 \\approx ' + S.fmt(I, 3), { color: K.yellow, size: 1, anchor: 'left' });
    var fin = S.tex([-1.1, -1.7], '\\int_a^b f(u(x))\\,u\'(x)\\,dx = \\int_{u(a)}^{u(b)} f(u)\\,du', { color: K.yellow, size: 0.95, anchor: 'left' });
    S.step('Cần tính $\\int_0^{2} \\dfrac{2x}{x^2+1}\\,dx$: diện tích dưới đồ thị $g(x) = \\dfrac{2x}{x^2+1}$. Phân thức này chưa có nguyên hàm quen thuộc.',
      [S.create([ax1, ay1], { dur: 0.8 }), S.fadeIn([lx, t2], { delay: 0.5 }), S.create(gx, { delay: 0.5, dur: 1.4 }), S.fadeIn(tg, { delay: 1.2 }), S.fadeIn(Ar, { delay: 1.6 }), S.write(q, { delay: 1.8 })]);
    S.step('Mẫu là $x^2 + 1$ và tử là $2x$, đúng đạo hàm của mẫu. Đặt $u = x^2 + 1$ thì $du = 2x\\,dx$.',
      [S.fadeOut(q, { dur: 0.3 }), S.write(uu, { delay: 0.3 }), S.indicate(tg, { delay: 1.2 })]);
    S.step('Đổi cận luôn: $x = 0$ cho $u = 1$; $x = 2$ cho $u = 2^2 + 1 = 5$.',
      [S.write(lim, { delay: 0.3 }), S.fadeIn([u1, u5], { delay: 0.6 })]);
    S.step('Trong biến $u$, hàm cần tích phân chỉ là $h(u) = \\dfrac{1}{u}$ trên $[1;\\,5]$.',
      [S.create([ax2, ay2], { dur: 0.8 }), S.fadeIn(lu, { delay: 0.5 }), S.create(hu, { delay: 0.5, dur: 1.4 }), S.fadeIn(th, { delay: 1.2 })]);
    S.step('Hình dạng miền thay đổi, nhưng <b>diện tích không đổi</b>: hai vùng xanh lá bằng nhau, vì $2x\\,dx$ chính là $du$.',
      [S.fadeIn(Br, { delay: 0.3 }), S.fadeOut([uu, lim], { dur: 0.3 }), S.write(eq, { delay: 0.5 }), S.indicate([Ar, Br], { delay: 1.5 })]);
    S.step('Nguyên hàm của $\\dfrac{1}{u}$ là $\\ln|u|$, nên kết quả là $\\ln 5 \\approx ' + S.fmt(I, 3) + '$. Không cần đổi ngược về $x$ vì cận đã đổi.',
      [S.fadeOut(eq, { dur: 0.3 }), S.write(res, { delay: 0.3 })]);
    S.step('<b>Đổi biến số:</b> chọn $u = u(x)$, đổi cả $dx$ lẫn cận, rồi tích phân theo $u$.',
      [S.fadeOut(res, { dur: 0.3 }), S.write(fin, { delay: 0.3 }), S.indicate(fin, { delay: 1.3 })], { wait: 1.5 });
  }
});
