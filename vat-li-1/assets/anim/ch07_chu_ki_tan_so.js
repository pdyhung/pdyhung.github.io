/* Hoạt hình ch07 bài 2: chu kì, tần số, T = 2π√(m/k) */
GeoAnim.register('ch07_chu_ki_tan_so', {
  bbox: [-8, 5.5, 8, -4.5],
  build: function (S, K) {
  function zig(x0, x1, y) { var n = 10, p = [[x0, y]], i; for (i = 0; i < n; i++) p.push([x0 + (x1 - x0) * (i + 0.5) / n, y + (i % 2 ? -0.3 : 0.3)]); p.push([x1, y]); return p; }
  function box(cx, y, w) { w = w || 0.6; return [[cx - w, y - 0.45], [cx + w, y - 0.45], [cx + w, y + 0.45], [cx - w, y + 0.45]]; }
    var k = 4, m1 = 1, m3 = 4, w1 = Math.sqrt(k / m1), w3 = Math.sqrt(k / m3);
    var T1 = 2 * Math.PI / w1, T3 = 2 * Math.PI / w3, f1 = 1 / T1;
    var g = 9.8, gM = 1.62, L = 1, TE = 2 * Math.PI * Math.sqrt(L / g), TM = 2 * Math.PI * Math.sqrt(L / gM);
    var A = 2.2, X0 = -3.2, WALL = -7.2, Y1 = 3.4, Y2 = 1.2, Y3 = -1.0, t = S.value(0);
    function row(y, am, wf, col) {
      var px = function () { return X0 + am * Math.cos(wf * t.s.v); };
      return [S.segment([WALL, y - 0.8], [WALL, y + 0.8], { color: K.grey, width: 6 }),
        S.polyline(function () { return zig(WALL, px() - 0.5, y); }, { color: K.grey, width: 3 }),
        S.polygon(function () { return box(px(), y, 0.5); }, { color: col, fill: col, fillOpacity: 0.5, width: 3 })];
    }
    var r1 = row(Y1, A, w1, K.blue), r2 = row(Y2, A / 2, w1, K.teal), r3 = row(Y3, A, w3, K.orange);
    var eq = S.segment([X0, -1.9], [X0, 4.4], { color: K.white, dash: 6, width: 2 });
    var l1 = S.tex([-6.6, 4.5], 'm = ' + m1 + '\\ \\text{kg}', { color: K.blue, size: 0.85 });
    var l2 = S.tex([-6.6, 2.3], 'm = ' + m1 + '\\ \\text{kg},\\ A/2', { color: K.teal, size: 0.85 });
    var l3 = S.tex([-6.4, -0.1], 'm = ' + m3 + '\\ \\text{kg}', { color: K.orange, size: 0.85 });
    var kl = S.tex([-5.2, -2.7], 'k = ' + k + '\\ \\text{N/m}\\ \\text{(cả ba)}', { color: K.white, size: 0.95 });
    var GX = 2.6, SC = 0.6;
    var ax1 = S.segment([GX, Y1], [GX + 4.9, Y1], { color: K.grey, width: 2 }), ax2 = S.segment([GX, Y1 - 1.3], [GX, Y1 + 1.3], { color: K.grey, width: 2 });
    var tl = S.tex([GX + 5.2, Y1], 't', { color: K.white, size: 0.9 });
    var trace = S.path(function () { var p = [], n = Math.max(2, Math.floor(t.s.v / 0.04)), i; for (i = 0; i <= n; i++) { var u = t.s.v * i / n; p.push([GX + u * SC, Y1 + 0.5 * A * Math.cos(w1 * u)]); } return p; }, { color: K.blue, width: 3 });
    var head = S.point(function () { return [GX + t.s.v * SC, Y1 + 0.5 * A * Math.cos(w1 * t.s.v)]; }, { color: K.yellow, r: 5 });
    var br = S.segment([GX, Y1 - 1.5], [GX + T1 * SC, Y1 - 1.5], { color: K.yellow, width: 3 });
    var b1 = S.segment([GX, Y1 - 1.35], [GX, Y1 - 1.65], { color: K.yellow, width: 3 }), b2 = S.segment([GX + T1 * SC, Y1 - 1.35], [GX + T1 * SC, Y1 - 1.65], { color: K.yellow, width: 3 });
    var bl = S.tex([GX + T1 * SC / 2, Y1 - 2.0], 'T', { color: K.yellow, size: 1 });
    var tf = S.tex([5.2, 0.5], 'f = \\dfrac{1}{T} = ' + S.fmt(f1, 2) + '\\ \\text{Hz}', { color: K.green, size: 1.05 });
    var tw = S.tex([5.2, -0.6], '\\omega = \\dfrac{2\\pi}{T} = ' + S.fmt(w1, 1) + '\\ \\text{rad/s}', { color: K.purple, size: 1.05 });
    var tT = S.tex([5.2, -1.9], 'T = ' + S.fmt(T1, 2) + '\\ \\text{s}', { color: K.yellow, size: 1.1 });
    var fm = S.tex([5.0, -3.2], 'T = 2\\pi\\sqrt{\\dfrac{m}{k}} = 2\\pi\\sqrt{\\dfrac{' + m1 + '}{' + k + '}} = ' + S.fmt(T1, 2) + '\\ \\text{s}', { color: K.yellow, size: 0.95 });
    var T3t = S.tex([5.0, -2.3], 'm = ' + m3 + ':\\ T = 2\\pi\\sqrt{\\dfrac{' + m3 + '}{' + k + '}} = ' + S.fmt(T3, 2) + '\\ \\text{s}', { color: K.orange, size: 0.95 });
    var T2t = S.tex([5.0, 0.2], 'T\\ \\text{không phụ thuộc}\\ A', { color: K.teal, size: 0.95 });
    var right = [trace, head, ax1, ax2, tl, br, b1, b2, bl, tf, tw, tT, fm, T3t, T2t];
    var LP = 4.2, th0 = 0.25, wE = 2, wM = wE * Math.sqrt(gM / g);
    function pend(px, ww, col) {
      var bob = function () { var a = th0 * Math.cos(ww * t.s.v); return [px + LP * Math.sin(a), 4.7 - LP * Math.cos(a)]; };
      return [S.segment([px - 0.8, 4.7], [px + 0.8, 4.7], { color: K.grey, width: 5 }), S.segment([px, 4.7], bob, { color: K.grey, width: 2 }), S.circle(bob, 0.35, { color: col, fill: col, fillOpacity: 0.6, width: 3 })];
    }
    var pE = pend(-3.5, wE, K.green), pM = pend(0.5, wM, K.purple);
    var pl1 = S.text([-3.5, -1.2], 'Trái Đất', { color: K.green, size: 0.9 }), pl2 = S.text([0.5, -1.2], 'Mặt Trăng', { color: K.purple, size: 0.9 });
    var pt1 = S.tex([5.1, 2.4], 'T = 2\\pi\\sqrt{\\dfrac{L}{g}}', { color: K.yellow, size: 1.3 });
    var pt2 = S.tex([5.1, 0.9], 'g = 9{,}8:\\ T = ' + S.fmt(TE, 2) + '\\ \\text{s}', { color: K.green, size: 1 });
    var pt3 = S.tex([5.1, -0.2], 'g = 1{,}62:\\ T = ' + S.fmt(TM, 2) + '\\ \\text{s}', { color: K.purple, size: 1 });
    var pt4 = S.text([5.1, -1.4], '$L = 1$ m', { color: K.white, size: 0.9 });
    var fin = S.tex([4.4, -3.2], 'T \\uparrow\\ \\text{khi}\\ m \\uparrow,\\ L \\uparrow,\\ k \\downarrow,\\ g \\downarrow', { color: K.yellow, size: 0.95 });
    var rows = r1.concat(r2, r3, [eq, l1, l2, l3, kl]);

    S.step('Một vật $m = 1$ kg gắn lò xo $k = 4$ N/m, kéo ra biên rồi buông. Mỗi lần đi và về đủ một vòng là một <b>dao động toàn phần</b>.',
      [S.create(r1, { dur: 1 }), S.create(eq, { delay: 0.5 }), S.write([l1, kl], { delay: 0.8 })]);
    S.step('Đồ thị li độ theo thời gian. Khoảng thời gian một dao động toàn phần là <b>chu kì</b> $T$.',
      [S.fadeIn([ax1, ax2, tl, head, trace]), S.set(t, { v: T1, dur: T1, delay: 0.4, ease: 'linear' }), S.create([br, b1, b2], { delay: T1 + 0.6 }), S.write(bl, { delay: T1 + 0.8 }), S.write(tT, { delay: T1 + 1 })], { wait: 0.5 });
    S.step('Số dao động trong một giây là <b>tần số</b> $f = \\dfrac{1}{T}$ (hertz). <b>Tần số góc</b> $\\omega = 2\\pi f = \\dfrac{2\\pi}{T}$.',
      [S.write([tf, tw]), S.set(t, { v: 2 * T1, dur: T1, ease: 'linear' })]);
    S.step('Với con lắc lò xo, $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$. Thay số bằng đúng giá trị vừa đo trên đồ thị.',
      [S.write(fm), S.indicate(tT, { delay: 1 })]);
    S.step('Thay vật nặng gấp 4 ($m = 4$ kg), cùng $k$, buông cùng lúc: chu kì gấp đôi — vật nặng dao động chậm hơn.',
      [S.fadeOut([tf, tw, bl, br, b1, b2], { dur: 0.4 }), S.create(r3, { delay: 0.4 }), S.write([l3], { delay: 0.6 }), S.set(t, { v: 0, dur: 0.05 }), S.set(t, { v: 2 * T3, dur: 2 * T3, delay: 1.2, ease: 'linear' }), S.write(T3t, { delay: 1.5 })]);
    S.step('Thêm vật thứ ba cùng khối lượng nhưng biên độ chỉ $A/2$: nó cùng nhịp với vật đầu. Biên độ <b>không</b> ảnh hưởng chu kì.',
      [S.create(r2), S.write([l2, T2t], { delay: 0.5 }), S.set(t, { v: 0, dur: 0.05 }), S.set(t, { v: T1, dur: T1, delay: 1.2, ease: 'linear' })]);
    S.step('Con lắc đơn dài $L$: $T = 2\\pi\\sqrt{\\dfrac{L}{g}}$. Cùng $L = 1$ m nhưng $g$ nhỏ hơn trên Mặt Trăng thì dao động chậm hơn nhiều.',
      [S.fadeOut(rows.concat(right), { dur: 0.6 }), S.set(t, { v: 0, dur: 0.05, delay: 0.7 }), S.create(pE.concat(pM), { delay: 0.9 }), S.write([pl1, pl2, pt1, pt2, pt3, pt4], { delay: 1.3 }), S.set(t, { v: 2 * TM, dur: 2 * TM, delay: 1.5, ease: 'linear' })]);
    S.step('<b>Tổng kết:</b> chu kì tăng khi khối lượng hoặc chiều dài tăng, giảm khi $k$ hoặc $g$ tăng; không phụ thuộc biên độ.',
      [S.write(fin), S.indicate(pt1, { delay: 0.8 })], { wait: 1.5 });
  }
});
