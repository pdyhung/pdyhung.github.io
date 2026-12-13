/* Hoạt hình ch02 bài 5: định luật vạn vật hấp dẫn, F giảm 4 lần khi r tăng gấp đôi, g trên các thiên thể */
GeoAnim.register('ch02_luc_hap_dan', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var r = S.value(1);
    var x1 = -6.5, x2 = function () { return x1 + 2.6 * r.s.v; };
    var b1 = S.circle([x1, 2.5], 0.7, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var b2 = S.circle(function () { return [x2(), 2.5]; }, 0.5, { color: K.green, fill: K.green, fillOpacity: 0.35, width: 3 });
    var Fl = function () { return 3 / (r.s.v * r.s.v); };
    var f1 = S.arrow([x1, 3.8], function () { return [x1 + Fl(), 3.8]; }, { color: K.red, width: 4 });
    var f2 = S.arrow(function () { return [x2(), 1.2]; }, function () { return [x2() - Fl(), 1.2]; }, { color: K.red, width: 4 });
    var l1 = S.tex([x1 - 0.1, 4.6], 'm_1', { color: K.blue, size: 0.9 });
    var l2 = S.tex(function () { return [x2(), 0.4]; }, 'm_2', { color: K.green, size: 0.9 });
    var rl = S.tex(function () { return [(x1 + x2()) / 2 + 0.4, 2.5]; }, function () { return 'r = ' + S.fmt(r.s.v, 1); }, { color: K.orange, size: 0.9 });
    var law = S.tex([3.4, 3.4], 'F = G\\dfrac{m_1 m_2}{r^2}', { color: K.yellow, size: 1.4 });
    // đồ thị F(r)
    var gx = function (rr) { return -5.5 + (rr - 0.5) * 4.2; }, gy = function (rr) { return -4.2 + 2.2 / (rr * rr); };
    var ax1 = S.arrow([-5.5, -4.2], [6.2, -4.2], { color: K.grey, width: 2 });
    var ax2 = S.arrow([-5.5, -4.2], [-5.5, -0.3], { color: K.grey, width: 2 });
    var axl = S.tex([6.6, -4.2], 'r', { color: K.muted, size: 0.9 }), ayl = S.tex([-5.0, -0.2], 'F', { color: K.muted, size: 0.9 });
    var pts = []; for (var i = 0; i <= 50; i++) { var rr = 0.8 + 2.4 * i / 50; pts.push([gx(rr), gy(rr)]); }
    var curve = S.polyline(pts, { color: K.red, width: 3 });
    var mk = S.point(function () { return [gx(r.s.v), gy(r.s.v)]; }, { color: K.yellow, r: 6 });
    var rat = S.tex([3.6, -1.3], function () { return '\\dfrac{F}{F_0} = \\dfrac{1}{r^2} = ' + S.fmt(1 / (r.s.v * r.s.v), 2); }, { color: K.yellow, size: 0.95 });
    // g trên các thiên thể
    var GC = 6.67e-11, ME = 5.97e24, RE = 6.371e6, MM = 7.35e22, RM = 1.737e6;
    var gv = [GC * ME / (RE * RE), GC * ME / Math.pow(2 * RE, 2), GC * MM / (RM * RM)];
    var names = ['Mặt đất', 'Độ cao $h = R$', 'Mặt Trăng'], cols = [K.blue, K.purple, K.teal], bx = [-4.5, 0, 4.5];
    var bars = gv.map(function (g, i) {
      return S.polygon([[bx[i] - 1, -3.5], [bx[i] + 1, -3.5], [bx[i] + 1, -3.5 + g * 0.5], [bx[i] - 1, -3.5 + g * 0.5]], { color: cols[i], fill: cols[i], fillOpacity: 0.35, width: 3 });
    });
    var vals = gv.map(function (g, i) { return S.tex([bx[i], -3.5 + g * 0.5 + 0.6], 'g = ' + S.fmt(g, 2) + '\\ \\text{m/s}^2', { color: cols[i], size: 0.85 }); });
    var nms = names.map(function (s, i) { return S.text([bx[i], -4.3], s, { color: K.text }); });
    var fin = S.tex([0, 3.7], 'g = \\dfrac{GM}{(R+h)^2}', { color: K.yellow, size: 1.3 });
    var all = [b1, b2, f1, f2, l1, l2, rl, law, ax1, ax2, axl, ayl, curve, mk, rat];

    S.step('Hai vật bất kì đều hút nhau. Lực hút $F$ (mũi tên đỏ) luôn hướng vào vật kia, hai lực bằng nhau và ngược chiều.',
      [S.create([b1, b2]), S.write([l1, l2], { delay: 0.6 }), S.create([f1, f2], { delay: 1 }), S.write(rl, { delay: 1.4 })]);
    S.step('Newton: lực hút tỉ lệ với tích hai khối lượng và tỉ lệ nghịch với <b>bình phương</b> khoảng cách.',
      [S.write(law, { dur: 1.6 }), S.indicate(law, { delay: 1.8 })]);
    S.step('Kéo hai vật ra xa gấp đôi ($r$ từ $1$ lên $2$): lực chỉ còn $\\tfrac14$. Đồ thị $F(r)$ giảm rất nhanh.',
      [S.create([ax1, ax2]), S.write([axl, ayl], { delay: 0.4 }), S.create(curve, { delay: 0.6, dur: 1.2 }), S.create(mk, { delay: 1.6 }),
       S.write(rat, { delay: 1.8 }), S.set(r, { v: 2, dur: 3, delay: 2.2, ease: 'inOut' })]);
    S.step('Ra xa gấp ba ($r = 3$): lực chỉ còn $\\tfrac19$. Khoảng cách tăng, lực hút giảm theo bình phương.',
      [S.set(r, { v: 3, dur: 3, ease: 'inOut' })]);
    S.step('Áp dụng cho một vật trên bề mặt thiên thể: $g = GM/R^2$. Trên Trái Đất $g \\approx ' + S.fmt(gv[0], 2) + '$, ở độ cao $h = R$ chỉ còn $\\tfrac14$, trên Mặt Trăng chỉ khoảng $' + S.fmt(gv[2], 2) + '$ m/s².',
      [S.fadeOut(all, { dur: 0.6 }), S.create(bars, { delay: 0.8, dur: 1.2 }), S.write(vals, { delay: 1.2 }), S.fadeIn(nms, { delay: 1.4 })]);
    S.step('<b>Tổng kết:</b> $F = G\\dfrac{m_1m_2}{r^2}$; gia tốc rơi tự do $g = \\dfrac{GM}{(R+h)^2}$ giảm khi lên cao hoặc khi ở thiên thể nhẹ hơn.',
      [S.write(fin), S.indicate(fin, { delay: 1 })], { wait: 1 });
  }
});
