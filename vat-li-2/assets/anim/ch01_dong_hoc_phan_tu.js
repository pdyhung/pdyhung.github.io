/* Hoạt hình ch01 bài 1: phân tử khí chuyển động hỗn loạn, va chạm thành bình; nhiệt độ <-> động năng trung bình */
GeoAnim.register('ch01_dong_hoc_phan_tu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var kB = 1.38e-23, mN2 = 0.028 / 6.02e23;
    var X0 = -7.4, Y0 = -4, LX = 8, LY = 8;
    var g = S.value(0);             // "đồng hồ" tích lũy: tăng nhanh hơn khi khí nóng hơn
    var T = S.value(300);
    function fold(u, L) { var m = ((u % (2 * L)) + 2 * L) % (2 * L); return m < L ? m : 2 * L - m; }
    var N = 26, mols = [], seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var P = [];
    for (var i = 0; i < N; i++) { P.push({ x: rnd() * LX, y: rnd() * LY, vx: (rnd() - 0.5) * 3.2 + 0.6, vy: (rnd() - 0.5) * 3.2 - 0.3 }); }
    function pos(p, back) { var u = g.s.v - (back || 0); return [X0 + fold(p.x + p.vx * u, LX), Y0 + fold(p.y + p.vy * u, LY)]; }
    var box = S.polygon([[X0, Y0], [X0 + LX, Y0], [X0 + LX, Y0 + LY], [X0, Y0 + LY]], { color: K.white, width: 3, fill: K.blue, fillOpacity: 0.05 });
    var wallR = S.segment([X0 + LX, Y0], [X0 + LX, Y0 + LY], { color: K.red, width: 5 });
    P.forEach(function (p, i) {
      mols.push(S.point(function () { return pos(p); }, { color: i === 0 ? K.yellow : K.blue, r: i === 0 ? 6 : 4 }));
    });
    var trail = S.path(function () {
      var a = [], j, n = 28;
      for (j = n; j >= 0; j--) a.push(pos(P[0], j * 0.045));
      return a;
    }, { color: K.yellow, width: 2 });
    var lblT = S.tex([4.1, 3.6], function () { return 'T = ' + S.fmt(T.s.v, 0) + '\\ \\text{K}'; }, { color: K.orange, size: 1.15 });
    var lblK = S.tex([4.1, 2.3], function () { return '\\langle K\\rangle = \\tfrac32 k_BT = ' + S.fmt(1.5 * kB * T.s.v * 1e21, 2) + '\\cdot10^{-21}\\ \\text{J}'; }, { color: K.yellow, size: 0.8 });
    var lblV = S.tex([4.1, 1.0], function () { return 'v_{rms} = \\sqrt{\\dfrac{3k_BT}{m}} \\approx ' + S.fmt(Math.sqrt(3 * kB * T.s.v / mN2), 0) + '\\ \\text{m/s}'; }, { color: K.green, size: 0.8 });
    var lblC = S.tex([4.1, 3.6], 't = 27\\ ^\\circ\\text{C} \\;\\Rightarrow\\; T = 300{,}15\\ \\text{K}', { color: K.orange, size: 0.9 });
    var lblP = S.tex([4.1, -0.9], 'P = \\dfrac{F}{S}', { color: K.red, size: 1.2 });
    var lblP2 = S.tex([4.1, -2.4], 'P = \\tfrac13\\, n\\, m\\langle v^2\\rangle', { color: K.red, size: 1.0 });
    var lblE = S.tex([4.1, -4.0], '\\text{Nóng hơn} \\Rightarrow \\text{nhanh hơn} \\Rightarrow P \\uparrow', { color: K.white, size: 0.75 });

    S.step('Khí gồm một số <b>rất lớn</b> phân tử, chuyển động hỗn loạn, không ngừng, theo mọi hướng.',
      [S.create(box), S.fadeIn(mols, { dur: 0.8, delay: 0.6 }), S.set(g, { v: 2, dur: 4, ease: 'linear' })]);
    S.step('Theo dõi một phân tử (vàng): nó bay thẳng đều, rồi bật lại khi chạm thành bình hoặc va chạm — <b>va chạm đàn hồi</b>.',
      [S.fadeIn(trail), S.set(g, { v: 6, dur: 6, ease: 'linear' })]);
    S.step('Vô số cú va chạm lên thành bình tạo ra lực đẩy lên thành: đó là <b>áp suất</b> $P = F/S$.',
      [S.create(wallR), S.write(lblP, { delay: 0.5 }), S.write(lblP2, { delay: 1.2 }), S.set(g, { v: 10, dur: 6, ease: 'linear' })]);
    S.step('Nhiệt độ đo bằng kelvin: $T = t + 273{,}15$. Ví dụ $27$ °C tương ứng khoảng $300$ K.',
      [S.fadeOut(trail), S.write(lblC), S.set(g, { v: 13, dur: 4, ease: 'linear' })]);
    S.step('Nhiệt độ tuyệt đối đo <b>động năng trung bình</b> của phân tử: $\\langle K\\rangle = \\tfrac32 k_BT$. Với nitơ ở $300$ K, $v_{rms} \\approx 517$ m/s.',
      [S.fadeOut(lblC, { dur: 0.4 }), S.fadeIn(lblT, { delay: 0.5 }), S.write(lblK, { delay: 0.8 }), S.write(lblV, { delay: 1.6 }), S.set(g, { v: 16, dur: 5, ease: 'linear' })]);
    S.step('Nung nóng khí lên $T = 600$ K: phân tử chuyển động <b>nhanh hơn</b>, $\\langle K\\rangle$ gấp đôi, $v_{rms}$ tăng $\\sqrt2$ lần.',
      [S.set(T, { v: 600, dur: 3, ease: 'inOut' }), S.set(g, { v: 32, dur: 8, ease: 'inOut' }), S.indicate(lblK, { delay: 1.5 })]);
    S.step('Phân tử nhanh hơn va chạm thành mạnh hơn và dồn dập hơn, nên áp suất tăng.',
      [S.write(lblE), S.indicate(wallR, { dur: 1.2, delay: 0.4 }), S.set(g, { v: 40, dur: 5, ease: 'linear' })]);
    S.step('<b>Tóm lại:</b> $\\langle K\\rangle = \\tfrac32 k_BT$ — nhiệt độ tuyệt đối là thước đo động năng chuyển động nhiệt của phân tử; áp suất đến từ va chạm của chúng lên thành bình.',
      [S.indicate(lblK, { dur: 1.2 }), S.indicate(lblP2, { delay: 0.6 }), S.set(g, { v: 44, dur: 4, ease: 'linear' })], { wait: 1.5 });
  }
});
