/* Hoạt hình ch04 bài 2: (f + c)' = f', (k·f)' = k·f', (f + g)' = f' + g' */
GeoAnim.register('ch04_tong_hieu', {
  bbox: [-4.5, 6.4, 7.5, -1.6], axes: 'numbers',
  build: function (S, K) {
    var x0 = 1.5;
    var p = function (x) { return x * x / 2; }, dp = function (x) { return x; };
    var seg = function (x, y, m, col) { return S.segment([x - 1.1, y - 1.1 * m], [x + 1.1, y + 1.1 * m], { color: col, width: 3 }); };
    var steps = function (x, y, m, col) { return [S.segment([x, y], [x + 1, y], { color: col, dash: 5, width: 2 }), S.segment([x + 1, y], [x + 1, y + m], { color: col, dash: 5, width: 2 })]; };
    var gp = S.graph(p, -2.4, 2.6, { color: K.blue, width: 3 });
    var P = S.point([x0, p(x0)], { color: K.blue, r: 6 });
    var tp = seg(x0, p(x0), dp(x0), K.yellow), sp = steps(x0, p(x0), dp(x0), K.yellow);
    var t1 = S.tex([3.4, 5.4], "f' (1{,}5) = " + S.fmt(dp(x0), 1), { color: K.yellow, size: 0.95, anchor: 'left' });
    var lf = S.tex([-4.2, 5.6], 'f(x) = x^2/2', { color: K.blue, size: 0.95, anchor: 'left' });
    var gq = S.graph(function (x) { return p(x) + 2; }, -2.4, 2.4, { color: K.orange, width: 3 });
    var Q = S.point([x0, p(x0) + 2], { color: K.orange, r: 6 });
    var tq = seg(x0, p(x0) + 2, dp(x0), K.yellow), sq = steps(x0, p(x0) + 2, dp(x0), K.yellow);
    var lq = S.tex([-4.2, 4.6], 'g(x) = f(x) + 2', { color: K.orange, size: 0.95, anchor: 'left' });
    var c1 = S.tex([3.4, 4.2], "(f + 2)' = f' + 0 = f'", { color: K.yellow, size: 0.95, anchor: 'left' });
    var gk = S.graph(function (x) { return 2 * p(x); }, -2.4, 2.4, { color: K.green, width: 3 });
    var R2 = S.point([x0, 2 * p(x0)], { color: K.green, r: 6 });
    var tk = seg(x0, 2 * p(x0), 2 * dp(x0), K.yellow), sk = steps(x0, 2 * p(x0), 2 * dp(x0), K.yellow);
    var lk = S.tex([-4.2, 4.6], 'h(x) = 2f(x)', { color: K.green, size: 0.95, anchor: 'left' });
    var ck = S.tex([3.4, 3.0], "(2f)' = 2f' = " + S.fmt(2 * dp(x0), 1), { color: K.yellow, size: 0.95, anchor: 'left' });
    var q = function (x) { return x; };
    var gl = S.graph(q, -2.4, 3.0, { color: K.green, width: 3 });
    var gs = S.graph(function (x) { return p(x) + q(x); }, -2.4, 2.6, { color: K.purple, width: 3 });
    var Sp = S.point([x0, p(x0) + q(x0)], { color: K.purple, r: 6 });
    var ts = seg(x0, p(x0) + q(x0), dp(x0) + 1, K.yellow), ss = steps(x0, p(x0) + q(x0), dp(x0) + 1, K.yellow);
    var ls = S.tex([-4.2, 4.6], 's(x) = f(x) + x', { color: K.purple, size: 0.95, anchor: 'left' });
    var cs = S.tex([3.4, 1.9], "(f + x)' = " + S.fmt(dp(x0), 1) + ' + 1 = ' + S.fmt(dp(x0) + 1, 1), { color: K.yellow, size: 0.95, anchor: 'left' });
    var fin = S.tex([-4.2, -0.9], "(c)' = 0;\\quad (kf)' = kf';\\quad (f \\pm g)' = f' \\pm g'", { color: K.yellow, size: 1.05, anchor: 'left' });

    S.step('Lấy $f(x) = \\dfrac{x^2}{2}$. Tại $x = 1{,}5$ tiếp tuyến có độ dốc $f\'(1{,}5) = 1{,}5$: đi sang phải $1$ thì lên $1{,}5$.', [S.create(gp, { dur: 1.2 }), S.write(lf, { delay: 0.6 }), S.create(P, { delay: 1 }), S.create(tp, { delay: 1.3 }), S.create(sp, { delay: 1.8 }), S.fadeIn(t1, { delay: 2 })]);
    S.step('<b>Cộng hằng số</b>: dời đồ thị lên $2$ đơn vị. Hình dạng không đổi nên tiếp tuyến tại điểm mới vẫn <b>song song</b> với tiếp tuyến cũ.', [S.write(lq), S.fadeIn(gq, { shift: [0, -2], dur: 1.2 }), S.create(Q, { delay: 1.2 }), S.create(tq, { delay: 1.5 }), S.create(sq, { delay: 1.8 })]);
    S.step('Độ dốc không đổi nên $(f + 2)\' = f\'$: <b>đạo hàm của hằng số bằng $0$</b>.', [S.write(c1), S.indicate([tp, tq], { delay: 0.8 })]);
    S.step('<b>Nhân với hằng số</b>: đồ thị $h = 2f$ cao gấp đôi, độ dốc cũng gấp đôi. Vậy $(2f)\' = 2f\'$.', [S.fadeOut([gq, Q, tq, lq, c1].concat(sq), { dur: 0.6 }), S.write(lk, { delay: 0.6 }), S.create(gk, { delay: 0.6, dur: 1.2 }), S.create(R2, { delay: 1.6 }), S.create(tk, { delay: 1.8 }), S.create(sk, { delay: 2.1 }), S.write(ck, { delay: 2.4 })]);
    S.step('<b>Tổng</b>: cộng đồ thị $f$ với đường thẳng $y = x$ (độ dốc $1$) được $s = f + x$.', [S.fadeOut([gk, R2, tk, lk, ck].concat(sk), { dur: 0.6 }), S.write(ls, { delay: 0.6 }), S.create(gl, { delay: 0.6 }), S.create(gs, { delay: 1.4, dur: 1.2 })]);
    S.step('Độ dốc của tổng là tổng các độ dốc: $1{,}5 + 1 = 2{,}5$. Hai "bậc thang" cộng dồn lại.', [S.create(Sp), S.create(ts, { delay: 0.4 }), S.create(ss, { delay: 0.7 }), S.write(cs, { delay: 1 })]);
    S.step('Ba quy tắc: đạo hàm của hằng số bằng $0$, hằng số đưa ra ngoài, đạo hàm của tổng (hiệu) là tổng (hiệu) các đạo hàm.', [S.write(fin), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
