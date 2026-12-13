/* Hoạt hình ch07 bài 8: đọc đồ thị nhiệt độ trong một ngày (vẽ thu nhỏ: 1 đơn vị = 2 giờ hoặc 2 °C; trục tung bắt đầu ở 10 °C) */
GeoAnim.register('ch07_doc_do_thi_thuc_te', {
  bbox: [-2, 10.5, 14, -1.5],
  build: function (S, K) {
    var T = function (t) { return 22 - 8 * Math.cos(Math.PI * (t - 4) / 12); };
    var X = function (t) { return t / 2; };
    var Y = function (c) { return (c - 10) / 2; };
    var curve = function (t) { return Y(T(t)); };
    var cvx = function (x) { return curve(2 * x); };
    var xa = S.arrow([0, 0], [12.8, 0], { color: K.muted, width: 2 });
    var ya = S.arrow([0, 0], [0, 10], { color: K.muted, width: 2 });
    var ticks = [];
    [0, 6, 12, 18, 24].forEach(function (t) { ticks.push(S.tex([X(t), -0.55], String(t), { color: K.muted, size: 0.9 })); });
    [10, 20, 30].forEach(function (c) { ticks.push(S.tex([-0.6, Y(c)], String(c), { color: K.muted, size: 0.9 })); });
    var xl = S.tex([13.3, -0.55], 't\\ (\\text{giờ})', { color: K.muted, size: 0.9 });
    var yl = S.tex([1.4, 10.1], 'T\\ (^{\\circ}\\text{C})', { color: K.muted, size: 0.9 });
    var g = S.graph(cvx, 0, 12, { color: K.blue, width: 3.5 });
    var tt = S.value(0);
    var Pt = S.point(function () { return [X(tt.s.v), curve(tt.s.v)]; }, { color: K.yellow, r: 6 });
    var vd = S.segment(function () { return [X(tt.s.v), 0]; }, function () { return [X(tt.s.v), curve(tt.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var hd = S.segment(function () { return [0, curve(tt.s.v)]; }, function () { return [X(tt.s.v), curve(tt.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var rd = S.tex([0.7, 8.6], function () { return 't = ' + S.fmt(tt.s.v, 1) + '\\Rightarrow T = ' + S.fmt(T(tt.s.v), 1) + '^{\\circ}\\text{C}'; }, { color: K.yellow, size: 1, anchor: 'left' });
    var th = Math.acos(-0.5), t1 = 4 + 12 / Math.PI * th, t2 = 4 + 12 / Math.PI * (2 * Math.PI - th);
    var hl = S.segment([0, Y(26)], [12, Y(26)], { color: K.yellow, dash: 8, width: 2 });
    var Q1 = S.point([X(t1), Y(26)], { color: K.yellow, r: 6 });
    var Q2 = S.point([X(t2), Y(26)], { color: K.yellow, r: 6 });
    var q1 = S.segment([X(t1), Y(26)], [X(t1), 0], { color: K.orange, dash: 6, width: 2 });
    var q2 = S.segment([X(t2), Y(26)], [X(t2), 0], { color: K.orange, dash: 6, width: 2 });
    var rev = S.tex([0.7, 8.6], 'T = 26:\\ t = ' + Math.round(t1) + '\\ \\text{và}\\ t = ' + Math.round(t2), { color: K.yellow, size: 1, anchor: 'left' });
    var mx = S.point([X(16), Y(30)], { color: K.red, r: 7, label: '(16;\\ 30)', labelDir: [1.5, 0.1] });
    var mn = S.point([X(4), Y(14)], { color: K.purple, r: 7, label: '(4;\\ 14)', labelDir: [0.1, -0.6] });
    var gu = S.graph(cvx, 2, 8, { color: K.green, width: 5 });
    var gd1 = S.graph(cvx, 8, 12, { color: K.red, width: 5 });
    var gd2 = S.graph(cvx, 0, 2, { color: K.red, width: 5 });
    var ex = S.tex([0.7, 8.6], '\\text{nóng nhất lúc 16 giờ}', { color: K.red, size: 0.95, anchor: 'left' });
    var ex2 = S.tex([0.7, 7.7], '\\text{lạnh nhất lúc 4 giờ}', { color: K.purple, size: 0.95, anchor: 'left' });
    var tg = S.tex([0.7, 8.6], '\\text{tăng: } 4 \\to 16 \\text{ giờ}', { color: K.green, size: 0.95, anchor: 'left' });
    var tg2 = S.tex([0.7, 7.7], '\\text{giảm: } 16 \\to 28 \\text{ giờ}', { color: K.red, size: 0.95, anchor: 'left' });
    var Ds = S.segment([0, 0], [12, 0], { color: K.orange, width: 7 });
    var Ts = S.segment([0, Y(14)], [0, Y(30)], { color: K.green, width: 7 });
    var Dt = S.tex([0.7, 8.6], 'D = [0;\\ 24]', { color: K.orange, size: 1.05, anchor: 'left' });
    var Tt = S.tex([0.7, 7.7], 'T = [14;\\ 30]', { color: K.green, size: 1.05, anchor: 'left' });
    var fin = S.tex([0.7, 8.6], '\\text{trục} \\to \\text{đơn vị}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var fin2 = S.tex([0.7, 7.7], '\\to \\text{trả lời có ngữ cảnh}', { color: K.yellow, size: 0.95, anchor: 'left' });

    S.step('Một ngày, nhiệt độ $T$ (°C) thay đổi theo giờ $t$. Đồ thị kể lại câu chuyện đó. Việc đầu tiên: đọc tên hai trục và đơn vị.',
      [S.create([xa, ya]), S.fadeIn(ticks, { delay: 0.5 }), S.fadeIn([xl, yl], { delay: 0.5 }), S.create(g, { delay: 1, dur: 2 })]);
    S.step('Hỏi “lúc $10$ giờ nhiệt độ bao nhiêu?”: đi thẳng lên từ trục hoành tới đồ thị, rồi sang trục tung.',
      [S.fadeIn([Pt, vd, hd, rd]), S.set(tt, { v: 10, dur: 4, delay: 0.3, ease: 'inOut' })]);
    S.step('Hỏi ngược lại “lúc nào nhiệt độ đạt $26$ °C?”: kẻ đường ngang tại $26$. Nó cắt đồ thị tại <b>hai</b> thời điểm, $12$ giờ và $20$ giờ.',
      [S.fadeOut([Pt, vd, hd, rd]), S.create(hl, { delay: 0.3 }), S.fadeIn([Q1, Q2], { delay: 1 }), S.create([q1, q2], { delay: 1.4 }), S.write(rev, { delay: 1.8 })]);
    S.step('Điểm cao nhất của đồ thị là lúc nóng nhất ($16$ giờ, $30$ °C), điểm thấp nhất là lúc lạnh nhất ($4$ giờ, $14$ °C).',
      [S.fadeOut([hl, Q1, Q2, q1, q2, rev]), S.fadeIn([mx, mn], { delay: 0.3 }), S.write(ex, { delay: 0.8 }), S.write(ex2, { delay: 1.4 })]);
    S.step('Đoạn đi lên (xanh) nghĩa là nhiệt độ đang tăng, đoạn đi xuống (đỏ) là đang giảm.',
      [S.fadeOut([ex, ex2]), S.create([gu, gd1, gd2], { delay: 0.3 }), S.write(tg, { delay: 1 }), S.write(tg2, { delay: 1.6 })]);
    S.step('Chiếu lên hai trục: thời gian quan sát là $D = [0;\\ 24]$, nhiệt độ nhận mọi giá trị trong $T = [14;\\ 30]$.',
      [S.fadeOut([tg, tg2, gu, gd1, gd2, mx, mn]), S.create(Ds, { delay: 0.3 }), S.create(Ts, { delay: 0.7 }), S.write(Dt, { delay: 1 }), S.write(Tt, { delay: 1.6 })]);
    S.step('Tổng kết: đọc trục và đơn vị, xác định câu hỏi (đi lên hay đi ngang), rồi trả lời bằng câu có ngữ cảnh và đơn vị.',
      [S.fadeOut([Dt, Tt]), S.write(fin, { delay: 0.5 }), S.write(fin2, { delay: 1 }), S.indicate([fin, fin2], { delay: 1.8 })], { wait: 1.5 });
  }
});
