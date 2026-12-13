/* Hoạt hình ch07 bài 4: cơ năng E = ½kA² không đổi, K + U = E */
GeoAnim.register('ch07_nang_luong_dao_dong', {
  bbox: [-8, 5.5, 8, -4.5],
  build: function (S, K) {
  function zig(x0, x1, y) { var n = 10, p = [[x0, y]], i; for (i = 0; i < n; i++) p.push([x0 + (x1 - x0) * (i + 0.5) / n, y + (i % 2 ? -0.3 : 0.3)]); p.push([x1, y]); return p; }
  function box(cx, y, w) { w = w || 0.6; return [[cx - w, y - 0.45], [cx + w, y - 0.45], [cx + w, y + 0.45], [cx - w, y + 0.45]]; }
    var k = 200, m = 0.5, A = 0.1, w = Math.sqrt(k / m), E = 0.5 * k * A * A, SC = 25, X0 = -2.5, WALL = -7.2, Y = 3.4, B0 = -4.0, HS = 3.2;
    var ph = S.value(0);
    function xm() { return A * Math.cos(ph.s.v); }
    function mx() { return X0 + SC * xm(); }
    function U() { return 0.5 * k * xm() * xm(); }
    function Kn() { return E - U(); }
    var wall = S.segment([WALL, Y - 0.9], [WALL, Y + 0.9], { color: K.grey, width: 6 });
    var floor = S.segment([WALL, Y - 0.45], [3.2, Y - 0.45], { color: K.grey, width: 2 });
    var spring = S.polyline(function () { return zig(WALL, mx() - 0.6, Y); }, { color: K.grey, width: 3 });
    var mass = S.polygon(function () { return box(mx(), Y); }, { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 3 });
    var eq = S.segment([X0, Y - 1.2], [X0, Y + 1.4], { color: K.white, dash: 6, width: 2 });
    var O = S.tex([X0, Y + 1.8], 'O', { color: K.white, size: 0.9 });
    var gx = S.segment([X0 - A * SC - 0.5, B0], [X0 + A * SC + 0.5, B0], { color: K.grey, width: 2 });
    var gy = S.segment([X0, B0 - 0.2], [X0, B0 + HS + 0.2], { color: K.grey, width: 2 });
    var gl = [S.tex([X0 + A * SC + 0.8, B0], 'x', { color: K.white, size: 0.9 }), S.tex([X0 + 0.5, B0 + HS + 0.5], 'E', { color: K.white, size: 0.9 }),
      S.tex([X0 - A * SC, B0 - 0.5], '-A', { color: K.white, size: 0.8 }), S.tex([X0 + A * SC, B0 - 0.5], 'A', { color: K.white, size: 0.8 })];
    function yE(e) { return B0 + HS * e / E; }
    var cU = S.graph(function (X) { var x = (X - X0) / SC; return yE(0.5 * k * x * x); }, X0 - A * SC, X0 + A * SC, { color: K.orange, width: 3 });
    var cK = S.graph(function (X) { var x = (X - X0) / SC; return yE(E - 0.5 * k * x * x); }, X0 - A * SC, X0 + A * SC, { color: K.green, width: 3 });
    var cE = S.segment([X0 - A * SC, yE(E)], [X0 + A * SC, yE(E)], { color: K.yellow, width: 3 });
    var dU = S.point(function () { return [mx(), yE(U())]; }, { color: K.orange, r: 6 });
    var dK = S.point(function () { return [mx(), yE(Kn())]; }, { color: K.green, r: 6 });
    var dl = S.segment(function () { return [mx(), Y - 0.45]; }, function () { return [mx(), B0]; }, { color: K.grey, dash: 5, width: 2 });
    var BX = 4.2, BW = 1.4, BH = 3.2, BB = -4.0;
    var barK = S.polygon(function () { return [[BX, BB], [BX + BW, BB], [BX + BW, BB + BH * Kn() / E], [BX, BB + BH * Kn() / E]]; }, { color: K.green, fill: K.green, fillOpacity: 0.55, width: 2 });
    var barU = S.polygon(function () { var a = BB + BH * Kn() / E; return [[BX, a], [BX + BW, a], [BX + BW, BB + BH], [BX, BB + BH]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.55, width: 2 });
    var barT = S.segment([BX - 0.2, BB + BH], [BX + BW + 0.2, BB + BH], { color: K.yellow, width: 3 });
    var bl = S.tex([BX + BW / 2, BB - 0.45], 'K + U = E', { color: K.yellow, size: 0.9 });
    var nU = S.tex([6.9, 1.4], function () { return 'U = ' + S.fmt(U(), 2) + '\\ \\text{J}'; }, { color: K.orange, size: 0.9 });
    var nK = S.tex([6.9, 0.4], function () { return 'K = ' + S.fmt(Kn(), 2) + '\\ \\text{J}'; }, { color: K.green, size: 0.9 });
    var nE = S.tex([6.9, 2.4], 'E = ' + S.fmt(E, 2) + '\\ \\text{J}', { color: K.yellow, size: 1 });
    var f1 = S.tex([4.7, 3.2], 'E = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}\\cdot ' + k + '\\cdot 0{,}1^2', { color: K.yellow, size: 0.95 });
    var f2 = S.tex([-0.2, -1.9], 'v = \\omega\\sqrt{A^2 - x^2}', { color: K.blue, size: 1 });
    var xh = A / Math.SQRT2;
    var f3 = S.tex([-0.2, -2.9], 'K = U\\ \\Leftrightarrow\\ x = \\pm\\dfrac{A}{\\sqrt{2}} = \\pm ' + S.fmt(xh * 100, 1) + '\\ \\text{cm}', { color: K.white, size: 0.9 });
    var f4 = S.tex([-0.2, -3.9], 'v_{\\max} = A\\omega = ' + S.fmt(A * w, 1) + '\\ \\text{m/s}\\ (x = 0)', { color: K.blue, size: 0.9 });

    S.step('Con lắc lò xo $k = 200$ N/m, $m = 0{,}5$ kg, kéo tới biên $A = 10$ cm rồi giữ yên: vật chưa chuyển động.',
      [S.create([wall, floor], { dur: 0.6 }), S.create(spring, { delay: 0.4 }), S.create(mass, { delay: 0.7 }), S.create(eq, { delay: 1 }), S.write(O, { delay: 1 })]);
    S.step('Lúc này $K = 0$, toàn bộ năng lượng là thế năng đàn hồi $U = \\dfrac{1}{2}kx^2$ — cột năng lượng chỉ có màu cam.',
      [S.fadeIn([barU, barK, barT, bl]), S.write([nE, nU, nK], { delay: 0.5 }), S.write(f1, { delay: 0.8 })]);
    S.step('Buông tay (quay chậm). Vật về VTCB: thế năng giảm, động năng $K = \\dfrac{1}{2}mv^2$ tăng — tổng cột không đổi.',
      [S.set(ph, { v: Math.PI, dur: 6, delay: 0.3, ease: 'linear' })]);
    S.step('Vẽ năng lượng theo li độ: $U$ là parabol cam, $K$ là parabol xanh lá úp, còn $E$ là đường nằm ngang màu vàng.',
      [S.fadeIn([gx, gy], { dur: 0.4 }), S.write(gl), S.create(cE, { delay: 0.6 }), S.create(cU, { delay: 0.9 }), S.create(cK, { delay: 1.2 }), S.fadeIn([dU, dK, dl], { delay: 1.5 }), S.set(ph, { v: 2 * Math.PI, dur: 6, delay: 1.5, ease: 'linear' })]);
    S.step('Vì $K = E - U$ nên $v = \\omega\\sqrt{A^2 - x^2}$. Có thể tìm vận tốc ở mọi vị trí mà không cần giải phương trình chuyển động.',
      [S.write(f2), S.set(ph, { v: 2 * Math.PI + Math.PI / 4, dur: 1.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Tại $x = \\pm\\dfrac{A}{\\sqrt{2}}$ thì $K = U = \\dfrac{E}{2}$: hai cột bằng nhau.',
      [S.write(f3), S.indicate([nU, nK], { delay: 0.5 })]);
    S.step('Qua VTCB ($x = 0$) thế năng bằng $0$, động năng cực đại và vận tốc cực đại $v_{\\max} = A\\omega$.',
      [S.write(f4), S.set(ph, { v: 2 * Math.PI + Math.PI / 2, dur: 1.5, ease: 'inOut' })]);
    S.step('<b>Tổng kết:</b> cơ năng $E = K + U = \\dfrac{1}{2}kA^2$ không đổi (khi bỏ qua ma sát); động năng và thế năng chuyển hóa qua lại.',
      [S.indicate([cE, barT, f1], { dur: 1.2 })], { wait: 1.5 });
  }
});
