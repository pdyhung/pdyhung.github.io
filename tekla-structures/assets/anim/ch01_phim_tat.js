/* Hoạt hình ch01 b4: phím tắt — bàn phím, trình tự chọn → lệnh → nhập, copy linear + đo, thời gian tiết kiệm, export/import */
GeoAnim.register('ch01_phim_tat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(cx, cy, w, h) { return [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]]; }
    function box(cx, cy, w, h, col, fo) { return S.polygon(rect(cx, cy, w, h), { color: col, fill: col, fillOpacity: fo == null ? 0.15 : fo, width: 2.5 }); }
    // 1. phím và lệnh
    var keys = [['C', 'Copy', K.blue], ['B', 'Copy linear', K.blue], ['F', 'Đo khoảng cách', K.green], ['H', 'Đo ngang', K.green], ['V', 'Đo đứng', K.green], ['R', 'Xóa đường đo', K.orange]];
    var kc = [], kt = [], kl = [];
    keys.forEach(function (k, i) {
      var x = -6.5 + i * 2.6;
      kc.push(box(x, 3, 1.5, 1.5, k[2], 0.2));
      kt.push(S.text([x, 3], k[0], { color: K.white, size: 1.3 }));
      kl.push(S.text([x, 1.6], k[1], { color: k[2], size: 0.5 }));
    });
    var hand = S.text([0, 0.4], 'Tay trái trên phím, tay phải giữ chuột', { color: K.muted, size: 0.75 });
    // 2. trình tự
    var fl = [['① Chọn đối tượng', K.blue], ['② Nhấn phím lệnh', K.yellow], ['③ Nhập điểm / số', K.green]];
    var fb = [], ft = [], fa = [];
    fl.forEach(function (f, i) {
      var x = -5.4 + i * 5.4;
      fb.push(box(x, 3.4, 4.2, 1.1, f[1], 0.15));
      ft.push(S.text([x, 3.4], f[0], { color: f[1], size: 0.6 }));
      if (i < 2) fa.push(S.arrow([x + 2.25, 3.4], [x + 3.15, 3.4], { color: K.white, width: 2.5 }));
    });
    var note = S.tex([0, 1.9], '\\text{Cột A1} \\to \\textcolor{' + K.yellow + '}{B} \\to dX = 3000,\\; n = 2', { size: 0.9 });
    // 3. copy linear: 3 cột cách 3000 (5 đơn vị)
    var gap = 3000, sc = 5 / gap, cy = -1.0;
    function colAt(i) { var x = -5 + i * gap * sc; return [[x - 0.35, cy - 0.7], [x + 0.35, cy - 0.7], [x + 0.35, cy + 0.7], [x - 0.35, cy + 0.7]]; }
    var ground = S.segment([-6.5, cy - 0.7], [6.5, cy - 0.7], { color: K.muted, width: 2 });
    var cols = [0, 1, 2].map(function (i) { return S.polygon(colAt(0), { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3, show: false }); });
    var names = ['A1', 'B1', 'C1'].map(function (n, i) { return S.tex([-5 + i * 5, cy - 1.4], n, { color: K.white, size: 0.85 }); });
    // 4. đo ngang
    var d1 = S.arrow([-0.1, -3.3], [-4.9, -3.3], { color: K.green, width: 2.5 });
    var d2 = S.arrow([-4.9, -3.3], [-0.1, -3.3], { color: K.green, width: 2.5 });
    var dl = S.tex([-2.5, -3.9], '\\text{H: } ' + gap, { color: K.green, size: 0.9 });
    // 5. thời gian
    var N = 200, tm = 3, tk = 0.5, tot1 = N * tm, tot2 = N * tk, saved = tot1 - tot2, L = 11 / tot1;
    var bar1 = S.polygon(rect(-6 + tot1 * L / 2, 2.2, tot1 * L, 1), { color: K.red, fill: K.red, fillOpacity: 0.3, width: 2.5 });
    var bar2 = S.polygon(rect(-6 + tot2 * L / 2, 0.3, tot2 * L, 1), { color: K.green, fill: K.green, fillOpacity: 0.3, width: 2.5 });
    var tx1 = S.tex([-6, 3.2], '\\text{Chuột + menu: } 200 \\times 3 = ' + tot1 + '\\text{ s} \\approx ' + S.fmt(tot1 / 60, 1) + '\\text{ phút}', { color: K.red, size: 0.8, anchor: 'left' });
    var tx2 = S.tex([-6, 1.3], '\\text{Phím tắt: } 200 \\times 0{,}5 = ' + tot2 + '\\text{ s} \\approx ' + S.fmt(tot2 / 60, 1) + '\\text{ phút}', { color: K.green, size: 0.8, anchor: 'left' });
    var tx3 = S.tex([0, -1.6], '\\text{Tiết kiệm } ' + saved + '\\text{ s} \\approx ' + S.fmt(saved / 60, 1) + '\\text{ phút mỗi ngày}', { color: K.yellow, size: 1.1 });
    // 6. export / import
    var m1 = box(-5.2, 0.5, 4.2, 1.6, K.blue), m2 = box(5.2, 0.5, 4.2, 1.6, K.green);
    var m1t = S.text([-5.2, 0.5], 'Máy lớp', { color: K.blue, size: 0.9 }), m2t = S.text([5.2, 0.5], 'Máy nhà', { color: K.green, size: 0.9 });
    var ar = S.arrow([-2.9, 0.5], [2.9, 0.5], { color: K.yellow, width: 3 });
    var fn = S.text([0, 1.5], 'phim_tat_RDS.xml', { color: K.yellow, size: 0.8 });
    var ex = S.text([0, -0.4], 'Export → Import', { color: K.white, size: 0.75 });
    var fin = S.tex([0, 3.6], '\\text{Chọn} \\to \\text{Phím} \\to \\text{Nhập}', { color: K.yellow, size: 1.4 });

    S.step('Phím tắt gán sẵn một chữ cái cho một lệnh: <b>C</b> copy, <b>B</b> copy linear, <b>F, H, V</b> đo khoảng cách, <b>R</b> xóa đường đo.',
      [S.lag(kc.map(function (c) { return S.create(c); }), 0.2), S.lag(kt.map(function (t) { return S.fadeIn(t); }), 0.2, 0.4), S.lag(kl.map(function (t) { return S.fadeIn(t); }), 0.2, 1)]);
    S.step('Thợ dựng mô hình để tay trái trên bàn phím, tay phải giữ chuột — gần như không phải rê lên ribbon.',
      [S.fadeIn(hand), S.indicate(kc, { delay: 0.5 })]);
    S.step('Thói quen đúng: <b>chọn đối tượng trước</b>, nhấn <b>phím lệnh</b>, rồi <b>nhập điểm hoặc khoảng cách</b>.',
      [S.fadeOut([kc, kt, kl, hand], { dur: 0.4 }), S.lag(fb.map(function (b) { return S.create(b); }), 0.5, 0.4), S.lag(ft.map(function (t) { return S.fadeIn(t); }), 0.5, 0.6), S.lag(fa.map(function (a) { return S.create(a); }), 0.5, 1)]);
    S.step('Ví dụ: chọn cột A1, nhấn <b>B</b>, nhập $dX = 3000$ và số bản sao $n = 2$.',
      [S.write(note), S.create(ground), S.create(cols[0], { delay: 0.3 }), S.write(names[0], { delay: 0.5 })]);
    S.step('Hai cột mới xuất hiện cách nhau đúng $3000$: ta có $1 + 2 = 3$ cột A1, B1, C1.',
      [S.show([cols[1], cols[2]]), S.transform(cols[1], colAt(1), { dur: 1.2 }), S.transform(cols[2], colAt(2), { dur: 1.2, delay: 0.3 }), S.lag([S.write(names[1]), S.write(names[2])], 0.3, 1)]);
    S.step('Kiểm tra bằng phím <b>H</b>: nhấp hai tâm cột A1 và B1, Tekla báo khoảng cách ngang $' + gap + '$.',
      [S.create([d1, d2]), S.write(dl, { delay: 0.6 }), S.indicate([cols[0], cols[1]], { color: K.green, delay: 0.8 })]);
    S.step('Đo xong nhấn <b>R</b> để xóa đường đo tạm. Cộng dồn lại, phím tắt tiết kiệm bao nhiêu thời gian?',
      [S.fadeOut([d1, d2, dl, note, ground, cols, names, fb, ft, fa], { dur: 0.6 })], { wait: 0.4 });
    S.step('Mỗi lần gọi lệnh bằng menu mất 3 s, bằng phím mất 0,5 s. Với $200$ lần/ngày: ' + S.fmt(tot1 / 60, 1).replace('{,}', ',') + ' phút so với ' + S.fmt(tot2 / 60, 1).replace('{,}', ',') + ' phút.',
      [S.create(bar1, { delay: 0.5 }), S.write(tx1, { delay: 0.5 }), S.create(bar2, { delay: 1.3 }), S.write(tx2, { delay: 1.3 }), S.write(tx3, { delay: 2.2 })]);
    S.step('Muốn mang bộ phím sang máy khác: <b>Export</b> thành tệp ở máy lớp, <b>Import</b> ở máy nhà.',
      [S.fadeOut([bar1, bar2, tx1, tx2, tx3], { dur: 0.4 }), S.lag([S.create(m1), S.create(m2)], 0.3, 0.4), S.fadeIn([m1t, m2t], { delay: 0.8 }), S.create(ar, { delay: 1.1 }), S.fadeIn([fn, ex], { delay: 1.3 })]);
    S.step('<b>Tổng kết:</b> chọn đối tượng, nhấn phím lệnh, nhập điểm hoặc số; phím tắt tiết kiệm thời gian và mang theo được bằng Export/Import.',
      [S.write(fin), S.indicate([m1, m2, ar], { delay: 0.8 })], { wait: 1.5 });
  }
});
