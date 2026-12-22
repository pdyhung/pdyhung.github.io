/* ch02_nhan_mang.js — Copy một cột rồi *n hoặc /n. */
GeoAnim.register('ch02_nhan_mang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    var x0 = -6.8, k = 1.28;
    function col(i, fill, op) { return S.polygon([[x0 + i * k, -1.4], [x0 + i * k + 0.35, -1.4], [x0 + i * k + 0.35, 1.8], [x0 + i * k, 1.8]], { color: K.white, fill: fill, fillOpacity: op, width: 2 }); }
    var ground = S.segment([-7.4, -1.4], [7.4, -1.4], { color: K.red, width: 4 });
    var c0 = col(0, K.grey, 0.7), c1 = col(1, K.blue, 0.7);
    var more = [2, 3, 4, 5].map(function (i) { return col(i, K.blue, 0.5); });
    var step = S.arrow([x0, -2.1], [x0 + k, -2.1], { color: K.yellow });
    var st = S.text([x0 + k / 2 + 0.2, -2.65], '600', { color: K.yellow, size: 0.9 });
    var t1 = S.text([-7.4, 4.2], 'M, bấm Ctrl: copy', { color: K.orange, size: 1, anchor: 'left' });
    var t2 = S.text([-7.4, 4.2], 'Gõ *5 rồi Enter', { color: K.orange, size: 1, anchor: 'left' });
    var t3 = S.text([-7.4, 4.2], 'Copy tới đích rồi gõ /5', { color: K.green, size: 1, anchor: 'left' });
    var br = S.arrow([x0, 2.5], [x0 + 5 * k, 2.5], { color: K.green });
    var brt = S.text([x0 + 2.5 * k, 3.05], 'đoạn đến đích = 3000, chia 5 khoảng 600', { color: K.green, size: 0.85 });
    var sum = S.text([0, -3.9], '1 cột gốc + 5 bản sao = 6 cột, 5 khoảng', { color: K.yellow, size: 1 });
    S.step('Cột đầu tiên đặt trên cạnh đất.', [S.create(ground), S.fadeIn(c0, { delay: 0.4 })]);
    S.step('M rồi <b>bấm Ctrl</b>, kéo theo trục đỏ, gõ <b>600</b> + Enter: được một bản sao cách 600.', [S.fadeIn(t1), S.fadeIn(c1, { delay: 0.5 }), S.create(step, { delay: 0.8 }), S.fadeIn(st, { delay: 1.2 })]);
    S.step('Gõ tiếp <b>*5</b>: có 5 bản sao cách đều theo đúng bước 600.', [S.fadeOut(t1, { dur: 0.3 }), S.fadeIn(t2, { delay: 0.3 }), S.lag(more.map(function (c) { return S.fadeIn(c); }), 0.3, 0.5), S.write(sum, { delay: 2 })]);
    S.step('Cách chia: kéo một bản sao tới <b>đúng vị trí cuối</b> (3000), rồi gõ <b>/5</b>.', [S.fadeOut([t2, step, st], { dur: 0.3 }), S.hide(more), S.fadeOut(c1, { dur: 0.3 }), S.fadeIn(t3, { delay: 0.3 }), S.fadeIn(col(5, K.green, 0.8), { delay: 0.6 }), S.create(br, { delay: 0.9 })]);
    S.step('SketchUp chia đoạn thành 5 khoảng bằng nhau: thêm 4 cột ở giữa.', [S.fadeIn(brt), S.lag([1, 2, 3, 4].map(function (i) { return S.fadeIn(col(i, K.blue, 0.5)); }), 0.3, 0.4)]);
    S.step('Muốn <b>N cột</b> trên một đoạn thẳng thì gõ <b>/(N − 1)</b>. Ví dụ 20 cột: /19.', [S.indicate(sum), S.indicate(c0, { delay: 0.5 })]);
  }
});
