/* ch01_phim.js — Tay trái gọi lệnh bằng phím, tay phải dùng chuột: dựng hàng cột bằng R, P, M + Ctrl, x4. */
GeoAnim.register('ch01_phim', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function key(x, t, w) {
      var p = S.polygon([[x, 4.3], [x + (w || 1.1), 4.3], [x + (w || 1.1), 3.2], [x, 3.2]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2 });
      var s = S.tex([x + (w || 1.1) / 2, 3.75], '\\text{' + t + '}', { size: 0.95 });
      return { p: p, s: s, all: [p, s] };
    }
    var kR = key(-7.4, 'R'), kP = key(-5.8, 'P'), kM = key(-4.2, 'M'), kC = key(-2.9, 'Ctrl', 1.7);
    var cmd = S.text([3.6, 3.75], '', { size: 0.9 });
    function say(t, col) { return S.text([3.2, 3.75], t, { color: col, size: 0.85 }); }
    var t1 = say('nhập 200;200 rồi Enter', K.yellow), t2 = say('kéo lên, gõ 3000', K.yellow), t3 = say('sang trục đỏ, gõ 2000', K.yellow), t4 = say('gõ x4 rồi Enter', K.green);
    var sq = S.polygon([[-6.8, -3], [-6.1, -3], [-5.7, -2.6], [-6.4, -2.6]], { color: K.white, fill: K.blue, fillOpacity: 0.6, width: 2 });
    function col(x, c) {
      return [S.polygon([[x, -3], [x + 0.7, -3], [x + 0.7, 0.6], [x, 0.6]], { color: K.white, fill: c, fillOpacity: 0.55, width: 2 }),
        S.polygon([[x + 0.7, -3], [x + 1.1, -2.6], [x + 1.1, 1], [x + 0.7, 0.6]], { color: K.white, fill: c, fillOpacity: 0.3, width: 2 }),
        S.polygon([[x, 0.6], [x + 0.7, 0.6], [x + 1.1, 1], [x + 0.4, 1]], { color: K.white, fill: c, fillOpacity: 0.8, width: 2 })];
    }
    var c0 = col(-6.8, K.blue), cs = [1, 2, 3, 4].map(function (i) { return col(-6.8 + i * 2.6, K.green); });
    var dim = [S.segment([-6.45, -3.6], [-3.85, -3.6], { color: K.yellow, width: 2 }), S.tex([-5.15, -4.1], '2000', { color: K.yellow, size: 0.85 })];
    var sum = S.tex([3, -4.3], '4\\ \\text{bản sao} + 1 = 5\\ \\text{cột}', { color: K.green, size: 0.95 });
    function press(k) { return S.set(k.p, { fill: K.yellow, fillOpacity: 0.8 }, { dur: 0.3 }); }
    S.step('Tay trái đặt sẵn trên bàn phím. Nhấn R (Rectangle), bấm góc đầu, gõ 200;200.', [S.create(kR.all.concat(kP.all, kM.all, kC.all)), press(kR), S.write(t1, { delay: 0.6 }), S.create(sq, { delay: 1 })]);
    S.step('Nhấn P (Push/Pull), kéo mặt lên rồi gõ 3000: được một cây cột.', [S.fadeOut(t1, { dur: 0.3 }), press(kP), S.write(t2, { delay: 0.4 }), S.fadeOut(sq, { delay: 0.6 }), S.create(c0, { delay: 0.7, dur: 1.4 })]);
    S.step('Nhấn M rồi bấm Ctrl để sao chép, kéo theo trục đỏ 2000.', [S.fadeOut(t2, { dur: 0.3 }), press(kM), S.set(kC.p, { fill: K.yellow, fillOpacity: 0.8 }, { dur: 0.3, delay: 0.3 }), S.write(t3, { delay: 0.6 }), S.fadeIn(cs[0], { delay: 1, shift: [-2.6, 0] }), S.create(dim, { delay: 1.6 })]);
    S.step('Ngay sau đó gõ x4: có 4 bản sao cách đều. Không phải bấm biểu tượng lần nào.', [S.fadeOut(t3, { dur: 0.3 }), S.write(t4, { delay: 0.3 }), S.lag(cs.slice(1).map(function (c) { return S.fadeIn(c, { shift: [-2.6, 0] }); }), 0.45, 0.6), S.write(sum, { delay: 2 })]);
    S.step('Phím tắt nhanh vì mắt không rời mô hình. Học mỗi buổi vài phím, dùng ngay.', [S.indicate(sum)]);
  }
});
