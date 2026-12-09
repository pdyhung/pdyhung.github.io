/* Hoạt hình ch02 bài 1: góc, đỉnh, cạnh, phân loại, 360 độ, đếm số góc của n tia chung gốc */
GeoAnim.register('ch02_gioi_thieu_goc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var O = [-1.5, -2.5], L = 5;
    function on(d, l) { var a = d * Math.PI / 180; return [O[0] + (l || L) * Math.cos(a), O[1] + (l || L) * Math.sin(a)]; }
    function kind(v) { return v < 89.5 ? 'nhọn' : v < 90.5 ? 'vuông' : v < 179.5 ? 'tù' : 'bẹt'; }
    var tA = S.value(40);
    var Op = S.point(O, { color: K.white, label: 'O', labelDir: [-0.15, -0.5] });
    var X = on(0);
    var ox = S.segment(O, X, { color: K.blue, width: 4 });
    var oy = S.segment(O, function () { return on(tA.s.v); }, { color: K.orange, width: 4 });
    var lx = S.tex([X[0] + 0.4, X[1] + 0.1], 'x', { color: K.blue });
    var ly = S.tex(function () { return on(tA.s.v, L + 0.5); }, 'y', { color: K.orange });
    var ang = S.angle(X, O, function () { return on(tA.s.v); }, { r: 1.1, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var name = S.tex([5.3, 3.6], '\\widehat{xOy}', { color: K.yellow, size: 1.1 });
    var meas = S.tex([5.3, 2.5], function () { return '= ' + S.fmt(tA.s.v, 0) + '^\\circ'; }, { color: K.yellow });
    var kd = S.text([5.3, 1.5], function () { return 'góc ' + kind(Math.round(tA.s.v)); }, { color: K.white, size: 0.95 });
    var dI = S.text([-5.6, -3.9], '$O$: đỉnh', { color: K.white, size: 0.9 });
    var dC = S.text([-5.6, -4.5], '$Ox$, $Oy$: hai cạnh', { color: K.white, size: 0.9 });
    var arcF = S.arc(O, 1.8, 0, function () { return tA.s.v; }, { color: K.green, width: 5 });
    var full = S.tex([5.3, 3.4], '360^\\circ', { color: K.green, size: 1.3 });
    var one = S.text([5.3, 2.2], '$1^\\circ=\\dfrac{1}{360}$ vòng', { color: K.green, size: 0.95 });
    // quạt tia
    var degs = [10, 50, 85, 122, 160], rays = [], ends = degs.map(function (d) { return on(d, 4.6); });
    var cols = [K.blue, K.green, K.orange, K.purple, K.pink, K.teal, K.red, K.yellow, K.white, K.blue];
    degs.forEach(function (d, k) { rays.push(S.segment(O, ends[k], { color: K.white, width: 3 })); });
    var rl = degs.map(function (d, k) { return S.tex(on(d, 5.1), 't_' + (k + 1), { color: K.white, size: 0.8 }); });
    var angs = [], pairs = [];
    for (var k = 1; k < 5; k++) { angs[k] = []; for (var j = 0; j < k; j++) {
      angs[k].push(S.angle(ends[j], O, ends[k], { r: 0.7 + 0.3 * (k - j), color: cols[(k * 2 + j) % 10], width: 2.5, fill: cols[(k * 2 + j) % 10], fillOpacity: 0.1 })); } }
    var cnt = S.tex([5.3, 3.2], 'n = 2:\\ 1', { color: K.yellow, size: 1.1 });
    var fm = S.tex([5.3, 1.6], '\\dfrac{n(n-1)}{2}', { color: K.white, size: 1.2 });
    var fv = S.tex([5.3, 0.2], '\\dfrac{5\\cdot 4}{2}=' + (5 * 4 / 2), { color: K.yellow, size: 1.1 });
    S.step('Lấy hai tia $Ox$ và $Oy$ chung gốc $O$: chúng tạo thành một <b>góc</b>. Gốc $O$ là <b>đỉnh</b>, hai tia là hai <b>cạnh</b>.',
      [S.create(Op), S.create(ox), S.create(lx, { delay: 0.5 }), S.create(oy, { delay: 0.6 }), S.create(ly, { delay: 1 }), S.create(ang, { delay: 1.3 }),
       S.write(name, { delay: 1.6 }), S.write(meas, { delay: 1.8 }), S.fadeIn([dI, dC], { delay: 2 })]);
    S.step('Từ từ mở cạnh $Oy$: nhỏ hơn $90^\\circ$ là góc <b>nhọn</b>, đúng $90^\\circ$ là góc <b>vuông</b>.',
      [S.fadeIn(kd), S.set(tA, { v: 15 }, { dur: 1.2 }), S.set(tA, { v: 90 }, { dur: 2.2, delay: 1.5 })], { wait: 1 });
    S.step('Mở tiếp: lớn hơn $90^\\circ$ nhưng nhỏ hơn $180^\\circ$ là góc <b>tù</b>; đến $180^\\circ$, hai cạnh thành một đường thẳng: góc <b>bẹt</b>.',
      [S.set(tA, { v: 135 }, { dur: 1.6 }), S.set(tA, { v: 180 }, { dur: 1.8, delay: 2.2 })], { wait: 1.2 });
    S.step('Cứ mở tiếp, cạnh $Oy$ quay trọn một vòng: đó là $360^\\circ$. Vậy $1^\\circ$ chính là $\\dfrac{1}{360}$ vòng quay.',
      [S.fadeOut([ang, kd, name, meas, dI, dC]), S.create(arcF, { delay: 0.5 }), S.set(tA, { v: 359.5 }, { dur: 3.5, delay: 0.5 }), S.write(full, { delay: 4 }), S.write(one, { delay: 4.4 })], { wait: 1 });
    S.step('Bây giờ đếm góc. Vẽ nhiều tia chung gốc $O$: hai tia $t_1$, $t_2$ cho đúng <b>1 góc</b>.',
      [S.fadeOut([ox, oy, lx, ly, arcF, full, one]), S.create([rays[0], rays[1]], { delay: 0.6 }), S.create([rl[0], rl[1]], { delay: 1 }), S.create(angs[1][0], { delay: 1.4 }), S.write(cnt, { delay: 1.6 })]);
    var c3 = 'n = 3:\\ ' + (3 * 2 / 2), c4 = 'n = 4:\\ ' + (4 * 3 / 2), c5 = 'n = 5:\\ ' + (5 * 4 / 2);
    S.step('Thêm tia $t_3$: ba góc. Thêm $t_4$: sáu góc. Thêm $t_5$: mười góc. Mỗi tia mới tạo góc với tất cả các tia trước nó.',
      [S.create(rays[2], { delay: 0.2 }), S.create(rl[2], { delay: 0.4 }), S.create(angs[2], { delay: 0.7 }), S.retex(cnt, c3, { delay: 0.7 }),
       S.create(rays[3], { delay: 2.4 }), S.create(rl[3], { delay: 2.6 }), S.create(angs[3], { delay: 2.9 }), S.retex(cnt, c4, { delay: 2.9 }),
       S.create(rays[4], { delay: 4.6 }), S.create(rl[4], { delay: 4.8 }), S.create(angs[4], { delay: 5.1 }), S.retex(cnt, c5, { delay: 5.1 })], { wait: 1 });
    S.step('Tổng quát, $n$ tia cho $\\dfrac{n(n-1)}{2}$ góc. Với $n=5$: $\\dfrac{5\\cdot 4}{2}=' + (5 * 4 / 2) + '$ góc, đúng như đã đếm.',
      [S.write(fm), S.write(fv, { delay: 0.8 }), S.indicate(fv, { delay: 1.6 })], { wait: 1.5 });
  }
});
