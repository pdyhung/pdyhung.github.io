/* Hoạt hình ch19 bài 2: bể bơi — thể tích V = abh, đổi m³ ra lít, thời gian bơm t = V : Q */
GeoAnim.register('ch19_be_boi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 10, W = 5, H = 1.6, Q = 4000;
    var V = L * W * H, lit = V * 1000, T = lit / Q;
    var x0 = -7, y0 = -3.4, w = 6.2, h = 2.4, dx = 2.0, dy = 1.2;
    function P(x, y) { return [x, y]; }
    var F0 = P(x0, y0), F1 = P(x0 + w, y0), F2 = P(x0 + w, y0 + h), F3 = P(x0, y0 + h);
    function sh(p) { return [p[0] + dx, p[1] + dy]; }
    var hid = [S.segment(sh(F0), sh(F1), { color: K.muted, dash: 6, width: 2 }), S.segment(sh(F0), sh(F3), { color: K.muted, dash: 6, width: 2 }), S.segment(F0, sh(F0), { color: K.muted, dash: 6, width: 2 })];
    var f = S.value(0);
    function fh() { return f.s.v * h; }
    var wFront = S.polygon(function () { var a = fh(); return [F0, F1, [F1[0], F1[1] + a], [F0[0], F0[1] + a]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 0 });
    var wRight = S.polygon(function () { var a = fh(); return [F1, sh(F1), [sh(F1)[0], sh(F1)[1] + a], [F1[0], F1[1] + a]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 0 });
    var wTop = S.polygon(function () { var a = fh(); return [[F0[0], F0[1] + a], [F1[0], F1[1] + a], [sh(F1)[0], sh(F1)[1] + a], [sh(F0)[0], sh(F0)[1] + a]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 1 });
    var front = S.polygon([F0, F1, F2, F3], { color: K.white, width: 3 });
    var right = S.polygon([F1, sh(F1), sh(F2), F2], { color: K.white, width: 3 });
    var top = S.polygon([F3, F2, sh(F2), sh(F3)], { color: K.white, width: 3 });
    var la = S.tex([x0 + w / 2, y0 - 0.55], '10\\ \\text{m}', { color: K.blue, size: 0.9 });
    var lb = S.tex([x0 + w + dx / 2 + 0.75, y0 + dy / 2 - 0.1], '5\\ \\text{m}', { color: K.green, size: 0.9 });
    var lh = S.tex([x0 - 0.8, y0 + h / 2], '1{,}6\\ \\text{m}', { color: K.orange, size: 0.9 });
    var X = 4.4;
    var q = S.tex([X, 3.9], 'Q = 4000\\ \\text{lít/giờ}', { color: K.pink, size: 0.95 });
    var v1 = S.tex([X, 2.6], 'V = abh = 10 \\cdot 5 \\cdot 1{,}6', { color: K.white, size: 0.95 });
    var v2 = S.tex([X, 1.6], '= ' + V + '\\ \\text{m}^3', { color: K.yellow, size: 1.05 });
    var v3 = S.tex([X, 0.6], '= ' + V * 1000 + '\\ \\text{lít}', { color: K.yellow, size: 1.05 });
    var v3n = S.tex([X, -0.3], '(1\\ \\text{m}^3 = 1000\\ \\text{lít})', { color: K.muted, size: 0.8 });
    var live = S.tex([X, -1.4], function () { var t = f.s.v * T; return 't = ' + S.fmt(t, 1) + '\\ \\text{giờ}'; }, { color: K.pink, size: 1 });
    var live2 = S.tex([X, -2.4], function () { return 'V_{\\text{bơm}} = ' + Math.round(f.s.v * lit) + '\\ \\text{lít}'; }, { color: K.blue, size: 0.95 });
    var tq = S.tex([X, -3.6], 't = \\dfrac{80000\\ \\text{lít}}{4000\\ \\text{lít/giờ}} = ' + T + '\\ \\text{giờ}', { color: K.yellow, size: 0.95 });
    var w1 = S.tex([X, 3.3], 'S = a + b', { color: K.red, size: 1.1 });
    var w2 = S.tex([X, 2.2], '\\text{m} + \\text{m} = \\text{m} \\ne \\text{m}^2', { color: K.red, size: 0.95 });
    var w3 = S.tex([X, 0.6], 'S = ab', { color: K.green, size: 1.1 });
    var w4 = S.tex([X, -0.5], '\\text{m}\\cdot\\text{m} = \\text{m}^2', { color: K.green, size: 0.95 });
    var sm = S.tex([X, -1.9], 'V = abh,\\quad t = V : Q', { color: K.yellow, size: 1 });

    S.step('Bơm đầy một bể bơi mất bao lâu? Việc đầu tiên là liệt kê các <b>đại lượng</b>: ba kích thước của bể.',
      [S.lag(S.create(hid), 0.2), S.create(front, { dur: 1.2 }), S.create(right, { delay: 0.6, dur: 1.2 }), S.create(top, { delay: 1.2, dur: 1.2 }), S.write(la, { delay: 2 }), S.write(lb, { delay: 2.4 }), S.write(lh, { delay: 2.8 })]);
    S.step('Biết thêm lưu lượng máy bơm $Q = 4000$ lít/giờ. Chú ý: kích thước tính bằng m, lưu lượng bằng lít — <b>đơn vị chưa cùng hệ</b>.',
      [S.write(q), S.indicate(q, { delay: 1 })]);
    S.step('Thể tích hình hộp $V = abh$: $10 \\cdot 5 \\cdot 1{,}6 = ' + V + '$ m³.',
      [S.write(v1), S.write(v2, { delay: 1.2 })]);
    S.step('Đổi sang lít: $1$ m³ $= 1000$ lít, nên $V = ' + lit + '$ lít.',
      [S.write(v3), S.write(v3n, { delay: 0.8 }), S.indicate(v3, { delay: 1 })]);
    S.step('Bật máy bơm: nước dâng dần. Thời gian tăng, lượng nước bơm tăng cho tới khi đầy bể.',
      [S.fadeOut([v1, v2, v3, v3n], { dur: 0.4 }), S.fadeIn([wFront, wRight, wTop, live, live2], { delay: 0.3 }), S.set(f, { v: 1, dur: 5, delay: 0.6, ease: 'linear' })]);
    S.step('Kiểm tra bằng đơn vị: $t = V : Q$ = lít ÷ (lít/giờ) = giờ. Lít triệt tiêu, còn <b>giờ</b>: $' + T + '$ giờ.',
      [S.write(tq), S.indicate(tq, { delay: 1 })]);
    S.step('Đơn vị còn phát hiện công thức sai: $S = a + b$ cho m, không phải m². Công thức đúng $S = ab$ cho m².',
      [S.fadeOut([q, live, live2, tq], { dur: 0.4 }), S.write(w1, { delay: 0.5 }), S.write(w2, { delay: 1.2 }), S.write(w3, { delay: 2.4 }), S.write(w4, { delay: 3 })]);
    S.step('<b>Tổng kết:</b> xác định đại lượng, chọn đơn vị, lập công thức $V = abh$, $t = V : Q$ và kiểm tra đơn vị của kết quả.',
      [S.fadeOut([w1, w2, w3, w4], { dur: 0.4 }), S.write(sm, { delay: 0.5 }), S.indicate(sm, { delay: 1.5 })], { wait: 1.5 });
  }
});
