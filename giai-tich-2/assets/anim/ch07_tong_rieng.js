/* Hoạt hình ch07 bài 1: tổng riêng Sₙ của Σ 1/2ⁿ tiến tới 1; Σ(−1)ⁿ⁺¹ dao động; Σ 1/n tăng mãi */
GeoAnim.register('ch07_tong_rieng', {
  bbox: [-2, 7.5, 12, -1.5],
  build: function (S, K) {
    var Y = function (v) { return 5.5 * v; };
    var N = 10, i;
    S.arrow([0, 0], [11.3, 0], { color: K.grey, width: 2, show: true });
    S.arrow([0, 0], [0, 6.8], { color: K.grey, width: 2, show: true });
    S.tex([11.6, -0.1], 'n', { color: K.grey, size: 0.8, show: true });
    S.tex([-0.9, 0], '0', { color: K.grey, size: 0.7, show: true });
    S.tex([-0.9, Y(1)], '1', { color: K.yellow, size: 0.8, show: true });
    var tk = []; for (i = 1; i <= N; i++) tk.push(S.tex([i, -0.5], String(i), { color: K.grey, size: 0.6, show: true }));
    var Sn = function (n) { return 1 - Math.pow(0.5, n); };
    var pts = [], labs = [];
    for (i = 1; i <= N; i++) pts.push(S.point([i, Y(Sn(i))], { color: K.blue, r: 5 }));
    for (i = 1; i <= 3; i++) labs.push(S.tex([i + 0.5, Y(Sn(i)) - 0.5], 'S_' + i + '=' + ['\\tfrac12', '\\tfrac34', '\\tfrac78'][i - 1], { color: K.blue, size: 0.7, anchor: 'left' }));
    var lim = S.line([0, Y(1)], [1, Y(1)], { color: K.green, width: 2.5, dash: 8 });
    var e1 = S.tex([5.2, 2.4], 'S_n = 1 - \\dfrac{1}{2^n} \\to 1', { color: K.yellow, size: 1 });
    var alt = [], alin;
    for (i = 1; i <= N; i++) alt.push(S.point([i, i % 2 ? Y(1) : 0], { color: K.red, r: 5 }));
    alin = S.polyline(alt.map(function (p, k) { return [k + 1, (k + 1) % 2 ? Y(1) : 0]; }), { color: K.red, width: 1.5, dash: 5 });
    var e2 = S.tex([4.2, 3.0], '1-1+1-1+\\cdots:\\; S_n = 1, 0, 1, 0, \\ldots', { color: K.red, size: 0.9 });
    var H = function (n) { var s = 0; for (var k = 1; k <= n; k++) s += 1 / k; return s; };
    var hp = []; for (i = 1; i <= N; i++) hp.push(S.point([i, 1.8 * H(i)], { color: K.orange, r: 5 }));
    var e3 = S.tex([0.6, 6.2], '1+\\tfrac12+\\tfrac13+\\cdots:\\; S_{10} \\approx ' + S.fmt(H(10), 2) + ',\\ \\text{vẫn tăng}', { color: K.orange, size: 0.85, anchor: 'left' });
    var e4 = S.tex([5.6, 6.0], '\\sum a_n \\text{ hội tụ} \\iff S_n \\text{ có giới hạn hữu hạn}', { color: K.yellow, size: 0.85 });
    S.step('Cộng dần các số hạng của chuỗi $\\sum_{n=1}^\\infty \\tfrac{1}{2^n}$. Tổng của $n$ số hạng đầu gọi là <b>tổng riêng</b> $S_n$.', [S.fadeIn(labs[0]), S.create(pts[0])]);
    S.step('$S_2 = \\tfrac34$, $S_3 = \\tfrac78$, … Mỗi điểm $(n;\\,S_n)$ là một tổng riêng.', [S.fadeIn([labs[1], labs[2]]), S.lag(pts.slice(1).map(function (p) { return S.create(p, { dur: 0.4 }); }), 0.3)]);
    S.step('Các điểm tiến sát đường ngang $S = 1$: dãy $S_n$ có giới hạn $1$, nên chuỗi <b>hội tụ</b> và có tổng $1$.', [S.create(lim, { dur: 1.2 }), S.write(e1, { delay: 0.6 })]);
    S.step('Không phải chuỗi nào cũng vậy. Với $1-1+1-1+\\cdots$, các tổng riêng cứ nhảy giữa $1$ và $0$, không tiến về số nào.',
      [S.fadeOut([].concat(pts, labs, [lim, e1])), S.lag(alt.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.25, 0.8), S.create(alin, { delay: 3, dur: 1.5 }), S.write(e2, { delay: 3.5 })]);
    S.step('Chuỗi này <b>phân kỳ</b>: dãy $S_n$ không có giới hạn.', [S.indicate(e2)]);
    S.step('Chuỗi điều hòa $1+\\tfrac12+\\tfrac13+\\cdots$ phân kỳ theo cách khác: $S_n$ tăng chậm nhưng không dừng, vượt mọi số cho trước.',
      [S.fadeOut([].concat(alt, [alin, e2])), S.lag(hp.map(function (p) { return S.create(p, { dur: 0.3 }); }), 0.25, 0.8), S.write(e3, { delay: 3 })]);
    S.step('Tóm lại: chuỗi hội tụ khi và chỉ khi dãy tổng riêng có giới hạn hữu hạn; giới hạn đó là <b>tổng</b> của chuỗi.', [S.fadeOut([].concat(hp, [e3])), S.write(e4, { delay: 0.6 }), S.indicate(e4, { delay: 2 })], { wait: 1.5 });
  }
});
