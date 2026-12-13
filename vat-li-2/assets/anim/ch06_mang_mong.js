/* Hoạt hình ch06 bài 9: giao thoa trên màng mỏng, đổi pha khi phản xạ, màng xà phòng và lớp chống phản xạ */
GeoAnim.register('ch06_mang_mong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var PI = Math.PI, i;
    function range(a, b, n) { var r = []; for (var q = 0; q <= n; q++) r.push(a + (b - a) * q / n); return r; }
    var t = S.value(300), n = S.value(1.33), lam = S.value(532), f1 = S.value(1), f2 = S.value(0), tt = S.value(0);
    var yT = 0.4, ox = -4.4, ex = 1.8, ey = 3.2;
    function tv() { return t.s.v / 300 * 1.3; }
    function yB() { return yT - tv(); }
    var O1 = [ox, yT];
    var Bp = function () { return [ox + 0.4 * tv(), yB()]; };
    var O2 = function () { return [ox + 0.8 * tv(), yT]; };
    var film = S.polygon(function () { return [[-7.5, yT], [-1.0, yT], [-1.0, yB()], [-7.5, yB()]]; }, { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 2 });
    var subs = S.polygon(function () { return [[-7.5, yB()], [-1.0, yB()], [-1.0, -2.0], [-7.5, -2.0]]; }, { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 });
    var airT = S.text([-6.6, 1.6], 'không khí', { color: K.muted, size: 0.8 });
    var filmL = S.text([-3.5, -2.4], 'màng (chiết suất $n$, dày $t$)', { color: K.teal, size: 0.8 });
    var subL = S.text([-6.3, -1.5], 'thủy tinh', { color: K.muted, size: 0.8 });
    var inc = S.arrow([ox - ex, yT + ey], O1, { color: K.yellow, width: 3 });
    var ray1 = S.segment(O1, [ox + ex, yT + ey], { color: K.blue, width: 3 });
    var ray2a = S.segment(O1, Bp, { color: K.green, width: 3 });
    var ray2b = S.segment(Bp, O2, { color: K.green, width: 3 });
    var ray2c = S.segment(O2, function () { return [ox + 0.8 * tv() + ex, yT + ey]; }, { color: K.green, width: 3 });
    var tL1 = S.tex([-5.4, yT + 2.6], '1', { color: K.blue, size: 0.9 }), tL2 = S.tex([-1.6, yT + 3.0], '2', { color: K.green, size: 0.9 });
    var l1 = S.tex([-2.7, yT + 4.0], '\\text{tia }1', { color: K.blue, size: 0.9 }), l2 = S.tex([-0.8, yT + 4.0], '\\text{tia }2', { color: K.green, size: 0.9 });
    var twoT = S.tex([-2.6, 0.0], '2t', { color: K.yellow, size: 1.0 });
    var ph1 = S.tex([-6.5, 0.9], '\\text{đổi pha }\\pi', { color: K.blue, size: 0.85 });
    var ph2 = S.tex([-6.2, -1.5], '\\text{không đổi pha}', { color: K.green, size: 0.85 });
    var ph1b = S.tex([-6.5, 0.9], '\\text{đổi pha }\\pi', { color: K.blue, size: 0.85 });
    var ph2b = S.tex([-6.4, -0.5], '\\text{đổi pha }\\pi', { color: K.green, size: 0.85 });
    // sóng bên phải
    var k = 2 * PI / 2.0, xw = range(1.8, 7.6, 120), A0 = 0.6;
    function p1() { return PI * f1.s.v; }
    function p2() { return PI * f2.s.v + 4 * PI * n.s.v * t.s.v / lam.s.v; }
    function W(x, p) { return A0 * Math.sin(k * x - tt.s.v + p); }
    var w1 = S.path(function () { return xw.map(function (x) { return [x, 3.7 + W(x, p1())]; }); }, { color: K.blue, width: 3 });
    var w2 = S.path(function () { return xw.map(function (x) { return [x, 2.1 + W(x, p2())]; }); }, { color: K.green, width: 3 });
    var ws = S.path(function () { return xw.map(function (x) { return [x, 0.0 + W(x, p1()) + W(x, p2())]; }); }, { color: K.yellow, width: 4 });
    var wl1 = S.tex([0.8, 3.7], '\\text{tia }1', { color: K.blue, size: 0.85 }), wl2 = S.tex([0.8, 2.1], '\\text{tia }2', { color: K.green, size: 0.85 }), wls = S.tex([0.8, 0.0], '\\text{tổng}', { color: K.yellow, size: 0.85 });
    function Atot() { return 2 * Math.abs(Math.cos((p2() - p1()) / 2)); }
    var opdTx = S.tex([-3.6, -3.4], function () { var o = 2 * n.s.v * t.s.v; return '2nt = ' + S.fmt(o, 0) + '\\ \\text{nm} = ' + S.fmt(o / lam.s.v, 2) + '\\,\\lambda'; }, { color: K.white, size: 1.05 });
    var ampTx = S.tex([-3.6, -4.3], function () {
      var a = Atot(); var w = a > 1.85 ? '\\ \\text{(sáng)}' : (a < 0.15 ? '\\ \\text{(tối)}' : '');
      return 'A_{tổng} = ' + S.fmt(a, 2) + '\\,A' + w;
    }, { color: K.yellow, size: 1.05 });
    var lamN = S.tex([4.7, -3.4], function () { return '\\lambda_n = \\dfrac{\\lambda}{n} = ' + S.fmt(lam.s.v / n.s.v, 0) + '\\ \\text{nm}'; }, { color: K.teal, size: 0.95 });
    var sum1 = S.tex([3.8, -3.4], '\\text{một tia đổi pha: sáng khi } 2nt = (m + \\tfrac12)\\lambda', { color: K.yellow, size: 0.85 });
    var sum2 = S.tex([3.8, -4.3], '\\text{hai tia cùng đổi pha: ngược lại}', { color: K.yellow, size: 0.85 });
    var tmin = S.tex([4.7, -4.3], function () { return 't_{min} = \\dfrac{\\lambda}{4n} = ' + S.fmt(lam.s.v / (4 * n.s.v), 1) + '\\ \\text{nm}'; }, { color: K.teal, size: 0.95 });

    S.step('Ánh sáng tới một <b>màng mỏng</b>, ví dụ màng xà phòng ($n = 1{,}33$, dày $t = 300$ nm) trong không khí. Ta vẽ tia nghiêng cho dễ nhìn, thực tế gần vuông góc.',
      [S.create(film, { dur: 0.8 }), S.fadeIn(airT, { delay: 0.5 }), S.fadeIn(filmL, { delay: 0.6 }), S.create(inc, { delay: 0.6 }), S.create([ray1, ray2a], { delay: 1.1 }), S.create(ray2b, { delay: 1.5 }), S.create(ray2c, { delay: 1.9 }), S.write([l1, l2], { delay: 2.2 })], { wait: 0.5 });
    S.step('Tia 1 phản xạ ngay ở mặt trên; tia 2 đi vào màng, phản xạ ở mặt dưới rồi quay ra. Hai tia là hai sóng kết hợp nên <b>giao thoa</b>.',
      [S.indicate(ray1, { dur: 1.2 }), S.indicate([ray2a, ray2b, ray2c], { delay: 1.2, dur: 1.2 })], { wait: 0.5 });
    S.step('Tia 2 đi thêm quãng $2t$ trong màng, nơi bước sóng chỉ còn $\\lambda_n = \\lambda/n = ' + S.fmt(532 / 1.33, 0) + '$ nm. Hiệu đường đi quang học là $2nt = ' + S.fmt(2 * 1.33 * 300, 0) + '$ nm $= ' + S.fmt(2 * 1.33 * 300 / 532, 2) + '\\lambda$.',
      [S.write(twoT), S.indicate([ray2a, ray2b], { delay: 0.3, color: K.yellow }), S.write(opdTx, { delay: 0.8 })], { wait: 0.8 });
    S.step('Còn <b>đổi pha</b>: tia 1 phản xạ lên môi trường chiết quang hơn nên đổi pha $\\pi$ (như xung đầu cố định); tia 2 phản xạ ở biên với không khí nên không đổi pha.',
      [S.write(ph1), S.write(ph2, { delay: 0.8 })], { wait: 0.8 });
    S.step('Đường đi cho lệch pha $2\\pi\\cdot 1{,}5 = 3\\pi$, cộng thêm $\\pi$ do đổi pha là $4\\pi$: hai sóng <b>cùng pha</b>, đỉnh gặp đỉnh, tổng gấp đôi biên độ. Màng <b>phản xạ sáng</b>.',
      [S.create(w1, { dur: 1.2 }), S.create(w2, { delay: 0.3, dur: 1.2 }), S.write([wl1, wl2, wls], { delay: 0.8 }), S.create(ws, { delay: 1.5, dur: 1.2 }), S.write(ampTx, { delay: 2 }),
       S.set(tt, { v: 2 * PI }, { dur: 4, ease: 'linear' })], { wait: 0.3 });
    S.step('Màng càng mỏng thì $2nt \\to 0$: chỉ còn độ lệch pha $\\pi$ do phản xạ, hai tia <b>triệt tiêu</b>. Vì vậy chỗ mỏng nhất của bong bóng xà phòng trông tối đen.',
      [S.set(t, { v: 0 }, { dur: 5, ease: 'inOut' }), S.fadeOut(twoT, { delay: 4.5, dur: 0.4 }), S.set(tt, { v: 5 * PI }, { dur: 5, ease: 'linear' })], { wait: 1 });
    S.step('Lớp phủ chống phản xạ: MgF₂ ($n = 1{,}38$) trên thủy tinh ($n = 1{,}52$). Cả hai tia đều đổi pha $\\pi$, nên triệt tiêu khi $2nt = \\lambda/2$, tức $t_{min} = \\lambda / 4n$.',
      [S.fadeOut([ph1, ph2, twoT], { dur: 0.4 }), S.fadeIn(subs, { delay: 0.2 }), S.fadeIn(subL, { delay: 0.3 }), S.fadeOut(filmL, { dur: 0.3 }), S.write([ph1b, ph2b], { delay: 0.6 }),
       S.set(f2, { v: 1 }, { dur: 0.8, delay: 0.4 }), S.set(n, { v: 1.38 }, { dur: 1.2, delay: 0.4 }), S.set(lam, { v: 550 }, { dur: 1.2, delay: 0.4 }),
       S.set(t, { v: 550 / (4 * 1.38) }, { dur: 3, delay: 1.2 }), S.write(tmin, { delay: 3.5 }), S.set(tt, { v: 8 * PI }, { dur: 5, ease: 'linear' })], { wait: 0.8 });
    S.step('<b>Tổng kết:</b> hai tia phản xạ giao thoa theo hiệu đường quang học $2nt$ và số lần đổi pha. Một tia đổi pha: sáng khi $2nt = (m + \\tfrac12)\\lambda$. Hai tia cùng đổi pha thì ngược lại.',
      [S.fadeOut([opdTx, ampTx, tmin, ph1b, ph2b], { dur: 0.4 }), S.write(sum1, { delay: 0.5 }), S.write(sum2, { delay: 1.2 }), S.indicate(sum1, { delay: 2 })], { wait: 1.5 });
  }
});
