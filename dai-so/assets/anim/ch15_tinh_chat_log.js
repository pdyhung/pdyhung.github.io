/* Hoạt hình ch15 bài 5: tính chất lô-ga-rit trên "thước lô-ga-rit": log tích = tổng, log thương = hiệu, log lũy thừa = k lần */
GeoAnim.register('ch15_tinh_chat_log', {
  bbox: [-1, 5.4, 9, -0.9], axes: false,
  build: function (S, K) {
    var lg2 = function (v) { return Math.log(v) / Math.LN2; };
    var M = 4, N = 8, a = lg2(M), b = lg2(N), c = lg2(M * N); // 2; 3; 5
    var ruler = S.segment([0, 0], [7.2, 0], { color: K.white, width: 2.5 });
    var ticks = [], labs = [];
    for (var k = 0; k <= 6; k++) {
      ticks.push(S.segment([k, -0.12], [k, 0.12], { color: K.white, width: 2 }));
      labs.push(S.tex([k, -0.55], String(Math.pow(2, k)), { color: K.muted, size: 0.85 }));
    }
    var sc = S.tex([7.6, 0.45], '\\text{(thước chia theo } \\log_2)', { color: K.muted, size: 0.6 });
    var off = S.value(0);
    var bar1 = S.segment([0, 1.0], [a, 1.0], { color: K.blue, width: 6 });
    var bar2 = S.segment(function () { return [off.s.v, 1.0]; }, function () { return [off.s.v + b, 1.0]; }, { color: K.green, width: 6 });
    var l1 = S.tex([a / 2, 1.5], '\\log_2 4 = ' + a, { color: K.blue, size: 0.9 });
    var l2 = S.tex(function () { return [off.s.v + b / 2, 1.5]; }, '\\log_2 8 = ' + b, { color: K.green, size: 0.9 });
    var bar3 = S.segment([0, 2.1], [c, 2.1], { color: K.yellow, width: 6 });
    var l3 = S.tex([c / 2, 2.6], '\\log_2 32 = ' + c, { color: K.yellow, size: 0.9 });
    var prod = S.tex([4.4, 4.4], '\\log_2 (4 \\cdot 8) = \\log_2 4 + \\log_2 8', { color: K.yellow, size: 1.1 });
    var quo = S.tex([4.4, 3.6], '\\log_2 \\dfrac{32}{8} = \\log_2 32 - \\log_2 8 = ' + (c - b), { color: K.orange, size: 1 });
    var back = S.arrow([c, 3.2], [c - b, 3.2], { color: K.orange, width: 3 });
    var pw = [0, 1, 2].map(function (i) { return S.segment([i * a, 1.0 + 1.05 * 0 + (i + 1) * 0.0], [(i + 1) * a, 1.0], { color: K.blue, width: 6 }); });
    var pbar = [0, 1, 2].map(function (i) { return S.segment([i * a, 3.0 + 0.0], [(i + 1) * a, 3.0], { color: i % 2 ? K.teal : K.blue, width: 6 }); });
    var p6 = S.tex([a * 3 / 2, 3.55], '\\log_2 4^3 = 3 \\cdot \\log_2 4 = ' + 3 * a, { color: K.blue, size: 1 });
    var pwr = S.tex([4.4, 4.5], '\\log_2 (M^k) = k \\log_2 M', { color: K.blue, size: 1.1 });
    var x5 = lg2(5);
    var m5 = S.point([x5, 0], { color: K.pink, r: 6 });
    var m5l = S.tex([x5, -0.55], '5', { color: K.pink, size: 0.95 });
    var up = S.segment([x5, 0], [x5, 1.4], { color: K.pink, dash: 5, width: 2 });
    var cb = S.tex([4.4, 3.2], '\\log_2 5 = \\dfrac{\\ln 5}{\\ln 2} = ' + S.fmt(Math.log(5) / Math.log(2), 2), { color: K.pink, size: 1.05 });
    var sumr = S.tex([4.4, 5.0], '\\log_b(MN) = \\log_b M + \\log_b N', { color: K.yellow, size: 0.85 });
    var sumq = S.tex([4.4, 4.45], '\\log_b\\dfrac{M}{N} = \\log_b M - \\log_b N', { color: K.orange, size: 0.85 });
    var sump = S.tex([4.4, 3.8], '\\log_b M^k = k \\log_b M', { color: K.blue, size: 0.85 });
    var sumc = S.tex([4.4, 3.2], '\\log_b a = \\dfrac{\\log_c a}{\\log_c b}', { color: K.pink, size: 0.85 });

    S.step('Hãy tưởng tượng một thước mà vị trí của số $v$ là $\\log_2 v$: các vạch $1, 2, 4, 8, 16, 32, 64$ cách đều nhau $1$ đơn vị.',
      [S.create(ruler, { dur: 1.2 }), S.lag(ticks.map(function (t) { return S.create(t); }), 0.15, 0.3), S.lag(labs.map(function (t) { return S.fadeIn(t); }), 0.15, 0.4), S.fadeIn(sc, { delay: 1.6 })]);
    S.step('Đoạn từ $1$ đến $4$ dài $\\log_2 4 = 2$. Đoạn từ $1$ đến $8$ dài $\\log_2 8 = 3$.',
      [S.create(bar1, { dur: 1 }), S.write(l1, { delay: 0.8 }), S.fadeIn([bar2, l2], { delay: 1.8 }), S.create(bar2, { delay: 1.8 })], { wait: 0.3 });
    S.step('Nối hai đoạn nối tiếp nhau: tổng chiều dài $2 + 3 = 5$ chính là $\\log_2 32$, mà $32 = 4 \\cdot 8$. <b>Nhân</b> thành <b>cộng</b>.',
      [S.set(off, { v: a, dur: 1.6, ease: 'inOut' }), S.create(bar3, { delay: 1.7 }), S.write(l3, { delay: 2.2 }), S.write(prod, { delay: 2.6 })], { wait: 0.5 });
    S.step('Ngược lại, lùi $\\log_2 8 = 3$ từ vị trí $5$ ta về $2$: chia cho $8$ tương ứng <b>trừ</b> $\\log_2 8$.',
      [S.create(back, { dur: 1.2 }), S.write(quo, { delay: 0.8 }), S.indicate(bar2, { delay: 1.2, color: K.orange })], { wait: 0.5 });
    S.step('Lặp lại đoạn $\\log_2 4 = 2$ ba lần thì dài $6 = \\log_2 64$, mà $64 = 4^3$: lũy thừa thành <b>nhân</b> với số mũ.',
      [S.fadeOut([bar1, bar2, bar3, l1, l2, l3, prod, quo, back], { dur: 0.6 }), S.lag(pbar.map(function (s) { return S.create(s, { dur: 0.7 }); }), 0.8, 0.8), S.write(p6, { delay: 3 }), S.write(pwr, { delay: 3.3 })], { wait: 0.5 });
    S.step('Muốn tính $\\log_2 5$ — số $5$ nằm giữa vạch $4$ và $8$. Máy tính dùng <b>đổi cơ số</b>: $\\log_2 5 = \\ln 5 / \\ln 2 \\approx ' + S.fmt(x5, 2) + '$.',
      [S.fadeOut([pbar[0], pbar[1], pbar[2], p6, pwr], { dur: 0.6 }), S.create(m5, { delay: 0.8 }), S.write(m5l, { delay: 0.9 }), S.create(up, { delay: 1.1 }), S.write(cb, { delay: 1.5 })], { wait: 0.5 });
    S.step('<b>Tổng kết</b> ba quy tắc (tích, thương, lũy thừa) và công thức đổi cơ số.',
      [S.fadeOut([cb, up, m5, m5l], { dur: 0.5 }), S.write(sumr, { delay: 0.6 }), S.write(sumq, { delay: 1.2 }), S.write(sump, { delay: 1.8 }), S.write(sumc, { delay: 2.4 }), S.indicate([sumr, sumq, sump, sumc], { delay: 3.2 })], { wait: 1.5 });
  }
});
