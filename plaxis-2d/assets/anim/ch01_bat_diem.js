/* Con trỏ bị hút vào điểm lưới gần nhất; chia nhỏ khoảng lưới để bắt đúng 13,25 */
GeoAnim.register('ch01_bat_diem', {
  bbox: [-1.4, 5.6, 11, -2.2],
  build: function (S, K) {
    var big = [], small = [], i, j;
    for (i = 0; i <= 4; i++) for (j = 0; j <= 2; j++) big.push(S.point([i * 2, j * 2], { color: K.grey, r: 5 }));
    for (i = 0; i <= 16; i++) for (j = 0; j <= 8; j++) if (i % 4 || j % 4) small.push(S.point([i * 0.5, j * 0.5], { color: K.muted, r: 2 }));
    var want = S.point([4.5, 2.5], { color: K.red, r: 7 }), got = S.point([4, 2], { color: K.yellow, r: 9 });
    var tw = S.text([6.1, 3.1], 'điểm cần vẽ', { color: K.red }), sp = S.segment([0, -0.55], [2, -0.55], { color: K.blue }), tsp = S.text([1, -1.1], 'Spacing', { color: K.blue });
    var st = S.segment([6, -0.55], [6.5, -0.55], { color: K.green, width: 5 }), tst = S.text([6.5, -1.1], 'bước bắt điểm', { color: K.green });
    var eq = S.tex([4, 5], '\\text{step} = \\dfrac{\\text{Spacing}}{\\text{Number of intervals}}', { color: K.yellow, size: 1.1 });
    S.step('Màn hình vẽ của PLAXIS có các <b>chấm lưới</b> cách nhau một khoảng Spacing.', [S.lag(S.fadeIn(big, { scale: 0.2, dur: 0.4 }), 0.04), S.create(sp, { delay: 0.8 }), S.write(tsp, { delay: 1 })]);
    S.step('Bạn muốn vẽ một điểm nằm giữa các chấm.', [S.create(want), S.write(tw, { delay: 0.4 })]);
    S.step('Con trỏ bị <b>hút về chấm gần nhất</b>: điểm vẽ ra lệch so với ý muốn.', [S.fadeIn(got), S.indicate(got, { delay: 0.8 })]);
    S.step('Cách sửa: chia mỗi khoảng lưới thành nhiều <b>intervals</b>. Ở đây chia làm 4.', [S.lag(S.fadeIn(small, { dur: 0.3 }), 0.008), S.create(st, { delay: 1.2 }), S.write(tst, { delay: 1.4 })]);
    S.step('Giờ con trỏ bắt đúng điểm cần vẽ.', [S.move(got, [4.5, 2.5], { dur: 1.2 })]);
    S.step('Bước bắt điểm bằng Spacing chia cho Number of intervals. Chọn bước đúng bằng <b>độ lẻ nhỏ nhất</b> của các cao độ, ví dụ 0,05 m.', [S.write(eq), S.indicate(st, { delay: 1 })], { wait: 1 });
  }
});
