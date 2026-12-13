/* Hoạt hình ch03 bài 4: so sánh hai hàm số bậc nhất — gói A: 20 + 2x, gói B: 5 + 3x (nghìn đồng) */
GeoAnim.register('ch03_so_sanh_ham_so', {
  bbox: [-5, 10, 21, -3], axes: true,
  build: function (S, K) {
    var fm = function (x) { return String(Math.round(x * 100) / 100).replace('.', '{,}'); };
    var fa = function (x) { return 20 + 2 * x; }, fb = function (x) { return 5 + 3 * x; };
    var ya = function (x) { return fa(x) / 10; }, yb = function (x) { return fb(x) / 10; };
    var ticks = [2, 4, 6].map(function (y) { return S.tex([-0.9, y], String(y * 10), { color: K.muted, size: 0.75 }); })
      .concat([5, 10, 15, 20].map(function (x) { return S.tex([x, -0.6], String(x), { color: K.muted, size: 0.75 }); }))
      .concat([S.tex([2.3, 9.3], '\\text{nghìn đồng}', { color: K.muted, size: 0.75 }), S.tex([19.6, -1.4], '\\text{GB}', { color: K.muted, size: 0.75 })]);
    var LA = S.line([0, ya(0)], [20, ya(20)], { color: K.blue, width: 3 });
    var LB = S.line([0, yb(0)], [20, yb(20)], { color: K.orange, width: 3 });
    var eA = S.tex([1, 8.4], '\\text{Gói A: } y = 2x + 20', { color: K.blue, size: 1, anchor: 'left' });
    var eB = S.tex([1, 7.2], '\\text{Gói B: } y = 3x + 5', { color: K.orange, size: 1, anchor: 'left' });
    var tA = [S.segment([2, ya(2) + 1], [7, ya(7) + 1], { color: K.pink, width: 3 }), S.segment([2, ya(2)], [2, ya(2) + 1], { color: K.pink, width: 3 })];
    tA[0] = S.segment([2, ya(2) + 1], [7, ya(7) + 1], { color: K.green, width: 3 });
    var tAl = [S.tex([4.5, ya(2) + 1.5], '5\\text{ GB}', { color: K.green, size: 0.8 }), S.tex([0.6, ya(2) + 0.5], '+10', { color: K.pink, size: 0.8 })];
    var tB = [S.segment([8, yb(8)], [13, yb(8)], { color: K.green, width: 3 }), S.segment([13, yb(8)], [13, yb(13)], { color: K.pink, width: 3 })];
    var tBl = [S.tex([10.5, yb(8) - 0.5], '5\\text{ GB}', { color: K.green, size: 0.8 }), S.tex([14.2, (yb(8) + yb(13)) / 2], '+15', { color: K.pink, size: 0.8 })];
    var x = S.value(0);
    var PA = S.point(function () { return [x.s.v, ya(x.s.v)]; }, { color: K.blue, r: 6 });
    var PB = S.point(function () { return [x.s.v, yb(x.s.v)]; }, { color: K.orange, r: 6 });
    var vl = S.segment(function () { return [x.s.v, 0]; }, function () { return [x.s.v, Math.max(ya(x.s.v), yb(x.s.v))]; }, { color: K.grey, dash: 6, width: 2 });
    var tx = S.tex([17, 3.3], function () { return 'x = ' + fm(x.s.v) + '\\text{ GB}'; }, { size: 0.9 });
    var ta = S.tex([17, 2.5], function () { return 'A = ' + fm(fa(x.s.v)) + '\\text{ nghìn}'; }, { color: K.blue, size: 0.9 });
    var tb = S.tex([17, 1.7], function () { return 'B = ' + fm(fb(x.s.v)) + '\\text{ nghìn}'; }, { color: K.orange, size: 0.9 });
    var xi = (20 - 5) / (3 - 2), yi = fa(xi);
    var I = S.point([xi, yb(xi)], { color: K.yellow, r: 7, label: '(15;50)', labelDir: [-2.6, 0.5] });
    var eqs = S.tex([17, 0.6], '20 + 2x = 5 + 3x \\Rightarrow x = ' + xi, { color: K.yellow, size: 0.85 });
    if (yi !== 50) throw new Error('ch03_so_sanh_ham_so');

    S.step('Gói A: 20 nghìn đồng một tháng cộng 2 nghìn mỗi GB. Gói B: 5 nghìn cộng 3 nghìn mỗi GB. Ta lập hai hàm số bậc nhất.',
      [S.fadeIn(ticks), S.write(eA), S.write(eB, { delay: 0.8 })]);
    S.step('Đồ thị gói A bắt đầu ở $20$ (giá trị ban đầu) và <b>cứ 5 GB thì tăng 10 nghìn</b>: tốc độ thay đổi $2$ nghìn/GB.',
      [S.create(LA, { dur: 1.5 }), S.create(tA[0]), S.create(tA[1], { delay: 0.5 }), S.fadeIn(tAl, { delay: 0.8 })]);
    S.step('Đồ thị gói B bắt đầu thấp hơn ($5$) nhưng <b>cứ 5 GB thì tăng 15 nghìn</b>: dốc hơn, tốc độ $3$ nghìn/GB.',
      [S.fadeOut(tA.concat(tAl), { dur: 0.4 }), S.create(LB, { dur: 1.5, delay: 0.4 }), S.create(tB[0], { delay: 1.2 }), S.create(tB[1], { delay: 1.7 }), S.fadeIn(tBl, { delay: 1.8 })]);
    S.step('Dùng ít dữ liệu: đường cam nằm <b>dưới</b> đường xanh, gói B rẻ hơn.',
      [S.fadeOut(tB.concat(tBl), { dur: 0.4 }), S.fadeIn([PA, PB, vl, tx, ta, tb], { delay: 0.4 }), S.set(x, { v: 10, dur: 3, delay: 0.6, ease: 'inOut' })]);
    S.step('Tăng dần $x$: đường cam dốc hơn nên đuổi kịp. Hai gói <b>bằng nhau</b> khi $20 + 2x = 5 + 3x$, tức $x = 15$ GB, cùng $50$ nghìn.',
      [S.set(x, { v: 15, dur: 2.5, ease: 'inOut' }), S.fadeIn(I, { delay: 2.2 }), S.write(eqs, { delay: 2.4 })]);
    S.step('Sau $15$ GB, đường cam vượt lên: gói B trở nên <b>đắt hơn</b>, gói A rẻ hơn.',
      [S.set(x, { v: 20, dur: 2.5, ease: 'inOut' }), S.indicate([PA, PB], { delay: 2.6 })]);
    S.step('<b>Tóm lại:</b> hệ số góc lớn hơn thì thay đổi nhanh hơn; giá trị ban đầu quyết định điểm xuất phát; hai đồ thị cắt nhau nơi hai hàm số bằng nhau.',
      [S.indicate(I, { dur: 1.2 }), S.indicate([LA, LB], { delay: 0.3 })], { wait: 1.5 });
  }
});
