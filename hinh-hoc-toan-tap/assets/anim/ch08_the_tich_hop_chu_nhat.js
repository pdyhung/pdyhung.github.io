/* Hoạt hình ch08 bài 1: thể tích hình hộp chữ nhật = số khối lập phương đơn vị = a·b·c */
GeoAnim.register('ch08_the_tich_hop_chu_nhat', {
  bbox: [-0.5, 9, 21, -1],
  build: function (S, K) {
    var kx = 0.5, ky = 0.35;
    var ox = 1.4, oy = 1.1;
    function P(x, y, z) { return [ox + x + kx * y, oy + z + ky * y]; }
    function nf(x) { return Math.abs(x - Math.round(x)) < 0.05 ? String(Math.round(x)) : S.fmt(x, 1); }
    var va = S.value(4), vb = S.value(3), vc = S.value(2);
    function a() { return va.s.v; } function b() { return vb.s.v; } function c() { return vc.s.v; }

    var floor = S.polygon(function () { return [P(0, 0, 0), P(a(), 0, 0), P(a(), b(), 0), P(0, b(), 0)]; },
      { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 });
    var la = S.tex(function () { return [ox + a() / 2, oy - 0.75]; }, function () { return 'a = ' + nf(a()); }, { color: K.blue, size: 0.9 });
    var lb = S.tex(function () { return [ox + a() + 0.25 * b() + 0.85, oy + 0.175 * b() - 0.1]; }, function () { return 'b = ' + nf(b()); }, { color: K.green, size: 0.9 });
    var lc = S.tex(function () { return [ox - 0.95, oy + c() / 2]; }, function () { return 'c = ' + nf(c()); }, { color: K.orange, size: 0.9 });

    function cellPts(i, j, z) { return [P(i, j, z), P(i + 1, j, z), P(i + 1, j + 1, z), P(i, j + 1, z)]; }
    var floorCells = [], i, j;
    for (j = 0; j < 3; j++) for (i = 0; i < 4; i++)
      floorCells.push(S.polygon(cellPts(i, j, 0), { color: K.white, fill: K.blue, fillOpacity: 0.55, width: 1.5 }));
    function layer(k, col) {
      var top = [], side = [];
      for (j = 0; j < 3; j++) for (i = 0; i < 4; i++)
        top.push(S.polygon(cellPts(i, j, k + 1), { color: K.white, fill: col, fillOpacity: 0.55, width: 1.5 }));
      for (i = 0; i < 4; i++)
        side.push(S.polygon([P(i, 0, k), P(i + 1, 0, k), P(i + 1, 0, k + 1), P(i, 0, k + 1)], { color: K.white, fill: col, fillOpacity: 0.32, width: 1.5 }));
      for (j = 0; j < 3; j++)
        side.push(S.polygon([P(4, j, k), P(4, j + 1, k), P(4, j + 1, k + 1), P(4, j, k + 1)], { color: K.white, fill: col, fillOpacity: 0.2, width: 1.5 }));
      return { top: top, side: side, all: top.concat(side) };
    }
    var L0 = layer(0, K.blue), L1 = layer(1, K.teal);

    var cnt1 = S.text([ox + 2.75, oy - 1.45], '$4 \\times 3 = 12$ ô vuông', { color: K.blue, size: 0.95 });
    var cnt2 = S.text([ox + 2.75, oy - 1.45], 'Lớp 1: $12$ khối', { color: K.blue, size: 0.95 });
    var cnt3 = S.text([ox + 2.75, oy - 1.45], '$12 + 12 = 24$ khối', { color: K.yellow, size: 0.95 });

    // hộp tổng quát (động)
    var boxStyle = { color: K.white, width: 2.5 };
    var fFront = S.polygon(function () { return [P(0, 0, 0), P(a(), 0, 0), P(a(), 0, c()), P(0, 0, c())]; }, { color: K.white, fill: K.blue, fillOpacity: 0.22, width: 2.5 });
    var fRight = S.polygon(function () { return [P(a(), 0, 0), P(a(), b(), 0), P(a(), b(), c()), P(a(), 0, c())]; }, { color: K.white, fill: K.green, fillOpacity: 0.18, width: 2.5 });
    var fTop = S.polygon(function () { return [P(0, 0, c()), P(a(), 0, c()), P(a(), b(), c()), P(0, b(), c())]; }, { color: K.white, fill: K.yellow, fillOpacity: 0.16, width: 2.5 });
    var hid = S.polyline(function () { return [P(a(), b(), 0), P(0, b(), 0), P(0, 0, 0)]; }, { color: K.grey, width: 2, dash: 7 });
    var hid2 = S.segment(function () { return P(0, b(), 0); }, function () { return P(0, b(), c()); }, { color: K.grey, width: 2, dash: 7 });

    var tx = 17.4;
    var f1 = S.tex([tx, 5.6], 'V = a \\cdot b \\cdot c', { size: 1.4, color: K.yellow });
    var f2 = S.tex([tx, 4.1], function () { return nf(a()) + ' \\cdot ' + nf(b()) + ' \\cdot ' + nf(c()) + ' = ' + nf(a() * b() * c()); }, { size: 1.1 });
    var f3 = S.tex([tx, 2.6], function () { return '\\dfrac{V}{V_0} = ' + nf(a() * b() * c() / 24); }, { size: 1.1, color: K.orange });
    var f4 = S.tex([tx, 1.1], 'V = S_{\\text{đáy}} \\cdot c', { size: 1.1, color: K.blue });
    var f5 = S.tex([tx, -0.3], '1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3', { size: 0.95 });

    S.step('Một hộp chữ nhật có đáy $4 \\times 3$ và chiều cao $2$ (đơn vị). Ta sẽ <b>đếm</b> xem nó chứa được bao nhiêu khối lập phương đơn vị.',
      [S.create(floor, { dur: 1.2 }), S.lag([S.write(la, { delay: 0.8 }), S.write(lb, { delay: 0.8 })], 0.3)]);
    S.step('Trải các ô vuông $1 \\times 1$ lên đáy: mỗi hàng $4$ ô, có $3$ hàng, được $4 \\times 3 = 12$ ô.',
      [S.lag(S.fadeIn(floorCells, { scale: 0.3, dur: 0.4 }), 0.07), S.write(cnt1, { delay: 1 })]);
    S.step('Đặt lên mỗi ô một khối lập phương đơn vị: <b>lớp thứ nhất</b> có $12$ khối.',
      [S.fadeOut(floorCells, { dur: 0.3 }), S.fadeOut(cnt1, { dur: 0.3 }), S.lag(S.fadeIn(L0.all, { shift: [0, 1.2], dur: 0.6, delay: 0.3 }), 0.03), S.write(cnt2, { delay: 1.2 })]);
    S.step('Hộp cao $c = 2$ nên xếp được $2$ lớp giống nhau: $12 + 12 = 24$ khối. Vậy thể tích hộp là $24$ đơn vị khối.',
      [S.write(lc), S.fadeOut(cnt2, { dur: 0.3 }), S.fadeOut(L0.top, { delay: 1, dur: 0.4 }), S.lag(S.fadeIn(L1.all, { shift: [0, 1.2], dur: 0.6, delay: 0.8 }), 0.03), S.write(cnt3, { delay: 2 })]);
    S.step('Mỗi lớp có $a \\cdot b$ khối và có $c$ lớp, nên <b>$V = a \\cdot b \\cdot c$</b>, tức là diện tích đáy nhân chiều cao.',
      [S.fadeOut(L0.all.concat(L1.all, [cnt3]), { dur: 0.5 }), S.fadeIn([fFront, fRight, fTop], { dur: 0.6, delay: 0.3 }), S.create([hid, hid2], { delay: 0.6 }),
        S.write(f1, { delay: 0.8 }), S.write(f2, { delay: 1.6 }), S.write(f4, { delay: 2.4 })]);
    S.step('Kéo cao hộp: chiều cao gấp đôi thì thể tích cũng gấp đôi. Thể tích <b>tỉ lệ thuận</b> với mỗi kích thước.',
      [S.write(f3, { dur: 0.6 }), S.set(vc, { v: 4 }, { dur: 2, delay: 0.5 }), S.set(vc, { v: 2 }, { dur: 1.6, delay: 3.2 })], { wait: 0.5 });
    S.step('Nhân đôi cả ba kích thước: $4 \\times 3 \\times 2 \\to 8 \\times 6 \\times 4$. Thể tích không gấp $2$ mà gấp $2^3 = 8$ lần!',
      [S.set(va, { v: 8 }, { dur: 2.4 }), S.set(vb, { v: 6 }, { dur: 2.4 }), S.set(vc, { v: 4 }, { dur: 2.4 }), S.indicate(f3, { delay: 2.6 })], { wait: 0.5 });
    S.step('<b>Tổng kết:</b> $V = a \\cdot b \\cdot c$ (cùng đơn vị). Hình lập phương cạnh $a$ có $V = a^3$. Nhớ $1\\ \\text{dm}^3 = 1$ lít $= 1000\\ \\text{cm}^3$.',
      [S.write(f5), S.indicate(f1, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
