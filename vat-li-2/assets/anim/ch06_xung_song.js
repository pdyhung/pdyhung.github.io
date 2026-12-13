/* Hoạt hình ch06 bài 1: xung sóng, sóng ngang/dọc, tốc độ sóng v = sqrt(T/mu) */
GeoAnim.register('ch06_xung_song', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var mu = 0.025, T = 9, v = Math.sqrt(T / mu), v4 = Math.sqrt(4 * T / mu);
    function G(x, xp, h, w) { var u = (x - xp) / w; return h * Math.exp(-u * u); }
    function curve(x0, x1, f) { return function () { var a = [], n = 160; for (var i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; a.push([x, f(x)]); } return a; }; }
    function out(a) { return S.fadeOut(a, { dur: 0.6 }); }

    /* 1) xung trên dây + chiếc nơ */
    var p = S.value(-5.5);
    var str = S.path(curve(-7.5, 7.5, function (x) { return G(x, p.s.v, 1.5, 0.8); }), { color: K.blue, width: 3.5 });
    var bow = S.point(function () { return [1, G(1, p.s.v, 1.5, 0.8)]; }, { color: K.yellow, r: 8 });
    var bowL = S.text([1, -1.2], 'chiếc nơ', { color: K.yellow, size: 0.95 });
    var tNg = S.text([0, 3.8], '<b>Sóng ngang</b>: nơ dao động <b>vuông góc</b> phương truyền', { color: K.text, size: 0.95 });
    /* 2) lò xo (sóng dọc) */
    var q = S.value(-6), N = 44, x0 = -7.4, dx = 0.34;
    function ui(x) { return G(x, q.s.v, 0.9, 1.0); }
    var spring = S.polyline(function () { var a = []; for (var i = 0; i < N; i++) { var x = x0 + i * dx; a.push([x + ui(x), i % 2 ? -0.7 : 0.7]); } return a; }, { color: K.blue, width: 2.5 });
    var coil = S.point(function () { var x = x0 + 22 * dx; return [x + ui(x), 0.7]; }, { color: K.yellow, r: 8 });
    var tDo = S.text([0, 3.8], '<b>Sóng dọc</b>: vòng dây dao động <b>dọc theo</b> phương truyền', { color: K.text, size: 0.95 });
    var dir = S.arrow([-1.5, -2.6], [1.5, -2.6], { color: K.green, width: 3 });
    var dirL = S.text([0, -3.4], 'phương truyền của xung', { color: K.green, size: 0.95 });
    /* 3) cuộc đua tốc độ */
    var ta = S.value(0), tc = S.value(0), kk = 11 / v4;
    var yA = 3.2, yB = 1.2, yC = -1.2;
    var rA = S.path(curve(-5, 7.5, function (x) { return yA + G(x, -4 + kk * v * ta.s.v, 1.3, 0.7); }), { color: K.blue, width: 3.5 });
    var rB = S.path(curve(-5, 7.5, function (x) { return yB + G(x, -4 + kk * v * ta.s.v, 0.5, 0.7); }), { color: K.blue, width: 3.5 });
    var rC = S.path(curve(-5, 7.5, function (x) { return yC + G(x, -4 + kk * v4 * tc.s.v, 0.9, 0.7); }), { color: K.orange, width: 3.5 });
    var lA = S.text([-7.8, yA], 'T = 9 N', { color: K.blue, size: 0.9, anchor: 'left' });
    var lB = S.text([-7.8, yB], 'T = 9 N', { color: K.blue, size: 0.9, anchor: 'left' });
    var lC = S.text([-7.8, yC], 'T = 36 N', { color: K.orange, size: 0.9, anchor: 'left' });
    var fA = S.tex([0, -3.0], 'v_{A}=\\sqrt{\\dfrac{T}{\\mu}}=\\sqrt{\\dfrac{9}{0{,}025}}\\approx ' + S.fmt(v, 0) + '\\ \\text{m/s}', { color: K.blue });
    var fC = S.tex([0, -4.2], 'v_{C}=\\sqrt{\\dfrac{36}{0{,}025}}\\approx ' + S.fmt(v4, 0) + '\\ \\text{m/s}', { color: K.orange });
    /* 4) tốc độ âm */
    var ys = [2.6, 0.6, -1.4], ws = [343, 1480, 5000], nm = ['khí (không khí) 343 m/s', 'lỏng (nước) 1480 m/s', 'rắn (thép) 5000 m/s'];
    var bars = [], bl = [];
    ws.forEach(function (w, i) {
      var L = w * 0.0016;
      bars.push(S.polygon([[-7, ys[i] - 0.4], [-7 + L, ys[i] - 0.4], [-7 + L, ys[i] + 0.4], [-7, ys[i] + 0.4]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 2 }));
      bl.push(S.text([-7 + L + 0.3, ys[i]], nm[i], { color: K.teal, size: 0.9, anchor: 'left' }));
    });
    var fin = S.tex([0, -3.6], 'v=\\sqrt{\\dfrac{T}{\\mu}}', { color: K.yellow, size: 1.3 });

    S.step('Giật nhanh đầu dây: một «bướu» – <b>xung sóng</b> – chạy dọc dây.',
      [S.create(str, { dur: 1.2 }), S.set(p, { v: -2 }, { dur: 2.5, delay: 1 })]);
    S.step('Buộc một chiếc nơ lên dây. Xung chạy qua, nơ chỉ <b>nhấp nhô tại chỗ</b> rồi về chỗ cũ: sóng truyền <b>năng lượng</b>, không truyền vật chất.',
      [S.create(bow), S.write(bowL, { delay: 0.5 }), S.fadeIn(tNg, { delay: 0.8 }), S.set(p, { v: 8.5 }, { dur: 6, delay: 1 })], { wait: 0.5 });
    S.step('Đổi sang lò xo dài: xung nén chạy dọc lò xo, mỗi vòng chỉ dịch tới rồi lùi về <b>dọc theo</b> phương truyền – đó là <b>sóng dọc</b> (như sóng âm).',
      [out([str, bow, bowL, tNg]), S.create(spring, { delay: 0.7 }), S.fadeIn(tDo, { delay: 1 }), S.create(coil, { delay: 1.4 }), S.create(dir, { delay: 1.6 }), S.write(dirL, { delay: 1.8 }), S.set(q, { v: 8.5 }, { dur: 7, delay: 2 })], { wait: 0.5 });
    S.step('Xung chạy nhanh hay chậm? Hai dây cùng lực căng $T = 9$ N: một xung <b>cao</b>, một xung <b>thấp</b>. Ai tới trước?',
      [out([spring, coil, dir, dirL, tDo]), S.create([rA, rB], { delay: 0.7 }), S.write([lA, lB], { delay: 0.9 }), S.set(ta, { v: 1 }, { dur: 4, delay: 1.8 })]);
    S.step('Cùng lúc tới nơi: tốc độ sóng <b>không phụ thuộc biên độ</b>, chỉ do <b>môi trường</b> quyết định.',
      [S.indicate([rA, rB], { dur: 1.2 })], { wait: 1 });
    S.step('Căng dây gấp 4 lần ($T = 36$ N): xung đi nhanh hơn rõ rệt. Cho hai xung cùng xuất phát…',
      [S.set(ta, { v: 0 }, { dur: 0.5 }), S.create(rC, { delay: 0.6 }), S.write(lC, { delay: 0.8 }), S.set(ta, { v: 1 }, { dur: 4, delay: 1.8 }), S.set(tc, { v: 1 }, { dur: 4, delay: 1.8 })]);
    S.step('Tính bằng công thức $v = \\sqrt{T/\\mu}$ với $\\mu = 0{,}025$ kg/m: $T$ gấp 4 thì $v$ gấp <b>2</b>.',
      [S.write(fA), S.write(fC, { delay: 0.8 }), S.indicate([rC], { delay: 1 })], { wait: 1.5 });
    S.step('Với sóng âm: khí chậm nhất, lỏng nhanh hơn, rắn nhanh nhất.',
      [out([rA, rB, rC, lA, lB, lC, fA, fC]), S.create(bars, { delay: 0.8, dur: 1.5 }), S.lag(bl.map(function (b) { return S.write(b); }), 0.4, 1.6)], { wait: 1 });
    S.step('<b>Tóm lại:</b> sóng truyền năng lượng, không truyền vật chất; tốc độ $v$ do môi trường quyết định.',
      [S.write(fin), S.indicate(fin, { delay: 0.8 })], { wait: 1.5 });
  }
});
