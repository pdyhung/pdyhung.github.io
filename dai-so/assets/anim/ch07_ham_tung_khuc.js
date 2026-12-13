/* Hoạt hình ch07 bài 6: hàm bậc thang và hàm từng khúc */
GeoAnim.register('ch07_ham_tung_khuc', {
  bbox: [-4, 7, 8, -2], axes: 'numbers',
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var fee = function (t) { return 2 * Math.ceil(t - 1e-9); };
    var stepSeg = [], stepOpen = [], stepClosed = [];
    for (var k = 1; k <= 3; k++) {
      stepSeg.push(S.segment([k - 1, 2 * k], [k, 2 * k], { color: K.blue, width: 3.5 }));
      stepOpen.push(S.circle([k - 1, 2 * k], 0.1, { color: K.blue, fill: bg, fillOpacity: 1, width: 3 }));
      stepClosed.push(S.point([k, 2 * k], { color: K.blue, r: 5 }));
    }
    var ptxt = S.tex([5.6, 5.6], 'f(t) = 2\\lceil t \\rceil', { color: K.blue, size: 1.1 });
    var tp = S.value(0.3);
    var Pp = S.point(function () { return [tp.s.v, fee(tp.s.v)]; }, { color: K.yellow, r: 6 });
    var Pd = S.segment(function () { return [tp.s.v, 0]; }, function () { return [tp.s.v, fee(tp.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var pv = S.tex([5.6, 3.6], function () { return 't = ' + S.fmt(tp.s.v, 1) + ' \\Rightarrow f(t) = ' + fee(tp.s.v); }, { color: K.yellow, size: 0.95 });

    var f = function (x) { return x < 2 ? x + 2 : 5 - x; };
    var gl = S.graph(function (x) { return x + 2; }, -3, 2, { color: K.blue, width: 3 });
    var gr = S.graph(function (x) { return 5 - x; }, 2, 6, { color: K.green, width: 3 });
    var oL = S.circle([2, 4], 0.1, { color: K.blue, fill: bg, fillOpacity: 1, width: 3 });
    var cR = S.point([2, 3], { color: K.green, r: 5 });
    var fo = S.tex([5.6, 5.8], '\\begin{cases} x + 2 & x < 2 \\\\ 5 - x & x \\ge 2 \\end{cases}', { color: K.white, size: 1 });
    var tx = S.value(-2.5);
    var onL = function () { return tx.s.v < 2; };
    var P2 = S.point(function () { return [tx.s.v, f(tx.s.v)]; }, { color: function () { return onL() ? K.blue : K.green; }, r: 6 });
    var D2 = S.segment(function () { return [tx.s.v, 0]; }, function () { return [tx.s.v, f(tx.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var e1 = S.tex([-3.8, 6.5], function () { return 'x = ' + S.fmt(tx.s.v, 1) + ' < 2:\\ f = x + 2 = ' + S.fmt(f(tx.s.v), 1); }, { color: K.blue, size: 0.9, anchor: 'left', visible: onL });
    var e2 = S.tex([-3.8, 6.5], function () { return 'x = ' + S.fmt(tx.s.v, 1) + ' \\ge 2:\\ f = 5 - x = ' + S.fmt(f(tx.s.v), 1); }, { color: K.green, size: 0.9, anchor: 'left', visible: function () { return !onL(); } });
    var t20 = S.tex([4.9, 4.4], '\\text{chấm rỗng: không lấy } (2;\\,4)', { color: K.blue, size: 0.85 });
    var t21 = S.tex([4.4, 2.4], 'f(2) = 3', { color: K.green, size: 1 });
    var Dseg = S.segment([-3, 0], [6, 0], { color: K.orange, width: 7 });
    var Tseg = S.segment([0, -1], [0, 4], { color: K.green, width: 7 });
    var Tend = S.circle([0, 4], 0.1, { color: K.green, fill: bg, fillOpacity: 1, width: 3 });
    var Dtex = S.tex([-3.8, 6.5], 'D = [-3;\\ 6]', { color: K.orange, size: 1.05, anchor: 'left' });
    var Ttex = S.tex([-3.8, 5.5], 'T = [' + f(-3) + ';\\ 4)', { color: K.green, size: 1.05, anchor: 'left' });
    var fin = S.tex([-3.8, 6.5], '\\text{xét } x \\text{ thuộc khoảng nào} \\Rightarrow \\text{chọn công thức}', { color: K.yellow, size: 0.9, anchor: 'left' });

    S.step('Một bãi xe tính $2$ nghìn đồng mỗi giờ, phần lẻ của giờ cũng tính tròn một giờ. Tiền gửi xe thay đổi theo từng bậc.',
      [S.create(stepSeg, { dur: 1.5 }), S.fadeIn(stepOpen, { delay: 1 }), S.fadeIn(stepClosed, { delay: 1 }), S.write(ptxt, { delay: 1.2 })]);
    S.step('Gửi $0{,}3$ giờ hay đúng $1$ giờ đều trả $2$; vượt một chút qua $1$ giờ là nhảy lên $4$. Chấm đặc lấy điểm, chấm rỗng bỏ điểm.',
      [S.fadeIn([Pp, Pd, pv]), S.set(tp, { v: 2.6, dur: 5, delay: 0.4, ease: 'inOut' })]);
    S.step('Đây là <b>hàm bậc thang</b>: giá trị không đổi trên mỗi khoảng. Ta chuyển sang hàm từng khúc tổng quát hơn.',
      [S.fadeOut([stepSeg, stepOpen, stepClosed, ptxt, Pp, Pd, pv])]);
    S.step('Hàm từng khúc dùng công thức $x + 2$ khi $x < 2$ và công thức $5 - x$ khi $x \\ge 2$.',
      [S.write(fo), S.create(gl, { delay: 0.6, dur: 1.2 }), S.create(gr, { delay: 1.6, dur: 1.2 })]);
    S.step('Tại đầu mút $x = 2$: khúc trái chỉ tới $4$ (chấm rỗng), khúc phải bắt đầu tại $3$ (chấm đặc). Đồ thị bị đứt, nhảy từ $4$ xuống $3$.',
      [S.fadeIn(oL), S.fadeIn(cR, { delay: 0.5 }), S.write(t20, { delay: 0.8 }), S.write(t21, { delay: 1.6 })]);
    S.step('Để tính $f(a)$, xét $a$ thuộc khoảng nào rồi chọn công thức: $f(0) = 2$ dùng $x + 2$; $f(2) = 3$ dùng $5 - x$.',
      [S.fadeOut([t20, t21]), S.fadeIn([P2, D2, e1, e2]), S.set(tx, { v: 5.5, dur: 6, delay: 0.4, ease: 'inOut' })]);
    S.step('Tập xác định gộp các khoảng: $D = [-3;\\ 6]$. Tập giá trị là hợp hai khúc: $[-1;\\ 4)$ và $[-1;\\ 3]$, nên $T = [-1;\\ 4)$.',
      [S.fadeOut([P2, D2, e1, e2]), S.create(Dseg), S.create(Tseg, { delay: 0.4 }), S.fadeIn(Tend, { delay: 1 }), S.write(Dtex, { delay: 0.8 }), S.write(Ttex, { delay: 1.4 })]);
    S.step('Tổng kết: nhìn $x$ thuộc khoảng nào để chọn đúng công thức; chấm đặc/rỗng cho biết đầu mút có thuộc khúc đó không.',
      [S.fadeOut([fo, Dtex, Ttex]), S.write(fin, { delay: 0.4 }), S.indicate(fin, { delay: 1.4 })], { wait: 1.5 });
  }
});
