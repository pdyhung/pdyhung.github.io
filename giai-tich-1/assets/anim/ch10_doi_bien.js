/* Hoạt hình ch10 bài 7: đổi biến u = x²: ∫₀^1,5 2x·cos(x²) dx = ∫₀^2,25 cos u du */
GeoAnim.register('ch10_doi_bien', {
  bbox: [-1.5, 3.4, 8.5, -2.9], axes: false,
  build: function (S, K) {
    var b = 1.5, ub = b * b, X0 = 4.4;                 // gốc của bảng thứ hai (theo u) đặt tại x = X0
    var g = function (x) { return 2 * x * Math.cos(x * x); };
    var fu = function (u) { return Math.cos(u); };
    var zero = function () { return 0; };
    var area = function (h, a, c, n, dx) { var p = [], i, x; for (i = 0; i <= n; i++) { x = a + (c - a) * i / n; p.push([dx + x, h(x)]); } p.push([dx + c, 0], [dx + a, 0]); return p; };
    var ax1 = S.arrow([-0.4, 0], [3.2, 0], { color: K.muted, width: 1.5 }), ay1 = S.arrow([0, -1.8], [0, 3.0], { color: K.muted, width: 1.5 });
    var ax2 = S.arrow([X0 - 0.4, 0], [X0 + 3.4, 0], { color: K.muted, width: 1.5 }), ay2 = S.arrow([X0, -1.3], [X0, 3.0], { color: K.muted, width: 1.5 });
    var lx = S.tex([3.1, -0.4], 'x', { color: K.muted, size: 0.8 }), lu = S.tex([X0 + 3.3, -0.4], 'u', { color: K.muted, size: 0.8 });
    var gx = S.graph(g, 0, 1.5, { color: K.blue, width: 3 });
    var tg = S.tex([0.2, 2.9], 'g(x) = 2x\\cos(x^2)', { color: K.blue, size: 0.85, anchor: 'left' });
    var Ar = S.polygon(area(g, 0, b, 60, 0), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var q = S.tex([-1.4, -2.45], '\\int_0^{1{,}5} 2x\\cos(x^2)\\,dx = \\;?', { color: K.green, size: 0.9, anchor: 'left' });
    var uu = S.tex([-1.4, -2.45], 'u = x^2,\\quad du = 2x\\,dx', { color: K.yellow, size: 1, anchor: 'left' });
    var lim = S.tex([2.6, -1.75], 'x:\\,0 \\to 1{,}5 \\;\\Rightarrow\\; u:\\,0 \\to ' + S.fmt(ub, 2), { color: K.orange, size: 0.8, anchor: 'left' });
    var shift = S.polyline((function () { var p = [], i, x; for (i = 0; i <= 60; i++) { x = 3 * i / 60; p.push([X0 + x, fu(x)]); } return p; })(), { color: K.orange, width: 3 });
    var tf = S.tex([X0 + 0.3, 2.9], 'f(u) = \\cos u', { color: K.orange, size: 0.85, anchor: 'left' });
    var Br = S.polygon(area(fu, 0, ub, 60, X0), { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var eq = S.tex([-1.4, -2.45], '\\int_0^{1{,}5} 2x\\cos(x^2)\\,dx = \\int_0^{' + S.fmt(ub, 2) + '} \\cos u\\,du', { color: K.yellow, size: 0.9, anchor: 'left' });
    var res = S.tex([-1.4, -2.45], '= \\sin u\\Big|_0^{' + S.fmt(ub, 2) + '} = \\sin ' + S.fmt(ub, 2) + ' \\approx ' + S.fmt(Math.sin(ub), 3), { color: K.yellow, size: 0.95, anchor: 'left' });
    var fin = S.tex([-1.4, -2.45], '\\int_a^b f(u(x))\\,u\'(x)\\,dx = \\int_{u(a)}^{u(b)} f(u)\\,du', { color: K.yellow, size: 0.9, anchor: 'left' });
    S.step('Ta cần tính $\\int_0^{1{,}5} 2x\\cos(x^2)\\,dx$. Đây là diện tích có dấu dưới đồ thị $g(x) = 2x\\cos(x^2)$, nhưng chưa có nguyên hàm nào hiển nhiên.',
      [S.create([ax1, ay1], { dur: 0.8 }), S.fadeIn(lx, { delay: 0.5 }), S.create(gx, { delay: 0.5, dur: 1.4 }), S.fadeIn(tg, { delay: 1.2 }), S.fadeIn(Ar, { delay: 1.6 }), S.write(q, { delay: 1.8 })]);
    S.step('Nhận xét: trong $\\cos(x^2)$ có hàm trong $x^2$, và ngoài ra có đúng thừa số $2x$ là đạo hàm của $x^2$. Đặt $u = x^2$ thì $du = 2x\\,dx$.',
      [S.fadeOut(q, { dur: 0.3 }), S.write(uu, { delay: 0.3 }), S.indicate(tg, { delay: 1.2 })]);
    S.step('Đổi cận luôn: khi $x = 0$ thì $u = 0$; khi $x = 1{,}5$ thì $u = 1{,}5^2 = ' + S.fmt(ub, 2) + '$.',
      [S.write(lim, { delay: 0.3 })]);
    S.step('Trong biến $u$, hàm cần tích phân chỉ là $f(u) = \\cos u$ trên $[0;\\,' + S.fmt(ub, 2) + ']$.',
      [S.create([ax2, ay2], { dur: 0.8 }), S.fadeIn(lu, { delay: 0.5 }), S.create(shift, { delay: 0.5, dur: 1.4 }), S.fadeIn(tf, { delay: 1.2 })]);
    S.step('Miền bị biến dạng, nhưng <b>diện tích có dấu không đổi</b>: hai vùng xanh lá có cùng diện tích, vì $2x\\,dx$ chính là $du$.',
      [S.fadeIn(Br, { delay: 0.3 }), S.fadeOut(uu, { dur: 0.3 }), S.write(eq, { delay: 0.5 }), S.indicate([Ar, Br], { delay: 1.5 })]);
    S.step('Bây giờ nguyên hàm của $\\cos u$ là $\\sin u$: kết quả $\\sin ' + S.fmt(ub, 2) + ' \\approx ' + S.fmt(Math.sin(ub), 3) + '$. Không cần đổi ngược về $x$, vì cận đã đổi.',
      [S.fadeOut(eq, { dur: 0.3 }), S.write(res, { delay: 0.3 })]);
    S.step('<b>Đổi biến số:</b> chọn $u = u(x)$, đổi cả $dx$ lẫn cận, rồi tính tích phân theo $u$.',
      [S.fadeOut(res, { dur: 0.3 }), S.write(fin, { delay: 0.3 }), S.indicate(fin, { delay: 1.3 })], { wait: 1.5 });
  }
});
