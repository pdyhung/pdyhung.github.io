/* Hoạt hình ch02 bài 7: định luật Hooke F = -kx, đồ thị F–x, độ cứng k */
GeoAnim.register('ch02_luc_dan_hoi', {
  bbox: [-8, 6.6, 8, -5],
  build: function (S, K) {
    var k1 = 100, k2 = 200;
    var x = S.value(0), kk = S.value(k1);
    var sc = 6, x0 = -2, yS = 3.7, wall = -7.2;
    var Fx = function () { return -kk.s.v * x.s.v; };
    var bl = function () { return x0 + x.s.v * sc; };
    var wallP = S.polygon([[wall - 0.5, 2.6], [wall, 2.6], [wall, 4.8], [wall - 0.5, 4.8]], { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 3 });
    var floor = S.segment([wall, 2.6], [7.5, 2.6], { color: K.grey, width: 2 });
    var spring = S.polyline(function () {
      var a = wall, b = bl(), n = 10, pts = [[a, yS]], L = b - a;
      pts.push([a + 0.08 * L, yS]);
      for (var i = 0; i < n; i++) pts.push([a + L * (0.08 + 0.84 * (i + 0.5) / n), yS + (i % 2 ? -0.45 : 0.45)]);
      pts.push([a + 0.92 * L, yS]); pts.push([b, yS]);
      return pts;
    }, { color: K.teal, width: 3 });
    var block = S.polygon(function () { var b = bl(); return [[b, 2.6], [b + 1.6, 2.6], [b + 1.6, 4.8], [b, 4.8]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var nat = S.segment([x0, 2.2], [x0, 5.8], { color: K.grey, dash: 6, width: 2 });
    var natL = S.tex([x0, 6.15], 'x = 0', { color: K.muted, size: 0.85 });
    var xa = S.arrow([x0, 2.0], function () { return [bl(), 2.0]; }, { color: K.yellow, width: 4, visible: function () { return Math.abs(x.s.v) > 0.01; } });
    var xl = S.tex(function () { return [(x0 + bl()) / 2, 1.5]; }, function () { return 'x = ' + S.fmt(x.s.v, 2) + '\\ \\text{m}'; }, { color: K.yellow, size: 0.9 });
    var fa = S.arrow(function () { return [bl() + 0.8, 5.2]; }, function () { return [bl() + 0.8 + Fx() * 0.06, 5.2]; }, { color: K.green, width: 4, visible: function () { return Math.abs(x.s.v) > 0.01; } });
    var fl = S.tex(function () { return [bl() + 0.8 + Fx() * 0.06 + (Fx() > 0 ? 0.6 : -0.6), 5.2]; }, '\\vec F_{đh}', { color: K.green, size: 0.95, visible: function () { return Math.abs(x.s.v) > 0.01; } });
    var eq = S.tex([-1.2, 0.7], function () { return 'F_{đh} = -kx = -' + S.fmt(kk.s.v, 0) + '\\cdot(' + S.fmt(x.s.v, 2) + ') = ' + S.fmt(Fx(), 1) + '\\ \\text{N}'; }, { color: K.green, size: 0.95 });
    // đồ thị F_x theo x
    var gx = function (xx) { return -0.3 + xx * 9; }, gy = function (F) { return -2.3 + F * 0.04; };
    var ax1 = S.arrow([-4.2, gy(0)], [5.4, gy(0)], { color: K.grey, width: 2 });
    var ax2 = S.arrow([gx(0), -4.8], [gx(0), -0.3], { color: K.grey, width: 2 });
    var axl = S.tex([5.8, gy(0)], 'x', { color: K.yellow, size: 0.9 }), ayl = S.tex([gx(0) + 0.5, -0.3], 'F_x', { color: K.green, size: 0.9 });
    var line1 = S.polyline([[gx(-0.4), gy(k1 * 0.4)], [gx(0.6), gy(-k1 * 0.6)]], { color: K.green, width: 3 });
    var line2 = S.polyline([[gx(-0.2), gy(k2 * 0.2)], [gx(0.3), gy(-k2 * 0.3)]], { color: K.purple, width: 3 });
    var mk = S.point(function () { return [gx(x.s.v), gy(Fx())]; }, { color: K.yellow, r: 6 });
    var drop = S.segment(function () { return [gx(x.s.v), gy(0)]; }, function () { return [gx(x.s.v), gy(Fx())]; }, { color: K.grey, dash: 4, width: 2 });
    var kt1 = S.tex([-6, -3.6], 'k_1 = ' + k1 + '\\ \\text{N/m}', { color: K.green, size: 0.85, anchor: 'left' });
    var kt2 = S.tex([-6, -4.4], 'k_2 = ' + k2 + '\\ \\text{N/m}', { color: K.purple, size: 0.85, anchor: 'left' });
    var law = S.tex([5.3, 0.7], '\\vec F_{đh} = -k\\vec x', { color: K.yellow, size: 1.3 });
    var ser = k1 * k2 / (k1 + k2), par = k1 + k2;
    var fin = S.tex([-1.2, 0.7], 'k_{ss} = k_1 + k_2 = ' + par + ',\\quad k_{nt} = \\dfrac{k_1k_2}{k_1 + k_2} = ' + S.fmt(ser, 1), { color: K.yellow, size: 0.9 });

    S.step('Lò xo nằm ngang, đầu trái gắn tường, đầu phải gắn khối. Ở vị trí không biến dạng ($x = 0$) lò xo không tác dụng lực.',
      [S.create([wallP, floor]), S.create(spring, { delay: 0.4 }), S.create(block, { delay: 0.8 }), S.create(nat, { delay: 1.2 }), S.write(natL, { delay: 1.4 })]);
    S.step('Kéo khối ra $x = 0{,}2$ m: lò xo giãn và kéo khối trở lại. Lực đàn hồi $\\vec F_{đh}$ hướng về vị trí cân bằng.',
      [S.set(x, { v: 0.2, dur: 2, ease: 'inOut' }), S.create(xa, { delay: 1.6 }), S.write(xl, { delay: 1.8 }), S.create(fa, { delay: 1.8 }), S.write([fl, eq], { delay: 2.2 })]);
    S.step('Giãn gấp đôi ($x = 0{,}4$ m) thì lực cũng gấp đôi. Lực đàn hồi <b>tỉ lệ thuận</b> với độ biến dạng.',
      [S.set(x, { v: 0.4, dur: 2, ease: 'inOut' }), S.indicate(fa, { delay: 2 })]);
    S.step('Vẽ đồ thị $F_x$ theo $x$: các điểm nằm trên một đường thẳng đi qua gốc, độ dốc bằng $-k$. Điểm vàng chạy theo khối.',
      [S.create([ax1, ax2]), S.write([axl, ayl], { delay: 0.4 }), S.create(line1, { delay: 0.6, dur: 1.2 }), S.create([mk, drop], { delay: 1.6 }), S.write(kt1, { delay: 1.8 })]);
    S.step('Nén lò xo ($x = -0{,}2$ m): lò xo đẩy khối ra. Dấu trừ trong $F = -kx$ cho thấy lực luôn ngược chiều độ biến dạng.',
      [S.set(x, { v: -0.2, dur: 3, ease: 'inOut' }), S.write(law, { delay: 2 })]);
    S.step('Lò xo cứng hơn ($k_2 = ' + k2 + '$ N/m) có đồ thị dốc hơn: cùng độ biến dạng, lực lớn gấp đôi.',
      [S.set(kk, { v: k2, dur: 1.2 }), S.create(line2, { delay: 0.3 }), S.write(kt2, { delay: 0.8 }), S.set(x, { v: 0.25, dur: 2.5, delay: 1, ease: 'inOut' })]);
    S.step('Ghép hai lò xo $k_1 = ' + k1 + '$ và $k_2 = ' + k2 + '$ N/m: song song thì cứng hơn ($k_1 + k_2$), nối tiếp thì mềm hơn.',
      [S.fadeOut([eq, kt1, kt2, line2, xl, xa, mk, drop], { dur: 0.5 }), S.write(fin, { delay: 0.7 }), S.set(x, { v: 0, dur: 2, delay: 0.7 })]);
    S.step('<b>Định luật Hooke:</b> $\\vec F_{đh} = -k\\vec x$ (độ lớn $F = k|x|$), trong giới hạn đàn hồi; $k$ là độ dốc của đồ thị.',
      [S.indicate([law, line1], { dur: 1.4 })], { wait: 1 });
  }
});
