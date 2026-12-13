/* Hoạt hình ch02 bài 3: 20 + 6t = 8 + 10t — hai cửa hàng thuê xe, nghiệm là giao điểm */
GeoAnim.register('ch02_loi_van', {
  bbox: [-2.5, 9, 12, -1.5],
  build: function (S, K) {
    var A = function (t) { return 20 + 6 * t; }, B = function (t) { return 8 + 10 * t; };
    var T = (20 - 8) / (10 - 6), V = A(T);
    var X = function (t) { return 1.5 * t; }, Y = function (c) { return c / 8; };
    var xa = S.arrow([-0.5, 0], [10.6, 0], { color: K.grey, width: 2, show: true });
    var ya = S.arrow([0, -0.5], [0, 8.9], { color: K.grey, width: 2, show: true });
    var tk = [], t, c;
    for (t = 1; t <= 6; t++) tk.push(S.tex([X(t), -0.55], String(t), { color: K.muted, size: 0.7, show: true }));
    for (c = 20; c <= 60; c += 20) tk.push(S.tex([-0.8, Y(c)], String(c), { color: K.muted, size: 0.7, show: true }));
    tk.push(S.tex([10.9, -0.5], 't', { color: K.muted, size: 0.8, show: true }));
    var pa = S.path(function () { return [[X(0), Y(A(0))], [X(6), Y(A(6))]]; }, { color: K.blue, width: 3 });
    var pb = S.path(function () { return [[X(0), Y(B(0))], [X(6), Y(B(6))]]; }, { color: K.orange, width: 3 });
    var la = S.tex([X(6) + 0.6, Y(A(6))], 'A', { color: K.blue, size: 1.1 });
    var lb = S.tex([X(6) + 0.6, Y(B(6))], 'B', { color: K.orange, size: 1.1 });
    var ea = S.tex([0.4, 8.3], 'A: 20 + 6t', { color: K.blue, size: 0.9, anchor: 'left' });
    var eb = S.tex([0.4, 7.3], 'B: 8 + 10t', { color: K.orange, size: 0.9, anchor: 'left' });
    var tv = S.value(0);
    var PA = S.point(function () { return [X(tv.s.v), Y(A(tv.s.v))]; }, { color: K.blue, r: 6 });
    var PB = S.point(function () { return [X(tv.s.v), Y(B(tv.s.v))]; }, { color: K.orange, r: 6 });
    var guide = S.segment(function () { return [X(tv.s.v), 0]; }, function () { return [X(tv.s.v), Y(Math.max(A(tv.s.v), B(tv.s.v)))]; }, { color: K.grey, dash: 6, width: 2 });
    var ra = S.tex([0.4, 6.4], function () { return 'A = ' + S.fmt(A(tv.s.v), 1); }, { color: K.blue, size: 0.85, anchor: 'left' });
    var rb = S.tex([0.4, 5.6], function () { return 'B = ' + S.fmt(B(tv.s.v), 1); }, { color: K.orange, size: 0.85, anchor: 'left' });
    var rt = S.tex([0.4, 4.8], function () { return 't = ' + S.fmt(tv.s.v, 1); }, { color: K.white, size: 0.85, anchor: 'left' });
    var X0 = S.point([X(T), Y(V)], { color: K.yellow, r: 8, label: '(' + T + '\\,;\\,' + V + ')', labelDir: [0.4, -0.9] });
    var gx = S.segment([X(T), 0], [X(T), Y(V)], { color: K.yellow, dash: 6, width: 2 });
    var e1 = S.tex([5.8, 3.4], '20 + 6t = 8 + 10t', { size: 0.9, anchor: 'left' });
    var e2 = S.tex([5.8, 2.5], '20 - 8 = 10t - 6t', { size: 0.9, anchor: 'left' });
    var e3 = S.tex([5.8, 1.6], '12 = 4t', { size: 0.9, anchor: 'left' });
    var e4 = S.tex([5.8, 0.7], 't = ' + T, { size: 1.1, color: K.yellow, anchor: 'left' });

    S.step('Cửa hàng A thu $20$ nghìn đồng cộng $6$ nghìn mỗi giờ; cửa hàng B thu $8$ nghìn cộng $10$ nghìn mỗi giờ. Thuê bao lâu thì hai nơi bằng nhau?',
      [S.fadeIn([ea, eb], { shift: [0, 0.3] }), S.lag(S.fadeIn(tk.slice(0, 0)), 0.1)], { wait: 0.5 });
    S.step('Vẽ tiền phải trả ở cửa hàng A theo số giờ $t$: một đường thẳng xuất phát từ $20$.',
      [S.create(pa, { dur: 1.5 }), S.write(la, { delay: 1.2 })]);
    S.step('Cửa hàng B xuất phát thấp hơn ($8$) nhưng đi lên <b>dốc hơn</b>.',
      [S.create(pb, { dur: 1.5 }), S.write(lb, { delay: 1.2 })]);
    S.step('Cho $t$ chạy từ $0$ lên. Lúc đầu B rẻ hơn, nhưng B tăng nhanh nên đuổi kịp A.',
      [S.fadeIn([PA, PB, guide, ra, rb, rt]), S.set(tv, { v: T, dur: 4.5, delay: 0.5, ease: 'inOut' })]);
    S.step('Tại $t = ' + T + '$ hai đường cắt nhau: cả hai cùng $' + V + '$ nghìn đồng. Nghiệm của phương trình là <b>hoành độ giao điểm</b>.',
      [S.create(X0, { dur: 0.6 }), S.create(gx), S.indicate(X0, { delay: 0.8 })]);
    S.step('Đại số cho cùng kết quả. Ẩn $t$ ở cả hai vế: chuyển $6t$ sang phải, $8$ sang trái, rồi chia cho $4$.',
      S.lag([S.write(e1), S.write(e2), S.write(e3), S.write(e4)], 0.9));
    S.step('<b>Tóm lại:</b> đặt ẩn, lập phương trình, giải, rồi đối chiếu với đề: sau $' + T + '$ giờ hai nơi đều tính $' + V + '$ nghìn đồng.',
      [S.indicate(e4, { dur: 1.2 }), S.indicate(X0, { delay: 0.4 })], { wait: 1.5 });
  }
});
